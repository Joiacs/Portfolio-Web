export function CovidVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6 md:p-8">
      <svg
        className="h-full w-full"
        viewBox="0 0 400 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="graph-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="var(--color-line)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="240" fill="url(#graph-grid)" />

        {/* infection curve (bell-shaped) */}
        <path
          d="M 0,220 C 80,215 120,200 150,140 C 180,70 200,40 220,40 C 245,40 260,90 290,150 C 320,205 360,218 400,220"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />

        {/* cumulative curve (logistic) */}
        <path
          d="M 0,230 C 100,228 150,210 190,160 C 230,105 260,60 320,45 C 350,40 380,38 400,37"
          fill="none"
          stroke="var(--color-ink-dim)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
