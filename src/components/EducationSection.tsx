import { EDUCATION_DATA } from '../data/portfolioContent'
import { SectionHeader } from './SectionHeader'

export function EducationSection() {
  const { beyondEngineering } = EDUCATION_DATA

  return (
    <section id="education" aria-label="Education" className="portfolio-section">
      <div className="portfolio-container">
        <SectionHeader label={EDUCATION_DATA.label} heading={EDUCATION_DATA.heading} />

        {/* Primary academic credentials card */}
        <div data-reveal className="portfolio-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#A0A0A0]">
                <span>{EDUCATION_DATA.period}</span>
                <span className="text-white/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#F5F5F5]">CGPA {EDUCATION_DATA.cgpa}</span>
              </div>

              <h3 className="mt-3 font-display text-3xl sm:text-4xl tracking-tight uppercase text-[#F5F5F5]">
                {EDUCATION_DATA.degree}
              </h3>

              <p className="mt-2 text-sm sm:text-base text-[#C8C8C8]">
                {EDUCATION_DATA.institution}
              </p>
            </div>

            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-white/[0.1] pt-6 lg:pt-0 lg:pl-8">
              <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                RELEVANT ACADEMIC AREAS
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {EDUCATION_DATA.coursework.map((area) => (
                  <li
                    key={area}
                    className="rounded-md border border-white/[0.1] bg-[#080808] px-3 py-1.5 text-xs text-[#D4D4D4]"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Integrated Beyond Engineering continuation subsection */}
        <div
          data-reveal
          className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-white/[0.12]"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6 sm:mb-8">
            <h3 className="font-display text-2xl sm:text-3xl tracking-tight uppercase text-[#F5F5F5]">
              {beyondEngineering.heading}
            </h3>
            <span className="font-mono-tech text-[10.5px] tracking-[0.18em] uppercase text-[#A0A0A0]">
              {beyondEngineering.subtitle}
            </span>
          </div>

          <div className="border-t border-white/[0.12]">
            {beyondEngineering.items.map((item) => (
              <div
                key={item.id}
                className="group border-b border-white/[0.12] py-5 sm:py-6 transition-colors duration-300 hover:bg-white/[0.02] px-2 sm:px-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-8 items-baseline">
                  <div className="md:col-span-5 flex items-baseline gap-4 sm:gap-5">
                    <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#A0A0A0] transition-colors group-hover:text-[#F5F5F5]">
                      {item.index}
                    </span>
                    <h4 className="font-display text-2xl sm:text-[1.75rem] tracking-tight uppercase text-[#F5F5F5] transition-transform duration-300 group-hover:translate-x-1">
                      {item.title}
                    </h4>
                  </div>

                  <p className="md:col-span-7 text-sm sm:text-[15px] leading-relaxed text-[#B8B8B8] pl-8 md:pl-0">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
