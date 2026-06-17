import Breadcrumbs from "../components/Breadcrumbs.jsx";

export default function Terms() {
  return (
    <div className="container">
      <Breadcrumbs items={[{ label: "Shartlar" }]} />
      <div className="card" style={{ padding: 18, maxWidth: 900 }}>
        <div className="h2">Foydalanish shartlari </div>
        <p className="p">
          TMstore’dan foydalanish orqali siz Foydalanish shartlari va Maxfiylik
          siyosatiga rozilik bildirasiz.
        </p>
      </div>
    </div>
  );
}
