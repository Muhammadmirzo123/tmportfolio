import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { useCart } from '../store/cart.jsx'
import { formatUZS } from '../lib/format.js'
import { useToast } from '../ui/toast.jsx'

export default function Checkout(){
  const cart = useCart()
  const navigate = useNavigate()
  const toast = useToast()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: 'Namangan',
    address: '',
    payment: 'naqd',
    note: '',
  })

  const delivery = useMemo(() => {
    if (cart.subtotal === 0) return 0
    return 30000
  }, [cart.subtotal])

  const total = cart.subtotal + delivery

  function update(key, value){
    setForm(prev => ({ ...prev, [key]: value }))
  }

  function submit(e){
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()){
      toast.push('Iltimos, ism/telefon/manzilni to‘ldiring')
      return
    }
    cart.clear()
    navigate('/buyurtma/tayyor', { replace: true })
  }

  if (cart.items.length === 0){
    return (
      <div className="container">
        <Breadcrumbs items={[{ label:'Checkout' }]} />
        <EmptyState
          title="Checkout uchun savat bo‘sh"
          description="Avval savatga mahsulot qo‘shing."
        />
      </div>
    )
  }

  return (
    <div className="container grid" style={{ gridTemplateColumns:'1fr 360px', gap:16 }}>
      <div>
        <Breadcrumbs items={[{ label:'Savat', to:'/savat' }, { label:'Checkout' }]} />
        <div className="card" style={{ padding: 16 }}>
          <div className="h2">Checkout</div>
          <p className="p" style={{ marginTop: 6 }}>
            
          </p>

          <hr className="hr" />

          <form className="grid" style={{ gap: 12 }} onSubmit={submit}>
            <div className="grid" style={{ gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <div>
                <label className="small">Ism</label>
                <input className="input" value={form.name} onChange={(e)=>update('name', e.target.value)} placeholder="Ismingiz" />
              </div>
              <div>
                <label className="small">Telefon</label>
                <input className="input" value={form.phone} onChange={(e)=>update('phone', e.target.value)} placeholder="+998 __ ___ __ __" />
              </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <div>
                <label className="small">Shahar</label>
                <select className="input" value={form.city} onChange={(e)=>update('city', e.target.value)}>
                  <option>Namangan</option>
                  <option>Farg‘ona</option>
                  <option>Andijon</option>
                  <option>Toshkent</option>
                  <option>Samarqand</option>
                </select>
              </div>
              <div>
                <label className="small">To‘lov turi</label>
                <select className="input" value={form.payment} onChange={(e)=>update('payment', e.target.value)}>
                  <option value="naqd">Naqd</option>
                  <option value="karta">Karta</option>
                  <option value="online">Online</option>
                </select>
              </div>
            </div>

            <div>
              <label className="small">Manzil</label>
              <input className="input" value={form.address} onChange={(e)=>update('address', e.target.value)} placeholder="Ko‘cha, uy, xonadon" />
            </div>

            <div>
              <label className="small">Izoh (ixtiyoriy)</label>
              <textarea className="input" rows="4" value={form.note} onChange={(e)=>update('note', e.target.value)} placeholder="Masalan: eshik qo‘ng‘irog‘i ishlamaydi..." />
            </div>

            <div className="row" style={{ gap:10, flexWrap:'wrap' }}>
              <button className="btn btnPrimary" type="submit">Buyurtma berish</button>
              <Link className="btn" to="/savat">Savatga qaytish</Link>
            </div>
          </form>
        </div>
      </div>

      <aside>
        <div className="card" style={{ padding: 16, position:'sticky', top: 92 }}>
          <div className="h2">Buyurtma</div>
          <div className="small">Mahsulotlar: <span style={{ color:'#e5e7eb' }}>{cart.itemsCount}</span></div>

          <hr className="hr" />

          <div className="grid" style={{ gap:8 }}>
            {cart.items.map(it => (
              <div key={it.id} className="row" style={{ justifyContent:'space-between', gap:10 }}>
                <div className="small" style={{ maxWidth: 210, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                  {it.name} × {it.qty}
                </div>
                <div className="small" style={{ color:'#e5e7eb' }}>{formatUZS(it.price * it.qty)}</div>
              </div>
            ))}
          </div>

          <hr className="hr" />

          <div className="row" style={{ justifyContent:'space-between' }}>
            <div className="small">Oraliq jami</div>
            <div style={{ fontWeight: 800 }}>{formatUZS(cart.subtotal)}</div>
          </div>
          <div className="row" style={{ justifyContent:'space-between', marginTop: 6 }}>
            <div className="small">Yetkazish (demo)</div>
            <div className="small" style={{ color:'#e5e7eb' }}>{formatUZS(delivery)}</div>
          </div>

          <hr className="hr" />

          <div className="row" style={{ justifyContent:'space-between' }}>
            <div className="small">Jami</div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>{formatUZS(total)}</div>
          </div>
        </div>
      </aside>

      <style>{`
        @media (max-width: 980px){
          .container.grid{ grid-template-columns: 1fr !important; }
          aside .card{ position: static !important; }
        }
        @media (max-width: 560px){
          form .grid[style*="1fr 1fr"]{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
