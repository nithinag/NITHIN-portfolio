import { SKILLS_DATA } from '../data/portfolioContent'
import { SectionHeader } from './SectionHeader'
import { SkillCategory } from './SkillCategory'

export function SkillsSection() {
  return (
    <section id="skills" aria-label="Technical Capabilities" className="portfolio-section">
      <div className="portfolio-container">
        <SectionHeader
          label={SKILLS_DATA.label}
          heading={SKILLS_DATA.heading}
          description={SKILLS_DATA.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {SKILLS_DATA.categories.map((category) => (
            <SkillCategory key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
