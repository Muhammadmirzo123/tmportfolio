import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../lib/api.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const featured = useMemo(() => products.slice(0, 4), [products]);
  const top = useMemo(
    () => [...products].sort((a, b) => b.rating - a.rating).slice(0, 6),
    [products],
  );

  return (
    <div className="container grid" style={{ gap: 18 }}>
      <section className="card" style={{ padding: 18, overflow: "hidden" }}>
        <div className="badge">Tez • Qulay • Ishonchli</div>
        <div
          className="row"
          style={{
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 14,
            marginTop: 12,
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <h1 className="h1">TMstore - O'zbekiston bo'yicha birinchimiz.</h1>
            <p className="p">O'zimizning yurtdoshlarimiz uchun.</p>
            <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
              <Link className="btn btnPrimary" to="/katalog">
                Katalogni ko‘rish
              </Link>
              <Link className="btn" to="/haqida">
                Loyiha haqida
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div
          className="row"
          style={{
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 10,
          }}
        >
          <div className="h2">Tanlangan mahsulotlar</div>
          <Link className="small" to="/katalog">
            Hammasi →
          </Link>
        </div>
        {loading ? (
          <div className="small">Yuklanmoqda…</div>
        ) : (
          <div
            className="grid"
            style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}
          >
            {featured.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </section>

      <section>
        <div
          className="row"
          style={{
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 10,
          }}
        >
          <div className="h2">Top reyting</div>
          <Link className="small" to="/katalog?sort=rating_desc">
            Saralash →
          </Link>
        </div>
        {loading ? (
          <div className="small">Yuklanmoqda…</div>
        ) : (
          <div
            className="grid"
            style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
          >
            {top.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </section>

      <style>{`
        @media (max-width: 980px){
          section .grid{ grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 560px){
          section .grid{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
