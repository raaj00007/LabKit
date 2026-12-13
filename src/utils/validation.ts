import {
  BorrowRequest,
  DisplayRequestStatus,
  EquipmentItem,
} from '../types/labkit';
import { diffDaysISO, isValidISODate } from './dateUtils';

export const FINE_PER_DAY_INR = 10;
export const MAX_UNITS_PER_REQUEST = 2;
export const MAX_ACTIVE_REQUESTS_PER_STUDENT = 3;
export const MAX_BORROW_DAYS = 7;

export function normalizeRollNumber(roll: string): string {
  return roll.trim().toUpperCase();
}

export function getDisplayStatus(
  req: BorrowRequest,
  todayISO: string
): DisplayRequestStatus {
  if (req.status === 'Approved' && todayISO > req.returnDate) {
    return 'Overdue';
  }
  return req.status;
}

export function getDaysLate(req: BorrowRequest, todayISO: string): number {
  if (req.status === 'Returned') {
    if (req.returnedDate && req.returnedDate > req.returnDate) {
      return Math.max(0, diffDaysISO(req.returnedDate, req.returnDate));
    }
    return Math.round(req.finalFine / FINE_PER_DAY_INR);
  }
  if (req.status === 'Approved' && todayISO > req.returnDate) {
    return Math.max(0, diffDaysISO(todayISO, req.returnDate));
  }
  return 0;
}

export function getCurrentFine(req: BorrowRequest, todayISO: string): number {
  if (req.status === 'Returned') {
    return req.finalFine;
  }
  if (req.status === 'Approved') {
    return getDaysLate(req, todayISO) * FINE_PER_DAY_INR;
  }
  return 0;
}

export interface BorrowFormInput {
  studentName: string;
  rollNumber: string;
  itemId: string;
  quantity: number | string;
  borrowDate: string;
  returnDate: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateBorrowRequest(
  input: BorrowFormInput,
  equipment: EquipmentItem[],
  requests: BorrowRequest[],
  todayISO: string
): ValidationResult {
  const studentName = input.studentName.trim();
  const rollNormalized = normalizeRollNumber(input.rollNumber);

  if (!studentName || studentName.length < 2) {
    return {
      valid: false,
      error: 'Enter a valid student full name (at least 2 characters).',
    };
  }

  if (!rollNormalized || !/^[A-Z0-9-]+$/.test(rollNormalized)) {
    return {
      valid: false,
      error: 'Enter a valid roll number using letters, numbers, or hyphens.',
    };
  }

  const item = equipment.find((eq) => eq.id === input.itemId);
  if (!item) {
    return {
      valid: false,
      error: 'Select a valid equipment item from inventory.',
    };
  }

  if (item.availableUnits <= 0) {
    return {
      valid: false,
      error: `${item.name} is currently Out of Stock and cannot be requested.`,
    };
  }

  const qty = Number(input.quantity);
  if (!Number.isInteger(qty) || qty < 1) {
    return {
      valid: false,
      error: 'Quantity must be a whole number of at least 1.',
    };
  }

  if (qty > MAX_UNITS_PER_REQUEST) {
    return {
      valid: false,
      error: `You can request at most ${MAX_UNITS_PER_REQUEST} units of an item per request.`,
    };
  }

  if (qty > item.availableUnits) {
    return {
      valid: false,
      error: `Only ${item.availableUnits} unit${item.availableUnits === 1 ? '' : 's'} of ${item.name} currently available.`,
    };
  }

  if (!isValidISODate(input.borrowDate) || !isValidISODate(input.returnDate)) {
    return {
      valid: false,
      error: 'Provide valid borrow and return dates.',
    };
  }

  if (input.borrowDate < todayISO) {
    return {
      valid: false,
      error: `Borrow date (${input.borrowDate}) cannot be earlier than Today's Date (${todayISO}).`,
    };
  }

  const borrowWindowDays = diffDaysISO(input.returnDate, input.borrowDate);
  if (borrowWindowDays < 0) {
    return {
      valid: false,
      error: 'Return date cannot be earlier than the borrow date.',
    };
  }

  if (borrowWindowDays > MAX_BORROW_DAYS) {
    return {
      valid: false,
      error: `Return date must be within 0 to ${MAX_BORROW_DAYS} days after the borrow date (selected ${borrowWindowDays} days).`,
    };
  }

  const studentActiveRequests = requests.filter(
    (req) =>
      normalizeRollNumber(req.rollNumber) === rollNormalized &&
      (req.status === 'Pending' || req.status === 'Approved')
  );

  if (studentActiveRequests.length >= MAX_ACTIVE_REQUESTS_PER_STUDENT) {
    return {
      valid: false,
      error: `Roll number ${rollNormalized} already holds ${MAX_ACTIVE_REQUESTS_PER_STUDENT} active requests (Pending or Approved).`,
    };
  }

  const duplicateItemRequest = studentActiveRequests.find(
    (req) => req.itemId === item.id
  );
  if (duplicateItemRequest) {
    return {
      valid: false,
      error: `Roll number ${rollNormalized} already has an active (${duplicateItemRequest.status}) request for ${item.name}.`,
    };
  }

  return { valid: true };
}

export function generateNextRequestId(requests: BorrowRequest[]): string {
  const maxNum = requests.reduce((max, req) => {
    const match = req.requestId.match(/REQ-(\d+)/);
    const num = match ? parseInt(match[1], 10) : 1000;
    return num > max ? num : max;
  }, 1000);
  return `REQ-${maxNum + 1}`;
}

export function exportRequestsToCSV(
  requests: BorrowRequest[],
  todayISO: string
): void {
  const headers = [
    'Request ID',
    'Student Name',
    'Roll Number',
    'Item ID',
    'Item Name',
    'Quantity',
    'Borrow Date',
    'Return Date',
    'Returned Date',
    'Status',
    'Fine (INR)',
  ];

  const escapeCell = (val: string | number) => {
    const str = String(val ?? '');
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = requests.map((req) => {
    const displayStatus = getDisplayStatus(req, todayISO);
    const fine = getCurrentFine(req, todayISO);
    return [
      req.requestId,
      req.studentName,
      req.rollNumber,
      req.itemId,
      req.itemName,
      req.quantity,
      req.borrowDate,
      req.returnDate,
      req.returnedDate ?? '-',
      displayStatus,
      fine,
    ]
      .map(escapeCell)
      .join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `labkit-requests-${todayISO}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
