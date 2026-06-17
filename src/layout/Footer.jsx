import { Link } from 'react-router-dom'

export default function Footer(){
  return (
    <footer style={{ borderTop:'1px solid rgba(148,163,184,0.12)', padding:'26px 0', background:'rgba(2,6,23,0.45)' }}>
      <div className="container grid" style={{ gap:16 }}>
        <div className="row" style={{ justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <div style={{ fontWeight:800 }}>TMstore</div>
            <div className="small">Sifat va tezlik bo'yicha birinchimiz.</div>
          </div>
          <div className="row" style={{ gap:10, flexWrap:'wrap' }}>
            <Link className="btn" to="/faq">FAQ</Link>
            <Link className="btn" to="/maxfiylik">Maxfiylik</Link>
            <Link className="btn" to="/shartlar">Shartlar</Link>
          </div>
        </div>
        <div className="small">© {new Date().getFullYear()} TMstore. Barcha huquqlar himoyalangan.</div>
      </div>
    </footer>
  )
}
