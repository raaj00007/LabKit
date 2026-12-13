import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BorrowRequest, DisplayRequestStatus } from '../types/labkit';
import { formatDisplayDate } from '../utils/dateUtils';
import {
  getCurrentFine,
  getDaysLate,
  getDisplayStatus,
  normalizeRollNumber,
} from '../utils/validation';

interface MyRequestsViewProps {
  requests: BorrowRequest[];
  todayDate: string;
  initialRollFilter: string;
  onCancelRequest: (requestId: string) => void;
  onGoToRequestForm: () => void;
}

const STATUS_STYLE: Record<DisplayRequestStatus, string> = {
  Pending:
    'border-[#F4D35E] bg-[#F4D35E]/25 text-[#5C4800] dark:bg-[#F4D35E]/15 dark:text-[#F4D35E]',
  Approved:
    'border-[#1A3C2B]/40 bg-[#9EFFBF]/30 text-[#1A3C2B] dark:border-[#9EFFBF]/40 dark:bg-[#9EFFBF]/15 dark:text-[#9EFFBF]',
  Overdue:
    'border-[#FF8C69] bg-[#FF8C69]/25 text-[#7A2710] dark:bg-[#FF8C69]/20 dark:text-[#FF8C69]',
  Rejected:
    'border-[#3A3A38]/30 bg-[#3A3A38]/10 text-[#3A3A38] dark:border-[#E8EAE6]/20 dark:bg-[#E8EAE6]/10 dark:text-[#E8EAE6]/70',
  Returned:
    'border-[#1A3C2B]/30 bg-white dark:bg-[#0E1310] text-[#1A3C2B] dark:text-[#E8EAE6]',
  Cancelled:
    'border-[#3A3A38]/25 bg-transparent text-[#3A3A38]/65 dark:border-[#E8EAE6]/15 dark:text-[#E8EAE6]/50 line-through',
};

