import { CATEGORIES } from '../data/categories'

export default function Sectors() {
  return (
    <section className="section section--surface" aria-labelledby="sectors-title">
      <div className="container">
        <h2 id="sectors-title">كل مجال وليه طريقته</h2>
        <p className="muted">
          تجربة واحدة، وخطوات تناسب كل نوع خدمة. دي الطريقة اللي بنخطط لها:
        </p>
        <ul className="cards">
          {CATEGORIES.map(({ key, label, description }) => (
            <li key={key} className="card">
              <h3>{label}</h3>
              <p className="muted">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
