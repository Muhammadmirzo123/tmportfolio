import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchCategories, fetchProducts } from '../lib/api.js'
import ProductCard from '../components/ProductCard.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { clamp, formatUZS } from '../lib/format.js'

export default function Catalog(){
  const [params, setParams] = useSearchParams()
  const [cats, setCats] = useState([])
  const [all, setAll] = useState([])
  const [loading, setLoading] = useState(true)

  const q = (params.get('q') || '').trim()
  const category = params.get('cat') || 'all'
  const sort = params.get('sort') || 'new'
  const min = Number(params.get('min') || 0)
  const max = Number(params.get('max') || 0)

  useEffect(() => {
    let active = true
    Promise.all([fetchCategories(), fetchProducts()])
      .then(([c, p]) => {
        if (!active) return
        setCats(c)
        setAll(p)
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const priceBounds = useMemo(() => {
    if (!all.length) return { min: 0, max: 0 }
    const prices = all.map(p => p.price)
    return { min: Math.min(...prices), max: Math.max(...prices) }
  }, [all])

  const list = useMemo(() => {
    let items = [...all]
    if (category !== 'all') items = items.filter(p => p.category === category)
    if (q) {
      const qq = q.toLowerCase()
      items = items.filter(p =>
        (p.name || '').toLowerCase().includes(qq) ||
        (p.description || '').toLowerCase().includes(qq)
      )
    }
    const lo = min || 0
    const hi = max || 0
    if (lo) items = items.filter(p => p.price >= lo)
    if (hi) items = items.filter(p => p.price <= hi)

    if (sort === 'price_asc') items.sort((a,b) => a.price - b.price)
    if (sort === 'price_desc') items.sort((a,b) => b.price - a.price)
    if (sort === 'rating_desc') items.sort((a,b) => b.rating - a.rating)
    if (sort === 'popular') items.sort((a,b) => b.reviews - a.reviews)

    return items
  }, [all, category, q, sort, min, max])

  function update(key, value){
    const next = new URLSearchParams(params)
    if (!value || value === 'all' || value === 'new') next.delete(key)
    else next.set(key, String(value))
    setParams(next, { replace: true })
  }

  const minAllowed = priceBounds.min
  const maxAllowed = priceBounds.max
  const minValue = clamp(min || 0, 0, maxAllowed || 0)
  const maxValue = clamp(max || 0, 0, maxAllowed || 0)

  return (
    <div className="container grid" style={{ gridTemplateColumns:'320px 1fr', gap:16 }}>
      <div>
        <Breadcrumbs items={[{ label:'Katalog' }]} />
        <div className="card" style={{ padding: 14, position:'sticky', top: 92 }}>
          <div className="h2">Filtrlar</div>
          <div className="small" style={{ marginTop: 6 }}>Qidiruv va saralash.</div>

          <hr className="hr" />

          <label className="small">Kategoriya</label>
          <select className="input" value={category} onChange={(e)=>update('cat', e.target.value)} style={{ marginTop: 6 }}>
            <option value="all">Hammasi</option>
            {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <div style={{ height: 12 }} />

          <label className="small">Saralash</label>
          <select className="input" value={sort} onChange={(e)=>update('sort', e.target.value)} style={{ marginTop: 6 }}>
            <option value="new">Yangi</option>
            <option value="popular">Ommabop</option>
            <option value="rating_desc">Reyting yuqori</option>
            <option value="price_asc">Narx: arzon → qimmat</option>
            <option value="price_desc">Narx: qimmat → arzon</option>
          </select>

          <div style={{ height: 12 }} />

          <label className="small">Narx oralig‘i</label>
          <div className="grid" style={{ gridTemplateColumns:'1fr 1fr', gap:10, marginTop: 6 }}>
            <input
              className="input"
              placeholder={`Min (${formatUZS(minAllowed)})`}
              value={minValue || ''}
              onChange={(e)=>update('min', e.target.value.replace(/\D/g,''))}
            />
            <input
              className="input"
              placeholder={`Max (${formatUZS(maxAllowed)})`}
              value={maxValue || ''}
              onChange={(e)=>update('max', e.target.value.replace(/\D/g,''))}
            />
          </div>

          <div style={{ height: 12 }} />
          <button className="btn" onClick={()=>setParams(new URLSearchParams(), { replace:true })}>Filtrlarni tozalash</button>

          <hr className="hr" />
          <div className="small">
            Topilmadi mi? <Link to="/aloqa" style={{ color:'#e5e7eb' }}>Aloqa</Link> orqali yozing.
          </div>
        </div>
      </div>

      <div className="grid" style={{ gap: 12 }}>
        <div className="row" style={{ justifyContent:'space-between', flexWrap:'wrap' }}>
          <div>
            <div className="h2">Katalog</div>
            <div className="small">
              {q ? <>Qidiruv: <span style={{ color:'#e5e7eb' }}>{q}</span> • </> : null}
              Natija: <span style={{ color:'#e5e7eb' }}>{list.length}</span>
            </div>
          </div>
          <Link className="btn btnPrimary" to="/savat">Savatga o‘tish</Link>
        </div>

        {loading ? (
          <div className="small">Yuklanmoqda…</div>
        ) : (
          <div className="grid" style={{ gridTemplateColumns:'repeat(3, minmax(0, 1fr))' }}>
            {list.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        )}

        {!loading && list.length === 0 ? (
          <div className="card" style={{ padding: 18 }}>
            <div className="h2">Hech narsa topilmadi</div>
            <p className="p">Filtrlarni yengillashtiring yoki qidiruvni o‘zgartiring.</p>
            <button className="btn" onClick={()=>setParams(new URLSearchParams(), { replace:true })}>Filtrlarni tozalash</button>
          </div>
        ) : null}
      </div>

      <style>{`
        @media (max-width: 980px){
          .container.grid{ grid-template-columns: 1fr !important; }
          .card[style*="position:sticky"]{ position: static !important; top: auto !important; }
          .grid[style*="repeat(3"]{ grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 560px){
          .grid[style*="repeat(2"]{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
