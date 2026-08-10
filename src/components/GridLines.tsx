export function GridLines() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 hidden justify-center md:flex"
      aria-hidden="true"
    >
      <div className="grid h-full w-full max-w-6xl grid-cols-4 px-10">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="border-r border-line/60 last:border-none" />
        ))}
      </div>
    </div>
  )
}
