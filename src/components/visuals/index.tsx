import type { ComponentType } from 'react'
import type { ProjectVisual } from '@/content'
import { ParlayersVisual } from './ParlayersVisual'
import { BroadbandVisual } from './BroadbandVisual'
import { CovidVisual } from './CovidVisual'

const visualMap: Record<ProjectVisual, ComponentType> = {
  parlayers: ParlayersVisual,
  broadband: BroadbandVisual,
  covid: CovidVisual,
}

export function ProjectVisualPreview({ visual }: { visual: ProjectVisual }) {
  const Visual = visualMap[visual]
  return <Visual />
}
