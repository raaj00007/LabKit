import { ArrowRight } from 'lucide-react';
import { ViewTab } from '../types/labkit';

interface HeroSectionProps {
  totalItemsCount: number;
  availableUnitsTotal: number;
  overdueCount: number;
  onNavigate: (tab: ViewTab) => void;
}

export function HeroSection({
  totalItemsCount,
  availableUnitsTotal,
  overdueCount,
  onNavigate,
}: HeroSectionProps) {
  return (
    <section className="border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Typography & CTA */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 border border-[#1A3C2B]/20 dark:border-[#9EFFBF]/25 bg-[#F7F7F5] dark:bg-[#131A16] px-3 py-1">
              <span className="w-2 h-2 bg-[#1A3C2B] dark:bg-[#9EFFBF] shrink-0" />
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#1A3C2B] dark:text-[#9EFFBF]">
                {totalItemsCount} Instruments · {availableUnitsTotal} Units Ready ·{' '}
                {overdueCount > 0 ? `${overdueCount} Overdue` : 'Nominal'}
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl xl:text-[80px] font-bold tracking-tight leading-[0.9] text-[#1A3C2B] dark:text-[#F7F7F5] [text-wrap:balance]">
              Hardware Lab Lending Ledger.
            </h1>

            <p className="font-mono-tech text-[13px] sm:text-[14px] uppercase tracking-[0.06em] leading-relaxed text-[#3A3A38] dark:text-[#E8EAE6]/80 border-l border-[#3A3A38]/35 dark:border-[#9EFFBF]/35 pl-4 max-w-xl">
              Browse live bench stock, submit timed borrow requests up to 7 days,
              and track approvals, returns, and overdue fines without paper logs.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('request')}
                className="h-11 px-6 bg-[#1A3C2B] hover:bg-[#142F21] dark:bg-[#9EFFBF] dark:hover:bg-[#82EBAA] text-[#F7F7F5] dark:text-[#1A3C2B] font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] rounded-[2px] inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>Submit Borrow Request</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('lab-desk')}
                className="h-11 px-6 border border-[#3A3A38]/30 dark:border-[#E8EAE6]/25 bg-[#F7F7F5] dark:bg-[#131A16] hover:border-[#1A3C2B] dark:hover:border-[#9EFFBF] text-[#1A3C2B] dark:text-[#F7F7F5] font-mono-tech text-[11px] uppercase tracking-[0.1em] rounded-[2px] cursor-pointer transition-colors"
              >
                Open Lab Desk
              </button>
            </div>
          </div>

          {/* Right Column: Square Wireframe Container with Network Topology Graph & Luminosity Blueprint */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="group relative w-full max-w-[450px] aspect-square border border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 bg-[#F7F7F5] dark:bg-[#131A16] p-6 flex items-center justify-center overflow-hidden">
              {/* Technical corner labels */}
              <span className="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/60 dark:text-[#E8EAE6]/50">
                LABKIT TOPOLOGY
              </span>
              <span className="absolute bottom-3 right-3 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/60 dark:text-[#E8EAE6]/50">
                MAX 7D · RS.10/DAY
              </span>

              {/* Crosshair hairlines */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-px bg-[#3A3A38]/15 dark:bg-[#E8EAE6]/10"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/2 w-px bg-[#3A3A38]/15 dark:bg-[#E8EAE6]/10"
              />

              {/* Circular Network Topology Graph (max 450px, 1px border, 140px radius dashed orbit, 16px central node, 20s linear spin) */}
              <div className="relative w-full h-full rounded-full border border-[#3A3A38]/20 dark:border-[#E8EAE6]/20 flex items-center justify-center mix-blend-luminosity opacity-90 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-300">
                <svg
                  viewBox="0 0 360 360"
                  className="w-full h-full overflow-visible"
                  role="img"
                  aria-label="LabKit equipment network topology diagram"
                >
                  {/* Dashed 140px orbit circle */}
                  <circle
                    cx="180"
                    cy="180"
                    r="140"
                    fill="none"
                    className="stroke-[#1A3C2B]/40 dark:stroke-[#9EFFBF]/35"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  {/* Inner dashed guide */}
                  <circle
                    cx="180"
                    cy="180"
                    r="72"
                    fill="none"
                    className="stroke-[#3A3A38]/20 dark:stroke-[#E8EAE6]/15"
                    strokeWidth="1"
                  />

                  {/* Rotating Orbit Group (20s linear infinite) */}
                  <g className="origin-[180px_180px] animate-orbit-20s">
                    {/* 1px solid connecting lines at 0.2 opacity */}
                    <line
                      x1="180"
                      y1="180"
                      x2="180"
                      y2="40"
                      className="stroke-[#1A3C2B] dark:stroke-[#9EFFBF]"
                      strokeOpacity="0.2"
                      strokeWidth="1"
                    />
                    <line
                      x1="180"
                      y1="180"
                      x2="301.2"
                      y2="250"
                      className="stroke-[#1A3C2B] dark:stroke-[#9EFFBF]"
                      strokeOpacity="0.2"
                      strokeWidth="1"
                    />
                    <line
                      x1="180"
                      y1="180"
                      x2="58.8"
                      y2="250"
                      className="stroke-[#1A3C2B] dark:stroke-[#9EFFBF]"
                      strokeOpacity="0.2"
                      strokeWidth="1"
                    />

                    {/* Orbit Node 1 (Top - Mint) */}
                    <g transform="translate(180, 40)">
                      <g className="animate-orbit-counter-20s">
                        <rect
                          x="-10"
                          y="-10"
                          width="20"
                          height="20"
                          className="fill-[#9EFFBF] stroke-[#1A3C2B]"
                          strokeWidth="1"
                        />
                        <text
                          y="-16"
                          textAnchor="middle"
                          className="fill-[#1A3C2B] dark:fill-[#E8EAE6] font-mono-tech text-[9px] uppercase"
                        >
                          MCU
                        </text>
                      </g>
                    </g>

                    {/* Orbit Node 2 (Bottom Right - Coral) */}
                    <g transform="translate(301.2, 250)">
                      <g className="animate-orbit-counter-20s">
                        <rect
                          x="-10"
                          y="-10"
                          width="20"
                          height="20"
                          className="fill-[#FF8C69] stroke-[#1A3C2B]"
                          strokeWidth="1"
                        />
                        <text
                          y="24"
                          textAnchor="middle"
                          className="fill-[#1A3C2B] dark:fill-[#E8EAE6] font-mono-tech text-[9px] uppercase"
                        >
                          METERS
                        </text>
                      </g>
                    </g>

                    {/* Orbit Node 3 (Bottom Left - Gold) */}
                    <g transform="translate(58.8, 250)">
                      <g className="animate-orbit-counter-20s">
                        <rect
                          x="-10"
                          y="-10"
                          width="20"
                          height="20"
                          className="fill-[#F4D35E] stroke-[#1A3C2B]"
                          strokeWidth="1"
                        />
                        <text
                          y="24"
                          textAnchor="middle"
                          className="fill-[#1A3C2B] dark:fill-[#E8EAE6] font-mono-tech text-[9px] uppercase"
                        >
                          SENSORS
                        </text>
                      </g>
                    </g>
                  </g>

                  {/* Central 16px solid Forest green node */}
                  <rect
                    x="172"
                    y="172"
                    width="16"
                    height="16"
                    className="fill-[#1A3C2B] dark:fill-[#9EFFBF]"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
