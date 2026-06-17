export function formatUZS(value) {
  const n = Number(value || 0)
  return new Intl.NumberFormat('uz-UZ').format(n) + " so‘m"
}

export function clamp(n, min, max){
  return Math.min(max, Math.max(min, n))
}
