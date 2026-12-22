import type { ConceptualIconId } from '../components/ConceptualSkillIcon'
import type { TechIconId } from './techIcons'

export interface PortfolioNavItem {
  id: string
  label: string
  href: string
  index: string
}

export interface ExperienceItem {
  id: string
  index: string
  company: string
  role: string
  location: string
  period: string
  website?: string
  highlights: string[]
  contributions: string[]
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  subtitle: string
  description: string
  positioning: string
  capabilities: string[]
  stack: string[]
  metrics: string[]
  schematicType: 'farmstats' | 'aerial-gcp' | 'sdlc-agents' | 'rag-chat'
  // Optional verified external assets/links (populate when available)
  githubUrl: string | null
  liveUrl: string | null
  screenshotSrc: string | null
}

export interface SkillEntry {
  name: string
  iconId?: TechIconId
  conceptIcon?: ConceptualIconId
  highlight?: boolean
}

export interface SkillCategory {
  id: string
  title: string
  icon: 'code' | 'ai' | 'vision' | 'app' | 'db' | 'analytics' | 'env' | 'product'
  emphasized?: boolean
  skills: SkillEntry[]
}

export interface BeyondEngineeringItem {
  id: string
  index: string
  title: string
  description: string
}

export const PORTFOLIO_NAV: PortfolioNavItem[] = [
  { id: 'about', label: 'ABOUT', href: '#about', index: '01' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience', index: '02' },
  { id: 'work', label: 'WORK', href: '#work', index: '03' },
  { id: 'skills', label: 'SKILLS', href: '#skills', index: '04' },
  { id: 'education', label: 'EDUCATION', href: '#education', index: '05' },
  { id: 'contact', label: 'CONTACT', href: '#contact', index: '06' },
]

export const ABOUT_DATA = {
  sectionNumber: '01',
  label: '01 / ABOUT ME',
  heading: 'Building intelligent systems at the intersection of engineering and product.',
  bio: 'AI-Native Software Engineer experienced in building AI-powered and full-stack applications, developing intelligent, scalable solutions for real-world business challenges. Skilled in Generative AI, LLMs, RAG, multi-agent systems, FastAPI, and modern web technologies. Passionate about engineering impactful products, solving complex problems, exploring innovation, entrepreneurship, and building communities with a strong focus on product outcomes.',
  identity: 'AI Engineer · Product Builder · Entrepreneur',
  location: 'India',
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sathyabama Institute of Science and Technology',
    period: '2022–2026',
    cgpa: 'CGPA 8.0/10',
  },
} as const

export const EXPERIENCE_DATA = {
  sectionNumber: '02',
  label: '02 / EXPERIENCE',
  heading: 'EXPERIENCE',
  items: [
    {
      id: 'tectra',
      index: '01',
      company: 'Tectra Technologies',
      role: 'Artificial Intelligence Intern',
      location: 'Chennai, India',
      period: 'December 2025 – December 2026',
      highlights: ['~40% faster lead workflows', '~60% faster LLM responses', '~50% less manual effort'],
      contributions: [
        'Designed and deployed a cross-platform mobile CRM application using Flutter and Dart, improving customer data accessibility and streamlining lead management workflows, reducing manual processing time by approximately 40%.',
        'Integrated Large Language Models into the CRM platform to automate customer interactions, chatbot support, and workflow execution, reducing response time by nearly 60%.',
        'Developed and deployed conversational AI solutions to automate repetitive business processes, reducing manual effort by approximately 50%.',
        'Collaborated across AI Engineering, Product Development, Operations, and Business teams.',
      ],
    },
    {
      id: '1ly-minerals',
      index: '02',
      company: '1LY Minerals',
      role: 'Product Engineer Consultant',
      location: 'Bangalore, India',
      period: 'September 2025 – December 2025',
      website: 'https://1lyminerals.com/',
      highlights: ['End-to-end web launch', 'Multi-agent workflows', 'Customer-facing deployments'],
      contributions: [
        'Developed and deployed the company website end-to-end.',
        'Implemented multi-agent workflows for development, deployment, and optimization.',
        'Supported digital marketing and online brand visibility.',
        'Worked on customer-facing deployments, requirements gathering, field sales, and customer relations.',
      ],
    },
  ] satisfies ExperienceItem[],
} as const

