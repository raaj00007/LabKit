import { Download, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BorrowRequest,
  DisplayRequestStatus,
  EquipmentItem,
} from '../types/labkit';
import { formatDisplayDate } from '../utils/dateUtils';
import {
  exportRequestsToCSV,
  getCurrentFine,
  getDaysLate,
  getDisplayStatus,
} from '../utils/validation';

interface LabDeskViewProps {
  equipment: EquipmentItem[];
  requests: BorrowRequest[];
  todayDate: string;
  onApproveRequest: (requestId: string) => void;
  onRejectRequest: (requestId: string) => void;
  onMarkReturned: (requestId: string) => void;
}

type DeskFilter = 'All' | DisplayRequestStatus;

const FILTERS: DeskFilter[] = [
  'All',
  'Pending',
  'Approved',
  'Overdue',
  'Returned',
  'Rejected',
  'Cancelled',
];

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

export function LabDeskView({
  equipment,
  requests,
  todayDate,
  onApproveRequest,
  onRejectRequest,
  onMarkReturned,
}: LabDeskViewProps) {
  const [filter, setFilter] = useState<DeskFilter>('All');
  const [search, setSearch] = useState('');

  const counts = useMemo(() => {
    const map: Record<DeskFilter, number> = {
      All: requests.length,
      Pending: 0,
      Approved: 0,
      Overdue: 0,
      Returned: 0,
      Rejected: 0,
      Cancelled: 0,
    };
    requests.forEach((req) => {
      const ds = getDisplayStatus(req, todayDate);
      map[ds] += 1;
      if (ds === 'Overdue') {
        map.Approved += 1;
      }
    });
    return map;
  }, [requests, todayDate]);

  const filteredRequests = useMemo(() => {
    const q = search.trim().toLowerCase();
    return requests.filter((req) => {
      const ds = getDisplayStatus(req, todayDate);
      const matchesFilter =
        filter === 'All' ||
        ds === filter ||
        (filter === 'Approved' && req.status === 'Approved');
      const matchesSearch =
        !q ||
        req.requestId.toLowerCase().includes(q) ||
        req.studentName.toLowerCase().includes(q) ||
        req.rollNumber.toLowerCase().includes(q) ||
        req.itemName.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [requests, todayDate, filter, search]);

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#9EFFBF]/80">
              04 · Staff View (Open Access)
            </div>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5]">
              Lab Desk Control Console
            </h2>
            <p className="mt-1.5 text-sm text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
              Approve or reject pending requests, record equipment returns, and lock late fines.
            </p>
          </div>

          <button
            type="button"
            onClick={() => exportRequestsToCSV(requests, todayDate)}
            className="h-9 px-4 border border-[#1A3C2B] dark:border-[#9EFFBF] bg-[#F7F7F5] dark:bg-[#131A16] hover:bg-[#1A3C2B] hover:text-[#F7F7F5] dark:hover:bg-[#9EFFBF] dark:hover:text-[#1A3C2B] text-[#1A3C2B] dark:text-[#9EFFBF] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] rounded-[2px] inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>

        {/* Search & Status Tabs */}
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#3A3A38]/15 dark:border-[#E8EAE6]/10">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#3A3A38]/60 dark:text-[#E8EAE6]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, student, roll, or item..."
              aria-label="Search staff request queue"
              className="w-full h-9 pl-9 pr-3 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] font-mono-tech text-xs text-[#1A3C2B] dark:text-[#F7F7F5] focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`h-8 px-3 border font-mono-tech text-[10px] uppercase tracking-wider rounded-[2px] cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1A3C2B] border-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:border-[#9EFFBF] dark:text-[#1A3C2B] font-semibold'
                      : 'bg-[#F7F7F5] dark:bg-[#131A16] border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 text-[#3A3A38] dark:text-[#E8EAE6]/80 hover:border-[#1A3C2B]'
                  }`}
                >
                  {f} ({counts[f]})
                </button>
              );
            })}
          </div>
        </div>

        {/* Desk Table */}
        {filteredRequests.length === 0 ? (
          <div className="mt-6 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 bg-[#F7F7F5] dark:bg-[#131A16] p-12 text-center">
            <p className="font-display text-xl font-bold text-[#1A3C2B] dark:text-[#F7F7F5]">
              No requests in this queue
            </p>
            <p className="mt-2 font-mono-tech text-xs text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
              Switch status filters or clear your search query.
            </p>
          </div>
        ) : (
          <div className="mt-6 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 bg-[#F7F7F5] dark:bg-[#131A16] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
                  <th className="py-3.5 px-4">Request</th>
                  <th className="py-3.5 px-4">Student</th>
                  <th className="py-3.5 px-4">Item & Stock</th>
                  <th className="py-3.5 px-4 text-right">Qty</th>
                  <th className="py-3.5 px-4">Dates</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Fine</th>
                  <th className="py-3.5 px-4 text-right">Staff Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A3A38]/15 dark:divide-[#E8EAE6]/10 text-sm">
                {filteredRequests.map((req) => {
                  const item = equipment.find((e) => e.id === req.itemId);
                  const availableUnits = item?.availableUnits ?? 0;
                  const enoughStock = availableUnits >= req.quantity;
                  const displayStatus = getDisplayStatus(req, todayDate);
                  const daysLate = getDaysLate(req, todayDate);
                  const fine = getCurrentFine(req, todayDate);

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
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#1A3C2B] dark:text-[#F7F7F5]">
                          {req.itemName}
                        </div>
                        <div className="font-mono-tech text-[11px] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65 tabular-nums">
                          Available now: {availableUnits}/{item?.totalUnits ?? 0}
                          {req.status === 'Pending' && !enoughStock && (
                            <span className="ml-2 text-[#B84523] dark:text-[#FF8C69] font-semibold">
                              · Insufficient stock
                            </span>
                          )}
                        </div>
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
                        {req.status === 'Pending' && (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onApproveRequest(req.requestId)}
                              className={`h-8 px-3 font-mono-tech text-[10px] font-semibold uppercase tracking-wider rounded-[2px] cursor-pointer transition-colors ${
                                enoughStock
                                  ? 'bg-[#1A3C2B] hover:bg-[#142F21] dark:bg-[#9EFFBF] dark:hover:bg-[#82EBAA] text-[#F7F7F5] dark:text-[#1A3C2B]'
                                  : 'bg-[#FF8C69]/20 border border-[#FF8C69] text-[#7A2710] dark:text-[#FF8C69]'
                              }`}
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => onRejectRequest(req.requestId)}
                              className="h-8 px-3 border border-[#3A3A38]/30 dark:border-[#E8EAE6]/25 bg-white dark:bg-[#0E1310] hover:border-[#FF8C69] text-[#3A3A38] dark:text-[#E8EAE6] hover:text-[#B84523] dark:hover:text-[#FF8C69] font-mono-tech text-[10px] uppercase tracking-wider rounded-[2px] cursor-pointer transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        )}

                        {req.status === 'Approved' && (
                          <button
                            type="button"
                            onClick={() => onMarkReturned(req.requestId)}
                            className="h-8 px-3 border border-[#1A3C2B] dark:border-[#9EFFBF] bg-[#9EFFBF]/30 hover:bg-[#9EFFBF]/60 dark:bg-[#9EFFBF]/15 dark:hover:bg-[#9EFFBF]/30 text-[#1A3C2B] dark:text-[#9EFFBF] font-mono-tech text-[10px] font-semibold uppercase tracking-wider rounded-[2px] cursor-pointer transition-colors"
                          >
                            Mark Returned
                          </button>
                        )}

                        {req.status !== 'Pending' && req.status !== 'Approved' && (
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#3A3A38]/45 dark:text-[#E8EAE6]/35">
                            Closed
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
