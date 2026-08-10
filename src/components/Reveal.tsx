import { motion, useReducedMotion, type Transition } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'span' | 'li'
  y?: number
}

const springTransition: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 20,
  mass: 0.6,
}

export function Reveal({ children, delay = 0, className, as = 'div', y = 24 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motion[as]

  if (shouldReduceMotion) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ ...springTransition, delay }}
    >
      {children}
    </MotionTag>
  )
}
