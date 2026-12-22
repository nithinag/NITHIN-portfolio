import type { SkillCategory as SkillCategoryType } from '../data/portfolioContent'
import { SkillItem } from './SkillItem'

function CategoryIcon({ icon }: { icon: SkillCategoryType['icon'] }) {
  const props = {
    width: 16,
    height: 16,
    viewBox: '0 0 16 16',
    fill: 'none',
    'aria-hidden': true as const,
    className: 'text-[#A0A0A0] shrink-0',
  }

  switch (icon) {
    case 'code':
      return (
        <svg {...props}>
          <path
            d="M5.5 4.5L2 8L5.5 11.5M10.5 4.5L14 8L10.5 11.5M8.75 3.5L7.25 12.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'ai':
      return (
        <svg {...props}>
          <path
            d="M8 1.75L9.4 6.6L14.25 8L9.4 9.4L8 14.25L6.6 9.4L1.75 8L6.6 6.6L8 1.75Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'vision':
      return (
        <svg {...props}>
          <path
            d="M1.75 8C3.2 5.2 5.35 3.75 8 3.75C10.65 3.75 12.8 5.2 14.25 8C12.8 10.8 10.65 12.25 8 12.25C5.35 12.25 3.2 10.8 1.75 8Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      )
    case 'app':
      return (
        <svg {...props}>
          <rect
            x="4"
            y="1.75"
            width="8"
            height="12.5"
            rx="1.75"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <line
            x1="6.75"
            y1="11.75"
            x2="9.25"
            y2="11.75"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'db':
      return (
        <svg {...props}>
          <ellipse cx="8" cy="4" rx="5" ry="1.75" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M3 4V12C3 12.97 5.24 13.75 8 13.75C10.76 13.75 13 12.97 13 12V4"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M3 8C3 8.97 5.24 9.75 8 9.75C10.76 9.75 13 8.97 13 8"
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
      )
    case 'analytics':
      return (
        <svg {...props}>
          <path
            d="M2.5 13.25H13.5M4.5 11V7.5M8 11V4M11.5 11V5.75"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'env':
      return (
        <svg {...props}>
          <rect
            x="2"
            y="2.75"
            width="12"
            height="10.5"
            rx="1.75"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M5 6.5L7 8.25L5 10M8.5 10H11"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'product':
      return (
        <svg {...props}>
          <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M10.5 5.5L8.75 8.75L5.5 10.5L7.25 7.25L10.5 5.5Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}

interface SkillCategoryProps {
  category: SkillCategoryType
}

export function SkillCategory({ category }: SkillCategoryProps) {
  return (
    <div
      data-reveal
      className={[
        'portfolio-card transition-colors duration-300',
        category.emphasized
          ? 'border-white/[0.2] bg-[#121212] hover:border-white/[0.32]'
          : 'border-white/[0.1] bg-[#0C0C0C] hover:border-white/[0.2]',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <h3 className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#F5F5F5]">
          {category.title}
        </h3>
        <CategoryIcon icon={category.icon} />
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}
      </ul>
    </div>
  )
}
