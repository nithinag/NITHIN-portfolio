import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioContent'
import { SectionHeader } from './SectionHeader'

function ProjectSchematic({ type, title }: { type: ProjectItem['schematicType']; title: string }) {
  switch (type) {
    case 'farmstats':
      return (
        <svg
          viewBox="0 0 360 220"
          fill="none"
          role="img"
          aria-label={`${title} offline-first mobile architecture diagram`}
          className="w-full h-full"
        >
          <rect x="24" y="28" width="110" height="164" rx="10" stroke="white" strokeOpacity="0.24" />
          <line x1="24" y1="54" x2="134" y2="54" stroke="white" strokeOpacity="0.14" />
          <circle cx="79" cy="41" r="2.5" fill="white" fillOpacity="0.45" />
          <rect x="38" y="70" width="82" height="22" rx="4" stroke="white" strokeOpacity="0.32" />
          <rect x="38" y="102" width="82" height="22" rx="4" stroke="white" strokeOpacity="0.2" />
          <rect x="38" y="134" width="82" height="40" rx="4" stroke="white" strokeOpacity="0.2" />
          <path d="M134 110H194" stroke="white" strokeOpacity="0.35" strokeDasharray="3 3" />
          <rect x="194" y="46" width="142" height="48" rx="6" stroke="white" strokeOpacity="0.3" />
          <rect x="194" y="126" width="142" height="48" rx="6" stroke="white" strokeOpacity="0.22" />
          <path d="M265 94V126" stroke="white" strokeOpacity="0.3" />
          <text x="46" y="85" fill="#F5F5F5" fontSize="9" fontFamily="JetBrains Mono, monospace">
            BATCHES
          </text>
          <text x="46" y="117" fill="#A0A0A0" fontSize="9" fontFamily="JetBrains Mono, monospace">
            EXPENSES
          </text>
          <text x="46" y="158" fill="#A0A0A0" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ANALYTICS
          </text>
          <text x="212" y="74" fill="#F5F5F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            SQLITE OFFLINE DB
          </text>
          <text x="212" y="154" fill="#A0A0A0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            RIVERPOD STATE
          </text>
        </svg>
      )

    case 'aerial-gcp':
      return (
        <svg
          viewBox="0 0 360 220"
          fill="none"
          role="img"
          aria-label={`${title} coarse-to-fine pose estimation pipeline diagram`}
          className="w-full h-full"
        >
          <rect x="20" y="30" width="144" height="160" rx="6" stroke="white" strokeOpacity="0.22" />
          <line x1="20" y1="110" x2="164" y2="110" stroke="white" strokeOpacity="0.08" />
          <line x1="92" y1="30" x2="92" y2="190" stroke="white" strokeOpacity="0.08" />
          <circle cx="92" cy="110" r="36" stroke="white" strokeOpacity="0.28" strokeDasharray="3 3" />
          <circle cx="92" cy="110" r="16" stroke="white" strokeOpacity="0.65" />
          <circle cx="92" cy="110" r="3.5" fill="#F5F5F5" />
          <path d="M164 80H202" stroke="white" strokeOpacity="0.35" />
          <path d="M164 140H202" stroke="white" strokeOpacity="0.35" />
          <rect x="202" y="54" width="138" height="48" rx="6" stroke="white" strokeOpacity="0.32" />
          <rect x="202" y="120" width="138" height="48" rx="6" stroke="white" strokeOpacity="0.24" />
          <text x="215" y="75" fill="#F5F5F5" fontSize="9" fontFamily="JetBrains Mono, monospace">
            RESNET-34 U-NET
          </text>
          <text x="215" y="90" fill="#A0A0A0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            90.86% PCK@10PX
          </text>
          <text x="215" y="141" fill="#F5F5F5" fontSize="9" fontFamily="JetBrains Mono, monospace">
            CLASSIFICATION
          </text>
          <text x="215" y="156" fill="#A0A0A0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            0.6082 MACRO F1
          </text>
        </svg>
      )

    case 'sdlc-agents':
      return (
        <svg
          viewBox="0 0 360 220"
          fill="none"
          role="img"
          aria-label={`${title} multi-agent orchestration diagram`}
          className="w-full h-full"
        >
          <rect x="116" y="24" width="128" height="36" rx="6" stroke="white" strokeOpacity="0.45" />
          <text x="135" y="46" fill="#F5F5F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            MANAGER AGENT
          </text>
          <path d="M180 60V88M80 88H280M80 88V104M180 88V104M280 88V104" stroke="white" strokeOpacity="0.28" />
          <rect x="30" y="104" width="100" height="36" rx="6" stroke="white" strokeOpacity="0.24" />
          <rect x="135" y="104" width="90" height="36" rx="6" stroke="white" strokeOpacity="0.24" />
          <rect x="230" y="104" width="100" height="36" rx="6" stroke="white" strokeOpacity="0.24" />
          <text x="44" y="126" fill="#D4D4D4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            REQ. AGENT
          </text>
          <text x="148" y="126" fill="#D4D4D4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            PLANNER
          </text>
          <text x="242" y="126" fill="#D4D4D4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            ARCH. DOCS
          </text>
          <path d="M80 140V158M180 140V158M280 140V158M80 158H280M180 158V170" stroke="white" strokeOpacity="0.28" />
          <rect x="96" y="170" width="168" height="30" rx="6" stroke="white" strokeOpacity="0.38" />
          <text x="118" y="189" fill="#F5F5F5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            VALIDATION &amp; OUTPUT
          </text>
        </svg>
      )

    case 'rag-chat':
      return (
        <svg
          viewBox="0 0 360 220"
          fill="none"
          role="img"
          aria-label={`${title} RAG ingestion and semantic retrieval diagram`}
          className="w-full h-full"
        >
          <rect x="24" y="42" width="84" height="44" rx="6" stroke="white" strokeOpacity="0.28" />
          <text x="40" y="68" fill="#F5F5F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            PDF DOCS
          </text>
          <path d="M108 64H138" stroke="white" strokeOpacity="0.3" />
          <rect x="138" y="42" width="90" height="44" rx="6" stroke="white" strokeOpacity="0.28" />
          <text x="150" y="68" fill="#D4D4D4" fontSize="9" fontFamily="JetBrains Mono, monospace">
            EMBEDDINGS
          </text>
          <path d="M228 64H256" stroke="white" strokeOpacity="0.3" />
          <rect x="256" y="42" width="80" height="44" rx="6" stroke="white" strokeOpacity="0.35" />
          <text x="268" y="68" fill="#F5F5F5" fontSize="9" fontFamily="JetBrains Mono, monospace">
            DEEPLAKE
          </text>
          <path d="M296 86V134H242" stroke="white" strokeOpacity="0.3" />
          <rect x="118" y="134" width="124" height="46" rx="6" stroke="white" strokeOpacity="0.42" />
          <text x="134" y="156" fill="#F5F5F5" fontSize="9" fontFamily="JetBrains Mono, monospace">
            AZURE OPENAI
          </text>
          <text x="134" y="170" fill="#A0A0A0" fontSize="8" fontFamily="JetBrains Mono, monospace">
            CONTEXTUAL QA
          </text>
          <path d="M118 157H84" stroke="white" strokeOpacity="0.3" />
          <rect x="24" y="134" width="60" height="46" rx="6" stroke="white" strokeOpacity="0.24" />
          <text x="36" y="161" fill="#D4D4D4" fontSize="9" fontFamily="JetBrains Mono, monospace">
            CHAT
          </text>
        </svg>
      )
  }
}

