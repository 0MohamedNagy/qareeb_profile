import Messages from './Messages.jsx'
import { About, Contact, Education, Experience, Hero, Interface, Profile, ProjectTexts, Skills } from './panels.jsx'

/** keys: the sections a tab saves. */
export const PANELS = [
  { id: 'profile', keys: ['profile'], Form: Profile },
  { id: 'hero', keys: ['hero', 'stats'], Form: Hero },
  { id: 'about', keys: ['about'], Form: About },
  { id: 'projects', keys: ['projectsText'], Form: ProjectTexts },
  { id: 'education', keys: ['educationText', 'education'], Form: Education },
  { id: 'experience', keys: ['experienceText', 'experience'], Form: Experience },
  { id: 'skills', keys: ['skillsText', 'skills'], Form: Skills },
  { id: 'contact', keys: ['contact'], Form: Contact },
  // No saved section: the list reads and changes the tickets directly.
  { id: 'messages', keys: [], Page: Messages },
  { id: 'ui', keys: ['ui'], Form: Interface },
]
