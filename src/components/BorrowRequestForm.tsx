import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BorrowRequest, EquipmentItem } from '../types/labkit';
import { addDaysISO, diffDaysISO, isValidISODate } from '../utils/dateUtils';
import {
  MAX_ACTIVE_REQUESTS_PER_STUDENT,
  MAX_BORROW_DAYS,
  MAX_UNITS_PER_REQUEST,
  normalizeRollNumber,
  validateBorrowRequest,
} from '../utils/validation';

interface BorrowRequestFormProps {
  equipment: EquipmentItem[];
  requests: BorrowRequest[];
  todayDate: string;
  preselectedItemId: string;
  lastStudentRoll: string;
  onSubmitRequest: (data: {
    studentName: string;
    rollNumber: string;
    itemId: string;
    quantity: number;
    borrowDate: string;
    returnDate: string;
  }) => { ok: boolean; error?: string; requestId?: string };
  onGoToMyRequests: (rollNumber: string) => void;
}

export function BorrowRequestForm({
  equipment,
  requests,
  todayDate,
  preselectedItemId,
  lastStudentRoll,
  onSubmitRequest,
  onGoToMyRequests,
}: BorrowRequestFormProps) {
  const firstAvailableItem =
    equipment.find((e) => e.id === preselectedItemId && e.availableUnits > 0) ??
    equipment.find((e) => e.availableUnits > 0) ??
    equipment[0];

  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState(lastStudentRoll);
  const [itemId, setItemId] = useState(firstAvailableItem?.id ?? '');
  const [quantity, setQuantity] = useState<number>(1);
  const [borrowDate, setBorrowDate] = useState(todayDate);
  const [returnDate, setReturnDate] = useState(addDaysISO(todayDate, 3));
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    requestId: string;
    rollNumber: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedItemId) {
      setItemId(preselectedItemId);
    }
  }, [preselectedItemId]);

  useEffect(() => {
    if (borrowDate < todayDate) {
      setBorrowDate(todayDate);
      setReturnDate(addDaysISO(todayDate, 3));
    }
  }, [todayDate, borrowDate]);

  const selectedItem = equipment.find((e) => e.id === itemId);
  const normalizedRoll = normalizeRollNumber(rollNumber);

  const studentActiveRequests = normalizedRoll
    ? requests.filter(
        (r) =>
          normalizeRollNumber(r.rollNumber) === normalizedRoll &&
          (r.status === 'Pending' || r.status === 'Approved')
      )
    : [];

  const hasDuplicateActiveItem = Boolean(
    normalizedRoll &&
      itemId &&
      studentActiveRequests.some((r) => r.itemId === itemId)
  );

  const loanDays =
    isValidISODate(borrowDate) && isValidISODate(returnDate)
      ? diffDaysISO(returnDate, borrowDate)
      : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedInfo(null);

    const validation = validateBorrowRequest(
      {
        studentName,
        rollNumber,
        itemId,
        quantity,
        borrowDate,
        returnDate,
      },
      equipment,
      requests,
      todayDate
    );

    if (!validation.valid) {
      setFormError(validation.error ?? 'Invalid request details.');
      return;
    }

    const result = onSubmitRequest({
      studentName: studentName.trim(),
      rollNumber: normalizedRoll,
      itemId,
      quantity,
      borrowDate,
      returnDate,
    });

    if (!result.ok) {
      setFormError(result.error ?? 'Could not create request.');
      return;
    }

    setSubmittedInfo({
      requestId: result.requestId ?? '',
      rollNumber: normalizedRoll,
    });
    setQuantity(1);
  };

  return (
    <section className="py-10 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-[640px] mx-auto mb-8">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#9EFFBF]/80">
            02 · Borrow Request
          </div>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5]">
            Equipment Requisition Form
          </h2>
          <p className="mt-2 text-sm text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
            Max {MAX_UNITS_PER_REQUEST} units per request · Max{' '}
            {MAX_ACTIVE_REQUESTS_PER_STUDENT} active requests per student · 0–
            {MAX_BORROW_DAYS} day loan window.
          </p>
        </div>

        {/* Centered 640px Technical Form CTA with 4 L-shaped corner markers (10x10px) */}
        <div className="relative max-w-[640px] mx-auto bg-[#F7F7F5] dark:bg-[#131A16] border border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 p-6 sm:p-8">
          {/* Four L-shaped 10x10px Corner Markers in #1A3C2B */}
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 w-[10px] h-[10px] border-t-2 border-l-2 border-[#1A3C2B] dark:border-[#9EFFBF] pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 w-[10px] h-[10px] border-t-2 border-r-2 border-[#1A3C2B] dark:border-[#9EFFBF] pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-[10px] h-[10px] border-b-2 border-l-2 border-[#1A3C2B] dark:border-[#9EFFBF] pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-[10px] h-[10px] border-b-2 border-r-2 border-[#1A3C2B] dark:border-[#9EFFBF] pointer-events-none"
          />

          {/* Live Student Quota Strip */}
          {normalizedRoll && (
            <div className="mb-6 p-3 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 bg-white dark:bg-[#0E1310] flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
              <span className="text-[#1A3C2B] dark:text-[#E8EAE6]">
                Student <strong>{normalizedRoll}</strong> Active Quota:{' '}
                <strong
                  className={
                    studentActiveRequests.length >= MAX_ACTIVE_REQUESTS_PER_STUDENT
                      ? 'text-[#B84523] dark:text-[#FF8C69]'
                      : 'text-[#1A3C2B] dark:text-[#9EFFBF]'
                  }
                >
                  {studentActiveRequests.length}/{MAX_ACTIVE_REQUESTS_PER_STUDENT}
                </strong>
              </span>
              {hasDuplicateActiveItem && (
                <span className="text-[#B84523] dark:text-[#FF8C69]">
                  Active request already exists for selected item
                </span>
              )}
            </div>
          )}

          {/* Error Banner */}
          {formError && (
            <div
              role="alert"
              className="mb-6 p-3.5 border border-[#FF8C69] bg-[#FF8C69]/12 text-[#7A2710] dark:text-[#FF8C69] flex items-start gap-2.5 text-sm"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* Success Banner */}
          {submittedInfo && (
            <div
              role="status"
              className="mb-6 p-4 border border-[#1A3C2B]/30 dark:border-[#9EFFBF]/40 bg-[#9EFFBF]/25 dark:bg-[#9EFFBF]/10 text-[#1A3C2B] dark:text-[#9EFFBF] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2.5 text-sm">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold">
                    Request {submittedInfo.requestId} submitted (Pending approval)
                  </div>
                  <div className="font-mono-tech text-[11px] opacity-85 mt-0.5">
                    Assigned to Roll No. {submittedInfo.rollNumber}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onGoToMyRequests(submittedInfo.rollNumber)}
                className="h-8 px-3 bg-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:text-[#1A3C2B] font-mono-tech text-[10px] uppercase tracking-wider rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Track Request
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="req-student-name"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#E8EAE6] mb-1.5"
                >
                  Student Name *
                </label>
                <input
                  id="req-student-name"
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="w-full h-10 px-3 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] text-sm text-[#1A3C2B] dark:text-[#F7F7F5] focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
                />
              </div>

              <div>
                <label
                  htmlFor="req-roll-number"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#E8EAE6] mb-1.5"
                >
                  Roll Number *
                </label>
                <input
                  id="req-roll-number"
                  type="text"
                  required
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="e.g. 24CS042"
                  className="w-full h-10 px-3 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] font-mono-tech text-sm uppercase text-[#1A3C2B] dark:text-[#F7F7F5] focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="sm:col-span-3">
                <label
                  htmlFor="req-item"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#E8EAE6] mb-1.5"
                >
                  Equipment Item *
                </label>
                <select
                  id="req-item"
                  value={itemId}
                  onChange={(e) => setItemId(e.target.value)}
                  className="w-full h-10 px-3 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] text-sm text-[#1A3C2B] dark:text-[#F7F7F5] focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
                >
                  {equipment.map((eq) => (
                    <option key={eq.id} value={eq.id}>
                      {eq.name} —{' '}
                      {eq.availableUnits > 0
                        ? `${eq.availableUnits} available`
                        : 'Out of Stock'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="req-quantity"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#E8EAE6] mb-1.5"
                >
                  Quantity (Max 2) *
                </label>
                <input
                  id="req-quantity"
                  type="number"
                  min={1}
                  max={2}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full h-10 px-3 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] font-mono-tech text-sm text-[#1A3C2B] dark:text-[#F7F7F5] tabular-nums focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
                />
              </div>
            </div>

            {selectedItem && (
              <div className="font-mono-tech text-[11px] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70 flex items-center justify-between border-y border-[#3A3A38]/15 dark:border-[#E8EAE6]/10 py-2">
                <span>
                  {selectedItem.id} · {selectedItem.category}
                </span>
                <span
                  className={
                    selectedItem.availableUnits === 0
                      ? 'text-[#B84523] dark:text-[#FF8C69] font-semibold'
                      : 'text-[#1A3C2B] dark:text-[#9EFFBF] font-semibold'
                  }
                >
                  {selectedItem.availableUnits === 0
                    ? 'Out of Stock — Request Blocked'
                    : `${selectedItem.availableUnits} of ${selectedItem.totalUnits} units available`}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="req-borrow-date"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#E8EAE6] mb-1.5"
                >
                  Borrow Date *
                </label>
                <input
                  id="req-borrow-date"
                  type="date"
                  min={todayDate}
                  value={borrowDate}
                  onChange={(e) => setBorrowDate(e.target.value)}
                  className="w-full h-10 px-3 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] font-mono-tech text-sm text-[#1A3C2B] dark:text-[#F7F7F5] focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
                />
              </div>

              <div>
                <label
                  htmlFor="req-return-date"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#E8EAE6] mb-1.5"
                >
                  Return Date (0–7 Days) *
                </label>
                <input
                  id="req-return-date"
                  type="date"
                  min={borrowDate}
                  max={isValidISODate(borrowDate) ? addDaysISO(borrowDate, 7) : undefined}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full h-10 px-3 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] font-mono-tech text-sm text-[#1A3C2B] dark:text-[#F7F7F5] focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
              <span>
                Loan duration:{' '}
                <strong
                  className={
                    loanDays !== null && (loanDays < 0 || loanDays > 7)
                      ? 'text-[#B84523] dark:text-[#FF8C69]'
                      : 'text-[#1A3C2B] dark:text-[#9EFFBF]'
                  }
                >
                  {loanDays !== null ? `${loanDays} day${loanDays === 1 ? '' : 's'}` : '—'}
                </strong>
              </span>
              <span>Late penalty: Rs. 10 / day after return date</span>
            </div>

            <button
              type="submit"
              className="w-full h-11 bg-[#1A3C2B] hover:bg-[#142F21] dark:bg-[#9EFFBF] dark:hover:bg-[#82EBAA] text-[#F7F7F5] dark:text-[#1A3C2B] font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] rounded-[2px] cursor-pointer transition-colors"
            >
              Submit Borrow Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
