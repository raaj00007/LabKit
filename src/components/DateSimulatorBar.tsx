import { Calendar, RotateCcw } from 'lucide-react';
import { addDaysISO, formatDisplayDate, getRealTodayISO } from '../utils/dateUtils';

interface DateSimulatorBarProps {
  todayDate: string;
  onChangeTodayDate: (newDate: string) => void;
  onResetDemoData: () => void;
}

export function DateSimulatorBar({
  todayDate,
  onChangeTodayDate,
  onResetDemoData,
}: DateSimulatorBarProps) {
  const realToday = getRealTodayISO();
  const isSimulated = todayDate !== realToday;

  return (
    <div className="border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 bg-[#F7F7F5]/90 dark:bg-[#131A16]/90">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#1A3C2B] dark:text-[#9EFFBF]">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>Today&apos;s Date Setting:</span>
          </div>

          <input
            type="date"
            aria-label="Today's Date Setting"
            value={todayDate}
            onChange={(e) => {
              if (e.target.value) onChangeTodayDate(e.target.value);
            }}
            className="h-8 px-2.5 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/25 font-mono-tech text-xs text-[#1A3C2B] dark:text-[#F7F7F5] rounded-[2px] focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
          />

          <span className="font-mono-tech text-[11px] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70">
            {formatDisplayDate(todayDate)}
            {isSimulated ? ' (Simulated)' : ' (Live)'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangeTodayDate(addDaysISO(todayDate, -1))}
            className="h-7 px-2.5 border border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 bg-white dark:bg-[#0E1310] hover:border-[#1A3C2B] dark:hover:border-[#9EFFBF] font-mono-tech text-[10px] uppercase tracking-wider text-[#1A3C2B] dark:text-[#E8EAE6] rounded-[2px] cursor-pointer transition-colors"
          >
            -1 Day
          </button>
          <button
            type="button"
            onClick={() => onChangeTodayDate(addDaysISO(todayDate, 1))}
            className="h-7 px-2.5 border border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 bg-white dark:bg-[#0E1310] hover:border-[#1A3C2B] dark:hover:border-[#9EFFBF] font-mono-tech text-[10px] uppercase tracking-wider text-[#1A3C2B] dark:text-[#E8EAE6] rounded-[2px] cursor-pointer transition-colors"
          >
            +1 Day
          </button>
          <button
            type="button"
            onClick={() => onChangeTodayDate(addDaysISO(todayDate, 3))}
            className="h-7 px-2.5 border border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 bg-white dark:bg-[#0E1310] hover:border-[#1A3C2B] dark:hover:border-[#9EFFBF] font-mono-tech text-[10px] uppercase tracking-wider text-[#1A3C2B] dark:text-[#E8EAE6] rounded-[2px] cursor-pointer transition-colors"
          >
            +3 Days
          </button>
          <button
            type="button"
            onClick={() => onChangeTodayDate(addDaysISO(todayDate, 7))}
            className="h-7 px-2.5 border border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 bg-white dark:bg-[#0E1310] hover:border-[#1A3C2B] dark:hover:border-[#9EFFBF] font-mono-tech text-[10px] uppercase tracking-wider text-[#1A3C2B] dark:text-[#E8EAE6] rounded-[2px] cursor-pointer transition-colors"
          >
            +7 Days
          </button>
          {isSimulated && (
            <button
              type="button"
              onClick={() => onChangeTodayDate(realToday)}
              className="h-7 px-2.5 border border-[#1A3C2B] dark:border-[#9EFFBF] bg-[#1A3C2B]/10 dark:bg-[#9EFFBF]/15 font-mono-tech text-[10px] uppercase tracking-wider text-[#1A3C2B] dark:text-[#9EFFBF] rounded-[2px] cursor-pointer transition-colors"
            >
              Reset Today
            </button>
          )}
          <button
            type="button"
            onClick={onResetDemoData}
            title="Restore default inventory and sample requests"
            className="h-7 px-2.5 border border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 hover:border-[#FF8C69] font-mono-tech text-[10px] uppercase tracking-wider text-[#3A3A38] dark:text-[#E8EAE6]/80 hover:text-[#B84523] dark:hover:text-[#FF8C69] rounded-[2px] flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
