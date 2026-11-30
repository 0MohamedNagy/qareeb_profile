// All site text lives here. Only facts the owner stated himself (and AmanX's public website).
// Do not add anything taken from private repositories without the owner's approval: this repo is public.

export const profile = {
  name: { ar: 'محمد ناجي', en: 'Mohamed Nagy' },
  title: { ar: 'مطوّر Flutter أول · قائد فريق الموبايل', en: 'Senior Flutter Developer · Mobile Team Lead' },
  github: 'https://github.com/0MohamedNagy',
  // Rendered only when filled in.
  email: '',
  linkedin: '',
  photo: '',
}

export const ui = {
  ar: { nav: { about: 'عنّي', work: 'المشاريع', experience: 'الخبرة', skills: 'المهارات', contact: 'تواصل' }, langSwitch: 'English', theme: 'تبديل المظهر', menu: 'القائمة', top: 'للأعلى', scroll: 'مرّر لأسفل', skip: 'تخطّى للمحتوى', pause: 'إيقاف الحركة', play: 'تشغيل الحركة' },
  en: { nav: { about: 'About', work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact' }, langSwitch: 'العربية', theme: 'Toggle theme', menu: 'Menu', top: 'Back to top', scroll: 'Scroll', skip: 'Skip to content', pause: 'Pause motion', play: 'Play motion' },
}

export const hero = {
  ar: { eyebrow: 'مطوّر تطبيقات موبايل', headline: 'أبني تطبيقات تخدم البيزنس قبل ما تبان حلوة.', lead: 'أنا محمد ناجي، مطوّر Flutter أول وقائد فريق الموبايل في AmanX. أحوّل المتطلبات إلى تطبيق واضح، منظّم، وسهل يكبر.', primary: 'شوف المشاريع', secondary: 'كلّمني' },
  en: { eyebrow: 'Mobile app developer', headline: 'Apps that serve the business first, and look sharp doing it.', lead: "I'm Mohamed Nagy, a Senior Flutter Developer and Mobile Team Lead at AmanX. I turn requirements into apps that are clear, well structured and ready to grow.", primary: 'See my work', secondary: 'Get in touch' },
}

export const stats = [
  { value: '4+', ar: 'سنوات في تطبيقات الموبايل', en: 'years building mobile apps' },
  { value: 'AR · EN', ar: 'بالعربية والإنجليزية', en: 'Arabic and English' },
  { value: 'iOS · Android', ar: 'تطبيقات بـ Flutter', en: 'apps with Flutter' },
]

export const about = {
  ar: { label: 'عنّي', title: ['أفهم البيزنس،', 'أصمّم الحل،', 'وأسلّم التطبيق.'], body: ['الكود عندي وسيلة. قبل أول شاشة بسأل: مين هيستخدمها؟ وإيه القرار اللي المفروض تسهّله؟', 'في AmanX أنا مسؤول عن تطبيق الموبايل بشكل كامل، وبقود فريق الموبايل.'], points: [{ title: 'قيادة تقنية', text: 'مسؤولية عن تطبيق الموبايل وقيادة فريقه.' }, { title: 'فهم البيزنس', text: 'قرارات تقنية مبنية على احتياج المستخدم وصاحب المشروع.' }] },
  en: { label: 'About', title: ['Understand the business,', 'design the solution,', 'ship the app.'], body: ['Code is the tool. Before the first screen I ask who will use it and which decision it should make easier.', 'At AmanX I am responsible for the mobile application as a whole and lead the mobile team.'], points: [{ title: 'Technical leadership', text: 'Responsible for the mobile app and leading its team.' }, { title: 'Business sense', text: 'Technical decisions driven by what users and owners need.' }] },
}

export const experience = [
  { company: 'AmanX', current: true, url: 'https://amanx.sa',
    ar: { role: 'مطوّر Flutter أول · قائد فريق الموبايل', about: 'منصة سعودية لإدارة شركات الحراسة الأمنية.', points: ['مسؤول عن تطبيق الموبايل في المشروع بشكل عام', 'قيادة فريق الموبايل'] },
    en: { role: 'Senior Flutter Developer · Mobile Team Lead', about: 'A Saudi platform for managing security guard companies.', points: ['Responsible for the project’s mobile application as a whole', 'Leading the mobile team'] } },
  { company: 'Wazin · وازن', current: false, url: '', ar: { role: 'تطوير تطبيقات الموبايل', about: '', points: [] }, en: { role: 'Mobile development', about: '', points: [] } },
]

// Filled after the owner picks which projects may be public.
// Shape: { id, ar: { title, category, summary, features: [] }, en: { ... }, stack: [] }
export const projects = []

export const projectsText = {
  ar: { label: 'المشاريع', title: 'تطبيقات اشتغلت عليها', empty: 'المشاريع قيد التجهيز.', more: 'التفاصيل', close: 'إغلاق', features: 'أهم الخصائص', stack: 'التقنيات' },
  en: { label: 'Work', title: 'Apps I have worked on', empty: 'Projects are being prepared.', more: 'Details', close: 'Close', features: 'Key features', stack: 'Stack' },
}

export const skills = [
  { group: { ar: 'الأساس', en: 'Core' }, items: ['Flutter', 'Dart', 'iOS', 'Android', 'Mobile Apps'] },
  { group: { ar: 'العمل', en: 'Work' }, items: ['Team Leadership', 'Product Thinking', 'Business Analysis', 'Delivery'] },
]

export const skillsText = { ar: { label: 'المهارات', title: 'اللي بشتغل بيه' }, en: { label: 'Skills', title: 'What I work with' } }
export const experienceText = { ar: { label: 'الخبرة', title: 'فين اشتغلت', now: 'حاليًا' }, en: { label: 'Experience', title: 'Where I have worked', now: 'Now' } }
export const contact = {
  ar: { label: 'تواصل', title: 'عندك فكرة تطبيق؟', accent: 'خلّينا نبنيها.', note: 'ابعت لي تفاصيل المشروع أو الفرصة.', github: 'حسابي على GitHub', email: 'البريد', copy: 'نسخ', copied: 'اتنسخ', linkedin: 'LinkedIn' },
  en: { label: 'Contact', title: 'Have an app in mind?', accent: "Let's build it.", note: 'Send me the details of your project or role.', github: 'My GitHub', email: 'Email', copy: 'Copy', copied: 'Copied', linkedin: 'LinkedIn' },
}
