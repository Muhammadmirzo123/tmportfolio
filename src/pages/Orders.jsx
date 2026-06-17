import Breadcrumbs from '../components/Breadcrumbs.jsx'

export default function Orders(){
  const rows = [
    { id:'10021', date:'2026-02-01', status:'Yuborildi', total:'1 240 000 so‘m' },
    { id:'10018', date:'2026-01-27', status:'Tayyorlanmoqda', total:'349 000 so‘m' },
  ]

  return (
    <div className="container">
      <Breadcrumbs items={[{ label:'Buyurtmalar' }]} />

      <div className="card" style={{ padding: 16 }}>
        <div className="h2">Buyurtmalar (demo)</div>
        <p className="p">Real buyurtmalarni backenddan olib ko‘rsatasiz.</p>

        <hr className="hr" />

        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', minWidth: 520 }}>
            <thead>
              <tr style={{ textAlign:'left', color:'rgba(148,163,184,0.95)' }}>
                <th style={{ padding:'10px 8px', borderBottom:'1px solid rgba(148,163,184,0.18)' }}>ID</th>
                <th style={{ padding:'10px 8px', borderBottom:'1px solid rgba(148,163,184,0.18)' }}>Sana</th>
                <th style={{ padding:'10px 8px', borderBottom:'1px solid rgba(148,163,184,0.18)' }}>Status</th>
                <th style={{ padding:'10px 8px', borderBottom:'1px solid rgba(148,163,184,0.18)' }}>Jami</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td style={{ padding:'10px 8px', borderBottom:'1px solid rgba(148,163,184,0.12)', fontWeight:800 }}>{r.id}</td>
                  <td style={{ padding:'10px 8px', borderBottom:'1px solid rgba(148,163,184,0.12)' }}>{r.date}</td>
                  <td style={{ padding:'10px 8px', borderBottom:'1px solid rgba(148,163,184,0.12)' }}>
                    <span className="badge">{r.status}</span>
                  </td>
                  <td style={{ padding:'10px 8px', borderBottom:'1px solid rgba(148,163,184,0.12)', fontWeight:800 }}>{r.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
