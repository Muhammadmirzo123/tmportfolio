import Breadcrumbs from "../components/Breadcrumbs.jsx";

export default function Privacy() {
  return (
    <div className="container">
      <Breadcrumbs items={[{ label: "Maxfiylik" }]} />
      <div className="card" style={{ padding: 18, maxWidth: 900 }}>
        <div className="h2">Maxfiylik siyosati</div>
        <p className="p">
          TMstore foydalanuvchilarning shaxsiy ma’lumotlarini hurmat qiladi.
        </p>
        <hr className="hr" />
        <div className="small">
          Biz siz kiritgan ma’lumotlardan faqat buyurtmani qabul qilish va
          yetkazib berishni tashkil etish uchun foydalanamiz.
        </div>
      </div>
    </div>
  );
}
