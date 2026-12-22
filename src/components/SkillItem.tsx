import type { SkillEntry } from '../data/portfolioContent'
import { getTechIcon } from '../data/techIcons'
import { ConceptualSkillIcon } from './ConceptualSkillIcon'

interface SkillItemProps {
  skill: SkillEntry
}

export function SkillItem({ skill }: SkillItemProps) {
  const iconSrc = getTechIcon(skill.iconId)

  return (
    <li
      title={skill.name}
      className={[
        'inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs transition-colors',
        skill.highlight
          ? 'border-white/[0.28] bg-[#F5F5F5]/[0.08] text-[#F5F5F5] font-medium'
          : 'border-white/[0.1] bg-[#080808] text-[#B8B8B8] hover:text-[#F5F5F5] hover:border-white/[0.2]',
      ].join(' ')}
    >
      {iconSrc ? (
        <img
          src={iconSrc}
          alt={`${skill.name} logo`}
          width={16}
          height={16}
          loading="lazy"
          decoding="async"
          className="h-4 w-4 shrink-0 object-contain"
        />
      ) : (
        skill.conceptIcon && <ConceptualSkillIcon iconId={skill.conceptIcon} />
      )}
      <span>{skill.name}</span>
    </li>
  )
}
