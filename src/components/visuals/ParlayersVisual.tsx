const rows = [
  { label: 'NBA · LAL/BOS', values: ['+142', '−118', '+308'] },
  { label: 'NFL · KC/BUF', values: ['−105', '+220', '−140'] },
  { label: 'MLB · NYY/HOU', values: ['+165', '−130', '+412'] },
  { label: 'EPL · ARS/MCI', values: ['−112', '+260', '+190'] },
]

export function ParlayersVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center gap-3 p-6 md:p-8">
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.35]"
        viewBox="0 0 400 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polyline
          points="0,190 40,170 80,180 120,120 160,140 200,80 240,100 280,60 320,90 360,40 400,55"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative space-y-2.5 font-mono text-[11px] md:text-xs">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 border-b border-line/70 pb-2.5 text-ink-dim last:border-none"
          >
            <span className="truncate">{row.label}</span>
            <span className="flex gap-3 tabular-nums">
              {row.values.map((v, i) => (
                <span
                  key={i}
                  className={v.startsWith('+') ? 'text-accent' : 'text-ink-faint'}
                >
                  {v}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
