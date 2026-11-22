import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { nav } from '@/content'
import { ThemeToggle } from './ThemeToggle'
import { swarmActive } from '@/lib/swarm'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      // On a build visit the planner frames the nav instead of framer sliding it in.
      initial={swarmActive ? undefined : { y: -24, opacity: 0 }}
      animate={swarmActive ? undefined : { y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.05 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-bg/85 backdrop-blur-md border-b border-line' : 'border-b border-transparent'
      }`}
    >
      {/* The frame step sits here, not on the header: the header's className changes on scroll,
          and React rewriting it would drop the class swarm-build uses to mark it built. */}
      <nav
        data-swarm-step="frame"
        data-swarm-label="nav"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10"
      >
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-wide text-ink transition-colors hover:text-accent"
        >
          JOSEPH IACONO
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8 font-mono text-xs uppercase tracking-wider text-ink-dim">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded border border-line"
          >
            <span
              className={`h-px w-4 bg-ink transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-4 bg-ink transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-5 font-mono text-sm uppercase tracking-wider text-ink-dim">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className="hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.header>
  )
}
