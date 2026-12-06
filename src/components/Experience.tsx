import { experience } from '@/content'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function Experience() {
  return (
    <section id="experience" data-swarm className="relative z-10 px-6 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" title="Experience" />

        <div className="border-t border-line">
          {experience.map((item, i) => (
            <Reveal key={item.company} delay={i * 0.06}>
              <div className="grid grid-cols-1 gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-6 md:py-8">
                <span className="font-mono text-xs text-ink-faint md:col-span-3">
                  {item.period}
                </span>

                <div className="md:col-span-9">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-xl tracking-tight text-ink md:text-2xl">
                      {item.company}
                    </h3>
                    {item.location && (
                      <span className="font-mono text-xs text-ink-faint">{item.location}</span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wide text-accent">
                    {item.role}
                  </p>

                  {item.details && (
                    <ul
                      data-swarm-step="check"
                      data-swarm-label={item.company.split(' ')[0].toLowerCase()}
                      className="mt-3 space-y-1.5"
                    >
                      {item.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex gap-2 text-sm leading-relaxed text-ink-dim md:text-[15px]"
                        >
                          <span aria-hidden="true" className="text-ink-faint">
                            —
                          </span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
