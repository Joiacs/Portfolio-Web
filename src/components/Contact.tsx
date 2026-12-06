import { hero } from '@/content'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section id="contact" data-swarm className="relative z-10 px-6 py-14 md:px-10 md:pt-16 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p
            data-swarm-step="fetch"
            data-swarm-label="kicker"
            className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint"
          >
            04 — Get in touch
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2
            data-swarm-step="type"
            data-swarm-label="h2"
            className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl"
          >
            Let&rsquo;s build something <em className="not-italic text-accent">worth shipping</em>.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <a
            data-swarm-step="frame"
            data-swarm-label="email"
            href={`mailto:${hero.email}`}
            className="group mt-10 inline-flex items-baseline gap-3 font-display text-2xl tracking-tight text-ink transition-colors hover:text-accent sm:text-3xl md:text-4xl"
          >
            {hero.email}
            <span
              aria-hidden="true"
              className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:text-xl"
            >
              ↗
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
