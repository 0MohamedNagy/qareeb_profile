import { WHATSAPP_LOCAL } from '../lib/whatsapp'

export default function Privacy({ collecting = true }) {
  return (
    <div id="privacy" className="privacy" tabIndex={-1}>
      <h3>خصوصيتك</h3>
      {collecting ? (
        <p>
          بنجمع الاسم ورقم الموبايل والمجال والمكان والوصف اللي تكتبه، علشان نراجع طلبك ونتواصل معاك
          بخصوص قريب. البيانات بتتحفظ عند مزود خدمة خارجي (<bdi dir="ltr">Supabase</bdi>). وعلشان نمنع إساءة
          الاستخدام، بنحتفظ مؤقتًا ببصمة رقمية من عنوان الإنترنت (<bdi dir="ltr">IP</bdi>). لو عايز
          تعدّلها أو تمسحها، ابعتلنا على واتساب <bdi dir="ltr">{WHATSAPP_LOCAL}</bdi>.
        </p>
      ) : (
        <p>
          التسجيل من الصفحة مش متاح دلوقتي، والنموذج مش بيجمع أي بيانات. لو كلّمتنا على واتساب،
          هنستخدم اللي تبعته علشان نرد عليك. رقمنا <bdi dir="ltr">{WHATSAPP_LOCAL}</bdi>.
        </p>
      )}
    </div>
  )
}
