import { Link } from 'react-router-dom'

export default function EmptyState({ title, description, actionTo='/katalog', actionLabel='Katalogga o‘tish' }){
  return (
    <div className="card" style={{ padding: 18 }}>
      <div className="h2">{title}</div>
      <p className="p">{description}</p>
      <Link className="btn btnPrimary" to={actionTo}>{actionLabel}</Link>
    </div>
  )
}
