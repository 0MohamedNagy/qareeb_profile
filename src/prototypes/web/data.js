// The invented goods and rules of the wholesaler, shared by the storefront and the dashboard.
// Names, packs and prices of the first six match the wholesale app (Wholesale.jsx).

export const GOODS = [
  { id: 'oil', group: 'food', ar: 'زيت عبّاد الشمس', en: 'Sunflower oil', packAr: '12 × 1 لتر', packEn: '12 × 1 L', units: 12, price: 840, stock: 64, min: 25 },
  { id: 'rice', group: 'food', ar: 'أرز مصري فاخر', en: 'Egyptian rice', packAr: '10 × 1 كجم', packEn: '10 × 1 kg', units: 10, price: 310, stock: 48, min: 20 },
  { id: 'water', group: 'drink', ar: 'مياه معدنية', en: 'Mineral water', packAr: '12 × 1.5 لتر', packEn: '12 × 1.5 L', units: 12, price: 96, stock: 120, min: 40 },
  { id: 'juice', group: 'drink', ar: 'عصير برتقال', en: 'Orange juice', packAr: '27 × 250 مل', packEn: '27 × 250 ml', units: 27, price: 189, stock: 11, min: 30 },
  { id: 'tea', group: 'food', ar: 'شاي أسود', en: 'Black tea', packAr: '24 × 250 جم', packEn: '24 × 250 g', units: 24, price: 1150, stock: 6, min: 20 },
  { id: 'soap', group: 'care', ar: 'صابون لافندر', en: 'Lavender soap', packAr: '48 قطعة', packEn: '48 bars', units: 48, price: 520, stock: 33, min: 15 },
  { id: 'sugar', group: 'food', ar: 'سكر أبيض', en: 'White sugar', packAr: '10 × 1 كجم', packEn: '10 × 1 kg', units: 10, price: 345, stock: 14, min: 25 },
  { id: 'pasta', group: 'food', ar: 'مكرونة قلم', en: 'Penne pasta', packAr: '20 × 400 جم', packEn: '20 × 400 g', units: 20, price: 265, stock: 71, min: 20 },
  { id: 'sauce', group: 'food', ar: 'صلصة طماطم', en: 'Tomato paste', packAr: '24 × 300 جم', packEn: '24 × 300 g', units: 24, price: 432, stock: 52, min: 20 },
  { id: 'soda', group: 'drink', ar: 'مشروب غازي بالليمون', en: 'Lemon soda', packAr: '24 × 330 مل', packEn: '24 × 330 ml', units: 24, price: 276, stock: 88, min: 30 },
  { id: 'powder', group: 'care', ar: 'مسحوق غسيل', en: 'Laundry powder', packAr: '8 × 1.5 كجم', packEn: '8 × 1.5 kg', units: 8, price: 610, stock: 29, min: 12 },
  { id: 'tissue', group: 'care', ar: 'مناديل ورقية', en: 'Facial tissues', packAr: '30 علبة', packEn: '30 boxes', units: 30, price: 395, stock: 9, min: 15 },
]

export const FREE_FROM = 2000
export const DELIVERY_FEE = 60

/** Text, number and money helpers for one language. */
export function words(lang) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const number = (value) => value.toLocaleString('en-US')
  const money = (value) => `${number(value)} ${t('ج.م', 'EGP')}`
  const code = (id) => `⁦#${id}⁩`
  const cartons = (n) => {
    if (lang !== 'ar') return `${number(n)} ${n === 1 ? 'carton' : 'cartons'}`
    if (n === 1) return 'كرتونة واحدة'
    if (n === 2) return 'كرتونتان'
    const rest = n % 100
    return `${number(n)} ${rest >= 3 && rest <= 10 ? 'كراتين' : 'كرتونة'}`
  }
  return { t, number, money, code, cartons }
}
