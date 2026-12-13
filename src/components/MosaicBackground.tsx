export function MosaicBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#F7F7F5] dark:bg-[#0E1310] transition-colors duration-200"
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="labkit-mosaic-grid"
            width="320"
            height="320"
            patternUnits="userSpaceOnUse"
          >
            {/* Interlocking rectangular panels divided by 0.5px hairlines at 0.3 opacity */}
            <rect
              x="0"
              y="0"
              width="160"
              height="160"
              className="fill-[#F7F7F5] dark:fill-[#0E1310] stroke-[#3A3A38]/30 dark:stroke-[#9EFFBF]/12"
              strokeWidth="0.5"
            />
            <rect
              x="160"
              y="0"
              width="160"
              height="64"
              className="fill-[#F7F7F5] dark:fill-[#0E1310] stroke-[#3A3A38]/30 dark:stroke-[#9EFFBF]/12"
              strokeWidth="0.5"
            />
            <rect
              x="160"
              y="64"
              width="80"
              height="192"
              className="fill-[#F7F7F5] dark:fill-[#0E1310] stroke-[#3A3A38]/30 dark:stroke-[#9EFFBF]/12"
              strokeWidth="0.5"
            />
            <rect
              x="240"
              y="64"
              width="80"
              height="96"
              className="fill-[#F7F7F5] dark:fill-[#0E1310] stroke-[#3A3A38]/30 dark:stroke-[#9EFFBF]/12"
              strokeWidth="0.5"
            />
            <rect
              x="0"
              y="160"
              width="64"
              height="160"
              className="fill-[#F7F7F5] dark:fill-[#0E1310] stroke-[#3A3A38]/30 dark:stroke-[#9EFFBF]/12"
              strokeWidth="0.5"
            />
            <rect
              x="64"
              y="160"
              width="96"
              height="96"
              className="fill-[#F7F7F5] dark:fill-[#0E1310] stroke-[#3A3A38]/30 dark:stroke-[#9EFFBF]/12"
              strokeWidth="0.5"
            />
            <rect
              x="240"
              y="160"
              width="80"
              height="160"
              className="fill-[#F7F7F5] dark:fill-[#0E1310] stroke-[#3A3A38]/30 dark:stroke-[#9EFFBF]/12"
              strokeWidth="0.5"
            />
            <rect
              x="64"
              y="256"
              width="176"
              height="64"
              className="fill-[#F7F7F5] dark:fill-[#0E1310] stroke-[#3A3A38]/30 dark:stroke-[#9EFFBF]/12"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#labkit-mosaic-grid)" />
      </svg>
    </div>
  );
}
