import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="container">
      <div className="card" style={{ padding: 18, maxWidth: 760 }}>
        <div className="badge">404</div>
        <div className="h2" style={{ marginTop: 10 }}>Sahifa topilmadi</div>
        <p className="p">URL noto‘g‘ri yoki sahifa o‘chirilgan bo‘lishi mumkin.</p>
        <Link className="btn btnPrimary" to="/">Bosh sahifa</Link>
      </div>
    </div>
  )
}
