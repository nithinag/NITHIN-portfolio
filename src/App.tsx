import { useCallback, useEffect, useRef } from 'react'
import { createSectionReveals } from './animations/sectionReveals'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { EducationSection } from './components/EducationSection'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { IntroSection, type IntroHandle } from './components/IntroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { useReducedMotion } from './hooks/useReducedMotion'
import { scrollToSection } from './utils/scroll'

export function App() {
  const introRef = useRef<IntroHandle | null>(null)
  const sectionsRootRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const handleBeforeNavigate = useCallback(() => {
    introRef.current?.unlockImmediately()
  }, [])

  useEffect(() => {
    const container = sectionsRootRef.current
    if (!container) return
    return createSectionReveals(container, prefersReducedMotion)
  }, [prefersReducedMotion])

  // Align deep-linked URLs (e.g. /#about) cleanly below the fixed header on load
  useEffect(() => {
    const hash = window.location.hash
    if (hash && hash !== '#intro') {
      const targetId = hash.slice(1)
      window.requestAnimationFrame(() => {
        scrollToSection(targetId, true)
      })
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5]">
      <Header onBeforeNavigate={handleBeforeNavigate} />

      <main>
        {/* Locked 3-state cinematic intro: ENGINEER -> INNOVATOR -> FUTUREPRENEUR */}
        <IntroSection controllerRef={introRef} />

        {/* Continuous editorial portfolio sections */}
        <div ref={sectionsRootRef}>
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
