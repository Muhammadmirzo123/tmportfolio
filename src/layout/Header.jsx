import { Link, NavLink, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { useCart } from "../store/cart.jsx";

function ActiveLink({ to, children }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        padding: "10px 12px",
        borderRadius: 14,
        border: "1px solid hsla(215, 20%, 65%, 0.00)",
        color: isActive ? "#e5e7eb" : "hsla(215, 20%, 65%, 0.95)",
        background: isActive ? "rgba(255,255,255,0.03)" : "transparent",
      })}
    >
      {children}
    </NavLink>
  );
}

export default function Header() {
  const { itemsCount } = useCart();
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const hint = useMemo(() => "Qidiruv", []);

  function onSearch(e) {
    e.preventDefault();
    const query = q.trim();
    navigate("/katalog" + (query ? `?q=${encodeURIComponent(query)}` : ""));
  }

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        backdropFilter: "blur(10px)",
        background: "rgba(6,9,19,0.55)",
        borderBottom: "1px solid rgba(148,163,184,0.12)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 14,
          padding: "14px 16px",
        }}
      >
        <div className="row" style={{ gap: 12 }}>
          <Link to="/" className="row" style={{ gap: 10 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 14,
                background:
                  "linear-gradient(90deg, rgba(34,197,94,0.95), rgba(6,182,212,0.85))",
                display: "grid",
                placeItems: "center",
                color: "#071018",
                fontWeight: 800,
              }}
            >
              TM
            </div>
            <div>
              <div style={{ fontWeight: 800, letterSpacing: 0.2 }}>TMstore</div>
              <div className="small">TM - egasi</div>
            </div>
          </Link>

          <nav className="row" style={{ gap: 6, marginLeft: 10 }}>
            <ActiveLink to="/katalog">Katalog</ActiveLink>
            <ActiveLink to="/haqida">Haqida</ActiveLink>
            <ActiveLink to="/aloqa">Aloqa</ActiveLink>
          </nav>
        </div>

        <form
          onSubmit={onSearch}
          className="row"
          style={{ gap: 10, flex: 1, justifyContent: "center" }}
        >
          <input
            className="input"
            style={{ maxWidth: 460 }}
            placeholder={hint}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button className="btn btnPrimary" type="submit">
            Qidirish
          </button>
        </form>

        <div className="row" style={{ gap: 10 }}>
          <Link className="btn" to="/hisob">
            Hisob
          </Link>
          <Link className="btn" to="/savat">
            Savat <span className="kbd">{itemsCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
