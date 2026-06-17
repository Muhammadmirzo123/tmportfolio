export default function QuantityPicker({ value, onChange, min=1, max=99 }){
  function dec(){ onChange(Math.max(min, value - 1)) }
  function inc(){ onChange(Math.min(max, value + 1)) }

  return (
    <div className="row" style={{ gap:8 }}>
      <button className="btn" type="button" onClick={dec} aria-label="Kamaytirish">−</button>
      <input
        className="input"
        style={{ width: 74, textAlign:'center' }}
        value={value}
        onChange={(e) => {
          const n = Number(e.target.value || 0)
          if (Number.isFinite(n)) onChange(Math.max(0, Math.min(max, n)))
        }}
      />
      <button className="btn" type="button" onClick={inc} aria-label="Ko‘paytirish">+</button>
    </div>
  )
}
