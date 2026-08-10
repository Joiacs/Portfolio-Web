import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { hero } from '@/content'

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
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-28 pb-20 md:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-[9rem] w-[15rem] bg-ink/[0.06] sm:top-28 md:right-10 md:h-[16rem] md:w-[26rem]"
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
          className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-dim"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {hero.role}
        </motion.p>

        <motion.h1
          variants={shouldReduceMotion ? undefined : item}
          className="font-display text-[clamp(2.75rem,9.5vw,8.5rem)] font-medium leading-[0.92] tracking-tight text-ink"
        >
          {hero.name}
        </motion.h1>

        <motion.p
          variants={shouldReduceMotion ? undefined : item}
          className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-ink-dim md:text-xl"
        >
          {hero.tagline}
        </motion.p>

        <motion.div
          variants={shouldReduceMotion ? undefined : item}
          className="mt-10 flex flex-wrap items-center gap-4"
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
          className="mt-6 font-mono text-xs text-ink-faint"
        >
          {hero.email}
        </motion.p>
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