export const PROJECTS_DATA = {
  sectionNumber: '03',
  label: '03 / SELECTED WORK',
  heading: 'SELECTED WORK',
  items: [
    {
      id: 'farmstats',
      index: '01',
      title: 'FarmStats',
      subtitle: 'Smart Sericulture Platform',
      description:
        'An offline-first, farmer-centric mobile platform designed to modernize sericulture farm operations.',
      positioning:
        'Product-building initiative connecting mobile software architecture directly with field-tested agricultural workflows.',
      capabilities: [
        'Batch lifecycle tracking',
        'Expense management',
        'Cocoon production records',
        'Sales and revenue tracking',
        'Financial analytics',
        'Real-world farm testing and workflow refinement',
      ],
      stack: ['Flutter', 'Dart', 'SQLite', 'Riverpod'],
      metrics: ['Offline-first local persistence', 'Field-validated farm workflows'],
      schematicType: 'farmstats',
      githubUrl: null,
      liveUrl: null,
      screenshotSrc: null,
    },
    {
      id: 'aerial-gcp',
      index: '02',
      title: 'Aerial GCP Pose Estimation',
      subtitle: '& Marker Classification',
      description:
        'A two-stage deep learning pipeline for Ground Control Point localization and shape classification in aerial drone imagery.',
      positioning:
        'End-to-end computer vision inference system combining coarse-to-fine heatmap localization with marker classification.',
      capabilities: [
        'PyTorch-based coarse-to-fine architecture',
        'ResNet-34 U-Net architecture',
        'Heatmap localization and marker classification',
        'End-to-end inference pipeline',
      ],
      stack: ['PyTorch', 'ResNet-34', 'U-Net', 'Computer Vision'],
      metrics: ['90.86% PCK@10px', '0.6082 Macro F1-score', '300 unseen aerial images validated'],
      schematicType: 'aerial-gcp',
      githubUrl: null,
      liveUrl: null,
      screenshotSrc: null,
    },
    {
      id: 'sdlc-assistant',
      index: '03',
      title: 'AI-Based SDLC Assistant',
      subtitle: 'Multi-Agent Architecture',
      description:
        'An AI-powered multi-agent system that automates software development lifecycle documentation and planning.',
      positioning:
        'Coordinated autonomous agent workflow orchestrating planning, architecture synthesis, and consistency verification.',
      capabilities: [
        'Manager Agent coordinating specialized agents',
        'Requirements gathering',
        'Project planning',
        'System design documentation',
        'Output validation and inconsistency detection',
      ],
      stack: ['Ollama', 'LangChain', 'LangGraph', 'FastAPI'],
      metrics: ['70% reduction in manual documentation effort'],
      schematicType: 'sdlc-agents',
      githubUrl: null,
      liveUrl: null,
      screenshotSrc: null,
    },
    {
      id: 'rag-chat',
      index: '04',
      title: 'RAG Conversational Assistant',
      subtitle: 'Document-Aware AI Search',
      description:
        'A document-aware conversational AI application that allows users to upload PDFs and ask questions using retrieval-augmented generation.',
      positioning:
        'Semantic document intelligence pipeline indexing unstructured PDFs into vector storage for grounded Q&A.',
      capabilities: [
        'PDF ingestion',
        'Vector embeddings',
        'Semantic search',
        'Context-aware response generation',
      ],
      stack: ['LangChain', 'Azure OpenAI', 'DeepLake', 'Streamlit'],
      metrics: ['Grounded retrieval-augmented responses'],
      schematicType: 'rag-chat',
      githubUrl: null,
      liveUrl: null,
      screenshotSrc: null,
    },
  ] satisfies ProjectItem[],
} as const

