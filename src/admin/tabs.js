import { About, Contact, Experience, Hero, Interface, Profile, ProjectTexts, Skills } from './panels.jsx'

/** keys: the sections a tab saves. */
export const PANELS = [
  { id: 'profile', keys: ['profile'], Form: Profile },
  { id: 'hero', keys: ['hero', 'stats'], Form: Hero },
  { id: 'about', keys: ['about'], Form: About },
  { id: 'experience', keys: ['experienceText', 'experience'], Form: Experience },
  { id: 'skills', keys: ['skillsText', 'skills'], Form: Skills },
  { id: 'projects', keys: ['projectsText'], Form: ProjectTexts },
  { id: 'contact', keys: ['contact'], Form: Contact },
  { id: 'ui', keys: ['ui'], Form: Interface },
]
