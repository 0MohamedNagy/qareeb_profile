// The app's content, as it appears in the Hawaliik design this demo is built from. The prices,
// ratings and counts are the design's own sample figures, not live data.

export const img = (name) => `/work/hawaliik/app/${name}.webp`

export const SUPPLIERS = {
  katia: {
    id: 'katia', name: 'Katia Fabrics', logo: 'katia', cover: 'cover', verified: true, rating: 4.2, count: 1200,
    products: '600+', followers: '20.3K', place: 'Shanghai, China', iso: ['ISO 9001:2015', 'ISO 14001:2015'], badge: ['green', 'Featured Supplier'],
    about: 'A family business with a long love of yarn and handcrafts, run by a creative and hard-working team.',
    facts: [['box', 'MOQ (Minimum Order Quantity)', '50 units'], ['gauge', 'Production Capacity', '~500 unit/month'], ['clock', 'Lead Time', '15-20 days'], ['truck', 'Ships to', 'Egypt']],
  },
  yarn: {
    id: 'yarn', name: 'Yarn Tailor Factory, Inc', logo: 'yarn', cover: 'story2', verified: true, rating: 4.2, count: 1200,
    products: '600+', place: 'Shanghai, China', iso: ['ISO 9001:2015', 'ISO 14001:2015'], badge: ['green', 'Featured Supplier'],
    about: 'A textile and garment factory on Hawaliik.',
    facts: [['truck', 'Ships to', 'Egypt']],
  },
}

const product = (id, name, price, unit, moq, rating, count, sub, supplier, rest = {}) => ({
  id, name, price, unit, moq, rating, count, sub, supplier, image: id, custom: false, sample: true, egypt: true, ...rest,
})

