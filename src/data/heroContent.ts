export interface NavItem {
  id: string
  label: string
  href: string
  status: 'active' | 'upcoming'
  index: string
}

export interface IdentityState {
  id: string
  index: string
  label: string
  headline: string
  descriptor: string
}

export const HERO_CONTENT = {
  brand: {
    monogram: 'NN',
    wordmark: 'NITHIN NAGABUSHANAM',
    logoSrc: '/images/nn-logo.png',
  },
  person: {
    name: 'NITHIN NAGABUSHANAM',
    identity: 'AI ENGINEER · PRODUCT BUILDER · ENTREPRENEUR',
    location: 'INDIA',
    positioning: 'Engineering intelligent systems. Building products. Exploring ideas.',
  },
  hero: {
    portraitAlt:
      'Nithin Nagabushanam standing in his dark engineering studio beside dual monitors, an NN-branded laptop, and chalkboard product diagrams.',
  },
  identities: [
    {
      id: 'engineer',
      index: '01',
      label: 'ENGINEER',
      headline: 'ENGINEER.',
      descriptor: 'AI ENGINEER · PRODUCT BUILDER · ENTREPRENEUR',
    },
    {
      id: 'innovator',
      index: '02',
      label: 'INNOVATOR',
      headline: 'INNOVATOR.',
      descriptor: 'AI ENGINEER · PRODUCT BUILDER · ENTREPRENEUR',
    },
    {
      id: 'futurepreneur',
      index: '03',
      label: 'FUTUREPRENEUR',
      headline: 'FUTUREPRENEUR.',
      descriptor: 'AI ENGINEER · PRODUCT BUILDER · ENTREPRENEUR',
    },
  ] satisfies IdentityState[],
  navigation: [
    { id: 'intro', label: 'INTRO', href: '#intro', status: 'active', index: '01' },
    { id: 'engineering', label: 'ENGINEERING', href: '#engineering', status: 'upcoming', index: '02' },
    { id: 'selected-work', label: 'SELECTED WORK', href: '#selected-work', status: 'upcoming', index: '03' },
    { id: 'about', label: 'ABOUT', href: '#about', status: 'upcoming', index: '04' },
  ] satisfies NavItem[],
  contact: {
    label: 'CONTACT',
    statusNote: 'Phase 01 · Intro Live',
    message: 'Full contact & inquiry channels arrive in Phase 02.',
  },
} as const
