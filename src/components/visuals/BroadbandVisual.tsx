const COLS = 16
const ROWS = 9

// deterministic pseudo-random coverage density, seeded so it's stable across renders
function densityAt(x: number, y: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return n - Math.floor(n)
}

export function BroadbandVisual() {
  const cells = []
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      cells.push({ x, y, d: densityAt(x, y) })
    }
  }

  return (
    <div className="flex h-full w-full items-center justify-center p-6 md:p-8">
      <div
        className="grid h-full w-full gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        aria-hidden="true"
      >
        {cells.map(({ x, y, d }) => (
          <div
            key={`${x}-${y}`}
            className="rounded-[1px]"
            style={{
              backgroundColor: 'var(--color-accent)',
              opacity: d > 0.72 ? 0.85 : d > 0.5 ? 0.4 : d > 0.32 ? 0.16 : 0.05,
            }}
          />
        ))}
      </div>
    </div>
  )
}
