import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { hero, stats } from '@/content'
import { swarmActive } from '@/lib/swarm'

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.15 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 110, damping: 18, mass: 0.7 },
  },
}

export function Hero() {
  // On a build visit the swarm owns the entry animation, same as with reduced motion.
  const shouldReduceMotion = useReducedMotion() || swarmActive

  return (
    <section
      id="top"
      data-swarm
      className="relative flex flex-col justify-center overflow-hidden px-6 pt-28 pb-14 md:min-h-screen md:px-10 md:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-36 w-60 bg-ink/6 sm:top-28 md:right-10 md:h-64 md:w-104"
        style={{
          maskImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='240'%3E%3Ctext x='0' y='210' font-family='Space Grotesk, sans-serif' font-size='240' font-weight='500'%3EJI%3C/text%3E%3C/svg%3E\")",
          maskRepeat: 'no-repeat',
          maskSize: 'contain',
          WebkitMaskImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='240'%3E%3Ctext x='0' y='210' font-family='Space Grotesk, sans-serif' font-size='240' font-weight='500'%3EJI%3C/text%3E%3C/svg%3E\")",
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskSize: 'contain',
        }}
      />

      <motion.div
        variants={shouldReduceMotion ? undefined : container}
        initial={shouldReduceMotion ? undefined : 'hidden'}
        animate={shouldReduceMotion ? undefined : 'show'}
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <motion.p
          variants={shouldReduceMotion ? undefined : item}
          data-swarm-step="fetch"
          data-swarm-label="role"
          className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-dim"
        >
          <span data-swarm-origin className="h-1.5 w-1.5 rounded-full bg-accent" />
          {hero.role}
        </motion.p>

        <motion.h1
          variants={shouldReduceMotion ? undefined : item}
          data-swarm-step="type"
          data-swarm-label="name"
          className="font-display text-[clamp(2.75rem,9.5vw,8.5rem)] font-medium leading-[0.92] tracking-tight text-ink"
        >
          {hero.name}
        </motion.h1>

        <motion.p
          variants={shouldReduceMotion ? undefined : item}
          data-swarm-step="stream"
          data-swarm-label="tagline"
          className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-ink-dim md:text-xl"
        >
          {hero.tagline}
        </motion.p>

        <motion.div
          variants={shouldReduceMotion ? undefined : item}
          data-swarm-step="frame"
          data-swarm-label="actions"
          className="mt-10 flex w-fit flex-wrap items-center gap-4"
        >
          <a
            href={hero.ctaPrimary.href}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3 font-mono text-sm font-medium text-accent-ink transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            {hero.ctaPrimary.label}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
          <a
            href={hero.ctaSecondary.href}
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-mono text-sm font-medium text-ink transition-colors duration-300 hover:border-line-strong hover:text-accent"
          >
            {hero.ctaSecondary.label}
          </a>
        </motion.div>

        <motion.p
          variants={shouldReduceMotion ? undefined : item}
          data-swarm-step="fetch"
          data-swarm-label="email"
          className="mt-6 font-mono text-xs text-ink-faint"
        >
          {hero.email}
        </motion.p>

        <motion.dl
          variants={shouldReduceMotion ? undefined : item}
          data-swarm-step="frame"
          data-swarm-label="stats"
          className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-faint sm:text-xs">
                {stat.label}
              </dt>
              <dd
                data-swarm-step="count"
                data-swarm-label={stat.label.toLowerCase()}
                className="font-display text-2xl tracking-tight text-ink tabular-nums sm:text-3xl"
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>

        {/* Shown only after a build, by the swarm itself. Absolute, so it appearing never shifts the hero. */}
        <p
          data-swarm-credit
          hidden
          className="absolute left-0 top-full mt-6 font-mono text-[11px] text-ink-faint"
        >
          Built by {'{agents}'} agents while you watched.
        </p>
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? undefined : { opacity: 0 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="h-8 w-px bg-ink-faint"
        />
      </motion.div>
    </section>
  )
}
