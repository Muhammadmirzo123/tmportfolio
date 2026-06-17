import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { fetchProductBySlug } from '../lib/api.js'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import RatingStars from '../components/RatingStars.jsx'
import QuantityPicker from '../components/QuantityPicker.jsx'
import { formatUZS } from '../lib/format.js'
import { useCart } from '../store/cart.jsx'
import { useToast } from '../ui/toast.jsx'

export default function Product(){
  const { slug } = useParams()
  const navigate = useNavigate()
  const { add } = useCart()
  const toast = useToast()

  const [p, setP] = useState(null)
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('tavsif')

  useEffect(() => {
    let active = true
    setLoading(true)
    fetchProductBySlug(slug)
      .then((data) => { if (active) setP(data) })
      .catch(() => { if (active) setP(null) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [slug])

  const crumbs = useMemo(() => ([
    { label: 'Katalog', to: '/katalog' },
    { label: p?.name || 'Mahsulot' },
  ]), [p])

  function addToCart(){
    if (!p) return
    add(p, qty)
    toast.push('Savatga qo‘shildi ✅')
  }

  if (loading){
    return (
      <div className="container">
        <div className="small">Yuklanmoqda…</div>
      </div>
    )
  }

  if (!p){
    return (
      <div className="container">
        <Breadcrumbs items={[{ label:'Katalog', to:'/katalog' }, { label:'Topilmadi' }]} />
        <div className="card" style={{ padding: 18 }}>
          <div className="h2">Mahsulot topilmadi</div>
          <p className="p">Slug noto‘g‘ri bo‘lishi mumkin. Katalogga qayting.</p>
          <Link className="btn btnPrimary" to="/katalog">Katalog</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container grid" style={{ gridTemplateColumns:'1.1fr 0.9fr', gap:16 }}>
      <div>
        <Breadcrumbs items={crumbs} />
        <div className="card" style={{ overflow:'hidden' }}>
          <div style={{ aspectRatio:'16/10', background:'rgba(255,255,255,0.02)' }}>
            <img src={p.image} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
          </div>
        </div>

        <div className="card" style={{ padding: 14, marginTop: 14 }}>
          <div className="row" style={{ gap:8, flexWrap:'wrap' }}>
            <button className={"btn " + (tab==='tavsif'?'btnPrimary':'')} onClick={()=>setTab('tavsif')}>Tavsif</button>
            <button className={"btn " + (tab==='xususiyat'?'btnPrimary':'')} onClick={()=>setTab('xususiyat')}>Xususiyatlar</button>
            <button className={"btn " + (tab==='yetkazish'?'btnPrimary':'')} onClick={()=>setTab('yetkazish')}>Yetkazish</button>
          </div>

          <hr className="hr" />

          {tab === 'tavsif' ? (
            <p className="p" style={{ margin:0 }}>{p.description}</p>
          ) : null}

          {tab === 'xususiyat' ? (
            <div className="grid" style={{ gap:10 }}>
              {(p.specs || []).map(([k,v]) => (
                <div key={k} className="row" style={{ justifyContent:'space-between' }}>
                  <div className="small">{k}</div>
                  <div style={{ fontWeight:700 }}>{v}</div>
                </div>
              ))}
            </div>
          ) : null}

          {tab === 'yetkazish' ? (
            <div className="grid" style={{ gap:8 }}>
              <div className="small">Shahar ichida: 1–2 kun</div>
              <div className="small">Viloyatlar: 2–5 kun</div>
              <div className="small">To‘lov: naqd / karta / online</div>
            </div>
          ) : null}
        </div>
      </div>

      <aside>
        <div className="card" style={{ padding: 16, position:'sticky', top: 92 }}>
          <div className="badge">{p.tags?.join(' • ')}</div>
          <h1 className="h2" style={{ marginTop: 10 }}>{p.name}</h1>

          <div className="row" style={{ justifyContent:'space-between', marginTop: 8 }}>
            <div className="row" style={{ gap:8 }}>
              <RatingStars value={p.rating} />
              <span className="small">{p.rating} • {p.reviews} ta sharh</span>
            </div>
            <div className="small">{p.stock > 0 ? `Omborda: ${p.stock}` : 'Tugagan'}</div>
          </div>

          <hr className="hr" />

          <div className="row" style={{ justifyContent:'space-between', alignItems:'baseline' }}>
            <div className="small">Narx</div>
            <div className="row" style={{ gap:10 }}>
              {p.oldPrice ? <span className="small" style={{ textDecoration:'line-through' }}>{formatUZS(p.oldPrice)}</span> : null}
              <span style={{ fontWeight: 900, fontSize: 20 }}>{formatUZS(p.price)}</span>
            </div>
          </div>

          <div style={{ height: 12 }} />

          <div className="row" style={{ justifyContent:'space-between', alignItems:'center', flexWrap:'wrap' }}>
            <div className="small">Miqdor</div>
            <QuantityPicker value={qty} onChange={setQty} min={1} max={Math.max(1, p.stock || 99)} />
          </div>

          <div style={{ height: 12 }} />

          <div className="grid" style={{ gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <button className="btn btnPrimary" onClick={addToCart} disabled={p.stock <= 0}>
              Savatga
            </button>
            <button className="btn" onClick={() => { addToCart(); navigate('/checkout') }} disabled={p.stock <= 0}>
              Darhol olish
            </button>
          </div>

          <hr className="hr" />

          <div className="small">
            Savol bormi? <Link to="/aloqa" style={{ color:'#e5e7eb' }}>Bizga yozing</Link>.
          </div>
        </div>
      </aside>

      <style>{`
        @media (max-width: 980px){
          .container.grid{ grid-template-columns: 1fr !important; }
          aside .card{ position: static !important; }
        }
      `}</style>
    </div>
  )
}
