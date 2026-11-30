// Anchor ids on the home page, in page order; each has a label in ui[lang].nav.
export const SECTIONS = ['about', 'services', 'work', 'education', 'experience', 'skills', 'contact']

/** The sections that are on the page: education and services are hidden while their lists are empty. */
export const shownSections = ({ education, about }) => SECTIONS.filter((id) =>
  (id !== 'education' || education.length > 0) && (id !== 'services' || about.ar.offer?.items?.length > 0))

/** "02", "03", … in page order (the first screen is 01), so a hidden section leaves no gap. */
export const sectionNumber = (content, id) => String(shownSections(content).indexOf(id) + 2).padStart(2, '0')
