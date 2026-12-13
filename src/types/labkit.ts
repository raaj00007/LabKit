export type EquipmentCategory =
  | 'Microcontrollers'
  | 'Sensors'
  | 'Test & Measurement'
  | 'Actuators & Power'
  | 'Tools & Prototyping';

export interface EquipmentItem {
  id: string;
  name: string;
  category: EquipmentCategory;
  specs: string;
  totalUnits: number;
  availableUnits: number;
}

export type RequestStatus =
  | 'Pending'
  | 'Approved'
  | 'Rejected'
  | 'Returned'
  | 'Cancelled';

export type DisplayRequestStatus = RequestStatus | 'Overdue';

export interface BorrowRequest {
  requestId: string;
  studentName: string;
  rollNumber: string;
  itemId: string;
  itemName: string;
  quantity: number;
  borrowDate: string; // YYYY-MM-DD
  returnDate: string; // YYYY-MM-DD
  status: RequestStatus;
  finalFine: number;
  returnedDate?: string; // YYYY-MM-DD
  createdAt: string;
}

export type ViewTab = 'equipment' | 'request' | 'my-requests' | 'lab-desk';

export interface ToastNotice {
  id: string;
  type: 'success' | 'error';
  message: string;
}
