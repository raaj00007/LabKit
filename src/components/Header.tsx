import { Cpu, Moon, Sun } from 'lucide-react';
import { ViewTab } from '../types/labkit';

interface HeaderProps {
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  pendingCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const NAV_ITEMS: { id: ViewTab; index: string; label: string }[] = [
  { id: 'equipment', index: '01.', label: 'Equipment' },
  { id: 'request', index: '02.', label: 'Request' },
  { id: 'my-requests', index: '03.', label: 'My Requests' },
  { id: 'lab-desk', index: '04.', label: 'Lab Desk' },
];

export function Header({
  activeTab,
  onSelectTab,
  pendingCount,
  darkMode,
  onToggleDarkMode,
}: HeaderProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#F7F7F5]/95 dark:bg-[#0E1310]/95 backdrop-blur-[2px] border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 sm:gap-8">
        {/* Left: 32x32 square Forest logo box + LabKit wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('equipment')}
          className="flex items-center gap-3 text-left shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3C2B] dark:focus-visible:outline-[#9EFFBF]"
        >
          <span className="w-8 h-8 bg-[#1A3C2B] dark:bg-[#9EFFBF] flex items-center justify-center rounded-none shrink-0">
            <Cpu className="w-4 h-4 text-[#F7F7F5] dark:text-[#1A3C2B]" strokeWidth={1.75} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5]">
            LabKit
          </span>
        </button>

        {/* Center: Desktop indexed monospaced navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`font-mono-tech text-[11px] uppercase tracking-[0.1em] py-1 border-b transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3C2B] ${
                  isActive
                    ? 'text-[#1A3C2B] dark:text-[#9EFFBF] border-[#1A3C2B] dark:border-[#9EFFBF] font-semibold'
                    : 'text-[#3A3A38]/75 dark:text-[#E8EAE6]/70 border-transparent hover:text-[#1A3C2B] dark:hover:text-[#F7F7F5]'
                }`}
              >
                <span className="opacity-60 mr-1.5">{item.index}</span>
                {item.label}
                {item.id === 'lab-desk' && pendingCount > 0 && (
                  <span className="ml-1.5 text-[#1A3C2B] dark:text-[#9EFFBF] font-bold">
                    ({pendingCount})
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Ghost button + Solid Forest green CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 px-3 border border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 bg-transparent hover:bg-[#1A3C2B]/5 dark:hover:bg-[#9EFFBF]/10 text-[#1A3C2B] dark:text-[#E8EAE6] font-mono-tech text-[10px] uppercase tracking-[0.1em] flex items-center gap-1.5 rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{darkMode ? 'Paper' : 'Night'}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('request')}
            className="h-9 px-4 bg-[#1A3C2B] hover:bg-[#142F21] dark:bg-[#9EFFBF] dark:hover:bg-[#82EBAA] text-[#F7F7F5] dark:text-[#1A3C2B] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Borrow Item
          </button>
        </div>
      </div>

      {/* Mobile secondary single-row tab strip */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden border-t border-[#3A3A38]/15 dark:border-[#E8EAE6]/10 bg-[#F7F7F5] dark:bg-[#0E1310] grid grid-cols-4 divide-x divide-[#3A3A38]/15 dark:divide-[#E8EAE6]/10"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-2.5 px-1 font-mono-tech text-[10px] uppercase tracking-wider text-center whitespace-nowrap truncate transition-colors ${
                isActive
                  ? 'bg-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:text-[#1A3C2B] font-semibold'
                  : 'text-[#3A3A38] dark:text-[#E8EAE6]/80 hover:bg-[#3A3A38]/5'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
