export function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line/70 bg-bg-raised/80 px-3 py-2">
      <span className="truncate font-mono text-[9px] text-ink-faint md:text-[10px]">{url}</span>
      <span className="flex shrink-0 gap-1" aria-hidden="true">
        <span className="h-1 w-1 rounded-full bg-ink-faint/60" />
        <span className="h-1 w-1 rounded-full bg-ink-faint/60" />
        <span className="h-1 w-1 rounded-full bg-ink-faint/60" />
      </span>
    </div>
  )
}
