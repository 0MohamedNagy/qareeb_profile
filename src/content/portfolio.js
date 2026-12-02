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
  ar: { nav: { about: 'كيف نعمل', services: 'الخدمات', work: 'المشاريع', education: 'التعليم', experience: 'الخبرة', skills: 'المهارات', contact: 'تواصل' }, langSwitch: 'English', theme: 'تبديل المظهر', menu: 'القائمة', top: 'العودة للأعلى', scroll: 'مرّر للأسفل', skip: 'انتقل إلى المحتوى', pause: 'إيقاف الحركة', play: 'تشغيل الحركة', home: 'الرئيسية', notFound: 'هذه الصفحة غير موجودة.', loading: 'جارٍ التحميل…', demoFailed: 'تعذّر تحميل هذا الجزء.', retry: 'أعد المحاولة' },
  en: { nav: { about: 'How we work', services: 'Services', work: 'Work', education: 'Education', experience: 'Experience', skills: 'Skills', contact: 'Contact' }, langSwitch: 'العربية', theme: 'Toggle theme', menu: 'Menu', top: 'Back to top', scroll: 'Scroll', skip: 'Skip to content', pause: 'Pause motion', play: 'Play motion', home: 'Home', notFound: 'This page does not exist.', loading: 'Loading…', demoFailed: 'This part could not be loaded.', retry: 'Try again' },
}

export const hero = {
  ar: { eyebrow: 'مهندس برمجيات أول', headline: 'فكرتك، جاهزة للإطلاق.', lead: 'نصمّم ونبني تطبيقات الموبايل والمواقع ولوحات التحكم، وكل ما يعمل خلفها، بما يناسب عملك وعملاءك.', primary: 'شاهد أعمالنا', secondary: 'ابدأ مشروعك' },
  en: { eyebrow: 'Senior Software Engineer', headline: 'Your idea, ready to launch.', lead: 'We design and build mobile apps, websites and dashboards, and everything that runs behind them, around your business and your customers.', primary: 'See our work', secondary: 'Start your project' },
}

// Optional figures under the intro ({ value, ar, en }); none are shown while the list is empty.
export const stats = []

