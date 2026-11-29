export const WHATSAPP_LOCAL = '01017400508'

const BASE = 'https://wa.me/201017400508?text='
const link = (message) => BASE + encodeURIComponent(message)

export const WHATSAPP_GENERAL = link('السلام عليكم، عندي سؤال عن قريب.')
export const WHATSAPP_REGISTER = link(
  'السلام عليكم، عايز أسجّل نشاطي في قريب. الاسم: ، المجال: ، المكان: ',
)
