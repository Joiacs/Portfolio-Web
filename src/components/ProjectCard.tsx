import { motion } from 'framer-motion'
import type { Project } from '@/content'
import { Reveal } from './Reveal'
import { ProjectVisualPreview } from './visuals'

export function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    // Its own swarm region, so the card builds when it scrolls into view rather than with the section heading.
    <div data-swarm>
      <Reveal delay={delay} className="group" step="frame" label={`card.${project.id}`}>
        <motion.article
          whileHover="hover"
          initial="rest"
          animate="rest"
          className="overflow-hidden rounded-2xl border border-line bg-bg-raised"
        >
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.03 } }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="relative aspect-video overflow-hidden border-b border-line bg-bg md:aspect-21/8"
          >
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.name} interface screenshot`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <ProjectVisualPreview visual={project.visual!} />
            )}
          </motion.div>

          <div className="flex flex-col gap-6 p-7 md:flex-row md:justify-between md:p-9">
            <div className="md:max-w-lg">
              <div className="mb-4 flex items-baseline gap-4">
                <span className="font-mono text-xs text-accent">{project.index}</span>
                <span className="font-mono text-xs text-ink-faint">{project.period}</span>
              </div>

              <h3 className="font-display text-2xl tracking-tight text-ink md:text-3xl">
                {project.name}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wide text-ink-faint">
                {project.role}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-ink-dim md:text-[15px]">
                {project.description}
              </p>

              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group/link mt-5 inline-flex w-fit items-center gap-1.5 font-mono text-xs text-ink transition-colors hover:text-accent"
                >
                  {project.hrefLabel}
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </a>
              )}
            </div>

            <ul className="flex flex-wrap content-start gap-2 md:w-48 md:flex-col md:items-end">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-dim"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      </Reveal>
    </div>
  )
}
