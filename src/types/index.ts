export type SceneId = 'welcome' | 'about' | 'projects' | 'skills' | 'interests' | 'ending'

export interface SceneProps {
  next: () => void
  goTo: (index: number) => void
}

export interface Link {
  label: string
  href: string
}

export interface ProfileStat {
  label: string
  value: string
}

export interface Profile {
  name: string
  role: string
  tagline: string
  stats: ProfileStat[]
  links: Link[]
}

export interface Project {
  id: string
  name: string
  summary: string
  tags: string[]
  /** Only fill these with real, confirmed information. Empty fields are hidden. */
  role?: string
  value?: string
  links: Link[]
}

export interface SkillGroup {
  id: string
  title: string
  book: string
  quote: string
  skills: string[]
}

export type InterestId = 'games' | 'anime' | 'challenges' | 'learning' | 'reading' | 'music'

export interface Interest {
  id: InterestId
  label: string
  /** Text on the back of the flip card. */
  back: string
  action?: 'game' | 'music'
  color: string
}
