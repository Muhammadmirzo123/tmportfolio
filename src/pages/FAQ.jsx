import Breadcrumbs from '../components/Breadcrumbs.jsx'

const FAQS = [
  { q: "Nega qimmat?", a: "Biz optom narzda sotamiz." },
  { q: "Qanday qilib zakaz qilaman?", a: "Bizning saytimmiz hamma  uchun osonlashtirib tushunsa bo'ladigan qilganmiz." },
  { q: "Xatolik chiqsa nima qilay?", a: "Bizning qo'llab quvatlash hizmatimmizga yozing u yerda sizga yordam berishadi." },
  { q: "Bizning saytimizni nusxasida muamo bormi?", a: "Biz javobgar emasmiz." },
  { q: "Olgan narsani qaytarsa bo'ladimi?", a: "Yoq bizda qaytarib olish mumkun emas." },
]

export default function FAQ(){
  return (
    <div className="container">
      <Breadcrumbs items={[{ label:'FAQ' }]} />
      <div className="card" style={{ padding: 18, maxWidth: 920 }}>
        <div className="h2">Tez-tez so‘raladigan savollar</div>
        <p className="p">Siz so'ramoqchi bo'lgan savollar shu yerda.</p>

        <hr className="hr" />

        <div className="grid" style={{ gap: 12 }}>
          {FAQS.map((x) => (
            <div key={x.q} className="card" style={{ padding: 14, boxShadow:'none' }}>
              <div style={{ fontWeight: 850 }}>{x.q}</div>
              <div className="small" style={{ marginTop: 6, lineHeight: 1.6 }}>{x.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
