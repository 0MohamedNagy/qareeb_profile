// Email templates. Copy from docs/team/12-copy.md, section 12 (type labels: section 7).
export const TYPE_LABELS = {
  mobile: 'تطبيق موبايل',
  web: 'موقع ويب',
  dashboard: 'لوحة تحكم وأدمن',
  saas: 'منصة SaaS',
  system: 'نظام إداري',
  idea: 'عندي فكرة ومحتاج أحددها',
  other: 'حاجة تانية',
}

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ENTITIES[c])

// User text stays on one line (no forged "field: value" lines) and cannot reorder the text around it.
const oneLine = (value) =>
  String(value ?? '')
    .replace(/\p{Cf}/gu, '')
    .replace(/[\p{Cc}\s]+/gu, ' ')
    .trim()

// The description keeps its lines, and every one of them is marked as a quote.
// Line breaks: LF, CR, NEL and the Unicode line and paragraph separators.
const LINE_BREAKS = new RegExp(`[${String.fromCharCode(10, 13, 0x85, 0x2028, 0x2029)}]+`)
const quoted = (value) =>
  String(value ?? '')
    .split(LINE_BREAKS)
    .map(oneLine)
    .filter(Boolean)
    .map((line) => `> ${line}`)

function html(lines) {
  const body = lines.map((line) => `<div dir="rtl">${escapeHtml(line)}</div>`).join('\n')
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"></head>
<body dir="rtl" style="font-family:Tahoma,Arial,sans-serif;font-size:16px;line-height:1.8;text-align:right;overflow-wrap:anywhere">
${body}
</body>
</html>`
}

function cairoTime(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return String(iso)
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo', dateStyle: 'medium', timeStyle: 'short',
  }).format(date)
}

export function teamEmail(ticket) {
  const label = TYPE_LABELS[ticket.type]
  const lines = [
    'وصل طلب مشروع جديد.',
    `رقم الطلب: ${ticket.ticket_number}`,
    `وقت الإرسال (القاهرة): ${cairoTime(ticket.submitted_at)}`,
    `نوع المشروع: ${label}`,
    `الاسم: ${oneLine(ticket.name)}`,
    `الموبايل: ${ticket.phone}`,
    `البريد: ${ticket.email}`,
    `المجال أو النشاط: ${oneLine(ticket.business) || 'غير مذكور'}`,
    'التفاصيل:',
    ...quoted(ticket.details),
  ]
  return {
    subject: `طلب مشروع ${ticket.ticket_number} — ${label}`,
    text: lines.join('\n'),
    html: html(lines),
  }
}

// Goes to an address a visitor typed, so it must never contain free text from the form.
export function confirmationEmail(ticket) {
  const lines = [
    'أهلًا بيك،',
    'استلمنا طلب مشروعك.',
    `رقم الطلب: ${ticket.ticket_number}`,
    `نوع المشروع: ${TYPE_LABELS[ticket.type]}`,
    'احتفظ برقم الطلب. فريق قريب هيراجع التفاصيل ويتواصل معاك.',
    'لو مش إنت اللي بعت الطلب، تجاهل الرسالة.',
    'فريق قريب',
  ]
  return {
    subject: `استلمنا طلبك في قريب — ${ticket.ticket_number}`,
    text: lines.join('\n'),
    html: html(lines),
  }
}
