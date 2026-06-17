export default function RatingStars({ value=0 }){
  const full = Math.floor(value)
  const half = value - full >= 0.5
  const total = 5

  const stars = Array.from({ length: total }).map((_, i) => {
    const idx = i + 1
    const filled = idx <= full || (idx === full + 1 && half)
    return (
      <span key={i} aria-hidden="true" style={{ opacity: filled ? 1 : 0.25 }}>★</span>
    )
  })

  return (
    <span title={String(value)} style={{ letterSpacing:1, color:'rgba(250,204,21,0.95)' }}>
      {stars}
    </span>
  )
}
