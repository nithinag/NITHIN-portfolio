interface SectionHeaderProps {
  label: string
  heading?: string
  description?: string
  compact?: boolean
}

export function SectionHeader({
  label,
  heading,
  description,
  compact = false,
}: SectionHeaderProps) {
  return (
    <div data-reveal className={compact ? 'mb-8 sm:mb-10' : 'mb-8 sm:mb-12'}>
      <div className="flex items-center gap-4">
        <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#A0A0A0] whitespace-nowrap">
          {label}
        </span>
        <span className="h-px flex-1 bg-white/[0.12]" aria-hidden="true" />
      </div>

      {heading && <h2 className="section-heading mt-4">{heading}</h2>}

      {description && (
        <p className="mt-4 max-w-[60ch] text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
          {description}
        </p>
      )}
    </div>
  )
}
