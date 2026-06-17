import { Link } from 'react-router-dom'

export default function Breadcrumbs({ items = [] }){
  return (
    <div className="row" style={{ gap:8, flexWrap:'wrap', marginBottom: 10 }}>
      <Link to="/" className="badge">Bosh sahifa</Link>
      {items.map((it, idx) => (
        <div key={idx} className="row" style={{ gap:8 }}>
          <span style={{ color:'rgba(148,163,184,0.7)' }}>›</span>
          {it.to ? (
            <Link to={it.to} className="badge">{it.label}</Link>
          ) : (
            <span className="badge">{it.label}</span>
          )}
        </div>
      ))}
    </div>
  )
}
