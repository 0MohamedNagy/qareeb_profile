// Anchor ids on the home page, in page order; each has a label in ui[lang].nav.
export const SECTIONS = ['work', 'services', 'about', 'experience', 'skills', 'contact']

/** The sections that are on the page: services are hidden while their list is empty. */
export const shownSections = ({ about }) => SECTIONS.filter((id) => id !== 'services' || about.ar.offer?.items?.length > 0)

