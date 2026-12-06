// All site copy lives here. Edit freely — components read from this file only.

import broadbandScreenshot from './assets/broadbandportfolio.png'
import blazeScreenshot from './assets/blazeportfolio.png'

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
  /** A write-up to link as "Read the paper", e.g. a PDF in public/. */
  paperHref?: string
  period: string
  role: string
  description: string
  /** Tech chips. Names that match a key in techLogos.ts get that logo. */
  stack: string[]
  /** Real product screenshot, shown as-is. Takes priority over `visual`. */
  image?: string
  /** Which part of the screenshot stays in view when the card crops it. Default 'top'.
   *  'center' centres it on desktop and pins it left on phones, where the card crops the sides. */
  imagePosition?: 'top' | 'center'
  /** Generated placeholder visual, used when no screenshot is available. */
  visual?: ProjectVisual
}

export const projects: Project[] = [
  {
    id: 'broadband',
    index: '01',
    name: 'Canada Broadband',
    href: 'https://canada-broadband.vercel.app/en',
    hrefLabel: 'canada-broadband.vercel.app',
    period: 'May 2022 — May 2024',
    role: 'Software Developer · X-Lab',
    description:
      'Interactive Canada-wide broadband map built in React.js, filtering coverage by ISP, speed, and geographic layer. Python pipeline processing M-Lab speed-test data from BigQuery into PostgreSQL; geospatial layers served with GeoServer as GeoJSON; optimized spatial queries for fast large-scale rendering.',
    stack: ['React', 'Python', 'BigQuery', 'PostgreSQL', 'Supabase', 'QGIS', 'GeoJSON'],
    image: broadbandScreenshot,
  },
  {
    id: 'blaze',
    index: '02',
    name: 'Blaze Business Card',
    href: 'https://apps.apple.com/us/app/blaze-business-card/id6612034912',
    hrefLabel: 'App Store',
    period: 'Launched Aug 2024',
    role: 'Full-Stack Developer · Ideva',
    description:
      'Digital business card app for iPhone and iPad, live on the App Store. Users build custom scannable QR codes that carry their contact details, socials, website, and payment links; one scan adds everything to the other person’s contacts. Built in Swift with Firebase for authentication, real-time storage, and cross-device profile sync, plus in-app lead capture and a home-screen widget for instant sharing.',
    stack: ['Swift', 'SwiftUI', 'Supabase', 'Firebase', 'WidgetKit'],
    image: blazeScreenshot,
    imagePosition: 'center',
  },
  {
    id: 'covid',
    index: '03',
    name: 'COVID-19 Predictive Model',
    period: 'Dec 2021 — Jul 2022',
    role: 'Independent Research',
    description:
      'Epidemiological model built with differential equations and statistical analysis in Python; calibrated against case data from Spain, Italy, the US, UK, and France; prediction accuracy validated through reproduction-number analysis.',
    stack: ['Python', 'NumPy', 'SciPy', 'Differential Equations', 'Statistical Analysis'],
    visual: 'covid',
    paperHref: '/covid-19-sir-models.pdf',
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
  detail: 'CGPA 3.9 / 4',
}

export interface SocialLink {
  label: string
  href: string
}

export const footer = {
  email: 'josephiacono5@gmail.com',
  social: [
    { label: 'GitHub', href: 'https://github.com/Joiacs' },
  ] satisfies SocialLink[],
  builtWith: 'Built with React',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
