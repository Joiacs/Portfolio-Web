import { useEffect } from 'react'
import { GridLines } from '@/components/GridLines'
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { Work } from '@/components/Work'
import { Experience } from '@/components/Experience'
import { Skills } from '@/components/Skills'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { startSwarm } from '@/lib/swarm'

function App() {
  // Every section is in the DOM after the first commit, so the crew can start.
  useEffect(() => {
    startSwarm()
  }, [])

  return (
    <>
      <GridLines />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
