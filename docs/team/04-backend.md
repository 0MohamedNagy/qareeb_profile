# 04 — الخلفية: طلبات المشاريع (Supabase)

المرجع: `11-company-brief.md` (البيانات) و`12-copy.md` (رسائل الأخطاء والبريد).

## الملفات
- `supabase/migrations/20261130010000_project_requests.sql` (جديد، يُطبَّق بعد الأول؛ الأول مطبَّق ولا يُعدَّل)
- `supabase/functions/project-request/` (`index.ts`، `handler.js`، `emails.js`)، `supabase/config.toml`
- `supabase/tests/` (`project-request.test.mjs`، `project_requests.test.sql`، `setup_supabase_roles.sql`)
- `src/lib/requests.js`، `.env.example`
- يُحذف من المستودع: دالة `register`، اختباراها، `src/lib/registrations.js` (انظر Handoff).

## النشر (القائد/المالك)
المشروع `mvhckoffczgybaokqezx`.
1. طبّق الـmigration الجديد **مرة واحدة** (SQL Editor أو أداة الترحيل).
2. انشر الدالة: `npx supabase functions deploy project-request --no-verify-jwt --use-api` (النموذج عام، والفحص داخلها). الدفع إلى `main` لا ينشرها.
3. الأسرار (Edge Functions ← Secrets): `RESEND_API_KEY`، `MAIL_FROM` (دومين موثق في Resend)، `TEAM_EMAIL`. اختيارية: `IP_HASH_SECRET`، `ALLOWED_ORIGINS` (قائمة كاملة بفاصلة)، `CONFIRMATION_REPLY_TO`. بدون أسرار البريد تُحفظ الطلبات والسبب في `mail_error`.
4. `.env.production` فيه الرابط ومفتاح anon (JWT).
5. اختبار الحد (لا ينشئ طلبات، لكنه يحجب عنوانك ساعة):
```bash
for i in $(seq 1 11); do
  curl -s -w ' %{http_code}\n' "https://mvhckoffczgybaokqezx.supabase.co/functions/v1/project-request" \
    -H 'content-type: application/json' -H "x-forwarded-for: 10.0.0.$i" \
    -d '{"name":"test","phone":"01000000000","email":"test@example.com","type":"web","details":"rate limit test","consent":true,"website":"bot"}'
done
```
المتوقع: 10 مرات `rejected 400` ثم `rate_limited 429`.
6. دالة `register` القديمة (لو لسه منشورة) تستقبل طلبات في الجدول القديم. بعد نشر الواجهة الجديدة يُنصح بحذف **الدالة** فقط (`npx supabase functions delete register`)؛ الجدول يبقى.

## متابعة الفريق
Table Editor، جدول `project_requests`: `status` (`new`، `in_review`، `contacted`، `accepted`، `declined`) و`team_note`. لا إعادة إرسال تلقائية:
```sql
select ticket_number, created_at, mail_error from public.project_requests
where team_email_sent_at is null order by created_at desc;
```

## التصميم
- المسار: المتصفح ← `project-request` ← `submit_project_request()` بمفتاح الخدمة ← الحفظ ← رسالتان ← `record_project_request_mail()`.
- RLS بلا سياسات؛ `anon` و`authenticated` بلا صلاحية على الجدول أو التسلسل أو الدوال.
- يُعاد استخدام `private.new_ticket_number()` و`private.touch_ticket_status()`؛ جدول المحاولات منفصل.
- مكرر = نفس الرقم (بعد التوحيد) ونفس الوصف (بعد حذف المسافات الطرفية وتوحيد الأسطر) خلال 24 ساعة، ولا يكشف رقم الطلب.
- الحدود: 10 محاولات للعنوان في الساعة (`cf-connecting-ip` فقط، بصمة HMAC تُحذف بعد يوم عند أول طلب تالٍ). لا حد عام. البريد: 30 للفريق و30 تأكيدًا في الساعة، و3 للبريد الواحد في اليوم.
- التأكيد بلا أي نص حر. رسالة الفريق مهرّبة، وكل سطر من التفاصيل مسبوق بـ`>`.

## عقد الواجهة (`src/lib/requests.js`)
`submitProjectRequest({name, phone, email, type, business, details, consent, website})` لا ترمي خطأ:

| `status` | معه |
|---|---|
| `success` | `ticketNumber`، `email`، `emailSent` |
| `invalid` | `errors` (بالخانة، بترتيب النموذج) |
| `duplicate` / `rate_limited` / `network` / `server` / `not_configured` | — |

- `PROJECT_TYPES`: مصفوفة مفاتيح فقط؛ أسماء العرض في `12-copy.md` قسم 7.
- `ERRORS`: مفتاح لكل خانة. أيضًا `validate`، `normalizePhone`، `isConfigured`.
- المهلة 15 ثانية. بعد `network` قد يكون الطلب حُفظ، والإعادة ترجع `duplicate`.

## Handoff
- **تم:** الملفات أعلاه، أُعيدت كتابتها بعد أن مسحها سكربت نشر مؤقت من شجرة العمل.
- **التحقق:** `node --test supabase/tests/project-request.test.mjs` (قاعدة وبريد وهميين). PostgreSQL 16 محلي مؤقت: الـmigrationان بالترتيب (الأول من نسخة مستعادة)، ثم `project_requests.test.sql`، و30 طلبًا متزامنًا متطابقًا، ودالة `register_provider` القديمة ما زالت تعمل.
- **لم يُتحقق منه:** المشروع الحي، PostgREST، Deno ونشر الدالة، `cf-connecting-ip`، Resend وشكل البريد، CORS في متصفح. لا CAPTCHA.
- **ناقص:** ملف الـmigration الأول في المستودع رجع للنسخة القديمة من git، ولم يُستبدل (فحص الصلاحيات رفض). النسخة المستعادة من الذاكرة: `/tmp/qareeb-recovery/`؛ تُقارن بالقاعدة الحية قبل وضعها. و`src/lib/registrations.js` (نسخة git القديمة) لم يُحذف لنفس السبب.
- **المطلوب من Frontend:** الاستيراد من `requests.js` فقط (و`vite.config.js`)، وتحديث `README.md`.
- **أسئلة مفتوحة:** حالات الطلب المقترحة مناسبة؟ مدة الاحتفاظ؟ هل `CONFIRMATION_REPLY_TO` سيُضبط (سطر الخصوصية الإضافي في `12` قسم 9)؟
