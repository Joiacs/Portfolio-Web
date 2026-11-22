import { skills, education } from '@/content'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

function SkillRow({ label, items, delay }: { label: string; items: string[]; delay: number }) {
  return (
    <Reveal delay={delay} step="frame" label={label.split(' ')[0].toLowerCase()}>
      <div className="grid grid-cols-1 gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-6 md:py-8">
        <span className="font-mono text-xs uppercase tracking-wide text-ink-faint md:col-span-3">
          {label}
        </span>
        <div className="flex flex-wrap gap-x-2 gap-y-2 md:col-span-9">
          {items.map((skill, i) => (
            <span key={skill} className="flex items-center font-sans text-ink-dim">
              <span className="transition-colors hover:text-ink">{skill}</span>
              {i < items.length - 1 && (
                <span aria-hidden="true" className="ml-2 text-ink-faint">
                  /
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export function Skills() {
  return (
    <section id="skills" data-swarm className="relative z-10 px-6 py-12 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" title="Skills" />

        <div className="border-t border-line">
          <SkillRow label="Languages & Frameworks" items={skills.languagesAndFrameworks} delay={0} />
          <SkillRow label="Areas" items={skills.areas} delay={0.06} />

          <Reveal delay={0.12} step="frame" label="education">
            <div className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-6 md:py-8">
              <span className="font-mono text-xs uppercase tracking-wide text-ink-faint md:col-span-3">
                Education
              </span>
              <p className="font-sans text-ink-dim md:col-span-9">
                {education.degree}, {education.school}{' '}
                <span className="font-mono text-xs text-ink-faint">· {education.detail}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
