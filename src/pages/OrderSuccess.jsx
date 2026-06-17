import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

export default function OrderSuccess() {
  return (
    <div className="container">
      <Breadcrumbs items={[{ label: "Buyurtma" }]} />
      <div className="card" style={{ padding: 18 }}>
        <div className="badge">Muvaffaqiyatli ✅</div>
        <h1 className="h2" style={{ marginTop: 10 }}>
          Buyurtmangiz qabul qilindi
        </h1>
        <p className="p">
          Buyurtmangiz muvaffaqiyatli qabul qilindi. Operatorimiz tez orada siz
          bilan bog‘lanib, yetkazib berish vaqtini tasdiqlaydi.
        </p>

        <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
          <Link className="btn btnPrimary" to="/katalog">
            Yana xarid qilish
          </Link>
          <Link className="btn" to="/buyurtmalar">
            Buyurtmalar
          </Link>
        </div>
      </div>
    </div>
  );
}
