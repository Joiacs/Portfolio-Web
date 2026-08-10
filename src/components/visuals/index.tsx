import type { ComponentType } from 'react'
import type { ProjectVisual } from '@/content'
import { CovidVisual } from './CovidVisual'

const visualMap: Record<ProjectVisual, ComponentType> = {
  covid: CovidVisual,
}

export function ProjectVisualPreview({ visual }: { visual: ProjectVisual }) {
  const Visual = visualMap[visual]
  return <Visual />
}