export function ProjectsSection() {
  return (
    <section id="work" aria-label="Selected Projects" className="portfolio-section">
      <div className="portfolio-container">
        <SectionHeader
          label={PROJECTS_DATA.label}
          heading={PROJECTS_DATA.heading}
          description="Applied engineering across offline-first mobile systems, computer vision inference pipelines, and multi-agent AI applications."
        />

        <div className="space-y-6 sm:space-y-8">
          {PROJECTS_DATA.items.map((project) => (
            <article
              key={project.id}
              data-reveal
              className="group portfolio-card transition-colors duration-300 hover:border-white/[0.24] hover:bg-[#121212]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Project details */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                      <span className="text-[#F5F5F5]">{project.index}</span>
                      <span className="h-px w-6 bg-white/20" aria-hidden="true" />
                      <span>{project.subtitle}</span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[0.96] tracking-[-0.01em] uppercase text-[#F5F5F5]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-[1.75] text-[#D4D4D4]">
                      {project.description}
                    </p>

                    <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#A0A0A0]">
                      {project.positioning}
                    </p>
                  </div>

                  {/* Key outcomes / metrics */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-white/[0.18] bg-[#181818] px-3 py-1 font-mono-tech text-[10.5px] tracking-[0.08em] uppercase text-[#F5F5F5]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  {/* Technical highlights / capabilities */}
                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                      TECHNICAL HIGHLIGHTS
                    </p>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      {project.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#C8C8C8]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/50"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology stack & verified links */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-white/[0.1] bg-[#080808] px-2.5 py-1 font-mono-tech text-[10.5px] tracking-[0.08em] uppercase text-[#A0A0A0]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {(project.githubUrl || project.liveUrl) && (
                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#F5F5F5] hover:underline"
                          >
                            <span>GITHUB</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#F5F5F5] hover:underline"
                          >
                            <span>LIVE</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Visual frame (Screenshot if supplied, else bespoke monochrome schematic) */}
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#080808]">
                    <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A0A0A0]">
                        {project.screenshotSrc ? 'PRODUCT PREVIEW' : 'SYSTEM ARCHITECTURE'}
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-white/35">
                        {project.index}
                      </span>
                    </div>

                    <div className="aspect-[16/10] w-full flex items-center justify-center p-4 transition-transform duration-500 group-hover:scale-[1.015]">
                      {project.screenshotSrc ? (
                        <img
                          src={project.screenshotSrc}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover rounded-lg"
                        />
                      ) : (
                        <ProjectSchematic type={project.schematicType} title={project.title} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
