// All site text lives here. Only facts the owner stated himself (and AmanX's public website).
// Do not add anything taken from private repositories without the owner's approval: this repo is public.

export const profile = {
  name: { ar: 'محمد ناجي', en: 'Mohamed Nagy' },
  title: { ar: 'مهندس برمجيات أول', en: 'Senior Software Engineer' },
  github: 'https://github.com/0MohamedNagy',
  // Rendered only when filled in.
  email: 'mn877007@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohamed-nagy-24a96a230/',
  photo: '/portrait.webp',
  // The small round face in the header and footer.
  avatar: '/avatar.webp',
}

export const ui = {
  ar: { nav: { about: 'عنّي', services: 'الخدمات', work: 'المشاريع', education: 'التعليم', experience: 'الخبرة', skills: 'المهارات', contact: 'تواصل' }, langSwitch: 'English', theme: 'تبديل المظهر', menu: 'القائمة', top: 'العودة للأعلى', scroll: 'مرّر للأسفل', skip: 'انتقل إلى المحتوى', pause: 'إيقاف الحركة', play: 'تشغيل الحركة', home: 'الرئيسية', notFound: 'هذه الصفحة غير موجودة.', loading: 'جارٍ التحميل…' },
  en: { nav: { about: 'About', services: 'Services', work: 'Work', education: 'Education', experience: 'Experience', skills: 'Skills', contact: 'Contact' }, langSwitch: 'العربية', theme: 'Toggle theme', menu: 'Menu', top: 'Back to top', scroll: 'Scroll', skip: 'Skip to content', pause: 'Pause motion', play: 'Play motion', home: 'Home', notFound: 'This page does not exist.', loading: 'Loading…' },
}

export const hero = {
  ar: { eyebrow: 'مهندس برمجيات أول · قائد فريق تطبيقات الموبايل', headline: 'من الفكرة إلى منظومة تعمل.', lead: 'نصمّم ونبني تطبيقات الموبايل ومواقع الويب والأنظمة المتكاملة، انطلاقًا من احتياج عملك ومستخدميك.', primary: 'اكتشف خدماتنا', secondary: 'تواصل معي' },
  en: { eyebrow: 'Senior Software Engineer · Mobile Team Lead', headline: 'From an idea to a working system.', lead: 'We design and build mobile apps, websites and complete systems, starting from what your business and its users need.', primary: 'Explore our services', secondary: 'Contact me' },
}

export const stats = [
  { value: 'iOS · Android', ar: 'تطبيقات من قاعدة كود واحدة', en: 'apps from one codebase' },
  { value: 'Web · Backend', ar: 'مواقع ولوحات تحكم وأنظمة', en: 'sites, dashboards, systems' },
  { value: 'AmanX', ar: 'قائد فريق الموبايل', en: 'mobile team lead' },
]

