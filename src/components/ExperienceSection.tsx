import { useState } from 'react'
import { EXPERIENCE_DATA } from '../data/portfolioContent'
import { SectionHeader } from './SectionHeader'

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    tectra: true,
    '1ly-minerals': true,
  })

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="experience" aria-label="Experience" className="portfolio-section">
      <div className="portfolio-container">
        <SectionHeader label={EXPERIENCE_DATA.label} heading={EXPERIENCE_DATA.heading} />

        <div className="relative border-t border-white/[0.12]">
          {EXPERIENCE_DATA.items.map((item) => {
            const isExpanded = Boolean(expandedIds[item.id])

            return (
              <article
                key={item.id}
                data-reveal
                className="group border-b border-white/[0.12] py-8 sm:py-12 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                  {/* Left: Company identity, timeline dates, location */}
                  <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#A0A0A0]">
                        <span>{item.index}</span>
                        <span className="h-px w-5 bg-white/20" aria-hidden="true" />
                        <span>{item.period}</span>
                      </div>

                      {/* Text-based company identity */}
                      <h3 className="mt-3 font-display text-3xl sm:text-4xl tracking-tight uppercase text-[#F5F5F5]">
                        {item.company}
                      </h3>

                      <p className="mt-1.5 font-mono-tech text-xs tracking-[0.1em] uppercase text-[#A0A0A0]">
                        {item.location}
                      </p>
                    </div>

                    {item.website && (
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.14] bg-[#151515]/70 px-3.5 py-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#F5F5F5] hover:border-white/30 hover:bg-[#1E1E1E] transition-colors"
                      >
                        <span>1lyminerals.com</span>
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path
                            d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    )}
                  </div>

                  {/* Right: Role, impact metrics, and expandable contributions */}
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h4 className="text-xl sm:text-2xl font-medium tracking-tight text-[#F5F5F5]">
                          {item.role}
                        </h4>

                        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Key outcomes">
                          {item.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="rounded-full border border-white/[0.12] bg-[#151515] px-3 py-1 font-mono-tech text-[10.5px] tracking-[0.08em] uppercase text-[#D4D4D4]"
                            >
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`exp-details-${item.id}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-3.5 py-1.5 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#A0A0A0] hover:text-[#F5F5F5] hover:border-white/25 transition-colors"
                      >
                        <span>{isExpanded ? 'HIDE DETAILS' : 'CONTRIBUTIONS'}</span>
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        >
                          <path
                            d="M2.5 4.5L6 8L9.5 4.5"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>

                    {isExpanded && (
                      <ul
                        id={`exp-details-${item.id}`}
                        className="mt-6 space-y-3.5 border-l border-white/[0.14] pl-5 sm:pl-6"
                      >
                        {item.contributions.map((point) => (
                          <li
                            key={point}
                            className="relative text-sm sm:text-[15px] leading-[1.7] text-[#C8C8C8]"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -left-[23.5px] sm:-left-[27.5px] top-[10px] h-1.5 w-1.5 rounded-full bg-[#F5F5F5]/70"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