export function MyRequestsView({
  requests,
  todayDate,
  initialRollFilter,
  onCancelRequest,
  onGoToRequestForm,
}: MyRequestsViewProps) {
  const [rollFilter, setRollFilter] = useState(initialRollFilter);

  const uniqueRolls = useMemo(() => {
    const set = new Set<string>();
    requests.forEach((r) => set.add(normalizeRollNumber(r.rollNumber)));
    return Array.from(set).sort();
  }, [requests]);

  const filteredRequests = useMemo(() => {
    const normalized = normalizeRollNumber(rollFilter);
    if (!normalized) return requests;
    return requests.filter(
      (r) => normalizeRollNumber(r.rollNumber) === normalized
    );
  }, [requests, rollFilter]);

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#9EFFBF]/80">
              03 · Student Ledger
            </div>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5]">
              My Borrow Requests
            </h2>
          </div>

          <button
            type="button"
            onClick={onGoToRequestForm}
            className="h-9 px-4 bg-[#1A3C2B] hover:bg-[#142F21] dark:bg-[#9EFFBF] dark:hover:bg-[#82EBAA] text-[#F7F7F5] dark:text-[#1A3C2B] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Borrow Request
          </button>
        </div>

        {/* Roll Number Lookup Bar */}
        <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#3A3A38]/15 dark:border-[#E8EAE6]/10">
          <div className="flex items-center gap-2 flex-1 max-w-sm relative">
            <Search className="w-4 h-4 text-[#3A3A38]/60 dark:text-[#E8EAE6]/50 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={rollFilter}
              onChange={(e) => setRollFilter(e.target.value)}
              placeholder="Filter by Roll Number (e.g. 24CS014)"
              aria-label="Filter by student roll number"
              className="w-full h-9 pl-9 pr-3 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] font-mono-tech text-xs uppercase text-[#1A3C2B] dark:text-[#F7F7F5] focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setRollFilter('')}
              className={`h-8 px-3 border font-mono-tech text-[10px] uppercase tracking-wider rounded-[2px] cursor-pointer transition-colors ${
                rollFilter.trim() === ''
                  ? 'bg-[#1A3C2B] border-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:border-[#9EFFBF] dark:text-[#1A3C2B] font-semibold'
                  : 'bg-[#F7F7F5] dark:bg-[#131A16] border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 text-[#3A3A38] dark:text-[#E8EAE6]/80'
              }`}
            >
              All ({requests.length})
            </button>
            {uniqueRolls.map((roll) => {
              const active = normalizeRollNumber(rollFilter) === roll;
              return (
                <button
                  key={roll}
                  type="button"
                  onClick={() => setRollFilter(roll)}
                  className={`h-8 px-3 border font-mono-tech text-[10px] uppercase tracking-wider rounded-[2px] cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#1A3C2B] border-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:border-[#9EFFBF] dark:text-[#1A3C2B] font-semibold'
                      : 'bg-[#F7F7F5] dark:bg-[#131A16] border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 text-[#3A3A38] dark:text-[#E8EAE6]/80 hover:border-[#1A3C2B]'
                  }`}
                >
                  {roll}
                </button>
              );
            })}
          </div>
        </div>

        {/* Requests Table / Cards */}
        {filteredRequests.length === 0 ? (
          <div className="mt-6 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 bg-[#F7F7F5] dark:bg-[#131A16] p-12 text-center">
            <p className="font-display text-xl font-bold text-[#1A3C2B] dark:text-[#F7F7F5]">
              No requests found
            </p>
            <p className="mt-2 font-mono-tech text-xs text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
              {rollFilter
                ? `No borrow requests logged for roll number ${normalizeRollNumber(rollFilter)}.`
                : 'Submit a new borrow request to track it here.'}
            </p>
          </div>
        ) : (
          <div className="mt-6 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 bg-[#F7F7F5] dark:bg-[#131A16] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
                  <th className="py-3.5 px-4">Request ID</th>
                  <th className="py-3.5 px-4">Student</th>
                  <th className="py-3.5 px-4">Equipment</th>
                  <th className="py-3.5 px-4 text-right">Qty</th>
                  <th className="py-3.5 px-4">Borrow → Return</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Fine</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A3A38]/15 dark:divide-[#E8EAE6]/10 text-sm">
                {filteredRequests.map((req) => {
                  const displayStatus = getDisplayStatus(req, todayDate);
                  const daysLate = getDaysLate(req, todayDate);
                  const fine = getCurrentFine(req, todayDate);
                  const canCancel = req.status === 'Pending';

                  return (
                    <tr
                      key={req.requestId}
                      className="hover:bg-[#1A3C2B]/[0.03] dark:hover:bg-[#9EFFBF]/[0.04] transition-colors"
                    >
                      <td className="py-3.5 px-4 font-mono-tech text-xs font-semibold text-[#1A3C2B] dark:text-[#9EFFBF] whitespace-nowrap">
                        {req.requestId}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#1A3C2B] dark:text-[#F7F7F5]">
                          {req.studentName}
                        </div>
                        <div className="font-mono-tech text-[11px] text-[#3A3A38]/70 dark:text-[#E8EAE6]/60">
                          {req.rollNumber}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#1A3C2B] dark:text-[#F7F7F5]">
                        {req.itemName}
                      </td>
                      <td className="py-3.5 px-4 font-mono-tech tabular-nums text-right text-[#1A3C2B] dark:text-[#F7F7F5]">
                        {req.quantity}
                      </td>
                      <td className="py-3.5 px-4 font-mono-tech text-xs text-[#3A3A38] dark:text-[#E8EAE6]/80 whitespace-nowrap">
                        <div>
                          {formatDisplayDate(req.borrowDate)} →{' '}
                          {formatDisplayDate(req.returnDate)}
                        </div>
                        {req.returnedDate && (
                          <div className="text-[10px] text-[#3A3A38]/65 dark:text-[#E8EAE6]/55 mt-0.5">
                            Returned {formatDisplayDate(req.returnedDate)}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 border font-mono-tech text-[10px] uppercase tracking-wider rounded-[2px] ${STATUS_STYLE[displayStatus]}`}
                        >
                          {displayStatus}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono-tech text-xs text-right tabular-nums whitespace-nowrap">
                        {fine > 0 ? (
                          <span className="font-semibold text-[#B84523] dark:text-[#FF8C69]">
                            Rs. {fine}
                            <span className="block text-[10px] font-normal opacity-80">
                              ({daysLate}d late)
                            </span>
                          </span>
                        ) : (
                          <span className="text-[#3A3A38]/55 dark:text-[#E8EAE6]/45">
                            Rs. 0
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        {canCancel ? (
                          <button
                            type="button"
                            onClick={() => onCancelRequest(req.requestId)}
                            className="h-8 px-3 border border-[#FF8C69] bg-white dark:bg-[#0E1310] hover:bg-[#FF8C69]/15 text-[#B84523] dark:text-[#FF8C69] font-mono-tech text-[10px] uppercase tracking-wider rounded-[2px] cursor-pointer transition-colors"
                          >
                            Cancel
                          </button>
                        ) : (
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#3A3A38]/45 dark:text-[#E8EAE6]/35">
                            Locked
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
