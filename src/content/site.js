// Every visible string of the site. Source: docs/team/12-copy.md.
// Stage 1: links to sections that are not built yet (project request, how we work, privacy) are left out.

export const BRAND = { name: 'قريب Qareeb' }

export const HEADER = {
  skip: 'انتقل للمحتوى',
  navLabel: 'أقسام الصفحة',
  services: 'خدماتنا',
  demo: 'الديمو',
  cta: 'جرّب الديمو',
}

export const HERO = {
  eyebrow: 'شركة برمجيات',
  title: ['فكرتك تتحوّل', 'لمنتج شغّال'],
  subtitle: 'بنصمم ونبرمج تطبيقات الموبايل والمواقع ولوحات التحكم والأنظمة، على مقاس شغلك.',
  primary: 'جرّب الديمو',
  secondary: 'شوف خدماتنا',
}

export const SERVICES = {
  title: 'خدماتنا',
  subtitle: 'اختار الأقرب لاحتياجك، وجرّبه بإيدك.',
  try: 'جرّب الديمو',
  items: [
    { key: 'mobile', name: 'تطبيقات الموبايل', short: 'موبايل', title: 'خدمتك في إيد عميلك', text: 'تطبيق يوصّل العميل لطلبه في خطوات واضحة.' },
    { key: 'web', name: 'مواقع الويب', short: 'ويب', title: 'واجهة واضحة لنشاطك', text: 'موقع يعرّف الزائر بشغلك ويوديه للخطوة المطلوبة.' },
    { key: 'dashboard', name: 'لوحات التحكم والأدمن', short: 'لوحة تحكم', title: 'شغلك كله قدامك', text: 'لوحة واحدة تتابع منها البيانات وتاخد الإجراء.' },
    { key: 'saas', name: 'منصات SaaS', short: 'SaaS', title: 'منصة واحدة لعملاء كتير', text: 'منتج أونلاين، كل عميل فيه له مساحته ومستخدمينه.' },
    { key: 'system', name: 'الأنظمة الإدارية', short: 'أنظمة', title: 'خطوات الشغل في نظام واحد', text: 'نظام يربط الطلبات بالمخزون ويوضّح كل حاجة وصلت فين.' },
    { key: 'idea', name: 'من الفكرة للمنتج', short: 'فكرة', title: 'لسه عندك فكرة بس؟', text: 'نرتّبها معاك ونحدد نبدأ منين.' },
  ],
}

/** The services that have a demo in the hero. */
export const DEMO_KEYS = ['mobile', 'web', 'dashboard', 'saas', 'system']

const PRODUCTS = ['منتج أ', 'منتج ب', 'منتج ج']

export const DEMO = {
  title: 'أمثلة تفاعلية لمنتجات رقمية',
  pick: 'نوع المنتج',
  sample: 'مثال تجريبي',
  note: 'البيانات وهمية، واللي بتعمله هنا مش بيتبعت ولا بيتحفظ.',
  reset: 'ابدأ من الأول',
  pause: 'وقّف الحركة',
  play: 'شغّل الحركة',
  views: 'اختار الشاشة',
  phone: 'موبايل',
  window: 'كمبيوتر',
  back: 'رجوع',
  order: 'طلب',
  status: ['جديد', 'قيد التنفيذ', 'مكتمل'],
  products: PRODUCTS,
  mobile: {
    nav: ['الرئيسية', 'طلباتي'],
    hello: 'أهلًا بيك',
    products: 'المنتجات',
    details: 'تفاصيل المنتج',
    description: 'وصف تجريبي للمنتج.',
    type: 'النوع',
    options: ['اختيار 1', 'اختيار 2'],
    next: 'اطلب',
    review: 'راجع طلبك',
    delivery: ['توصيل', 'من الفرع'],
    receive: 'الاستلام',
    send: 'أكّد الطلب',
    done: 'الطلب التجريبي اتسجّل',
    doneText: 'تابعه من «طلباتي».',
    show: 'شوف طلباتي',
    orders: 'الطلبات',
    empty: 'لسه مفيش طلبات.',
  },
  web: {
    nav: 'صفحات المثال',
    address: 'example.com',
    pages: ['الرئيسية', 'المنتجات', 'تواصل معنا'],
    brand: 'اسم النشاط',
    title: 'عنوان تعريفي بشغلك',
    text: 'سطر يشرح للزائر بتقدّم إيه.',
    action: 'شوف المنتجات',
    description: 'وصف تجريبي.',
    more: 'التفاصيل',
    less: 'اخفي التفاصيل',
    contact: 'ابعت رسالة',
    name: 'الاسم',
    message: 'رسالتك',
    send: 'إرسال تجريبي',
    missing: 'اكتب الاسم والرسالة.',
    sent: 'ده مثال، الرسالة ما اتبعتتش.',
  },
  dashboard: {
    tabs: ['الطلبات', 'نظرة عامة'],
    nav: 'قائمة اللوحة',
    all: 'الكل',
    filter: 'فلتر الحالة',
    clients: ['عميل أ', 'عميل ب', 'عميل ج'],
    change: 'غيّر حالة',
    empty: 'مفيش طلبات بالحالة دي.',
    chart: 'الطلبات حسب الحالة',
    chartNote: 'رسم توضيحي ببيانات وهمية',
  },
  saas: {
    pick: 'مساحة العمل',
    workspaces: ['مساحة أ', 'مساحة ب'],
    members: 'الأعضاء',
    member: 'عضو',
    add: 'ضيف عضو',
    role: 'الدور',
    roles: ['مدير', 'محرر', 'مشاهد'],
    permissions: 'الصلاحيات',
    rights: ['عرض البيانات', 'تعديل البيانات', 'إدارة الأعضاء'],
    allowed: ['مسموح', 'غير مسموح'],
  },
  system: {
    tabs: ['الطلبات', 'المخزون'],
    stages: ['جديد', 'تجهيز', 'تسليم', 'مكتمل'],
    item: 'الصنف',
    next: 'انقل للمرحلة التالية',
    previous: 'رجّع للمرحلة السابقة',
    empty: 'مفيش طلبات هنا.',
    stock: ['متوفر', 'قرّب يخلص', 'غير متوفر'],
    supply: 'اطلب توريد',
    supplied: 'طلب التوريد اتسجّل',
  },
}

export const FOOTER = {
  line: 'قريب Qareeb — من الفكرة للمنتج',
  navLabel: 'روابط الصفحة',
  rights: (year) => `© ${year} قريب`,
}
