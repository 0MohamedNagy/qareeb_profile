import { WHATSAPP_REGISTER } from '../lib/whatsapp'
import WhatsAppLink from './WhatsAppLink'

const RESULTS = {
  success: {
    tone: 'success',
    title: 'استلمنا بياناتك',
    text: 'طلبك اتسجّل. ده مش تفعيل للحساب. لو عندك سؤال، كلّمنا على واتساب.',
  },
  duplicate: {
    tone: 'warning',
    title: 'الرقم ده متسجّل قبل كده',
    text: 'لو عايز تعدّل بياناتك، ابعتلنا على واتساب.',
  },
  network: {
    tone: 'error',
    title: 'الإرسال ما تمّش',
    text: 'اتأكد من الإنترنت وجرّب تاني. بياناتك لسه مكتوبة.',
  },
  server: {
    tone: 'error',
    title: 'حصلت مشكلة',
    text: 'ما قدرناش نسجّل طلبك دلوقتي. جرّب بعدين أو كلّمنا على واتساب.',
  },
  not_configured: {
    tone: 'neutral',
    title: 'التسجيل من الصفحة مش متاح دلوقتي',
    text: 'ابعتلنا بياناتك على واتساب.',
  },
}

export default function ResultPanel({ status, onReset }) {
  const { tone, title, text } = RESULTS[status]
  const canRetry = status === 'network' || status === 'server'

  return (
    <div className={`panel panel--${tone}`} data-status={status}>
      <h3 id="result-title" tabIndex={-1}>
        {title}
      </h3>
      <p>{text}</p>
      <div className="panel__actions">
        {status === 'success' && (
          <>
            <WhatsAppLink className="button button--primary">اسأل على واتساب</WhatsAppLink>
            <button type="button" className="button button--secondary" onClick={onReset}>
              سجّل نشاط تاني
            </button>
          </>
        )}
        {status === 'duplicate' && (
          <WhatsAppLink className="button button--primary">كلّمنا على واتساب</WhatsAppLink>
        )}
        {canRetry && (
          <>
            <button type="submit" className="button button--primary">
              جرّب تاني
            </button>
            <WhatsAppLink href={WHATSAPP_REGISTER} className="button button--secondary">
              كلّمنا على واتساب
            </WhatsAppLink>
          </>
        )}
        {status === 'not_configured' && (
          <WhatsAppLink href={WHATSAPP_REGISTER} className="button button--primary">
            سجّل على واتساب
          </WhatsAppLink>
        )}
      </div>
    </div>
  )
}
