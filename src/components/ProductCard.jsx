import { Link } from 'react-router-dom'
import RatingStars from './RatingStars.jsx'
import { formatUZS } from '../lib/format.js'

export default function ProductCard({ p }){
  return (
    <div className="card" style={{ overflow:'hidden', display:'flex', flexDirection:'column' }}>
      <Link to={`/mahsulot/${p.slug}`} style={{ display:'block' }}>
        <div style={{ aspectRatio:'4/3', background:'hsla(0, 0%, 100%, 0.02)' }}>
          <img src={p.image} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
        </div>
      </Link>

      <div style={{ padding: 14, display:'grid', gap:8 }}>
        <div className="row" style={{ justifyContent:'space-between', gap:10 }}>
          <div className="badge">{p.tags?.[0] || 'Mahsulot'}</div>
          <div className="small">{p.stock > 0 ? `Omborda: ${p.stock}` : 'Tugagan'}</div>
        </div>

        <Link to={`/mahsulot/${p.slug}`} style={{ fontWeight: 750, lineHeight:1.25 }}>
          {p.name}
        </Link>

        <div className="row" style={{ justifyContent:'space-between' }}>
          <div className="row" style={{ gap:8 }}>
            <RatingStars value={p.rating} />
            <span className="small">({p.reviews})</span>
          </div>

          <div className="row" style={{ gap:10 }}>
            {p.oldPrice ? <span className="small" style={{ textDecoration:'line-through' }}>{formatUZS(p.oldPrice)}</span> : null}
            <span style={{ fontWeight: 800 }}>{formatUZS(p.price)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
