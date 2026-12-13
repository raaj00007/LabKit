import { Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'Replacing the paper bench register with real-time stock counts cut queue delays during embedded lab hours in half.',
    initials: 'RK',
    name: 'Dr. R. Kulkarni',
    role: 'Faculty Coordinator · Embedded Systems Lab',
  },
  {
    quote:
      'Students check Arduino and multimeter availability before walking to the store room, and return dates stay crystal clear.',
    initials: 'SM',
    name: 'S. Mahajan',
    role: 'Senior Lab Technician · Instrumentation',
  },
  {
    quote:
      'Automated overdue detection and Rs. 10/day fine tracking eliminated end-of-semester missing component audits.',
    initials: 'AN',
    name: 'A. Narayanan',
    role: 'Teaching Assistant · Robotics Studio',
  },
];

export function PolicyBentoSection() {
  return (
    <>
      {/* 2x2 Bento Feature Grid */}
      <section className="border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#9EFFBF]/80">
              Lab Governance Rules
            </div>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5]">
              Borrowing & Return Protocol
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#3A3A38]/20 dark:bg-[#E8EAE6]/15 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
            {/* Cell 1: Mint Accent */}
            <div className="bg-[#F7F7F5] dark:bg-[#131A16] p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="border-l-2 border-[#9EFFBF] pl-3 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#9EFFBF] font-semibold">
                  01 · Request Limits
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#1A3C2B] dark:text-[#F7F7F5]">
                  Fair Bench Allocation
                </h3>
                <p className="mt-2 text-sm text-[#3A3A38]/85 dark:text-[#E8EAE6]/75">
                  Each student may hold up to 3 active requests (Pending or Approved) and at most 2 units per item per request.
                </p>
              </div>
              <div className="p-3.5 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 font-mono-tech text-xs text-[#1A3C2B] dark:text-[#E8EAE6] space-y-1">
                <div className="flex justify-between">
                  <span>MAX_UNITS_PER_REQ</span>
                  <span className="px-1.5 bg-[#9EFFBF] text-[#1A3C2B] font-semibold">2</span>
                </div>
                <div className="flex justify-between">
                  <span>MAX_ACTIVE_PER_STUDENT</span>
                  <span className="px-1.5 bg-[#9EFFBF] text-[#1A3C2B] font-semibold">3</span>
                </div>
              </div>
            </div>

            {/* Cell 2: Coral Accent */}
            <div className="bg-[#F7F7F5] dark:bg-[#131A16] p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="border-l-2 border-[#FF8C69] pl-3 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#FF8C69] font-semibold">
                  02 · Duplicate & Stock Guard
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#1A3C2B] dark:text-[#F7F7F5]">
                  Conflict Prevention
                </h3>
                <p className="mt-2 text-sm text-[#3A3A38]/85 dark:text-[#E8EAE6]/75">
                  Zero-stock items are blocked immediately, and students cannot open a second active request for an item they already hold.
                </p>
              </div>
              <div className="p-3.5 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 font-mono-tech text-xs text-[#7A2710] dark:text-[#FF8C69] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span>ERR_OUT_OF_STOCK</span>
                  <span className="px-1.5 bg-[#FF8C69] text-[#1A3C2B] font-semibold">BLOCKED</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>ERR_DUPLICATE_ITEM</span>
                  <span className="px-1.5 bg-[#FF8C69] text-[#1A3C2B] font-semibold">BLOCKED</span>
                </div>
              </div>
            </div>

            {/* Cell 3: Gold Accent */}
            <div className="bg-[#F7F7F5] dark:bg-[#131A16] p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="border-l-2 border-[#F4D35E] pl-3 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#F4D35E] font-semibold">
                  03 · Overdue & Fine Ledger
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#1A3C2B] dark:text-[#F7F7F5]">
                  Deterministic Late Penalties
                </h3>
                <p className="mt-2 text-sm text-[#3A3A38]/85 dark:text-[#E8EAE6]/75">
                  Approved loans past their return date switch to Overdue automatically, accruing Rs. 10 per day late and locking the final fine on return.
                </p>
              </div>
              <div className="p-3.5 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 font-mono-tech text-xs text-[#1A3C2B] dark:text-[#E8EAE6] space-y-1">
                <div className="flex justify-between">
                  <span>BORROW_WINDOW</span>
                  <span className="px-1.5 bg-[#F4D35E] text-[#1A3C2B] font-semibold">0–7 DAYS</span>
                </div>
                <div className="flex justify-between">
                  <span>LATE_FEE_RATE</span>
                  <span className="px-1.5 bg-[#F4D35E] text-[#1A3C2B] font-semibold">RS. 10 / DAY</span>
                </div>
              </div>
            </div>

            {/* Cell 4: Forest Accent */}
            <div className="bg-[#F7F7F5] dark:bg-[#131A16] p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="border-l-2 border-[#1A3C2B] dark:border-[#9EFFBF] pl-3 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#9EFFBF] font-semibold">
                  04 · Staff Lab Desk Sync
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#1A3C2B] dark:text-[#F7F7F5]">
                  Atomic Stock Updates
                </h3>
                <p className="mt-2 text-sm text-[#3A3A38]/85 dark:text-[#E8EAE6]/75">
                  Approvals deduct available units only when stock suffices, and staff check-ins restore units back into active bench inventory.
                </p>
              </div>
              <div className="p-3.5 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 font-mono-tech text-xs text-[#1A3C2B] dark:text-[#E8EAE6] space-y-1">
                <div className="flex justify-between">
                  <span>ON_APPROVE</span>
                  <span className="px-1.5 bg-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:text-[#1A3C2B] font-semibold">
                    AVAILABLE -= QTY
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>ON_RETURN</span>
                  <span className="px-1.5 bg-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:text-[#1A3C2B] font-semibold">
                    AVAILABLE += QTY
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monospaced Testimonial Cards */}
      <section className="border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#3A3A38]/20 dark:bg-[#E8EAE6]/15 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="bg-[#F7F7F5] dark:bg-[#131A16] flex flex-col justify-between"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote className="w-4 h-4 text-[#1A3C2B] dark:text-[#9EFFBF]" />
                    <div className="flex items-center gap-1" aria-label="5 out of 5 rating">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="w-[10px] h-[10px] fill-[#1A3C2B] text-[#1A3C2B] dark:fill-[#9EFFBF] dark:text-[#9EFFBF]"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-mono-tech text-[12px] leading-[1.6] text-[#1A3C2B] dark:text-[#E8EAE6]">
                    {item.quote}
                  </p>
                </div>

                <div className="px-6 py-4 border-t border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#1A3C2B] dark:bg-[#9EFFBF] text-[#F7F7F5] dark:text-[#1A3C2B] rounded-none flex items-center justify-center font-mono-tech text-xs font-bold shrink-0">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-xs font-semibold text-[#1A3C2B] dark:text-[#F7F7F5] truncate">
                      {item.name}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65 truncate">
                      {item.role}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
