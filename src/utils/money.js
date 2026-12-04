export function formatNTD(amount) {
  const value = Number(amount)
  const formatted = Number.isFinite(value) ? value.toLocaleString('zh-TW') : '0'
  return `NT$ ${formatted}`
}
