import { footer } from '@/content'
import { replaySwarm } from '@/lib/swarm'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-6 py-8 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 font-mono text-xs text-ink-faint sm:flex-row">
        <a href={`mailto:${footer.email}`} className="transition-colors hover:text-ink">
          {footer.email}
        </a>

        <div className="flex items-center gap-6">
          {footer.social.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p>
          {footer.builtWith}
          {/* Rebuilds the page with the agent crew; pointless with reduced motion, so hidden there. */}
          <span className="motion-reduce:hidden">
            {' · '}
            <button
              type="button"
              onClick={replaySwarm}
              className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
            >
              Watch it build
            </button>
          </span>
        </p>
      </div>
    </footer>
  )
}
