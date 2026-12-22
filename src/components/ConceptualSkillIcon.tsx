import {
  AppWindow,
  Bot,
  BrainCircuit,
  Database,
  FileCode2,
  FileSearch,
  Network,
  Share2,
  Terminal,
  Workflow,
} from 'lucide-react'

export type ConceptualIconId =
  | 'database'
  | 'brain'
  | 'retrieval'
  | 'bot'
  | 'network'
  | 'terminal'
  | 'browser'
  | 'api'
  | 'workflow'
  | 'dbcode'

interface ConceptualSkillIconProps {
  iconId: ConceptualIconId
}

export function ConceptualSkillIcon({ iconId }: ConceptualSkillIconProps) {
  const iconProps = {
    size: 15,
    strokeWidth: 1.75,
    'aria-hidden': true as const,
    className: 'h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#A8A8A8]',
  }

  switch (iconId) {
    case 'database':
      return <Database {...iconProps} />
    case 'brain':
      return <BrainCircuit {...iconProps} />
    case 'retrieval':
      return <FileSearch {...iconProps} />
    case 'bot':
      return <Bot {...iconProps} />
    case 'network':
      return <Network {...iconProps} />
    case 'terminal':
      return <Terminal {...iconProps} />
    case 'browser':
      return <AppWindow {...iconProps} />
    case 'api':
      return <Share2 {...iconProps} />
    case 'workflow':
      return <Workflow {...iconProps} />
    case 'dbcode':
      return <FileCode2 {...iconProps} />
  }
}
