import Breadcrumbs from '../components/Breadcrumbs.jsx'

export default function About(){
  return (
    <div className="container">
      <Breadcrumbs items={[{ label:'Haqida' }]} />
      <div className="card" style={{ padding: 18, maxWidth: 900 }}>
        <div className="h2">Loyiha haqida</div>
        <p className="p">
          Bu internet-magazin TM(qilganning maxfiy ismi) tomonidan qilingan
        </p>

        <hr className="hr" />

        <ul className="p" style={{ margin:0, paddingLeft: 18 }}>
          <li>Katalog
          </li>
          <li>Mahsulot sahifasi</li>
          <li>Savat</li>
          <li>Checkout</li>
        </ul>

        <hr className="hr" />
        <div className="small">Made by TM.</div>
      </div>
    </div>
  )
}
