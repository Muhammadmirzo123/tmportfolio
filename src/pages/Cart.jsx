import { Link, useNavigate } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import QuantityPicker from '../components/QuantityPicker.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { useCart } from '../store/cart.jsx'
import { formatUZS } from '../lib/format.js'
import { useToast } from '../ui/toast.jsx'

export default function Cart(){
  const cart = useCart()
  const navigate = useNavigate()
  const toast = useToast()

  if (cart.items.length === 0){
    return (
      <div className="container">
        <Breadcrumbs items={[{ label:'Savat' }]} />
        <EmptyState
          title="Savat bo‘sh"
          description="Katalogdan mahsulot tanlab savatga qo‘shing."
        />
      </div>
    )
  }

  return (
    <div className="container grid" style={{ gridTemplateColumns:'1fr 360px', gap:16 }}>
      <div>
        <Breadcrumbs items={[{ label:'Savat' }]} />
        <div className="card" style={{ padding: 14 }}>
          <div className="row" style={{ justifyContent:'space-between', flexWrap:'wrap' }}>
            <div className="h2">Savat</div>
            <button className="btn btnDanger" onClick={() => { cart.clear(); toast.push('Savat tozalandi') }}>
              Tozalash
            </button>
          </div>

          <hr className="hr" />

          <div className="grid" style={{ gap:12 }}>
            {cart.items.map(it => (
              <div key={it.id} className="card" style={{ padding: 12, boxShadow:'none' }}>
                <div className="row" style={{ gap:12, alignItems:'stretch', flexWrap:'wrap' }}>
                  <img src={it.image} alt={it.name} style={{ width: 120, height: 90, borderRadius: 14, objectFit:'cover', border:'1px solid rgba(148,163,184,0.16)' }} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <Link to={`/mahsulot/${it.slug}`} style={{ fontWeight:800 }}>{it.name}</Link>
                    <div className="small">Narx: <span style={{ color:'#e5e7eb' }}>{formatUZS(it.price)}</span></div>
                    <div className="small">Jami: <span style={{ color:'#e5e7eb' }}>{formatUZS(it.price * it.qty)}</span></div>
                  </div>

                  <div className="row" style={{ justifyContent:'space-between', gap:12, alignItems:'center' }}>
                    <QuantityPicker value={it.qty} onChange={(q)=>cart.setQty(it.id, q)} min={1} max={99} />
                    <button className="btn" onClick={() => { cart.remove(it.id); toast.push('O‘chirildi') }}>
                      O‘chirish
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <hr className="hr" />
          <Link className="small" to="/katalog">← Katalogga qaytish</Link>
        </div>
      </div>

      <aside>
        <div className="card" style={{ padding: 16, position:'sticky', top: 92 }}>
          <div className="h2">Hisob-kitob</div>
          <div className="small">Mahsulotlar soni: <span style={{ color:'#e5e7eb' }}>{cart.itemsCount}</span></div>

          <hr className="hr" />

          <div className="row" style={{ justifyContent:'space-between' }}>
            <div className="small">Oraliq jami</div>
            <div style={{ fontWeight: 900 }}>{formatUZS(cart.subtotal)}</div>
          </div>

          <div className="row" style={{ justifyContent:'space-between', marginTop: 8 }}>
            <div className="small">Yetkazish</div>
            <div className="small">Checkoutda hisoblanadi</div>
          </div>

          <hr className="hr" />

          <button className="btn btnPrimary" style={{ width:'100%' }} onClick={() => navigate('/checkout')}>
            Checkout
          </button>

          <div style={{ height: 10 }} />
          <div className="small">To‘lov va yetkazish integratsiyasi backend bilan ulanadi.</div>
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
