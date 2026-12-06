import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { Project } from '@/content'
import { Reveal } from './Reveal'
import { ProjectVisualPreview } from './visuals'
import { techLogos } from '@/techLogos'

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
                className={`h-full w-full object-cover ${project.imagePosition === 'center' ? 'object-left md:object-center' : 'object-top-left'}`}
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

              {(project.href || project.paperHref) && (
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {project.href && <CardLink href={project.href}>{project.hrefLabel}</CardLink>}
                  {project.paperHref && <CardLink href={project.paperHref}>Read the paper · PDF</CardLink>}
                </div>
              )}
            </div>

            <ul className="flex flex-wrap content-start gap-2 md:w-48 md:flex-col md:items-end">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className={`inline-flex items-center gap-1.5 rounded-full border border-line py-1 pr-2.5 font-mono text-[10px] uppercase tracking-wide text-ink-dim ${techLogos[tech] ? 'pl-1.5' : 'pl-2.5'}`}
                >
                  {techLogos[tech] && (
                    // Decorative: the chip's text already names the tech.
                    <img
                      src={techLogos[tech]}
                      alt=""
                      aria-hidden="true"
                      width={14}
                      height={14}
                      loading="lazy"
                      className="size-3.5 shrink-0 rounded-[3px] object-contain"
                    />
                  )}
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

function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="group/link inline-flex w-fit items-center gap-1.5 font-mono text-xs text-ink transition-colors hover:text-accent"
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      >
        ↗
      </span>
    </a>
  )
}
