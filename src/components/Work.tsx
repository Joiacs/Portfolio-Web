import { projects } from '@/content'
import { SectionHeading } from './SectionHeading'
import { ProjectCard } from './ProjectCard'

export function Work() {
  return (
    <section id="work" data-swarm className="relative z-10 px-6 py-12 md:px-10 md:pt-32 md:pb-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          title="Selected work"
          description="A handful of products I've taken from a blank repo to real users — spanning realtime data platforms, geospatial pipelines, and applied research."
        />

        <div className="flex flex-col gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </section>
  )
}
