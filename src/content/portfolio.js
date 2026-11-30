// All site text lives here. Only facts the owner stated himself (and AmanX's public website).
// Do not add anything taken from private repositories without the owner's approval: this repo is public.

export const profile = {
  name: { ar: 'محمد ناجي', en: 'Mohamed Nagy' },
  title: { ar: 'مطوّر Flutter أول · قائد فريق الموبايل', en: 'Senior Flutter Developer · Mobile Team Lead' },
  github: 'https://github.com/0MohamedNagy',
  // Rendered only when filled in.
  email: '',
  linkedin: '',
  photo: '/portrait.webp',
}

export const ui = {
  ar: { nav: { about: 'عنّي', work: 'المشاريع', education: 'التعليم', experience: 'الخبرة', skills: 'المهارات', contact: 'تواصل' }, langSwitch: 'English', theme: 'تغيير المظهر', menu: 'القائمة', top: 'العودة للأعلى', scroll: 'مرّر للأسفل', skip: 'انتقل إلى المحتوى', pause: 'إيقاف الحركة', play: 'تشغيل الحركة', home: 'الرئيسية', notFound: 'هذه الصفحة غير موجودة.', loading: 'جارٍ التحميل…' },
  en: { nav: { about: 'About', work: 'Work', education: 'Education', experience: 'Experience', skills: 'Skills', contact: 'Contact' }, langSwitch: 'العربية', theme: 'Toggle theme', menu: 'Menu', top: 'Back to top', scroll: 'Scroll', skip: 'Skip to content', pause: 'Pause motion', play: 'Play motion', home: 'Home', notFound: 'This page does not exist.', loading: 'Loading…' },
}

export const hero = {
  ar: { eyebrow: 'مطوّر تطبيقات موبايل', headline: 'أبني تطبيقات تخدم العمل أولًا، وبمظهر أنيق.', lead: 'أنا محمد ناجي، مطوّر Flutter أول وقائد فريق الموبايل في AmanX. أحوّل المتطلبات إلى تطبيق واضح ومنظّم وسهل التوسّع.', primary: 'شاهد المشاريع', secondary: 'تواصل معي' },
  en: { eyebrow: 'Mobile app developer', headline: 'Apps that serve the business first, and look sharp doing it.', lead: "I'm Mohamed Nagy, a Senior Flutter Developer and Mobile Team Lead at AmanX. I turn requirements into apps that are clear, well structured and ready to grow.", primary: 'See my work', secondary: 'Get in touch' },
}

export const stats = [
  { value: '4+', ar: 'سنوات في تطبيقات الموبايل', en: 'years building mobile apps' },
  { value: 'AR · EN', ar: 'بالعربية والإنجليزية', en: 'Arabic and English' },
  { value: 'iOS · Android', ar: 'تطبيقات Flutter', en: 'apps with Flutter' },
]

export const about = {
  ar: {
    label: 'عنّي',
    title: ['أفهم.', 'أصمّم.', 'أسلّم.'],
    body: [
      'الكود عندي وسيلة. وقبل أول شاشة أسأل: من سيستخدمها؟ وما القرار الذي ينبغي أن تسهّله؟',
      'في AmanX أتولّى مسؤولية تطبيق الموبايل بالكامل، وأقود فريق الموبايل.',
      'أفضّل الكود المنظّم الواضح، حتى تُضاف أي ميزة جديدة دون أن تُعطّل ما قبلها.',
    ],
    points: [{ title: 'قيادة تقنية', text: 'مسؤولية تطبيق الموبايل وقيادة فريقه.' }, { title: 'فهم احتياج العمل', text: 'قرارات تقنية مبنية على احتياج المستخدم وصاحب المشروع.' }],
    facts: [
      { value: '4+', label: 'سنوات في تطبيقات الموبايل' },
      { value: '2', label: 'جهتا عمل: AmanX وقبلها Wazin' },
      { value: '2', label: 'منصتان بتقنية Flutter، هما iOS وAndroid' },
    ],
  },
  en: {
    label: 'About',
    title: ['Think.', 'Design.', 'Ship.'],
    body: [
      'Code is the tool. Before the first screen I ask who will use it and which decision it should make easier.',
      'At AmanX I am responsible for the whole mobile application, and I lead the mobile team.',
      'I like code that is organised and easy to follow, so a new feature can land without breaking what came before it.',
    ],
    points: [{ title: 'Technical leadership', text: 'Responsible for the mobile app and leading its team.' }, { title: 'Business sense', text: 'Technical decisions driven by what users and owners need.' }],
    facts: [
      { value: '4+', label: 'years building mobile apps' },
      { value: '2', label: 'companies: AmanX, and Wazin before it' },
      { value: '2', label: 'platforms with Flutter: iOS and Android' },
    ],
  },
}