export const about = {
  ar: {
    label: 'عنّي',
    title: ['أفهم.', 'أصمّم.', 'أُنجز.'],
    body: [
      'الكود عندي وسيلة لا غاية. قبل تصميم أول شاشة أسأل: من سيستخدمها؟ وأي قرار يجب أن تسهّله؟',
      'أهتم بأن يكون الكود منظّمًا وسهل الفهم، حتى تُضاف كل ميزة جديدة دون أن تُربك ما قبلها.',
    ],
    points: [
      { title: 'قيادة تقنية', text: 'مسؤولية كاملة عن تطبيق الموبايل، وقيادة الفريق الذي يبنيه.' },
      { title: 'فهم احتياج العمل', text: 'قرارات تقنية تنطلق من احتياج المستخدم وصاحب المشروع.' },
      { title: 'من التطبيق إلى الخادم', text: 'موبايل وويب ولوحة تحكم وباك إند ضمن تصوّر واحد.' },
      { title: 'بنية قابلة للنمو', text: 'Clean Architecture وإدارة حالة منظّمة، لتُضاف الميزات بثقة.' },
    ],
    facts: [
      { value: '4', label: 'جهات عملت بها' },
      { value: '6', label: 'نماذج تصوّرية تفاعلية يمكنك تجربتها' },
    ],
    offer: {
      label: 'الخدمات', title: 'ما الذي نبنيه لك؟', lead: 'من تطبيق واحد إلى منظومة كاملة، من الفكرة حتى الإطلاق.', cta: 'ابدأ مشروعك',
      items: [
        { icon: 'phone', title: 'تطبيقات الموبايل', text: 'تطبيقات iOS وAndroid بـ Flutter، من التصميم حتى النشر على المتجرين.' },
        { icon: 'globe', title: 'مواقع الويب', text: 'مواقع تعريفية ومنصات تعمل بسلاسة على الموبايل والكمبيوتر.' },
        { icon: 'grid', title: 'لوحات التحكم', text: 'لوحة لإدارة المحتوى والمستخدمين والطلبات، بصلاحيات واضحة.' },
        { icon: 'database', title: 'الباك إند وواجهات API', text: 'قواعد بيانات وواجهات برمجية تربط أجزاء النظام ببعضها.' },
        { icon: 'layers', title: 'منظومة متكاملة', text: 'تطبيق وموقع ولوحة تحكم وباك إند، تُصمَّم معًا لتعمل نظامًا واحدًا.' },
      ],
    },
  },
  en: {
    label: 'About',
    title: ['Think.', 'Design.', 'Ship.'],
    body: [
      'Code is a means, not the goal. Before the first screen I ask who will use it and which decision it should make easier.',
      'I like code that is organised and easy to follow, so a new feature can land without breaking what came before it.',
    ],
    points: [
      { title: 'Technical leadership', text: 'Responsible for the mobile app and leading its team.' },
      { title: 'Business sense', text: 'Technical decisions driven by what users and owners need.' },
      { title: 'From app to server', text: 'Mobile, web, dashboard and backend planned as one picture.' },
      { title: 'Built to grow', text: 'Clean Architecture and organised state management, so new features are added with confidence.' },
    ],
    facts: [
      { value: '4', label: 'companies I have worked with' },
      { value: '6', label: 'interactive app concepts to try' },
    ],
    offer: {
      label: 'Services', title: 'What can we build for you?', lead: 'From a single app to a complete system, from idea to launch.', cta: 'Start your project',
      items: [
        { icon: 'phone', title: 'Mobile apps', text: 'iOS and Android apps with Flutter, from design to publishing on both stores.' },
        { icon: 'globe', title: 'Websites', text: 'Company sites and platforms that work smoothly on phones and computers.' },
        { icon: 'grid', title: 'Dashboards', text: 'A panel to manage content, users and orders, with clear permissions.' },
        { icon: 'database', title: 'Backend and APIs', text: 'Databases and APIs that connect the parts of the system.' },
        { icon: 'layers', title: 'Complete system', text: 'App, website, dashboard and backend, designed together to work as one.' },
      ],
    },
  },
}

// An empty list hides the section. Item shape: { example, ar: { degree, school, years, note }, en }.
export const education = [
  { example: false,
    ar: { degree: 'بكالوريوس نظم المعلومات الإدارية', school: 'HICMIC', years: '2018 – 2022', note: 'القاهرة الجديدة' },
    en: { degree: 'Bachelor’s degree in Management Information Systems', school: 'HICMIC', years: '2018 – 2022', note: 'New Cairo' } },
]

export const educationText = {
  ar: { label: 'التعليم', title: 'مسيرة التعلّم', lead: 'الدراسة وراء الخبرة العملية.', example: 'مثال' },
  en: { label: 'Education', title: 'Where I learned', lead: 'The study behind the work.', example: 'Example' },
}

