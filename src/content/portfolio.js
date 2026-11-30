// All site text lives here. Only facts the owner stated himself (and AmanX's public website).
// Do not add anything taken from private repositories without the owner's approval: this repo is public.

export const profile = {
  name: { ar: 'محمد ناجي', en: 'Mohamed Nagy' },
  title: { ar: 'مطوّر Flutter أول · قائد فريق الموبايل', en: 'Senior Flutter Developer · Mobile Team Lead' },
  github: 'https://github.com/0MohamedNagy',
  // Rendered only when filled in.
  email: '',
  linkedin: '',
  photo: 'https://github.com/0MohamedNagy.png?size=640',
}

export const ui = {
  ar: { nav: { about: 'عنّي', services: 'بقدّم إيه', work: 'المشاريع', experience: 'الخبرة', skills: 'المهارات', contact: 'تواصل' }, langSwitch: 'English', theme: 'تبديل المظهر', menu: 'القائمة', top: 'للأعلى', scroll: 'مرّر لأسفل', skip: 'تخطّى للمحتوى', pause: 'إيقاف الحركة', play: 'تشغيل الحركة', home: 'الرئيسية', notFound: 'الصفحة دي مش موجودة.', loading: 'بنحمّل…' },
  en: { nav: { about: 'About', services: 'Services', work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact' }, langSwitch: 'العربية', theme: 'Toggle theme', menu: 'Menu', top: 'Back to top', scroll: 'Scroll', skip: 'Skip to content', pause: 'Pause motion', play: 'Play motion', home: 'Home', notFound: 'This page does not exist.', loading: 'Loading…' },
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
  ar: {
    label: 'عنّي',
    title: ['أفهم البيزنس،', 'أصمّم الحل،', 'وأسلّم التطبيق.'],
    body: [
      'الكود عندي وسيلة. قبل أول شاشة بسأل: مين هيستخدمها؟ وإيه القرار اللي المفروض تسهّله؟',
      'في AmanX أنا مسؤول عن تطبيق الموبايل بشكل كامل، وبقود فريق الموبايل.',
      'بحب التطبيق اللي كوده منظّم وسهل يتفهم، عشان أي ميزة جديدة تدخل من غير ما تكسر اللي قبلها.',
    ],
    points: [{ title: 'قيادة تقنية', text: 'مسؤولية عن تطبيق الموبايل وقيادة فريقه.' }, { title: 'فهم البيزنس', text: 'قرارات تقنية مبنية على احتياج المستخدم وصاحب المشروع.' }],
    facts: [
      { value: 'AmanX', label: 'مطوّر Flutter أول وقائد فريق الموبايل' },
      { value: 'Wazin', label: 'تطوير تطبيقات الموبايل قبلها' },
      { value: 'Flutter', label: 'تطبيق واحد لـ iOS و Android' },
    ],
  },
  en: {
    label: 'About',
    title: ['Understand the business,', 'design the solution,', 'ship the app.'],
    body: [
      'Code is the tool. Before the first screen I ask who will use it and which decision it should make easier.',
      'At AmanX I am responsible for the mobile application as a whole and lead the mobile team.',
      'I like an app whose code is organised and easy to follow, so a new feature can land without breaking the ones before it.',
    ],
    points: [{ title: 'Technical leadership', text: 'Responsible for the mobile app and leading its team.' }, { title: 'Business sense', text: 'Technical decisions driven by what users and owners need.' }],
    facts: [
      { value: 'AmanX', label: 'Senior Flutter Developer and Mobile Team Lead' },
      { value: 'Wazin', label: 'Mobile development before that' },
      { value: 'Flutter', label: 'One app for iOS and Android' },
    ],
  },
}

export const servicesText = {
  ar: { label: 'بقدّم إيه', title: 'من الفكرة لتطبيق في إيد المستخدم', lead: 'الحاجات اللي أقدر أمسكها في مشروع موبايل.' },
  en: { label: 'What I do', title: 'From an idea to an app in someone’s hand', lead: 'The parts of a mobile project I can take on.' },
}

export const services = [
  { icon: '',
    ar: { title: 'تطبيقات Flutter', text: 'تطبيق واحد لـ iOS و Android بواجهات واضحة، بالعربي من اليمين للشمال وبالإنجليزي.', tags: ['iOS', 'Android', 'RTL و LTR'] },
    en: { title: 'Flutter apps', text: 'One app for iOS and Android with clear screens, right-to-left Arabic and left-to-right English.', tags: ['iOS', 'Android', 'RTL and LTR'] } },
  { icon: '',
    ar: { title: 'هيكلة وبنية الكود', text: 'تقسيم الطبقات وإدارة الحالة بحيث الكود يتفهم ويتختبر ويكبر بهدوء.', tags: ['Clean Architecture', 'إدارة الحالة', 'اختبارات'] },
    en: { title: 'App architecture', text: 'Layers and state management set up so the code can be read, tested and grown calmly.', tags: ['Clean Architecture', 'State management', 'Testing'] } },
  { icon: '',
    ar: { title: 'قيادة فريق الموبايل', text: 'تقسيم الشغل، مراجعة الكود، والاتفاق على طريقة عمل الفريق كله يمشي عليها.', tags: ['توزيع المهام', 'مراجعة الكود', 'متابعة التسليم'] },
    en: { title: 'Mobile team leadership', text: 'Splitting the work, reviewing code and agreeing on one way of working the whole team follows.', tags: ['Planning', 'Code review', 'Delivery'] } },
  { icon: '',
    ar: { title: 'تحليل الاحتياج', text: 'تحويل كلام صاحب المشروع لمستخدمين وخطوات وشاشات قبل ما أي كود يتكتب.', tags: ['مسارات المستخدم', 'تحديد النطاق', 'أولويات'] },
    en: { title: 'Requirements analysis', text: 'Turning what the owner says into users, steps and screens before any code is written.', tags: ['User flows', 'Scope', 'Priorities'] } },
]

export const processText = {
  ar: { label: 'طريقة الشغل', title: 'خطوة ورا خطوة', lead: 'كل مرحلة بتطلّع حاجة تقدر تشوفها وتقول رأيك فيها.' },
  en: { label: 'How I work', title: 'One step after another', lead: 'Each stage produces something you can look at and comment on.' },
}

export const process = [
  { ar: { title: 'فهم الاحتياج', text: 'مين المستخدم، وإيه المشكلة، وإيه اللي لو اتحل يبقى التطبيق نجح.' },
    en: { title: 'Understand the need', text: 'Who the user is, what hurts today and what has to be solved for the app to be worth it.' } },
  { ar: { title: 'تحديد النطاق', text: 'نفصل الأساسي عن اللي ممكن يستنى، ونتفق على أول نسخة.' },
    en: { title: 'Set the scope', text: 'Separate what is essential from what can wait, and agree on the first version.' } },
  { ar: { title: 'رسم المسارات', text: 'الشاشات وترتيبها وحالات الفراغ والخطأ قبل التنفيذ.' },
    en: { title: 'Map the flows', text: 'Screens, their order, and the empty and error states, before building.' } },
  { ar: { title: 'البناء', text: 'هيكلة واضحة، وأجزاء صغيرة بتتسلّم وتتجرّب أول بأول.' },
    en: { title: 'Build', text: 'A clear structure, delivered in small parts that can be tried as they arrive.' } },
  { ar: { title: 'المراجعة والاختبار', text: 'مراجعة كود وتجربة على أجهزة ومقاسات ولغتين.' },
    en: { title: 'Review and test', text: 'Code review, then trying it on devices, sizes and both languages.' } },
  { ar: { title: 'الإطلاق والمتابعة', text: 'تجهيز النسخة للمتاجر، ومتابعة الملاحظات بعد ما الناس تستخدمه.' },
    en: { title: 'Release and follow up', text: 'Prepare the store build, then follow what people report once they use it.' } },
]

export const experience = [
  { company: 'AmanX', current: true, url: 'https://amanx.sa',
    ar: { role: 'مطوّر Flutter أول · قائد فريق الموبايل', about: 'منصة سعودية لإدارة شركات الحراسة الأمنية.', points: ['مسؤول عن تطبيق الموبايل في المشروع بشكل عام', 'قيادة فريق الموبايل'] },
    en: { role: 'Senior Flutter Developer · Mobile Team Lead', about: 'A Saudi platform for managing security guard companies.', points: ['Responsible for the project’s mobile application as a whole', 'Leading the mobile team'] } },
  { company: 'Wazin · وازن', current: false, url: '', ar: { role: 'تطوير تطبيقات الموبايل', about: '', points: [] }, en: { role: 'Mobile development', about: '', points: [] } },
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
    { title: 'نوبتي', category: 'العمليات الميدانية', role: role.ar, summary: 'تصوّر لتطبيق أفراد الأمن: نوبة اليوم، تسجيل الحضور، جولة نقاط المرور، وبلاغ سريع للمشرف.', features: ['نوبة اليوم وموقعها في أول شاشة', 'تسجيل حضور وانصراف بضغطة واحدة', 'جولة نقاط مرور بتتعلّم واحدة واحدة', 'بلاغ بنوع ودرجة أهمية'] },
    { title: 'Nobty', category: 'Field operations', role: role.en, summary: 'A concept for security guards: today’s shift, check-in, a patrol round of checkpoints and a quick report to the supervisor.', features: ['Today’s shift and site on the first screen', 'Check in and out with one tap', 'A patrol round ticked off point by point', 'Reports with a type and a priority'] }),
  sample('wholesale', '#0f6b57', flutter('Riverpod', 'REST API', 'Hive'),
    { title: 'جملة', category: 'تجارة بالجملة', role: role.ar, summary: 'تصوّر لتطبيق طلبات بين تاجر الجملة والمحلات: كتالوج بالكرتونة، سلة، ومتابعة الطلب.', features: ['كتالوج بأقسام وسعر للكرتونة', 'تعديل الكمية من القائمة مباشرة', 'سلة بإجمالي محدّث لحظيًا', 'متابعة حالة الطلب خطوة بخطوة'] },
    { title: 'Gomla', category: 'B2B wholesale', role: role.en, summary: 'A concept for ordering between a wholesaler and shops: a catalogue by the carton, a cart and order tracking.', features: ['Catalogue by category with carton prices', 'Change quantities right in the list', 'A cart whose total updates as you go', 'Order status step by step'] }),
  sample('delivery', '#b3431b', flutter('Cubit', 'Google Maps', 'Firebase'),
    { title: 'مِرسال', category: 'الشحن والتوصيل', role: role.ar, summary: 'تصوّر لتطبيق مندوب التوصيل: خط السير، تفاصيل الشحنة، وتأكيد التسليم.', features: ['شحنات اليوم مرتبة على خط السير', 'تفاصيل العنوان والتحصيل في شاشة واحدة', 'تأكيد التسليم برمز من المستلم', 'ملخص اليوم من المسلَّم والمتبقي'] },
    { title: 'Mersal', category: 'Delivery and shipping', role: role.en, summary: 'A concept for a courier: the route, shipment details and delivery confirmation.', features: ['Today’s shipments ordered along the route', 'Address and cash to collect on one screen', 'Delivery confirmed with the recipient’s code', 'A day summary of delivered and remaining'] }),
  sample('clinic', '#0b6a86', flutter('BLoC', 'REST API', 'Local notifications'),
    { title: 'متابعة', category: 'صحة', role: role.ar, summary: 'تصوّر لتطبيق متابعة المريض مع العيادة: الموعد الجاي، أدوية اليوم، وسجل القياسات.', features: ['الموعد الجاي وتعليماته', 'أدوية اليوم بعلامة لكل جرعة', 'تسجيل قياس جديد ورسم بسيط للتغيّر', 'أسئلة تتكتب للدكتور قبل الزيارة'] },
    { title: 'Motabaa', category: 'Health', role: role.en, summary: 'A concept for following up with a clinic: the next visit, today’s medicines and a log of readings.', features: ['The next visit and its instructions', 'Today’s medicines, one tick per dose', 'Add a reading and see the change', 'Note questions for the doctor before the visit'] }),
  sample('salon', '#8a2f6b', flutter('Provider', 'Firebase', 'Push notifications'),
    { title: 'ميعادك', category: 'حجوزات', role: role.ar, summary: 'تصوّر لتطبيق حجز صالون: اختيار الخدمة والمختص والوقت، وإدارة الحجز.', features: ['خدمات بمدة وسعر واضحين', 'اختيار المختص واليوم والساعة', 'ملخص قبل تأكيد الحجز', 'إلغاء أو تعديل من شاشة حجوزاتي'] },
    { title: 'Miaadak', category: 'Booking', role: role.en, summary: 'A concept for salon booking: pick a service, a specialist and a time, then manage the booking.', features: ['Services with clear duration and price', 'Choose specialist, day and hour', 'A summary before confirming', 'Cancel or change from My bookings'] }),
  sample('farm', '#4a6b16', flutter('Clean Architecture', 'SQLite', 'Offline sync'),
    { title: 'غيط', category: 'زراعة', role: role.ar, summary: 'تصوّر لتطبيق إدارة مزرعة: القطع، مهام اليوم، وسجل الري والحصاد.', features: ['حالة كل قطعة أرض في نظرة', 'مهام اليوم للعمال بعلامة إنجاز', 'تسجيل رية جديدة بالمدة', 'يشتغل من غير شبكة ويزامن بعدين'] },
    { title: 'Gheit', category: 'Farm management', role: role.en, summary: 'A concept for running a farm: plots, today’s tasks and a log of irrigation and harvest.', features: ['The state of every plot at a glance', 'Today’s tasks for the crew with a done mark', 'Log an irrigation with its duration', 'Works offline and syncs later'] }),
]

export const projectsText = {
  // Built-in samples can be hidden from the dashboard.
  showSamples: true,
  ar: {
    label: 'المشاريع', title: 'أفكار تطبيقات تقدر تجرّبها', empty: 'المشاريع قيد التجهيز.', features: 'أهم الخصائص', stack: 'التقنيات',
    concept: 'نموذج تصوّري', conceptNote: 'النماذج المعلّمة «تصوّري» أفكار بأسماء وبيانات تجريبية، مش شغل لعملاء.', suggested: 'تقنيات مقترحة',
    viewAll: 'كل المشاريع', allTitle: 'كل المشاريع', count: 'عدد المشاريع', filter: 'تصفية حسب التصنيف', all: 'الكل', back: 'رجوع للمشاريع',
    role: 'الدور', category: 'التصنيف', tryIt: 'جرّب النموذج', tryHint: 'اضغط على الشاشة واتنقّل بين التبويبات. كل البيانات تجريبية.', screens: 'شاشات التطبيق', screen: 'شاشة', previous: 'السابق', next: 'التالي',
    related: 'مشاريع تانية', links: 'روابط', progress: 'تقدّم القراءة',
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
  { group: { ar: 'الأساس', en: 'Core' }, items: ['Flutter', 'Dart', 'iOS', 'Android', 'Mobile Apps'] },
  { group: { ar: 'البنية وإدارة الحالة', en: 'Architecture and state' }, items: ['Clean Architecture', 'BLoC', 'Cubit', 'Provider', 'Riverpod', 'get_it'] },
  { group: { ar: 'البيانات والخدمات', en: 'Data and services' }, items: ['REST APIs', 'Dio', 'Hive', 'SQLite', 'Firebase', 'Google Maps', 'Push Notifications'] },
  { group: { ar: 'الأدوات والنشر', en: 'Tooling and release' }, items: ['Git', 'GitHub', 'Testing', 'CI/CD', 'App Store', 'Google Play'] },
  { group: { ar: 'العمل', en: 'Work' }, items: ['Team Leadership', 'Product Thinking', 'Business Analysis', 'Delivery'] },
]

export const skillsText = { ar: { label: 'المهارات', title: 'اللي بشتغل بيه' }, en: { label: 'Skills', title: 'What I work with' } }
export const experienceText = { ar: { label: 'الخبرة', title: 'فين اشتغلت', now: 'حاليًا' }, en: { label: 'Experience', title: 'Where I have worked', now: 'Now' } }
export const contact = {
  ar: { label: 'تواصل', title: 'عندك فكرة تطبيق؟', accent: 'خلّينا نبنيها.', note: 'ابعت لي تفاصيل المشروع أو الفرصة.', github: 'حسابي على GitHub', email: 'البريد', copy: 'نسخ', copied: 'اتنسخ', linkedin: 'LinkedIn' },
  en: { label: 'Contact', title: 'Have an app in mind?', accent: "Let's build it.", note: 'Send me the details of your project or role.', github: 'My GitHub', email: 'Email', copy: 'Copy', copied: 'Copied', linkedin: 'LinkedIn' },
}
