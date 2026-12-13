import { BorrowRequest, EquipmentItem } from '../types/labkit';
import { getCurrentFine, getDisplayStatus } from '../utils/validation';

interface DashboardStripProps {
  equipment: EquipmentItem[];
  requests: BorrowRequest[];
  todayDate: string;
}

export function DashboardStrip({
  equipment,
  requests,
  todayDate,
}: DashboardStripProps) {
  const totalUnits = equipment.reduce((sum, item) => sum + item.totalUnits, 0);
  const availableUnits = equipment.reduce(
    (sum, item) => sum + item.availableUnits,
    0
  );
  const outOfStockCount = equipment.filter(
    (item) => item.availableUnits === 0
  ).length;

  const approvedRequests = requests.filter((r) => r.status === 'Approved');
  const unitsIssued = approvedRequests.reduce((sum, r) => sum + r.quantity, 0);

  const overdueRequests = approvedRequests.filter(
    (r) => getDisplayStatus(r, todayDate) === 'Overdue'
  );
  const activeOverdueFines = overdueRequests.reduce(
    (sum, r) => sum + getCurrentFine(r, todayDate),
    0
  );

  // Most borrowed item across valid borrow requests (Pending, Approved, Returned)
  const borrowCounts = new Map<string, { name: string; units: number; count: number }>();
  requests.forEach((req) => {
    if (req.status === 'Rejected' || req.status === 'Cancelled') return;
    const prev = borrowCounts.get(req.itemId) ?? {
      name: req.itemName,
      units: 0,
      count: 0,
    };
    borrowCounts.set(req.itemId, {
      name: req.itemName,
      units: prev.units + req.quantity,
      count: prev.count + 1,
    });
  });

  let mostBorrowed: { name: string; units: number; count: number } | null = null;
  for (const val of borrowCounts.values()) {
    if (!mostBorrowed || val.units > mostBorrowed.units) {
      mostBorrowed = val;
    }
  }

  return (
    <section
      aria-label="Live Lab Metrics"
      className="border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#3A3A38]/20 dark:bg-[#E8EAE6]/15 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
          {/* Metric 1: Items Issued */}
          <div className="bg-[#F7F7F5] dark:bg-[#131A16] p-6">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
              Items Currently Issued
            </div>
            <div className="mt-3 font-display text-4xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#9EFFBF] tabular-nums">
              {unitsIssued}
            </div>
            <div className="mt-2 font-mono-tech text-[11px] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
              Across {approvedRequests.length} active loan
              {approvedRequests.length === 1 ? '' : 's'}
            </div>
          </div>

          {/* Metric 2: Overdue Requests */}
          <div className="bg-[#F7F7F5] dark:bg-[#131A16] p-6">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
              Overdue Requests
            </div>
            <div
              className={`mt-3 font-display text-4xl font-bold tracking-tight tabular-nums ${
                overdueRequests.length > 0
                  ? 'text-[#B84523] dark:text-[#FF8C69]'
                  : 'text-[#1A3C2B] dark:text-[#F7F7F5]'
              }`}
            >
              {overdueRequests.length}
            </div>
            <div className="mt-2 font-mono-tech text-[11px] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
              Accrued fines: Rs. {activeOverdueFines}
            </div>
          </div>

          {/* Metric 3: Most Borrowed Item */}
          <div className="bg-[#F7F7F5] dark:bg-[#131A16] p-6">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
              Most Borrowed Item
            </div>
            <div className="mt-3 font-display text-xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5] leading-snug truncate">
              {mostBorrowed ? mostBorrowed.name : 'No loans yet'}
            </div>
            <div className="mt-2 font-mono-tech text-[11px] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
              {mostBorrowed
                ? `${mostBorrowed.units} units · ${mostBorrowed.count} request${mostBorrowed.count === 1 ? '' : 's'}`
                : 'Submit a request to track demand'}
            </div>
          </div>

          {/* Metric 4: Inventory Availability */}
          <div className="bg-[#F7F7F5] dark:bg-[#131A16] p-6">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
              Available Bench Stock
            </div>
            <div className="mt-3 font-display text-4xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5] tabular-nums">
              {availableUnits}
              <span className="text-lg font-normal text-[#3A3A38]/60 dark:text-[#E8EAE6]/50">
                /{totalUnits}
              </span>
            </div>
            <div className="mt-2 font-mono-tech text-[11px] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
              {outOfStockCount} item{outOfStockCount === 1 ? '' : 's'} out of stock
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
