import { About, Contact, Experience, Hero, Interface, Process, Profile, ProjectTexts, Services, Skills } from './panels.jsx'

/** keys: the sections a tab saves. */
export const PANELS = [
  { id: 'profile', keys: ['profile'], Form: Profile },
  { id: 'hero', keys: ['hero', 'stats'], Form: Hero },
  { id: 'about', keys: ['about'], Form: About },
  { id: 'services', keys: ['servicesText', 'services'], Form: Services },
  { id: 'process', keys: ['processText', 'process'], Form: Process },
  { id: 'experience', keys: ['experienceText', 'experience'], Form: Experience },
  { id: 'skills', keys: ['skillsText', 'skills'], Form: Skills },
  { id: 'projects', keys: ['projectsText'], Form: ProjectTexts },
  { id: 'contact', keys: ['contact'], Form: Contact },
  { id: 'ui', keys: ['ui'], Form: Interface },
]
