const PLAN_FEATURES = ['تصنيفات أكتر', 'نطاق خدمة أوسع', 'ظهور أفضل', 'صفحة مميزة', 'شارة توثيق']
const TRUST_FEATURES = ['تقييمات وآراء', 'مراجعة يدوية', 'بلاغات', 'سجل لمقدم الخدمة']

function FeatureList({ items }) {
  return (
    <ul className="features">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function Providers() {
  return (
    <section className="section" aria-labelledby="providers-title">
      <div className="container providers">
        <div>
          <h2 id="providers-title">بنخطط لإيه لمقدمي الخدمات؟</h2>
          <p>هيكون فيه اشتراكات شهرية لمقدمي الخدمات، تفتح مزايا زي:</p>
          <FeatureList items={PLAN_FEATURES} />
          <p className="muted small">لسه ما أعلنّاش الأسعار ولا تفاصيل الباقات.</p>
        </div>
        <div className="providers__trust">
          <h3>الثقة الأول</h3>
          <p>الخطة إن مقدم الخدمة يتراجع قبل التفعيل، ويكون فيه:</p>
          <FeatureList items={TRUST_FEATURES} />
        </div>
      </div>
    </section>
  )
}
