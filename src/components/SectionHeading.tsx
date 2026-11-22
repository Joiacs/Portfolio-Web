import { Reveal } from './Reveal'

interface SectionHeadingProps {
  index: string
  title: string
  description?: string
}

export function SectionHeading({ index, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8 md:mb-16">
      <Reveal>
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm text-accent">{index}</span>
          <h2
            data-swarm-step="type"
            data-swarm-label="h2"
            className="font-display text-4xl md:text-5xl tracking-tight text-ink"
          >
            {title}
          </h2>
        </div>
      </Reveal>
      {description && (
        <Reveal delay={0.08}>
          <p
            data-swarm-step="stream"
            data-swarm-label="intro"
            className="mt-4 max-w-xl text-ink-dim font-sans md:ml-11"
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
