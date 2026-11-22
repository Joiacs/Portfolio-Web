// Types for the vendored swarm-build engine (https://github.com/harnoorDev/swarm-build, MIT).
// Vendored from commit ab77869. Full API: skills/swarm-build/references/api.md in that repo.

export interface SwarmBuildOptions {
  /** `{ name: color }`. Keep the role names: planner, retriever, writer, stylist, eval, guardrail, red-team, renderer, analyst. */
  crew?: Record<string, string>
  key?: string
  once?: 'session' | 'always'
  speed?: number
  trace?: boolean
  you?: boolean
  rootMargin?: string
  force?: boolean
  sceneTimeout?: number
  /** LOCAL PATCH: window events that fast-forward a build 5x. Default: keydown, pointerdown, wheel, touchstart. */
  skipOn?: string[]
  /** LOCAL PATCH: time scale for every region after the first, multiplied with `speed`. Default 1. */
  laterSpeed?: number
  /** LOCAL PATCH: scales the wind-down (agents leave, next region may start) of regions after the first. Default 1. */
  laterTail?: number
  onRegionStart?: (region: Element) => void
  onRegionEnd?: (region: Element) => void
}

export type ScreenPoint = { x: number; y: number } | null

export interface SwarmAnchorOptions {
  at?: number
  by?: string
  hold?: number
  say?: string
  label?: string | false
  on?: Element | string
  glyph?: 'arrow' | 'cross' | 'ibeam' | 'pen' | 'ns' | 'ew'
  pin?: boolean
  doing?: string | (() => string)
}

export interface SwarmBuild {
  readonly version: string
  readonly active: boolean
  enabled(): boolean
  setEnabled(on: boolean): void
  start(): SwarmBuild
  skip(): void
  replay(): void
  ready(target: Element | string): SwarmBuild
  anchor(name: string, fn: (() => ScreenPoint) | null, opts?: SwarmAnchorOptions): SwarmBuild
}

export function swarmBuild(options?: SwarmBuildOptions): SwarmBuild
export function projector(
  camera: unknown,
  el: Element | (() => Element),
  opts?: { margin?: number },
): (target: unknown) => ScreenPoint

export default swarmBuild
