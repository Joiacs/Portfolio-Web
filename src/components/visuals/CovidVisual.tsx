import { BrowserChrome } from './BrowserChrome'

// Bar heights (chart units, baseline at y=190) tracing the active-cases curve.
const DAILY_CASES = [2, 4, 8, 15, 29, 54, 99, 142, 164, 157, 118, 69, 35, 16, 6, 2]
const BAR_STEP = 400 / DAILY_CASES.length

export function CovidVisual() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <BrowserChrome url="sir_model.py — Figure 1" />

      <div className="relative min-h-0 flex-1 px-3 py-2.5 md:px-5 md:py-4">
        <svg
          className="h-full w-full"
          viewBox="0 0 400 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="graph-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--color-line)" strokeWidth="1" />
            </pattern>
            <linearGradient id="curve-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.25" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="400" height="190" fill="url(#graph-grid)" />

          {/* daily new cases; on a build visit the analyst drags each bar up */}
          <g data-swarm-step="grow" data-swarm-label="daily cases">
            {DAILY_CASES.map((h, i) => (
              <rect
                key={i}
                data-swarm-bar
                x={i * BAR_STEP + 3}
                y={190 - h}
                width={BAR_STEP - 6}
                height={h}
                fill="var(--color-accent)"
                fillOpacity="0.14"
              />
            ))}
          </g>

          {/* infection curve fill + line */}
          <path
            d="M 0,190 C 80,185 120,170 150,110 C 180,40 200,10 220,10 C 245,10 260,60 290,120 C 320,175 360,188 400,190 L 400,190 L 0,190 Z"
            fill="url(#curve-fill)"
          />
          <path
            d="M 0,190 C 80,185 120,170 150,110 C 180,40 200,10 220,10 C 245,10 260,60 290,120 C 320,175 360,188 400,190"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />

          {/* cumulative curve (logistic) */}
          <path
            d="M 0,200 C 100,198 150,180 190,130 C 230,75 260,30 320,15 C 350,10 380,8 400,7"
            fill="none"
            stroke="var(--color-ink-dim)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />

          {/* x-axis ticks */}
          {['Feb', 'Apr', 'Jun', 'Aug', 'Oct', 'Dec'].map((m, i) => (
            <text
              key={m}
              x={30 + i * 68}
              y="212"
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fill="var(--color-ink-faint)"
            >
              {m}
            </text>
          ))}
        </svg>

        <div className="absolute left-4 top-2.5 flex flex-col gap-1.5 rounded-md bg-bg/80 px-2 py-1.5 backdrop-blur-sm md:left-6 md:top-3">
          <span className="flex items-center gap-1.5 font-mono text-[8px] text-ink-faint md:text-[9px]">
            <span className="h-0.5 w-3 rounded-full bg-accent" />
            Active cases
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[8px] text-ink-faint md:text-[9px]">
            <span className="h-0.5 w-3 rounded-full bg-ink-dim" style={{ opacity: 0.6 }} />
            Cumulative
          </span>
        </div>
      </div>
    </div>
  )
}
