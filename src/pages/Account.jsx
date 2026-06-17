import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { readJSON, writeJSON } from '../lib/storage.js'
import { useToast } from '../ui/toast.jsx'

const KEY = 'demoshop_profile_v1'

export default function Account(){
  const toast = useToast()
  const [profile, setProfile] = useState(() => readJSON(KEY, { name:'', phone:'', email:'' }))

  useEffect(() => {
    writeJSON(KEY, profile)
  }, [profile])

  function update(k, v){
    setProfile(prev => ({ ...prev, [k]: v }))
  }

  function save(){
    toast.push('Profil saqlandi ✅')
  }

  return (
    <div className="container">
      <Breadcrumbs items={[{ label:'Hisob' }]} />

      <div className="card" style={{ padding: 16, maxWidth: 760 }}>
        <div className="h2">Hisob</div>
        <p className="p">TMstore - doimo sizning yordamchingiz</p>

        <hr className="hr" />

        <div className="grid" style={{ gap: 12 }}>
          <div className="grid" style={{ gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div>
              <label className="small">Ism</label>
              <input className="input" value={profile.name} onChange={(e)=>update('name', e.target.value)} placeholder="Ismingiz" />
            </div>
            <div>
              <label className="small">Telefon</label>
              <input className="input" value={profile.phone} onChange={(e)=>update('phone', e.target.value)} placeholder="+998 __ ___ __ __" />
            </div>
          </div>
          <div>
            <label className="small">Email</label>
            <input className="input" value={profile.email} onChange={(e)=>update('email', e.target.value)} placeholder="email@example.com" />
          </div>

          <div className="row" style={{ gap:10, flexWrap:'wrap' }}>
            <button className="btn btnPrimary" onClick={save}>Saqlash</button>
            <Link className="btn" to="/buyurtmalar">Buyurtmalar</Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 560px){
          .grid[style*="1fr 1fr"]{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
