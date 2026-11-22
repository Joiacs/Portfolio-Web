// All site copy lives here. Edit freely — components read from this file only.

import parlayersScreenshot from './assets/parlayersportfolio.png'
import broadbandScreenshot from './assets/broadbandportfolio.png'

export interface HeroContent {
  name: string
  role: string
  tagline: string
  email: string
  ctaPrimary: { label: string; href: string }
  ctaSecondary: { label: string; href: string }
}

export const hero: HeroContent = {
  name: 'Joseph Iacono',
  role: 'Full-Stack Developer',
  tagline:
    'I build data-heavy products end-to-end — from Python pipelines to polished frontends.',
  email: 'josephiacono5@gmail.com',
  ctaPrimary: { label: 'View work', href: '#work' },
  ctaSecondary: { label: 'Get in touch', href: '#contact' },
}

/** When I started working professionally (Ideva / X-Lab, May 2022). Drives the years-of-experience stat. */
const CAREER_START = new Date(2022, 4, 1) // months are 0-based: 4 = May

/** Whole years since CAREER_START, worked out in the visitor's browser, so it ticks up each May on its own. */
function yearsSince(start: Date, now = new Date()) {
  const years = now.getFullYear() - start.getFullYear()
  const beforeAnniversary =
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())
  return beforeAnniversary ? years - 1 : years
}

/** Headline numbers under the hero. The swarm counts these up on a build visit. */
export const stats = [
  { value: `${yearsSince(CAREER_START)}+`, label: 'Years experience' },
  { value: '1,000+', label: 'Active users' },
]

export type ProjectVisual = 'covid'

export interface Project {
  id: string
  index: string
  name: string
  href?: string
  hrefLabel?: string
  period: string
  role: string
  description: string
  stack: string[]
  /** Real product screenshot, shown as-is. Takes priority over `visual`. */
  image?: string
  /** Generated placeholder visual, used when no screenshot is available. */
  visual?: ProjectVisual
}

export const projects: Project[] = [
  {
    id: 'parlayers',
    index: '01',
    name: 'Parlayers Fantasy Sports',
    href: 'https://parlayersfs.com',
    hrefLabel: 'parlayersfs.com',
    period: 'Jul 2025 — Present',
    role: 'Full-Stack Developer',
    description:
      'Real-time sports analytics platform surfacing +EV plays and arbitrage opportunities across 80+ sportsbooks for 1,000+ active users. Built the Svelte + TypeScript + Vite frontend with Tailwind, Python backend services ingesting and normalizing live odds data, and a Supabase (PostgreSQL) data layer handling auth, subscriptions, and real-time updates.',
    stack: ['Svelte', 'TypeScript', 'Vite', 'Tailwind', 'Python', 'Supabase', 'PostgreSQL'],
    image: parlayersScreenshot,
  },
  {
    id: 'broadband',
    index: '02',
    name: 'Broadband Map',
    href: 'https://broadbandmapping.com',
    hrefLabel: 'broadbandmapping.com',
    period: 'May 2022 — May 2024',
    role: 'Software Developer · X-Lab',
    description:
      'Interactive nationwide broadband map built in React.js, filtering coverage by ISP, speed, and geographic layer. Python pipeline processing M-Lab speed-test data from BigQuery into PostgreSQL; geospatial layers served with GeoServer as GeoJSON; optimized spatial queries for fast large-scale rendering.',
    stack: ['React', 'Python', 'BigQuery', 'PostgreSQL', 'GeoServer', 'GeoJSON'],
    image: broadbandScreenshot,
  },
  {
    id: 'covid',
    index: '03',
    name: 'COVID-19 Predictive Model',
    period: 'Dec 2020 — Jul 2021',
    role: 'Independent Research',
    description:
      'Epidemiological model built with differential equations and statistical analysis in Python; calibrated against case data from Spain, Italy, the US, UK, and France; 95% prediction accuracy validated through reproduction-number analysis.',
    stack: ['Python', 'NumPy', 'SciPy', 'Differential Equations', 'Statistical Analysis'],
    visual: 'covid',
  },
]

export interface ExperienceItem {
  company: string
  location?: string
  role: string
  period: string
  details?: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'Parlayers Fantasy Sports Inc',
    role: 'Full-Stack Developer',
    period: 'Jul 2025 — Present',
    details: [
      'Built a real-time sports analytics platform covering 80+ sportsbooks (Svelte, TypeScript, Vite)',
      'Developed Python backend services on AWS to normalize and compare live sportsbook data',
      'Designed the PostgreSQL data layer for auth, subscriptions, and real-time updates for 1,000+ users',
      'Built a responsive Tailwind UI with odds comparison tables and calculators',
      'Developed a SwiftUI iOS app on the Parlayers API with push notifications and Supabase auth',
    ],
  },
  {
    company: 'Ideva Inc',
    location: 'Laval, CA',
    role: 'Full-Stack Developer',
    period: 'May 2022 — Present',
    details: [
      'Launched a Swift iOS networking app for instant contact sharing via custom QR codes',
      'Integrated Firebase for auth, real-time storage, and cross-device profile sync',
      'Built a logistics company website with a lead-capture quote system',
      'Delivered client web and mobile apps end-to-end, from requirements to deployment',
    ],
  },
  {
    company: 'X-Lab',
    role: 'Software Developer',
    period: 'May 2022 — May 2024',
    details: [
      'Engineered an interactive Canada-wide broadband map in React, filtering by ISP, speed, and region',
      'Built a Python pipeline moving M-Lab speed-test data from BigQuery into PostgreSQL',
      'Published geospatial layers with GeoServer, serving GeoJSON for coverage overlays',
      'Optimized PostgreSQL spatial queries to keep large-scale map rendering fast',
    ],
  },
]

export const skills = {
  languagesAndFrameworks: [
    'Python',
    'TypeScript',
    'JavaScript',
    'React',
    'Svelte',
    'Swift',
    'C++',
    'Go',
    'Node.js',
    'Tailwind',
    'HTML/CSS',
    'MySQL',
  ],
  areas: [
    'Full-Stack Web Development',
    'REST API Design',
    'Relational Database Design',
    'Data Pipelines & ETL',
    'Geospatial Data & Mapping',
  ],
}

export const education = {
  degree: 'B.Eng. Mechanical Engineering',
  school: 'McGill University',
  detail: 'CGPA 3.87/4.0',
}

export interface SocialLink {
  label: string
  href: string
}

export const footer = {
  email: 'josephiacono5@gmail.com',
  social: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ] satisfies SocialLink[],
  builtWith: 'Built with React',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