export const PRODUCTS = [
  product('tee', 'Oversized T-Shirt', 2.4, 'unit', 500, 4.8, 1290, 'apparel', 'yarn', { custom: true, badge: ['green', 'Customizable'], note: 'reorder rate 35%', video: true, fresh: 5 }),
  product('hoodie', 'Hooded Sweatshirt', 4.85, 'unit', 500, 4.6, 1500, 'apparel', 'katia', { custom: true, badge: ['green', 'Customizable'], note: 'delivery within 5 days', video: true, fresh: 8 }),
  product('knit', 'Knit Fabric', 4.85, 'meter', 50, 4.6, 1500, 'fabric', 'katia', { custom: true, badge: ['green', 'Customizable'], note: '43 viewing this item now', cert: 'OEKO-TEX® Standard 100', fresh: 4 }),
  product('rib', 'Rib Knit Fabric', 4.85, 'meter', 50, 4.6, 1500, 'fabric', 'katia', { badge: ['pink', 'Fast Response'], note: 'reorder rate 61%', fresh: 3 }),
  product('polo', 'Knitted Polo Shirt', 4.85, 'unit', 50, 4.6, 1500, 'apparel', 'yarn', { custom: true, badge: ['pink', 'Fast Response'], note: 'Many customization options', video: true, fresh: 9 }),
  product('waffle', 'Striped Waffle Weave', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia', { badge: ['green', 'Multiple Patterns'], note: '5-day dispatch', out: true, fresh: 2 }),
  product('sneakers', 'Classic Low-Top Sneakers', 4.85, 'unit', 50, 4.6, 1500, 'accessory', 'yarn', { badge: ['pink', 'Trending'], sample: false, fresh: 6 }),
  product('jeans', 'Denim Jeans', 4.85, 'unit', 50, 4.6, 1500, 'apparel', 'yarn', { custom: true, badge: ['green', 'Private Label'], video: true, egypt: false, fresh: 7 }),
  product('tote', 'Canvas Tote Bag', 4.85, 'unit', 50, 4.6, 1500, 'accessory', 'yarn', { custom: true, badge: ['green', 'Custom Printing'], fresh: 1 }),
  product('trains', 'Fleece Sweatshirt Fabric', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia', { note: 'winter season', fresh: 10 }),
  product('leaf', 'Leaf Print Peach Fuzz Fabric', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia', { badge: ['pink', 'Fast Response'], note: 'reorder rate 61%', fresh: 11 }),
  product('autumn', 'Autumn Forest Recycled Fabric', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia', { badge: ['pink', 'New Drop'], out: true, fresh: 12 }),
  product('sherpa', 'Belle Époque Sherpa Bonded', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia', { badge: ['pink', 'Fast Response'], note: 'reorder rate 61%', fresh: 13 }),
  product('chanel', 'Multicolor Chanel-style', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia', { badge: ['pink', 'New Drop'], out: true, fresh: 14 }),
]

/** Fabrics shown only in the "picks" and "recently added" rows. */
export const EXTRAS = [
  product('woven', 'Woven Fabric', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia'),
  product('leather', 'Faux Leather', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia'),
  product('quilt', 'Flower-Shaped Quilted Fabric', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia'),
  product('paisley', 'Vintage Jacquard', 4.85, 'unit', 50, 4.6, 1500, 'fabric', 'katia'),
]

export const findProduct = (id) => [...PRODUCTS, ...EXTRAS].find((item) => item.id === id) ?? PRODUCTS[0]

export const STORIES = [
  ['story1', 'yarn', '#manufacturing'], ['story2', 'katia', '#textiles'], ['story3', 'yarn', '#today'],
  ['story4', 'katia', '#today'], ['story6', 'katia', '#quality'], ['story5', 'yarn', '#workshop'],
]

export const CATEGORIES = ['All', 'Fashion & Textiles', 'Food & Beverage', 'Beauty & Care']
export const SUBS = [['all', 'All'], ['fabric', 'Fabrics & Textiles'], ['apparel', 'Apparel & Clothing'], ['accessory', 'Accessories']]

export const SORTS = ['Recommended', 'Top Rated', 'Newest Arrivals', 'Price: Low to High', 'Price: High to Low', 'MOQ: Low to High', 'MOQ: High to Low']
export const KINDS = ['Fabrics & Textiles', 'Home & Decor', 'Beauty & Personal Care', 'F&B', 'Electronics & Technology']
export const MOQS = [['< 50 units', 0, 49], ['50 - 200 units', 50, 200], ['200 - 500 units', 201, 500], ['500+ units', 500, Infinity]]
export const RATINGS = [4.5, 4, 3.5]
export const NO_FILTERS = { sort: 0, kind: null, min: 1, max: 10, moq: null, rating: null, custom: false, sample: false, egypt: false }

const order = [null, (a, b) => b.rating - a.rating, (a, b) => b.fresh - a.fresh, (a, b) => a.price - b.price, (a, b) => b.price - a.price, (a, b) => a.moq - b.moq, (a, b) => b.moq - a.moq]

export function applyFilters(f, { sub = 'all', category = 'Fashion & Textiles', query = '' } = {}) {
  const text = query.trim().toLowerCase()
  const list = PRODUCTS.filter((p) =>
    (category === 'All' || category === 'Fashion & Textiles') &&
    (sub === 'all' || p.sub === sub) &&
    (f.kind === null || f.kind === KINDS[0]) &&
    (!text || `${p.name} ${SUPPLIERS[p.supplier].name}`.toLowerCase().includes(text)) &&
    p.price >= f.min && p.price <= f.max &&
    (f.moq === null || (p.moq >= MOQS[f.moq][1] && p.moq <= MOQS[f.moq][2])) &&
    (f.rating === null || p.rating >= f.rating) &&
    (!f.custom || p.custom) && (!f.sample || p.sample) && (!f.egypt || p.egypt))
  return order[f.sort] ? list.sort(order[f.sort]) : list
}

export const isFiltered = (f) => Object.keys(NO_FILTERS).some((key) => f[key] !== NO_FILTERS[key])

export const REVIEWS = [
  { who: 'Sarah A.', verified: true, text: 'Beautiful texture and great quality. Exactly what we needed for our knitwear line', up: 138, down: 12 },
  { who: 'Ahmed S.', text: 'Soft, durable, and consistent across the sample. The customization options are a big plus', up: 93, down: 3 },
  { who: 'Alia M.', verified: true, text: 'Great supplier and fast communication. The fabric matched the description perfectly.', up: 93, down: 3 },
]
export const PRAISE = ['Fast Response', 'Samples Available', 'Easy to Customize', 'Accurate']
export const REASONS = ['Fraud or scam', 'Misleading business information', 'Counterfeit or unauthorized products', 'Poor or suspicious business practices', 'Inappropriate behavior', 'Other']
