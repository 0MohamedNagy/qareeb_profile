// Anchor ids on the home page, in page order; each has a label in ui[lang].nav.
export const SECTIONS = ['work', 'services', 'about', 'experience', 'skills', 'contact']

/** The sections that are on the page: services are hidden while their list is empty. */
export const shownSections = ({ about }) => SECTIONS.filter((id) => id !== 'services' || about.ar.offer?.items?.length > 0)

/** "02", "03", … in page order (the first screen is 01), so a hidden section leaves no gap. */
export const sectionNumber = (content, id) => String(shownSections(content).indexOf(id) + 2).padStart(2, '0')
