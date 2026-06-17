import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { useState } from 'react'
import { useToast } from '../ui/toast.jsx'

export default function Contact(){
  const toast = useToast()
  const [form, setForm] = useState({ name:'', phone:'', msg:'' })

  function update(k,v){ setForm(prev => ({ ...prev, [k]: v })) }

  function submit(e){
    e.preventDefault()
    if (!form.name.trim() || !form.msg.trim()){
      toast.push('Ism va xabarni to‘ldiring')
      return
    }
    toast.push('Xabar yuborildi ✅ ')
    setForm({ name:'', phone:'', msg:'' })
  }

  return (
    <div className="container">
      <Breadcrumbs items={[{ label:'Aloqa' }]} />
      <div className="card" style={{ padding: 18, maxWidth: 780 }}>
        <div className="h2">Aloqa</div>
        <p className="p">
          Shu yerda hamkorlik,tushunmagan savol va boshqa malumotni yozishingiz mumkun 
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
          <div>
            <label className="small">Xabar</label>
            <textarea className="input" rows="5" value={form.msg} onChange={(e)=>update('msg', e.target.value)} placeholder="Nima yordam kerak?" />
          </div>

          <div className="row" style={{ gap:10, flexWrap:'wrap' }}>
            <button className="btn btnPrimary" type="submit">Yuborish</button>
            <span className="small">Doimo mijozlarimizga yordam berishga hursandmiz.</span>
          </div>
        </form>
      </div>

      <style>{`
        @media (max-width: 560px){
          form .grid[style*="1fr 1fr"]{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