// PLACEHOLDERS, not facts: the owner has not given his education yet. Items with `example: true`
// carry a visible "مثال / Example" badge. Replace them from the dashboard, or empty the list to
// hide the section.
const sampleStudy = (ar, en) => ({ example: true, ar, en })
export const education = [
  sampleStudy(
    { degree: 'مثال: الدرجة الجامعية', school: 'مثال: اسم الجامعة والكلية', years: 'سنة البداية – سنة التخرج', note: 'سطر عن التخصص أو مشروع التخرج.' },
    { degree: 'Example: university degree', school: 'Example: university and faculty', years: 'Start year – graduation year', note: 'A line about the major or the graduation project.' }),
  sampleStudy(
    { degree: 'مثال: برنامج تدريبي', school: 'مثال: جهة التدريب', years: 'سنة الإتمام', note: 'أهم ما تعلّمته في البرنامج.' },
    { degree: 'Example: training programme', school: 'Example: training provider', years: 'Year completed', note: 'What the programme covered.' }),
  sampleStudy(
    { degree: 'مثال: شهادة أو دورة', school: 'مثال: الجهة المانحة', years: 'سنة الحصول عليها', note: 'سبب أهمية هذه الشهادة لعملك.' },
    { degree: 'Example: certificate or course', school: 'Example: issuing body', years: 'Year awarded', note: 'Why this certificate matters to the work.' }),
]

export const educationText = {
  ar: { label: 'التعليم', title: 'أين تعلّمت', lead: 'الدراسة والتدريب وراء هذا العمل.', example: 'مثال' },
  en: { label: 'Education', title: 'Where I learned', lead: 'The study and training behind the work.', example: 'Example' },
}

export const experience = [
  { company: 'AmanX', current: true, url: 'https://amanx.sa', logo: '',
    ar: { type: 'قيادة وتطوير', role: 'مطوّر Flutter أول · قائد فريق الموبايل', about: 'منصة سعودية لإدارة شركات الحراسة الأمنية.', points: ['المسؤولية العامة عن تطبيق الموبايل في المشروع', 'قيادة فريق الموبايل'] },
    en: { type: 'Lead and build', role: 'Senior Flutter Developer · Mobile Team Lead', about: 'A Saudi platform for managing security guard companies.', points: ['Overall responsibility for the project’s mobile app', 'Leading the mobile team'] } },
  { company: 'Wazin · وازن', current: false, url: '', logo: '', ar: { type: 'تطوير', role: 'تطوير تطبيقات الموبايل', about: '', points: [] }, en: { type: 'Development', role: 'Mobile development', about: '', points: [] } },
]

// Sample concept apps: invented products with sample data, not client work. They are marked
// `concept: true` and shown until real projects are published from the dashboard.
// Shape: docs/team/13-cms.md.
const flutter = (...rest) => ['Flutter', 'Dart', ...rest]
const sample = (id, accent, stack, ar, en) => ({
  id: `sample-${id}`, slug: id, concept: true, builtin: true, accent, demo: id, screens: [], icon: '', cover: '', links: [], stack, ar, en,
})
const role = { ar: 'تصوّر لتطبيق موبايل', en: 'Mobile app concept' }