export const experience = [
  { company: 'AmanX', current: true, url: 'https://amanx.sa', logo: 'https://amanx.sa/app-Icon.png',
    ar: { type: 'دوام كامل', role: 'مطوّر تطبيقات موبايل أول · قائد فريق تطبيقات الموبايل', about: 'منصة سعودية لإدارة شركات الحراسة الأمنية.', points: ['مسؤول عن تطبيق الموبايل بالكامل', 'أقود فريق الموبايل'] },
    en: { type: 'Full-time', role: 'Senior Mobile Application Developer · Mobile Team Lead', about: 'A Saudi platform for managing security guard companies.', points: ['Responsible for the whole mobile application', 'Leading the mobile team'] } },
  { company: 'Cartly', current: true, url: 'https://cartly.sa', logo: 'https://cartly.sa/icons/icon-192.png',
    ar: { type: 'دوام جزئي', role: 'مطوّر تطبيقات موبايل أول', about: '', points: [] },
    en: { type: 'Part-time', role: 'Senior Mobile Application Developer', about: '', points: [] } },
  { company: 'The Tailor Web Development', current: false, url: '', logo: '',
    ar: { type: '', role: 'مطوّر تطبيقات موبايل (Flutter)', about: 'شركة تطوير ويب في مدينة 6 أكتوبر.', points: [] },
    en: { type: '', role: 'Mobile developer (Flutter)', about: 'A web development company in 6th of October City.', points: [] } },
  { company: 'Hotel Task', current: false, url: '', logo: '',
    ar: { type: 'عن بُعد', role: 'مطوّر تطبيقات موبايل (Flutter)', about: 'العمل على أنظمة للحجز وإدارة الفنادق.', points: [] },
    en: { type: 'Remote', role: 'Mobile developer (Flutter)', about: 'Work on booking and hotel management systems.', points: [] } },
]

// Sample concept apps: invented products with sample data, not client work. They are marked
// `concept: true` and shown until real projects are published from the dashboard.
// Shape: docs/team/13-cms.md.
const flutter = (...rest) => ['Flutter', 'Dart', ...rest]
const sample = (id, accent, stack, ar, en) => ({
  id: `sample-${id}`, slug: id, concept: true, builtin: true, accent, demo: id, screens: [], icon: '', cover: '', links: [], stack, ar, en,
})
// A concept has no role to show: the badge already says what it is.
const role = { ar: '', en: '' }

