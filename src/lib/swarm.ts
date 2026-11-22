// The self-building page effect. The head snippet in index.html decides whether this visit
// builds (every load, unless reduced motion or a data saver is on) by adding `swarm-js` to <html>.
// Its stylesheet is imported in main.tsx, ahead of index.css, so the site's theme overrides win.
import { swarmBuild, type SwarmBuild } from './swarm-build/swarm-build.js'

/**
 * True when this visit builds. Components skip their own framer-motion entry animations
 * when it is set, so the crew and framer never animate the same element.
 */
export const swarmActive =
  typeof document !== 'undefined' && document.documentElement.classList.contains('swarm-js')

// No attack on this page, so the red-team and guardrail stay home.
const crew = {
  planner: '#4ee9f5',
  retriever: '#e7ff52',
  writer: '#ffb547',
  stylist: '#ff8fd8',
  eval: '#6aa8ff',
  analyst: '#ff7a45',
}

const options = {
  crew,
  // Build on every page load, not once per session.
  once: 'always' as const,
  // Only a click fast-forwards a build. Visitors are usually still scrolling (wheel, trackpad momentum,
  // touch swipes, arrow/space keys) when a lower section starts, and the upstream defaults treat all of
  // that as "skip", which made every section below the hero play at 5x. A section that scrolls out of
  // view still finishes at once.
  skipOn: ['click'],
  // Sections below the hero play a little slower than the hero.
  laterSpeed: 0.75,
  // Sections build one at a time, and each one's wind-down holds up the next. Below the hero, cut it to
  // 40% (about 0.75s instead of 1.9s) so sections follow each other closely as you scroll.
  laterTail: 0.4,
  // Start a section once its top is 25% up the screen (upstream: 20%), so most of it is visible.
  rootMargin: '0px 0px -25% 0px',
}

let swarm: SwarmBuild | null = null

/** Starts the build once; safe to call from effects that run twice in StrictMode. */
export function startSwarm() {
  swarm ??= swarmBuild(options).start()
}

/** Clears the once-per-session flag and reloads, so the page builds again. */
export function replaySwarm() {
  if (swarm) swarm.replay()
  else swarmBuild(options).replay()
}