export const projects = [
  sample('guard', '#2442d6', flutter('BLoC', 'Google Maps', 'Push notifications'),
    { title: 'نوبتي', category: 'العمليات الميدانية', role: role.ar, summary: 'تصوّر لتطبيق أفراد الأمن: نوبة اليوم، وتسجيل الحضور، وجولة على نقاط المرور، وبلاغ سريع للمشرف.', features: ['نوبة اليوم وموقعها في الشاشة الأولى', 'تسجيل الحضور والانصراف بضغطة واحدة', 'جولة تُعلَّم فيها نقاط المرور واحدة تلو الأخرى', 'بلاغ بنوع ودرجة أهمية'] },
    { title: 'Nobty', category: 'Field operations', role: role.en, summary: 'A concept for security guards: today’s shift, check-in, a patrol round of checkpoints and a quick report to the supervisor.', features: ['Today’s shift and site on the first screen', 'Check in and out with one tap', 'A patrol round ticked off point by point', 'Reports with a type and a priority'] }),
  sample('wholesale', '#0f6b57', flutter('Riverpod', 'REST API', 'Hive'),
    { title: 'جملة', category: 'تجارة الجملة', role: role.ar, summary: 'تصوّر لتطبيق طلبات بين تاجر الجملة والمحلات: كتالوج بالكرتونة، وسلة، ومتابعة للطلب.', features: ['كتالوج مقسّم إلى أقسام مع سعر الكرتونة', 'تعديل الكمية من القائمة مباشرة', 'سلة يتحدّث إجماليها فورًا', 'متابعة حالة الطلب خطوة بخطوة'] },
    { title: 'Gomla', category: 'B2B wholesale', role: role.en, summary: 'A concept for ordering between a wholesaler and shops: a catalogue by the carton, a cart and order tracking.', features: ['Catalogue by category with carton prices', 'Change quantities right in the list', 'A cart whose total updates as you go', 'Order status step by step'] }),
  sample('delivery', '#b3431b', flutter('Cubit', 'Google Maps', 'Firebase'),
    { title: 'مِرسال', category: 'الشحن والتوصيل', role: role.ar, summary: 'تصوّر لتطبيق مندوب التوصيل: خط السير، وتفاصيل الشحنة، وتأكيد التسليم.', features: ['شحنات اليوم مرتّبة حسب خط السير', 'العنوان والمبلغ المطلوب تحصيله في شاشة واحدة', 'تأكيد التسليم برمز من المستلم', 'ملخص اليوم: ما سُلّم وما تبقّى'] },
    { title: 'Mersal', category: 'Delivery and shipping', role: role.en, summary: 'A concept for a courier: the route, shipment details and delivery confirmation.', features: ['Today’s shipments ordered along the route', 'Address and cash to collect on one screen', 'Delivery confirmed with the recipient’s code', 'A day summary: delivered and remaining'] }),
  sample('clinic', '#0b6a86', flutter('BLoC', 'REST API', 'Local notifications'),
    { title: 'متابعة', category: 'الصحة', role: role.ar, summary: 'تصوّر لتطبيق متابعة المريض مع العيادة: الموعد القادم، وأدوية اليوم، وسجل القياسات.', features: ['الموعد القادم وتعليماته', 'أدوية اليوم بعلامة لكل جرعة', 'تسجيل قياس جديد مع رسم بسيط للتغيّر', 'أسئلة تُدوَّن للطبيب قبل الزيارة'] },
    { title: 'Motabaa', category: 'Health', role: role.en, summary: 'A concept for following up with a clinic: the next visit, today’s medicines and a log of readings.', features: ['The next visit and its instructions', 'Today’s medicines, one tick per dose', 'Add a reading and see the change', 'Note questions for the doctor before the visit'] }),
  sample('salon', '#8a2f6b', flutter('Provider', 'Firebase', 'Push notifications'),
    { title: 'ميعادك', category: 'الحجوزات', role: role.ar, summary: 'تصوّر لتطبيق حجز صالون: اختيار الخدمة والمختص والوقت، وإدارة الحجز.', features: ['خدمات بمدة وسعر واضحين', 'اختيار المختص واليوم والساعة', 'ملخص قبل تأكيد الحجز', 'إلغاء الحجز أو تعديله من شاشة «حجوزاتي»'] },
    { title: 'Miaadak', category: 'Booking', role: role.en, summary: 'A concept for salon booking: pick a service, a specialist and a time, then manage the booking.', features: ['Services with clear duration and price', 'Choose specialist, day and hour', 'A summary before confirming', 'Cancel or change from My bookings'] }),
  sample('farm', '#4a6b16', flutter('Clean Architecture', 'SQLite', 'Offline sync'),
    { title: 'غيط', category: 'الزراعة', role: role.ar, summary: 'تصوّر لتطبيق إدارة مزرعة: قطع الأرض، ومهام اليوم، وسجل الري والحصاد.', features: ['حالة كل قطعة أرض بنظرة واحدة', 'مهام اليوم للعمال مع علامة إنجاز', 'تسجيل ريّة جديدة بمدتها', 'يعمل دون شبكة ويزامن لاحقًا'] },
    { title: 'Gheit', category: 'Farm management', role: role.en, summary: 'A concept for running a farm: plots, today’s tasks and a log of irrigation and harvest.', features: ['The state of every plot at a glance', 'Today’s tasks for the crew with a done mark', 'Log an irrigation with its duration', 'Works offline and syncs later'] }),
]