export const SKILLS_DATA: {
  sectionNumber: string
  label: string
  heading: string
  description: string
  categories: SkillCategory[]
} = {
  sectionNumber: '04',
  label: '04 / CAPABILITIES',
  heading: 'TECHNICAL CAPABILITIES',
  description:
    'Core engineering stack spanning intelligent AI systems, computer vision, full-cycle application development, and product delivery.',
  categories: [
    {
      id: 'programming',
      title: 'Programming',
      icon: 'code',
      emphasized: true,
      skills: [
        { name: 'Python', iconId: 'python', highlight: true },
        { name: 'Java', iconId: 'java' },
        { name: 'SQL', conceptIcon: 'database', highlight: true },
      ],
    },
    {
      id: 'ai-genai',
      title: 'AI / Generative AI',
      icon: 'ai',
      emphasized: true,
      skills: [
        { name: 'LLMs', conceptIcon: 'brain', highlight: true },
        { name: 'RAG', conceptIcon: 'retrieval', highlight: true },
        { name: 'AI Agents', conceptIcon: 'bot', highlight: true },
        { name: 'Multi-Agent Systems', conceptIcon: 'network', highlight: true },
        { name: 'LangChain', iconId: 'langchain', highlight: true },
        { name: 'Prompt Engineering', conceptIcon: 'terminal' },
        { name: 'FastAPI', iconId: 'fastapi' },
      ],
    },
    {
      id: 'ml-cv',
      title: 'Machine Learning / Computer Vision',
      icon: 'vision',
      skills: [
        { name: 'PyTorch', iconId: 'pytorch', highlight: true },
        { name: 'TensorFlow', iconId: 'tensorflow' },
        { name: 'OpenCV', iconId: 'opencv' },
      ],
    },
    {
      id: 'app-dev',
      title: 'Application Development',
      icon: 'app',
      skills: [
        { name: 'Flutter', iconId: 'flutter' },
        { name: 'Dart', iconId: 'dart' },
        { name: 'Web Development', conceptIcon: 'browser' },
        { name: 'REST APIs', conceptIcon: 'api' },
        { name: 'API Integration', conceptIcon: 'workflow' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      icon: 'db',
      skills: [
        { name: 'MySQL', iconId: 'mysql' },
        { name: 'PostgreSQL', iconId: 'postgresql' },
        { name: 'Oracle SQL', iconId: 'oracle' },
        { name: 'PL/SQL', conceptIcon: 'dbcode' },
      ],
    },
    {
      id: 'analytics-tools',
      title: 'Analytics & Tools',
      icon: 'analytics',
      skills: [
        { name: 'Power BI', iconId: 'powerbi' },
        { name: 'Tableau', iconId: 'tableau' },
        { name: 'Microsoft Office', iconId: 'microsoftoffice' },
        { name: 'Postman', iconId: 'postman' },
        { name: 'Docker', iconId: 'docker' },
      ],
    },
    {
      id: 'dev-env',
      title: 'Development Environment',
      icon: 'env',
      skills: [
        { name: 'Git', iconId: 'git' },
        { name: 'GitHub', iconId: 'github' },
        { name: 'Visual Studio Code', iconId: 'vscode' },
        { name: 'Cursor', iconId: 'cursor' },
        { name: 'Antigravity', iconId: 'antigravity' },
        { name: 'Claude Code', iconId: 'claudecode' },
        { name: 'Codex', iconId: 'codex' },
        { name: 'Kiro', iconId: 'kiro' },
      ],
    },
    {
      id: 'product-business',
      title: 'Product & Business',
      icon: 'product',
      skills: [
        { name: 'Product Management' },
        { name: 'Entrepreneurship' },
        { name: 'Problem Solving' },
        { name: 'Client Requirement Discovery' },
        { name: 'Customer-Facing Deployments' },
      ],
    },
  ],
}

export const EDUCATION_DATA = {
  sectionNumber: '05',
  label: '05 / EDUCATION',
  heading: 'EDUCATION',
  degree: 'B.E. Computer Science & Engineering',
  institution: 'Sathyabama Institute of Science and Technology',
  period: '2022–2026',
  cgpa: '8.0 / 10',
  coursework: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Structures and Algorithms',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
    'Business Development',
    'Entrepreneurship',
  ],
  beyondEngineering: {
    heading: 'BEYOND ENGINEERING',
    subtitle: 'Personal Continuation',
    items: [
      {
        id: 'community-building',
        index: '01',
        title: 'Community Building',
        description:
          'Building Internet Cafe, connecting people to exchange ideas, network, and explore opportunities.',
      },
      {
        id: 'entrepreneurship',
        index: '02',
        title: 'Entrepreneurship',
        description: 'Exploring startup ideas, product thinking, and innovation.',
      },
      {
        id: 'continuous-learning',
        index: '03',
        title: 'Continuous Learning',
        description: 'Podcasts, technology, and exploring new ideas.',
      },
      {
        id: 'travel-culture',
        index: '04',
        title: 'Travel & Culture',
        description: 'Exploring places, people, and different cultures.',
      },
    ] satisfies BeyondEngineeringItem[],
  },
} as const

export const CONTACT_DATA = {
  sectionNumber: '06',
  label: '06 / CONTACT',
  heading: 'Have an idea worth building?',
  description:
    "I'm always interested in meaningful conversations, ambitious ideas, product collaborations, and opportunities to build something valuable.",
  email: 'nithinag1419@gmail.com',
  githubUrl: 'https://github.com/nithinag',
  githubHandle: 'github.com/nithinag',
  linkedinUrl: 'https://www.linkedin.com/in/nithinnagabushanam6611/' as string | null,
  linkedinHandle: 'linkedin.com/in/nithinnagabushanam6611',
  resumeUrl: '/Nithin_Nagabushanam_Resume.pdf' as string | null,
  resumeFilename: 'Nithin_Nagabushanam_Resume.pdf',
} as const

export const FOOTER_DATA = {
  name: 'NITHIN NAGABUSHANAM',
  tagline: 'ENGINEER · INNOVATOR · FUTUREPRENEUR',
  copyright: '© 2026',
} as const