export const projects = [
  sample('guard', '#2442d6', flutter('BLoC', 'Google Maps', 'Push notifications'),
    { title: 'نوبتي', category: 'العمليات الميدانية', role: role.ar, summary: 'تصوّر لتطبيق أفراد الأمن: نوبة اليوم، وتسجيل الحضور، وجولة على نقاط التفتيش، وبلاغ سريع للمشرف.', features: ['نوبة اليوم وموقعها في الشاشة الأولى', 'تسجيل الحضور والانصراف بضغطة واحدة', 'جولة تُعلَّم فيها نقاط التفتيش واحدة تلو الأخرى', 'بلاغ يُحدَّد فيه النوع ودرجة الأهمية'] },
    { title: 'Nobty', category: 'Field operations', role: role.en, summary: 'A concept for security guards: today’s shift, check-in, a patrol round of checkpoints and a quick report to the supervisor.', features: ['Today’s shift and site on the first screen', 'Check in and out with one tap', 'A patrol round ticked off point by point', 'Reports with a type and a priority'] }),
  sample('wholesale', '#0f6b57', flutter('Riverpod', 'REST API', 'Hive'),
    { title: 'جملة', category: 'تجارة الجملة', role: role.ar, summary: 'تصوّر لتطبيق طلبات يربط تاجر الجملة بالمحلات: كتالوج بأسعار الكرتونة، وسلة، ومتابعة للطلب.', features: ['كتالوج مقسّم إلى أقسام مع سعر الكرتونة', 'تعديل الكمية من القائمة مباشرة', 'سلة يتحدّث إجماليها فورًا', 'متابعة حالة الطلب خطوة بخطوة'] },
    { title: 'Gomla', category: 'B2B wholesale', role: role.en, summary: 'A concept for ordering between a wholesaler and shops: a catalogue by the carton, a cart and order tracking.', features: ['Catalogue by category with carton prices', 'Change quantities right in the list', 'A cart whose total updates as you go', 'Order status step by step'] }),
  sample('delivery', '#b3431b', flutter('Cubit', 'Google Maps', 'Firebase'),
    { title: 'مِرسال', category: 'الشحن والتوصيل', role: role.ar, summary: 'تصوّر لتطبيق مندوب التوصيل: خط السير، وتفاصيل الشحنة، وتأكيد التسليم.', features: ['شحنات اليوم مرتّبة حسب خط السير', 'العنوان والمبلغ المطلوب تحصيله في شاشة واحدة', 'تأكيد التسليم برمز من المستلم', 'ملخص اليوم: ما سُلّم وما تبقّى'] },
    { title: 'Mersal', category: 'Delivery and shipping', role: role.en, summary: 'A concept for a courier: the route, shipment details and delivery confirmation.', features: ['Today’s shipments ordered along the route', 'Address and cash to collect on one screen', 'Delivery confirmed with the recipient’s code', 'A day summary: delivered and remaining'] }),
  sample('clinic', '#0b6a86', flutter('BLoC', 'REST API', 'Local notifications'),
    { title: 'متابعة', category: 'الصحة', role: role.ar, summary: 'تصوّر لتطبيق متابعة المريض مع العيادة: الموعد القادم، وأدوية اليوم، وسجل القياسات.', features: ['الموعد القادم وتعليماته', 'أدوية اليوم مع علامة لكل جرعة', 'تسجيل قياس جديد مع رسم بسيط للتغيّر', 'أسئلة تُدوَّن للطبيب قبل الزيارة'] },
    { title: 'Motabaa', category: 'Health', role: role.en, summary: 'A concept for following up with a clinic: the next visit, today’s medicines and a log of readings.', features: ['The next visit and its instructions', 'Today’s medicines, one tick per dose', 'Add a reading and see the change', 'Note questions for the doctor before the visit'] }),
  sample('salon', '#8a2f6b', flutter('Provider', 'Firebase', 'Push notifications'),
    { title: 'ميعادك', category: 'الحجوزات', role: role.ar, summary: 'تصوّر لتطبيق حجز صالون: اختيار الخدمة والمختص والوقت، وإدارة الحجز.', features: ['خدمات واضحة المدة والسعر', 'اختيار المختص واليوم والساعة', 'ملخص قبل تأكيد الحجز', 'إلغاء الحجز من شاشة «حجوزاتي»'] },
    { title: 'Miaadak', category: 'Booking', role: role.en, summary: 'A concept for salon booking: pick a service, a specialist and a time, then manage the booking.', features: ['Services with clear duration and price', 'Choose specialist, day and hour', 'A summary before confirming', 'Cancel from My bookings'] }),
  sample('farm', '#4a6b16', flutter('Clean Architecture', 'SQLite', 'Offline sync'),
    { title: 'غيط', category: 'الزراعة', role: role.ar, summary: 'تصوّر لتطبيق إدارة مزرعة: قطع الأرض، ومهام اليوم، وسجل الري والحصاد.', features: ['حالة كل قطعة أرض بنظرة واحدة', 'مهام اليوم للعمال مع علامة إنجاز', 'تسجيل ريّة جديدة بمدتها', 'يعمل دون اتصال بالإنترنت، ويزامن البيانات لاحقًا'] },
    { title: 'Gheit', category: 'Farm management', role: role.en, summary: 'A concept for running a farm: plots, today’s tasks and a log of irrigation and harvest.', features: ['The state of every plot at a glance', 'Today’s tasks for the crew with a done mark', 'Log an irrigation with its duration', 'Works offline and syncs later'] }),
]