export const projectsText = {
  // Built-in samples can be hidden from the dashboard.
  showSamples: true,
  ar: {
    label: 'المشاريع', title: 'أفكار تطبيقات يمكنك تجربتها', empty: 'المشاريع قيد التجهيز.', features: 'أبرز الخصائص', stack: 'التقنيات',
    concept: 'نموذج تصوّري', conceptNote: 'المشاريع المعلّمة «نموذج تصوّري» أفكار بأسماء وبيانات تجريبية، وليست أعمالًا لعملاء.', suggested: 'التقنيات المقترحة',
    viewAll: 'كل المشاريع', allTitle: 'كل المشاريع', count: 'عدد المشاريع', filter: 'تصفية حسب التصنيف', all: 'الكل', back: 'العودة إلى المشاريع',
    role: 'الدور', category: 'التصنيف', tryIt: 'جرّب النموذج', tryHint: 'اضغط على الشاشة وتنقّل بين التبويبات. جميع البيانات تجريبية.', screens: 'شاشات التطبيق', screen: 'شاشة', previous: 'السابق', next: 'التالي',
    related: 'مشاريع أخرى', links: 'روابط', progress: 'تقدّم القراءة',
  },
  en: {
    label: 'Work', title: 'App ideas you can tap through', empty: 'Projects are being prepared.', features: 'Key features', stack: 'Stack',
    concept: 'Concept', conceptNote: 'Projects marked “Concept” are ideas with invented names and sample data, not client work.', suggested: 'Suggested stack',
    viewAll: 'View all projects', allTitle: 'All projects', count: 'Projects', filter: 'Filter by category', all: 'All', back: 'Back to projects',
    role: 'Role', category: 'Category', tryIt: 'Try the prototype', tryHint: 'Tap the screen and move between the tabs. All data is sample data.', screens: 'App screens', screen: 'Screen', previous: 'Previous', next: 'Next',
    related: 'Related projects', links: 'Links', progress: 'Reading progress',
  },
}

export const skills = [
  { group: { ar: 'الأساسيات', en: 'Core' }, items: ['Flutter', 'Dart', 'iOS', 'Android', 'Mobile Apps'] },
  { group: { ar: 'البنية وإدارة الحالة', en: 'Architecture and state' }, items: ['Clean Architecture', 'BLoC', 'Cubit', 'Provider', 'Riverpod', 'get_it'] },
  { group: { ar: 'البيانات والخدمات', en: 'Data and services' }, items: ['REST APIs', 'Dio', 'Hive', 'SQLite', 'Firebase', 'Google Maps', 'Push Notifications'] },
  { group: { ar: 'الأدوات والنشر', en: 'Tooling and release' }, items: ['Git', 'GitHub', 'Testing', 'CI/CD', 'App Store', 'Google Play'] },
  { group: { ar: 'العمل', en: 'Work' }, items: ['Team Leadership', 'Product Thinking', 'Business Analysis', 'Delivery'] },
]

export const skillsText = { ar: { label: 'المهارات', title: 'أدوات عملي' }, en: { label: 'Skills', title: 'What I work with' } }
export const experienceText = {
  ar: { label: 'الخبرة', title: 'أين عملت', now: 'حاليًا', companies: 'جهات العمل حتى الآن' },
  en: { label: 'Experience', title: 'Where I have worked', now: 'Now', companies: 'companies so far' },
}
// `availability` shows as a badge only when filled in.
export const contact = {
  ar: { label: 'تواصل', title: 'لنبنِ معًا', accent: 'تطبيقك.', availability: '', note: 'هل لديك فكرة تطبيق؟ أرسل لي تفاصيل المشروع أو فرصة العمل.', github: 'حسابي على GitHub', email: 'البريد الإلكتروني', copy: 'نسخ', copied: 'تم النسخ', linkedin: 'LinkedIn' },
  en: { label: 'Contact', title: "Let's build your", accent: 'app.', availability: '', note: 'Have an app in mind? Send me the details of your project or role.', github: 'My GitHub', email: 'Email', copy: 'Copy', copied: 'Copied', linkedin: 'LinkedIn' },
}