export const about = {
  ar: {
    label: 'كيف نعمل',
    title: ['نفهم.', 'نرسم.', 'نبني.', 'نُطلق.'],
    // The heading above the steps; `title` above is the name of each step.
    headline: ['كيف تتحوّل فكرتك', 'إلى تطبيق؟'],
    body: [
      'البرمجة عندنا وسيلة لا غاية: نسأل أولًا من سيستخدم الشاشة، وأي قرار يجب أن تسهّله.',
    ],
    points: [
      { title: 'قيادة فريق الموبايل', text: 'نقود فريق التطبيقات ونتابع العمل حتى يصل التطبيق إلى مستخدميه.' },
      { title: 'يكبر معك', text: 'نبني بطريقة منظّمة، فتُضاف ميزات جديدة لاحقًا دون البدء من جديد.' },
    ],
    facts: [],
    // The interactive example: one screen goes from questions to a sketch to a working app.
    journey: {
      pick: 'اختر فكرة، وشاهد كيف نحوّلها إلى تطبيق', next: 'المرحلة التالية', again: 'ابدأ من جديد', cta: 'ابدأ مشروعك', open: 'شاهد المشروع كاملًا', gets: 'ما تخرج به في هذه المرحلة', back: 'المرحلة السابقة', live: 'تم الإطلاق',
      who: 'من سيستخدمه؟', decision: 'ما القرار الذي تسهّله الشاشة؟', pain: 'ما الذي يعطّله اليوم؟',
      stages: [
        { icon: 'bulb', text: 'قبل أي تصميم نفهم من سيستخدم التطبيق، وما الذي يريد إنجازه.', checks: ['المستخدم وهدفه', 'القرار الأهم في الشاشة', 'العقبة المطلوب إزالتها'] },
        { icon: 'blocks', text: 'نرتّب الشاشة حول ذلك القرار في رسم مبدئي، ونعدّله معك قبل البناء.', checks: ['المحتوى مرتّب حسب أهميته', 'إجراء رئيسي واحد وواضح', 'تعديل سريع قبل البناء'] },
        { icon: 'phone', text: 'نبني الشاشة ونربطها ببيانات حقيقية. الآن دورك: التطبيق أمامك، تنقّل بين شاشاته وجرّبه.', checks: ['بناء منظّم يسهل تطويره', 'شاشات الانتظار والأخطاء', 'تطبيق تجرّبه بنفسك'] },
        { icon: 'rocket', text: 'نختبر كل شيء ثم ننشر التطبيق، فتكتمل الصورة: تطبيق ولوحة تحكم وبيانات تعمل معًا.', checks: ['نشر التطبيق للمستخدمين', 'لوحة تحكم تديره منها', 'ميزات جديدة لاحقًا دون البدء من جديد'] },
      ],
      ideas: [
        { name: 'متجر', demo: 'wholesale', icon: 'store', user: 'صاحب محل يعيد طلب بضاعته', problem: 'الطلب بالمكالمات ونسيان بعض الأصناف', choice: 'ماذا أطلب اليوم؟' },
        { name: 'حجز موعد', demo: 'salon', icon: 'calendar', user: 'عميل يريد موعدًا دون مكالمات', problem: 'لا يعرف المواعيد المتاحة', choice: 'أي وقت يناسبني؟' },
        { name: 'توصيل', demo: 'delivery', icon: 'truck', user: 'مندوب لديه عدة طلبات', problem: 'عناوين متفرقة دون ترتيب', choice: 'إلى أين أذهب الآن؟' },
      ],
    },
    offer: {
      label: 'الخدمات', title: 'ما الذي نبنيه لك؟', lead: 'اختر ما تحتاجه، وشاهد منظومتك تتكوّن، ثم تُكمل رسالتك وترسلها.', cta: 'ابدأ مشروعك',
      add: 'أضِف', added: 'تمت الإضافة', system: 'منظومتك', empty: 'لم تختر شيئًا بعد.', send: 'تابِع إلى الرسالة', message: 'أحتاج إلى: {list}.',
      items: [
        { icon: 'phone', title: 'تطبيقات الموبايل', text: 'تطبيقات تعمل على آيفون وأندرويد، من الفكرة حتى تصل إلى المتجر.' },
        { icon: 'globe', title: 'المواقع', text: 'موقع لشركتك أو متجرك بتصميم جذاب، يعمل بسلاسة على الموبايل والكمبيوتر.' },
        { icon: 'chart', title: 'لوحات التحكم', text: 'تدير منها طلباتك وعملاءك ومحتوى موقعك من مكان واحد، ويرى كل شخص ما يخصّه فقط.' },
        { icon: 'database', title: 'ما وراء الشاشات', text: 'يحفظ بياناتك ويربط أجزاء مشروعك ببعضها.' },
        { icon: 'layers', title: 'منظومة متكاملة', text: 'تطبيق وموقع ولوحة تحكم وكل ما خلفها، تُصمَّم معًا لتعمل كمنظومة واحدة.' },
      ],
    },
  },
  en: {
    label: 'How we work',
    title: ['Discover.', 'Sketch.', 'Build.', 'Launch.'],
    headline: ['How an idea', 'becomes an app.'],
    body: [
      'Programming is a means, not the goal: we first ask who will use the screen and which decision it should make easier.',
    ],
    points: [
      { title: 'Mobile team leadership', text: 'We lead the app team and follow the work until the app reaches its users.' },
      { title: 'Grows with you', text: 'We build in an organised way, so new features can be added later without starting over.' },
    ],
    facts: [],
    journey: {
      pick: 'Pick an idea and watch us turn it into an app', next: 'Next stage', again: 'Start over', cta: 'Start your project', open: 'See the full project', gets: 'What you leave this stage with', back: 'Previous stage', live: 'Launched',
      who: 'Who will use it?', decision: 'Which decision should the screen make easy?', pain: 'What gets in the way today?',
      stages: [
        { icon: 'bulb', text: 'Before any design, we find out who will use the app and what they want to get done.', checks: ['The user and the goal', 'The key decision on the screen', 'The obstacle to remove'] },
        { icon: 'blocks', text: 'We arrange the screen around that decision in a rough sketch, and change it with you before building.', checks: ['Content ordered by importance', 'One clear main action', 'Cheap changes before building'] },
        { icon: 'phone', text: 'We build the screen and connect it to real data. Your turn: the app is in front of you, move around and try it.', checks: ['Organised work that is easy to extend', 'Waiting and error screens', 'An app you can try yourself'] },
        { icon: 'rocket', text: 'We test everything, then publish the app, and the picture is complete: an app, a dashboard and data working together.', checks: ['The app published to its users', 'A dashboard to run it from', 'New features later without starting over'] },
      ],
      ideas: [
        { name: 'Shop', demo: 'wholesale', icon: 'store', user: 'A shop owner restocking', problem: 'Ordering by phone and forgetting items', choice: 'What do I order today?' },
        { name: 'Booking', demo: 'salon', icon: 'calendar', user: 'A client booking without phone calls', problem: 'Free times are unknown', choice: 'Which time suits me?' },
        { name: 'Delivery', demo: 'delivery', icon: 'truck', user: 'A courier with several orders', problem: 'Scattered addresses in no order', choice: 'Where do I go now?' },
      ],
    },
    offer: {
      label: 'Services', title: 'What can we build for you?', lead: 'Pick what you need, watch your system take shape, then finish your message and send it.', cta: 'Start your project',
      add: 'Add', added: 'Added', system: 'Your system', empty: 'Nothing picked yet.', send: 'Continue to your message', message: 'I need: {list}.',
      items: [
        { icon: 'phone', title: 'Mobile apps', text: 'Apps for iPhone and Android, from the idea until they reach the store.' },
        { icon: 'globe', title: 'Websites', text: 'A site for your company or shop that looks good and works smoothly on phones and computers.' },
        { icon: 'chart', title: 'Dashboards', text: 'Manage your orders, customers and site content from one place, and each person sees only what concerns them.' },
        { icon: 'database', title: 'Behind the screens', text: 'It keeps your data and connects the parts of your project.' },
        { icon: 'layers', title: 'Complete system', text: 'An app, a website, a dashboard and everything behind them, designed together to work as one.' },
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
  en: { label: 'Education', title: 'Education', lead: 'The study behind the work.', example: 'Example' },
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
  // Real apps the owner built. AmanX pictures are screens of its public interactive prototype.
  {
    id: 'amanx-executive', slug: 'amanx-executive', concept: false, builtin: true, accent: '#9c2a30', demo: '', icon: '', cover: '',
    screens: ['home', 'indicators', 'sites', 'reports'].map((name) => `/work/amanx-executive/${name}.webp`),
    embed: 'https://amanx-executive.web.app/?role=ceo&theme=dark&style=glass',
    stack: [], links: [],
    ar: { title: 'AmanX Executive', category: 'الأمن والحراسة', role: 'تصميم التطبيق وبناؤه بالكامل', summary: 'تطبيق للإدارة التنفيذية يعرض المؤشر العام للأمن وحالة المنشآت والتنبيهات في مكان واحد.', features: ['مؤشر عام للأمن مع طريقة حسابه', 'متابعة التغطية وجاهزية الأنظمة والثغرات وجولات الدوريات', 'حالة كل منشأة ونقاطها الأمنية وحالاتها المفتوحة', 'ملخص تنفيذي قابل للنسخ والمشاركة', 'تصميم Liquid Glass بالوضع الداكن وواجهة عربية'] },
    en: { title: 'AmanX Executive', category: 'Security', role: 'Designed and built the whole app', summary: 'An executive app that puts the overall security score, the state of every site and the alerts in one place.', features: ['An overall security score with how it is calculated', 'Coverage, system readiness, open gaps and patrol rounds', 'Every site with its security points and open cases', 'An executive summary to copy and share', 'A dark Liquid Glass design with an Arabic interface'] },
  },
  // Pictures are screens from the app's designs, which the owner sent.
  {
    id: 'hawaliik', slug: 'hawaliik', concept: false, builtin: true, accent: '#5a1fc7', demo: 'hawaliik', icon: '', cover: '',
    screens: ['products', 'welcome', 'product', 'supplier', 'category', 'sign-in'].map((name) => `/work/hawaliik/${name}.webp`),
    embed: '', stack: [], links: [],
    ar: { title: 'حواليك', category: 'سوق الموردين', role: 'بناء تطبيق الموبايل بالكامل', summary: 'سوق يجمع الموردين ومنتجاتهم: تتصفّح، وتقارن، ثم ترسل استفسارًا أو تطلب عينة.', features: ['تصفّح المنتجات والموردين حسب التصنيف', 'ترتيب وتصفية حسب السعر وأقل كمية للطلب والتقييم', 'صفحة منتج لإرسال استفسار أو طلب عينة', 'صفحة مورد بمنتجاته وشهاداته وتقييماته', 'تسجيل الدخول بالبريد أو Google أو Apple'] },
    en: { title: 'Hawaliik', category: 'Supplier marketplace', role: 'Built the whole mobile app', summary: 'A marketplace of suppliers and their products: browse, compare, then send an inquiry or request a sample.', features: ['Browse products and suppliers by category', 'Sort and filter by price, minimum order and rating', 'A product page to send an inquiry or request a sample', 'A supplier page with products, certificates and reviews', 'Sign in with email, Google or Apple'] },
  },
  sample('guard', '#2442d6', flutter('BLoC', 'Google Maps', 'Push notifications'),
    { title: 'نوبتي', category: 'العمليات الميدانية', role: role.ar, summary: 'تطبيق أفراد الأمن: نوبة اليوم، وتسجيل الحضور، وجولة على نقاط التفتيش، وبلاغ سريع للمشرف.', features: ['نوبة اليوم وموقعها في الشاشة الأولى', 'تسجيل الحضور والانصراف بضغطة واحدة', 'جولة تُعلَّم فيها نقاط التفتيش واحدة تلو الأخرى', 'بلاغ يُحدَّد فيه النوع ودرجة الأهمية'] },
    { title: 'Nobty', category: 'Field operations', role: role.en, summary: 'An app for security guards: today’s shift, check-in, a patrol round of checkpoints and a quick report to the supervisor.', features: ['Today’s shift and site on the first screen', 'Check in and out with one tap', 'A patrol round ticked off point by point', 'Reports with a type and a priority'] }),
  sample('wholesale', '#0f6b57', flutter('Riverpod', 'REST API', 'Hive'),
    { title: 'جملة', category: 'تجارة الجملة', role: role.ar, summary: 'منظومة طلبات تربط تاجر الجملة بالمحلات: تطبيق وموقع متجر ولوحة تحكم.', features: ['كتالوج مقسّم إلى أقسام مع سعر الكرتونة', 'تعديل الكمية من القائمة مباشرة', 'سلة يتحدّث إجماليها فورًا', 'متابعة حالة الطلب خطوة بخطوة'] },
    { title: 'Gomla', category: 'B2B wholesale', role: role.en, summary: 'An ordering system between a wholesaler and shops: an app, a storefront and a dashboard.', features: ['Catalogue by category with carton prices', 'Change quantities right in the list', 'A cart whose total updates as you go', 'Order status step by step'] }),
  sample('delivery', '#b3431b', flutter('Cubit', 'Google Maps', 'Firebase'),
    { title: 'مِرسال', category: 'الشحن والتوصيل', role: role.ar, summary: 'تطبيق مندوب التوصيل: خط السير، وتفاصيل الشحنة، وتأكيد التسليم.', features: ['شحنات اليوم مرتّبة حسب خط السير', 'العنوان والمبلغ المطلوب تحصيله في شاشة واحدة', 'تأكيد التسليم برمز من المستلم', 'ملخص اليوم: ما سُلّم وما تبقّى'] },
    { title: 'Mersal', category: 'Delivery and shipping', role: role.en, summary: 'An app for a courier: the route, shipment details and delivery confirmation.', features: ['Today’s shipments ordered along the route', 'Address and cash to collect on one screen', 'Delivery confirmed with the recipient’s code', 'A day summary: delivered and remaining'] }),
  sample('clinic', '#0b6a86', flutter('BLoC', 'REST API', 'Local notifications'),
    { title: 'متابعة', category: 'الصحة', role: role.ar, summary: 'تطبيق متابعة المريض مع العيادة: الموعد القادم، وأدوية اليوم، وسجل القياسات.', features: ['الموعد القادم وتعليماته', 'أدوية اليوم مع علامة لكل جرعة', 'تسجيل قياس جديد مع رسم بسيط للتغيّر', 'أسئلة تُدوَّن للطبيب قبل الزيارة'] },
    { title: 'Motabaa', category: 'Health', role: role.en, summary: 'An app for following up with a clinic: the next visit, today’s medicines and a log of readings.', features: ['The next visit and its instructions', 'Today’s medicines, one tick per dose', 'Add a reading and see the change', 'Note questions for the doctor before the visit'] }),
  sample('salon', '#8a2f6b', flutter('Provider', 'Firebase', 'Push notifications'),
    { title: 'ميعادك', category: 'الحجوزات', role: role.ar, summary: 'تطبيق حجز صالون: اختيار الخدمة والمختص والوقت، وإدارة الحجز.', features: ['خدمات واضحة المدة والسعر', 'اختيار المختص واليوم والساعة', 'ملخص قبل تأكيد الحجز', 'إلغاء الحجز من شاشة «حجوزاتي»'] },
    { title: 'Miaadak', category: 'Booking', role: role.en, summary: 'An app for salon booking: pick a service, a specialist and a time, then manage the booking.', features: ['Services with clear duration and price', 'Choose specialist, day and hour', 'A summary before confirming', 'Cancel from My bookings'] }),
  sample('farm', '#4a6b16', flutter('Clean Architecture', 'SQLite', 'Offline sync'),
    { title: 'غيط', category: 'الزراعة', role: role.ar, summary: 'تطبيق إدارة مزرعة: قطع الأرض، ومهام اليوم، وسجل الري والحصاد.', features: ['حالة كل قطعة أرض بنظرة واحدة', 'مهام اليوم للعمال مع علامة إنجاز', 'تسجيل ريّة جديدة بمدتها', 'يعمل دون اتصال بالإنترنت، ويزامن البيانات لاحقًا'] },
    { title: 'Gheit', category: 'Farm management', role: role.en, summary: 'An app for running a farm: plots, today’s tasks and a log of irrigation and harvest.', features: ['The state of every plot at a glance', 'Today’s tasks for the crew with a done mark', 'Log an irrigation with its duration', 'Works offline and syncs later'] }),
]

export const projectsText = {
  // Built-in samples can be hidden from the dashboard.
  showSamples: true,
  ar: {
    label: 'المشاريع', title: 'شاهد وجرّب', empty: 'المشاريع قيد التجهيز.', features: 'أبرز المزايا', stack: 'التقنيات',
    concept: 'نموذج تصوّري', conceptNote: 'تطبيقات بنيناها، وتصاميم تفاعلية من إعدادنا. افتح أيًّا منها واستكشفه.', mine: 'من تنفيذنا', featured: 'تطبيقات بنيناها', open: 'افتح المشروع', kinds: 'نوع العمل', mobile: 'موبايل', web: 'ويب', whole: 'منظومة', wholeNote: 'تطبيق وموقع متجر ولوحة تحكم، صُمّمت معًا.', live: 'جرّبه هنا', liveClose: 'إغلاق', system: 'المنظومة كاملة', systemHint: 'مع التطبيق: موقع للمتجر ولوحة تحكم للإدارة. جرّبهما.', site: 'موقع المتجر', dashboard: 'لوحة التحكم', loading: 'جارٍ تحميل التطبيق…', suggested: 'بُني بـ',
    viewAll: 'كل المشاريع', allTitle: 'كل المشاريع', count: 'عدد المشاريع', filter: 'تصفية حسب التصنيف', all: 'الكل', back: 'العودة إلى المشاريع',
    role: 'الدور', category: 'التصنيف', tryIt: 'جرّب التطبيق', tryHint: 'اضغط على الشاشة وتنقّل بين التبويبات.', screens: 'شاشات التطبيق', screen: 'شاشة', previous: 'السابق', next: 'التالي',
    related: 'مشاريع أخرى', ours: 'من تصميمنا', oursNote: 'تصميم تفاعلي من إعدادنا.', invite: 'لديك فكرة مشابهة؟ أرسل تفاصيلها.', start: 'ابدأ مشروعك', screensTitle: 'تصفّح شاشات التطبيق', screensNote: 'نسخة تفاعلية مبنية على تصاميم التطبيق، وبياناتها من التصميم.', show: 'عرض المشاريع', links: 'روابط', progress: 'تقدّم القراءة',
  },
  en: {
    label: 'Work', title: 'See it and try it', empty: 'Projects are being prepared.', features: 'Key features', stack: 'Stack',
    concept: 'Concept', conceptNote: 'Apps we built, alongside interactive designs of our own. Open one and explore it.', mine: 'Built by us', featured: 'Apps we built', open: 'Open the project', kinds: 'Kind of work', mobile: 'Mobile', web: 'Web', whole: 'System', wholeNote: 'An app, a storefront and a dashboard, designed together.', live: 'Try it here', liveClose: 'Close', system: 'The whole system', systemHint: 'Alongside the app: a storefront and a management dashboard. Try them.', site: 'Storefront', dashboard: 'Dashboard', loading: 'Loading the app…', suggested: 'Built with',
    viewAll: 'View all projects', allTitle: 'All projects', count: 'Projects', filter: 'Filter by category', all: 'All', back: 'Back to projects',
    role: 'Role', category: 'Category', tryIt: 'Try the app', tryHint: 'Tap the screen and move between the tabs.', screens: 'App screens', screen: 'Screen', previous: 'Previous', next: 'Next',
    related: 'More projects', ours: 'Our design', oursNote: 'An interactive design of our own.', invite: 'Have a similar idea? Send the details.', start: 'Start your project', screensTitle: 'Browse the app’s screens', screensNote: 'An interactive version built from the app’s designs; its data comes from them.', show: 'Show projects', links: 'Links', progress: 'Reading progress',
  },
}

export const skills = [
  { group: { ar: 'الأساسيات', en: 'Core' }, items: ['Flutter', 'Dart', 'iOS', 'Android'] },
  { group: { ar: 'البنية وإدارة الحالة', en: 'Architecture and state' }, items: ['Clean Architecture', 'MVVM', 'BLoC', 'Cubit', 'Provider', 'Riverpod', 'get_it'] },
  { group: { ar: 'البيانات والخدمات', en: 'Data and services' }, items: ['REST APIs', 'Dio', 'Hive', 'SQLite', 'Firebase', 'Google Maps', 'Push Notifications', 'Real-time Chat', 'Geofencing'] },
  { group: { ar: 'الأدوات والنشر', en: 'Tooling and release' }, items: ['Git', 'GitHub', 'Postman', 'Agile', 'Testing', 'CI/CD', 'App Store', 'Google Play'] },
  { group: { ar: 'القيادة وفهم العمل', en: 'Leadership and business' }, items: ['Team Leadership', 'Product Thinking', 'Business Analysis'] },
]

// `uses`: one line per skill, shown when it is tapped. Keyed by the skill's name.
export const skillsText = {
  ar: {
    label: 'المهارات', title: 'أدواتنا وتقنياتنا', lead: 'اضغط على أي مهارة لتعرف دورها في بناء التطبيق.',
    uses: {
      'Flutter': 'إطار من Google لبناء تطبيقات iOS وAndroid من قاعدة كود واحدة.',
      'Dart': 'اللغة التي تُكتب بها تطبيقات Flutter.',
      'iOS': 'نظام هواتف iPhone، والنشر له عبر App Store.',
      'Android': 'النظام الأوسع انتشارًا على الهواتف، والنشر له عبر Google Play.',
      'Clean Architecture': 'تقسيم الكود إلى طبقات مستقلة، فيسهل تعديله واختباره.',
      'MVVM': 'نمط يفصل الواجهة عن منطق عرض البيانات.',
      'BLoC': 'إدارة الحالة بأحداث واضحة يسهل تتبّعها.',
      'Cubit': 'صيغة أبسط من BLoC للحالات الأقل تعقيدًا.',
      'Provider': 'طريقة خفيفة لمشاركة البيانات بين شاشات التطبيق.',
      'Riverpod': 'إدارة حالة آمنة وسهلة الاختبار.',
      'get_it': 'أداة لتوفير الخدمات حيث يحتاجها الكود.',
      'REST APIs': 'ربط التطبيق بالخادم لقراءة البيانات وإرسالها.',
      'Dio': 'مكتبة طلبات الشبكة مع معالجة الأخطاء وإعادة المحاولة.',
      'Hive': 'تخزين محلي سريع على الجهاز.',
      'SQLite': 'قاعدة بيانات على الجهاز، تفيد في العمل دون اتصال.',
      'Firebase': 'خدمات جاهزة لتسجيل الدخول والبيانات والإشعارات.',
      'Google Maps': 'الخرائط والمواقع داخل التطبيق.',
      'Push Notifications': 'تنبيهات تصل المستخدم حتى والتطبيق مغلق.',
      'Real-time Chat': 'محادثات وتحديثات تظهر لحظة حدوثها.',
      'Geofencing': 'تنبيه عند دخول منطقة محددة على الخريطة أو الخروج منها.',
      'Git': 'تتبّع تغييرات الكود والعمل الجماعي عليه.',
      'GitHub': 'استضافة الكود ومراجعته قبل دمجه.',
      'Postman': 'تجربة واجهات API وتوثيقها.',
      'Agile': 'العمل على دفعات قصيرة مع مراجعة مستمرة.',
      'Testing': 'اختبارات تكشف الأخطاء قبل وصولها للمستخدم.',
      'CI/CD': 'بناء التطبيق واختباره ونشره آليًا.',
      'App Store': 'تجهيز تطبيق iOS ونشره وتحديثه.',
      'Google Play': 'تجهيز تطبيق Android ونشره وتحديثه.',
      'Team Leadership': 'توزيع العمل ومراجعته ودعم أعضاء الفريق.',
      'Product Thinking': 'ترتيب الميزات حسب ما يفيد المستخدم أولًا.',
      'Business Analysis': 'تحويل احتياج العمل إلى متطلبات واضحة.',
    },
  },
  en: {
    label: 'Skills', title: 'Our tools and technology', lead: 'Tap any skill to see its part in building an app.',
    uses: {
      'Flutter': 'Google’s framework for iOS and Android apps from one codebase.',
      'Dart': 'The language Flutter apps are written in.',
      'iOS': 'The iPhone system, published through the App Store.',
      'Android': 'The most widespread phone system, published through Google Play.',
      'Clean Architecture': 'Code split into independent layers, easier to change and test.',
      'MVVM': 'A pattern that separates the interface from presentation logic.',
      'BLoC': 'State management with clear, traceable events.',
      'Cubit': 'A simpler form of BLoC for lighter cases.',
      'Provider': 'A light way to share data between screens.',
      'Riverpod': 'Safe, testable state management.',
      'get_it': 'Hands services to the code that needs them.',
      'REST APIs': 'Connects the app to the server to read and send data.',
      'Dio': 'Network requests with error handling and retries.',
      'Hive': 'Fast local storage on the device.',
      'SQLite': 'A database on the device, useful for working offline.',
      'Firebase': 'Ready services for sign-in, data and notifications.',
      'Google Maps': 'Maps and locations inside the app.',
      'Push Notifications': 'Alerts that arrive even when the app is closed.',
      'Real-time Chat': 'Messages and updates shown as they happen.',
      'Geofencing': 'An alert on entering or leaving an area on the map.',
      'Git': 'Tracks code changes and teamwork.',
      'GitHub': 'Hosts code and reviews it before merging.',
      'Postman': 'Tries and documents APIs.',
      'Agile': 'Work in short rounds with steady review.',
      'Testing': 'Finds mistakes before users do.',
      'CI/CD': 'Builds, tests and releases automatically.',
      'App Store': 'Prepares, publishes and updates the iOS app.',
      'Google Play': 'Prepares, publishes and updates the Android app.',
      'Team Leadership': 'Sharing out work, reviewing it and supporting the team.',
      'Product Thinking': 'Ordering features by what helps users first.',
      'Business Analysis': 'Turning a business need into clear requirements.',
    },
  },
}
export const experienceText = {
  ar: { label: 'الخبرة', title: 'خبرتي العملية', now: 'حاليًا', companies: 'جهات عمل' },
  en: { label: 'Experience', title: 'Work experience', now: 'Now', companies: 'companies' },
}
// `availability` shows as a badge only when filled in. In `form`, {min} and {max} are filled in by the page.
export const contact = {
  ar: {
    label: 'تواصل', title: 'لنبنِ معًا', accent: 'مشروعك.', availability: '', note: 'لديك فكرة تطبيق أو موقع أو منظومة، أو فرصة عمل؟ أرسل التفاصيل.', email: 'البريد', linkedin: 'LinkedIn',
    next: { title: 'ماذا تكتب في رسالتك؟', one: 'لمشروع جديد: ما تريد بناءه ومن سيستخدمه.', two: 'لفرصة عمل: تفاصيل الوظيفة وطبيعة الفريق.', three: 'وفي الحالتين: بريدًا إلكترونيًا صحيحًا لنتمكّن من الرد عليك.' },
    form: {
      title: 'أرسل رسالة', name: 'الاسم', email: 'البريد الإلكتروني', topic: 'الموضوع',
      topics: { app: 'مشروع برمجي', job: 'فرصة عمل', other: 'موضوع آخر' },
      message: 'الرسالة', messageHint: 'من {min} إلى {max} حرف.', tooLong: 'تجاوزت الحد المسموح به.',
      send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…', privacy: 'نستخدم اسمك وبريدك ورسالتك للرد عليك.',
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
      success: { title: 'وصلتنا رسالتك.', text: '', ticket: 'رقم الرسالة للرجوع إليه:', again: 'إرسال رسالة أخرى' },
    },
  },
  en: {
    label: 'Contact', title: "Let's build your", accent: 'project.', availability: '', note: 'Have an app, website or system in mind, or an open role? Send the details.', email: 'Email', linkedin: 'LinkedIn',
    next: { title: 'What to include', one: 'For a new project: what you want built and who will use it.', two: 'For a job: the role and the team around it.', three: 'In both cases: a working email address, so we can reply.' },
    form: {
      title: 'Send a message', name: 'Name', email: 'Email address', topic: 'Topic',
      topics: { app: 'Software project', job: 'Job opportunity', other: 'Something else' },
      message: 'Message', messageHint: '{min} to {max} characters.', tooLong: 'Over the limit.',
      send: 'Send message', sending: 'Sending…', privacy: 'We use your name, email and message to reply to you.',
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
      success: { title: 'We received your message.', text: '', ticket: 'Message number, for reference:', again: 'Send another message' },
    },
  },
}
