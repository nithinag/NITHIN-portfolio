import { useState } from 'react'
import { CONTACT_DATA } from '../data/portfolioContent'
import { SectionHeader } from './SectionHeader'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" aria-label="Let's Connect" className="portfolio-section">
      <div className="portfolio-container">
        <SectionHeader label={CONTACT_DATA.label} compact />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div data-reveal className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.35rem,5vw,4.5rem)] leading-[0.96] tracking-[-0.015em] uppercase text-[#F5F5F5]">
              {CONTACT_DATA.heading}
            </h2>

            <p className="mt-5 max-w-[54ch] text-sm sm:text-base leading-[1.75] text-[#B8B8B8]">
              {CONTACT_DATA.description}
            </p>
          </div>

          <div data-reveal className="lg:col-span-5 portfolio-card">
            <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
              DIRECT CHANNELS
            </p>

            <div className="mt-5 space-y-4">
              {/* Email row with mailto + copy */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#A0A0A0]">
                    EMAIL
                  </span>
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="mt-1 inline-block text-sm sm:text-base font-medium text-[#F5F5F5] hover:underline"
                  >
                    {CONTACT_DATA.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="rounded-full border border-white/[0.14] bg-[#151515] px-3 py-1 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#D4D4D4] hover:border-white/30 hover:text-[#F5F5F5] transition-colors"
                >
                  {copied ? 'COPIED' : 'COPY'}
                </button>
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#A0A0A0]">
                    GITHUB
                  </span>
                  <a
                    href={CONTACT_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#F5F5F5] hover:underline"
                  >
                    <span>{CONTACT_DATA.githubHandle}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div
                className={[
                  'flex items-center justify-between gap-3',
                  CONTACT_DATA.resumeUrl ? 'border-b border-white/[0.08] pb-4' : '',
                ].join(' ')}
              >
                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#A0A0A0]">
                    LINKEDIN
                  </span>
                  {CONTACT_DATA.linkedinUrl ? (
                    <a
                      href={CONTACT_DATA.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#F5F5F5] hover:underline break-all"
                    >
                      <span>{CONTACT_DATA.linkedinHandle}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="mt-1 block font-mono-tech text-xs text-[#7A7A7A]">
                      Profile URL placeholder — update in portfolioContent.ts
                    </span>
                  )}
                </div>
              </div>

              {/* Resume direct download */}
              {CONTACT_DATA.resumeUrl && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#A0A0A0]">
                      RESUME
                    </span>
                    <span className="mt-1 block text-sm sm:text-base font-medium text-[#F5F5F5] break-all">
                      {CONTACT_DATA.resumeFilename}
                    </span>
                  </div>

                  <a
                    href={CONTACT_DATA.resumeUrl}
                    download={CONTACT_DATA.resumeFilename}
                    aria-label={`Download ${CONTACT_DATA.resumeFilename}`}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#151515] px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#D4D4D4] hover:border-white/30 hover:text-[#F5F5F5] transition-colors"
                  >
                    <span aria-hidden="true">↓</span>
                    <span>DOWNLOAD</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