export const projectsText = {
  // Built-in samples can be hidden from the dashboard.
  showSamples: true,
  ar: {
    label: 'المشاريع', title: 'أفكار تطبيقات يمكنك تجربتها', empty: 'المشاريع قيد التجهيز.', features: 'أبرز المزايا', stack: 'التقنيات',
    concept: 'نموذج تصوّري', conceptNote: 'المشاريع التي تحمل علامة «نموذج تصوّري» أفكار بأسماء وبيانات تجريبية، وليست أعمالًا لعملاء.', suggested: 'تقنيات مقترحة',
    viewAll: 'كل المشاريع', allTitle: 'كل المشاريع', count: 'عدد المشاريع', filter: 'تصفية حسب التصنيف', all: 'الكل', back: 'العودة إلى المشاريع',
    role: 'الدور', category: 'التصنيف', tryIt: 'جرّب النموذج', tryHint: 'اضغط على الشاشة وتنقّل بين التبويبات. جميع البيانات تجريبية.', screens: 'شاشات التطبيق', screen: 'شاشة', previous: 'السابق', next: 'التالي',
    related: 'مشاريع أخرى', links: 'روابط', progress: 'تقدّم القراءة',
  },
  en: {
    label: 'Work', title: 'App ideas you can try', empty: 'Projects are being prepared.', features: 'Key features', stack: 'Stack',
    concept: 'Concept', conceptNote: 'Projects marked “Concept” are ideas with invented names and sample data, not client work.', suggested: 'Suggested stack',
    viewAll: 'View all projects', allTitle: 'All projects', count: 'Projects', filter: 'Filter by category', all: 'All', back: 'Back to projects',
    role: 'Role', category: 'Category', tryIt: 'Try the prototype', tryHint: 'Tap the screen and move between the tabs. All data is sample data.', screens: 'App screens', screen: 'Screen', previous: 'Previous', next: 'Next',
    related: 'More projects', links: 'Links', progress: 'Reading progress',
  },
}

export const skills = [
  { group: { ar: 'الأساسيات', en: 'Core' }, items: ['Flutter', 'Dart', 'iOS', 'Android'] },
  { group: { ar: 'البنية وإدارة الحالة', en: 'Architecture and state' }, items: ['Clean Architecture', 'MVVM', 'BLoC', 'Cubit', 'Provider', 'Riverpod', 'get_it'] },
  { group: { ar: 'البيانات والخدمات', en: 'Data and services' }, items: ['REST APIs', 'Dio', 'Hive', 'SQLite', 'Firebase', 'Google Maps', 'Push Notifications', 'Real-time Chat', 'Geofencing'] },
  { group: { ar: 'الأدوات والنشر', en: 'Tooling and release' }, items: ['Git', 'GitHub', 'Postman', 'Agile', 'Testing', 'CI/CD', 'App Store', 'Google Play'] },
  { group: { ar: 'القيادة وفهم العمل', en: 'Leadership and business' }, items: ['Team Leadership', 'Product Thinking', 'Business Analysis'] },
]

