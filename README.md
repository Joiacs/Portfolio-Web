# Joseph Iacono — Portfolio

Personal portfolio site. React 18 + Vite + TypeScript, styled with
Tailwind CSS, animated with Framer Motion. Static output, no backend.

## Stack

- **React + TypeScript + Vite**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Framer Motion** for scroll reveals and the hero load-in sequence
- **Fontsource** for self-hosted fonts (Space Grotesk, Inter, JetBrains Mono)

## Editing content

All copy — hero text, project case studies, experience, skills,
education, and footer links — lives in a single typed file:

```
src/content.ts
```

Edit that file to update the site; no component code needs to change
for copy edits. GitHub/LinkedIn URLs in `footer.social` are placeholders
— fill in the real profile links there.

## Development

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
```

## Deployment

The project builds to a static `dist/` folder and needs no server
config — deploy directly to Vercel or Netlify by pointing either at
this repo (framework preset: Vite).

## Structure

```
src/
  content.ts            # all site copy, typed
  components/
    Hero.tsx, Nav.tsx, Work.tsx, Experience.tsx, Skills.tsx,
    Contact.tsx, Footer.tsx, ThemeToggle.tsx, GridLines.tsx,
    Reveal.tsx, SectionHeading.tsx, ProjectCard.tsx
    visuals/            # per-project generative SVG/CSS visuals
  hooks/
    useTheme.ts          # dark/light mode, persisted to localStorage
```

Dark mode is the default; the toggle in the nav switches to light and
remembers the choice. All motion respects `prefers-reduced-motion`.
