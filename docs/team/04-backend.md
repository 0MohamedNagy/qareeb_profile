# 04 — الخلفية: Supabase

## الملفات
- `supabase/migrations/20261130000000_provider_registrations.sql`
- `src/lib/registrations.js` (`fetch` فقط، بلا مكتبات، مهلة 15 ثانية)
- `.env.example`

## خطوات المالك
1. أنشئ مشروع Supabase (اختَر المنطقة عن قصد، راجع الأسئلة المفتوحة).
2. SQL Editor: الصق ملف الـmigration كله وشغّله **مرة واحدة**.
3. من إعدادات المشروع انسخ Project URL والمفتاح العام (`anon` أو `publishable`). **لا تستخدم** `service_role` أو `secret` أبدًا.
4. Vercel ← Settings ← Environment Variables: `VITE_SUPABASE_URL` و`VITE_SUPABASE_ANON_KEY`، ثم أعد النشر (القيم تدخل وقت البناء). محليًا: `.env.local`.
5. اختبار بعد نشر الواجهة: سجّل رقمًا (نجاح)، ثم نفس الرقم (مكرر)، وتأكد من الصف في Table Editor ثم امسحه.
6. المتابعة والتعديل والمسح: من Table Editor، جدول `provider_registrations`. اقصر دخول لوحة Supabase على من يلزم.

## التصميم
- الزائر (`anon`) بلا أي صلاحية على الجداول؛ لا `select` ولا `insert` مباشر. الإضافة فقط عبر `rpc/register_provider` (`security definer`). RLS مفعّل بلا سياسات.
- **اختلاف عن "insert فقط":** الإضافة بدالة لا بإدراج مباشر، لأن الإدراج المكرر يلغي المعاملة ومعها عدّاد المحاولات، فلا يمكن الحد من كشف الأرقام المسجلة (طلب المنتج).
- قيود الجدول تطابق جدول الخانات؛ الرقم المطبّع `unique`؛ `consent` و`consented_at` محفوظان.
- السبام: حقل فخ `website`، و10 محاولات للعنوان في الساعة، و200 للكل في الساعة (أرقام مبدئية، تتغير داخل الدالة).
- يُحفظ SHA-256 لعنوان IP لأغراض الحد، ويُحذف ما تجاوز يومًا عند أول طلب تالٍ.

## عقد الواجهة
`submitRegistration({name, phone, category, area, details, consent, website})` لا ترمي خطأ، وتُرجع `{status}`:
`success` / `invalid` (مع `errors`) / `duplicate` / `network` / `server` (يشمل الحد والرفض) / `not_configured`.
أيضًا: `isConfigured()` عند التحميل، `validate(values)`، `ERRORS`، `CATEGORY_KEYS`، `normalizePhone`.
بعد `network` قد يكون الحفظ تم فعلًا؛ إعادة المحاولة عندها تعرض "مكرر".

## Handoff
- **تم:** الملفات أعلاه.
- **طريقة التحقق:** الـmigration على PostgreSQL 16 محلي مؤقت بأدوار تحاكي Supabase: نجاح، مكرر، رفض الخانات، الفخ، الحدّان، ومنع anon من القراءة والإدراج والتعديل والمسح. العميل على خادم وهمي محلي: كل الحالات والمهلة. بناء Vite للملف وحده أدخل المتغيرين.
- **لم يُتحقق منه:** مشروع Supabase حقيقي وPostgREST وCORS وترويسات IP (`cf-connecting-ip` / `x-forwarded-for`)؛ الطلبات المتزامنة؛ الربط بالواجهة.
- **حدود:** من يغيّر عنوانه يتجاوز حد العنوان؛ وبلوغ الحد العام يوقف التسجيل للجميع حتى ساعة. لا CAPTCHA.
- **المطلوب:** Frontend: العقد أعلاه وحقل `website` المخفي حسب UX. QA: الخطوة 5 على المشروع الحقيقي. صاحب `.gitignore`: إضافة `.env` (المغطى حاليًا `*.local` فقط).
- **أسئلة مفتوحة:** نص الخصوصية لا يذكر بصمة IP (للمنتج والمالك)؛ مدة الاحتفاظ بالتسجيلات ومنطقة المشروع.