export const skillsText = {
  ar: { label: 'المهارات', title: 'مهاراتي التقنية', lead: 'التقنيات والممارسات التي أعتمد عليها في بناء التطبيقات وقيادة العمل.' },
  en: { label: 'Skills', title: 'Technical skills', lead: 'The technologies and practices I rely on to build apps and lead the work.' },
}
export const experienceText = {
  ar: { label: 'الخبرة', title: 'خبرتي العملية', now: 'حاليًا', companies: 'جهات عمل' },
  en: { label: 'Experience', title: 'Work experience', now: 'Now', companies: 'companies' },
}
// `availability` shows as a badge only when filled in. In `form`, {min} and {max} are filled in by the page.
export const contact = {
  ar: {
    label: 'تواصل', title: 'لنبنِ معًا', accent: 'مشروعك.', availability: '', note: 'لديك فكرة تطبيق أو موقع أو نظام، أو فرصة عمل؟ أرسل التفاصيل.', email: 'البريد', linkedin: 'LinkedIn',
    next: { title: 'ماذا تكتب في رسالتك؟', one: 'لمشروع جديد: ما تريد بناءه ومن سيستخدمه.', two: 'لفرصة عمل: تفاصيل الوظيفة وطبيعة الفريق.', three: 'وفي الحالتين: بريدًا إلكترونيًا صحيحًا لأتمكّن من الرد عليك.' },
    form: {
      title: 'أرسل رسالة', name: 'الاسم', email: 'البريد الإلكتروني', topic: 'الموضوع',
      topics: { app: 'مشروع برمجي', job: 'فرصة عمل', other: 'موضوع آخر' },
      message: 'الرسالة', messageHint: 'من {min} إلى {max} حرف.', tooLong: 'تجاوزت الحد المسموح به.',
      send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…',
      errors: {
        nameRequired: 'اكتب اسمك.', nameShort: 'الاسم قصير جدًا: حرفان على الأقل.', nameLong: 'الاسم طويل جدًا: 80 حرفًا على الأكثر.',
        emailRequired: 'اكتب بريدك الإلكتروني.', emailInvalid: 'اكتب بريدًا إلكترونيًا صحيحًا مثل name@example.com.',
        topicRequired: 'اختر موضوع الرسالة.',
        messageRequired: 'اكتب رسالتك.', messageShort: 'الرسالة قصيرة جدًا: {min} أحرف على الأقل.', messageLong: 'الرسالة طويلة جدًا: {max} حرف على الأكثر.',
      },
      fail: {
        network: 'تعذّر التأكد من وصول رسالتك. تحقّق من اتصالك ثم أعد المحاولة، فما كتبته محفوظ هنا.',
        rate_limited: 'استُقبلت رسائل كثيرة خلال وقت قصير. أعد المحاولة لاحقًا. ما كتبته ما زال هنا.',
        not_set_up: 'تعذّر استقبال الرسائل حاليًا. ما كتبته ما زال هنا.',
        server: 'حدث خطأ ولم تُرسل رسالتك. أعد المحاولة لاحقًا. ما كتبته ما زال هنا.',
      },
      success: { title: 'وصلت رسالتك', text: 'احتفظ برقم التذكرة للرجوع إليه.', ticket: 'رقم التذكرة', again: 'إرسال رسالة أخرى' },
    },
  },
  en: {
    label: 'Contact', title: "Let's build your", accent: 'project.', availability: '', note: 'Have an app, website or system in mind, or an open role? Send the details.', email: 'Email', linkedin: 'LinkedIn',
    next: { title: 'What to include', one: 'For a new project: what you want built and who will use it.', two: 'For a job: the role and the team around it.', three: 'In both cases: a working email address, so I can reply.' },
    form: {
      title: 'Send a message', name: 'Name', email: 'Email address', topic: 'Topic',
      topics: { app: 'Software project', job: 'Job opportunity', other: 'Something else' },
      message: 'Message', messageHint: '{min} to {max} characters.', tooLong: 'Over the limit.',
      send: 'Send message', sending: 'Sending…',
      errors: {
        nameRequired: 'Enter your name.', nameShort: 'The name is too short: at least 2 characters.', nameLong: 'The name is too long: 80 characters at most.',
        emailRequired: 'Enter your email address.', emailInvalid: 'Enter a valid address, like name@example.com.',
        topicRequired: 'Choose a topic.',
        messageRequired: 'Write your message.', messageShort: 'The message is too short: at least {min} characters.', messageLong: 'The message is too long: {max} characters at most.',
      },
      fail: {
        network: 'Your message could not be confirmed. Check your connection and try again. What you typed is still here.',
        rate_limited: 'Too many messages in a short time. Please try again later. What you typed is still here.',
        not_set_up: 'Messages cannot be received at the moment. What you typed is still here.',
        server: 'Something went wrong and your message was not sent. Please try again later. What you typed is still here.',
      },
      success: { title: 'Your message was received', text: 'Keep the ticket number for reference.', ticket: 'Ticket number', again: 'Send another message' },
    },
  },
}
