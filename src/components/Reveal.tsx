import { motion, useReducedMotion, type Transition } from 'framer-motion'
import type { ReactNode } from 'react'
import { swarmActive } from '@/lib/swarm'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'span' | 'li'
  y?: number
  /** swarm-build step(s) for this element, e.g. "frame". Inert on visits that don't build. */
  step?: string
  /** Name the swarm trace uses for this element. */
  label?: string
}

const springTransition: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 20,
  mass: 0.6,
}

export function Reveal({ children, delay = 0, className, as = 'div', y = 24, step, label }: RevealProps) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motion[as]
  const swarmProps = { 'data-swarm-step': step, 'data-swarm-label': label }

  // The swarm builds the page on this visit, so it owns the entry animation.
  if (shouldReduceMotion || swarmActive) {
    const Tag = as
    return (
      <Tag className={className} {...swarmProps}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ ...springTransition, delay }}
      {...swarmProps}
    >
      {children}
    </MotionTag>
  )
}
