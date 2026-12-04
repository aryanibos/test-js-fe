import { useState } from 'react'

export function QuantityControl({ quantity, onChange, onStep }) {
  const [draft, setDraft] = useState(String(quantity))
  const [syncedQuantity, setSyncedQuantity] = useState(quantity)

  if (quantity !== syncedQuantity) {
    setSyncedQuantity(quantity)
    setDraft(String(quantity))
  }

  function parsedDraft() {
    if (draft === '') return null
    const next = Number(draft)
    if (!Number.isInteger(next)) return null
    return next
  }

  function commit(raw) {
    const next = raw === '' ? null : Number(raw)
    if (next === null || !Number.isInteger(next) || next < 1) {
      setDraft(String(quantity))
      if (next === 0) onChange(0)
      return
    }
    if (next !== quantity) onChange(next)
  }

  function step(delta) {
    const base = parsedDraft()
    if (base !== null && base >= 1 && base !== quantity) {
      onChange(base + delta)
      return
    }
    onStep(delta)
  }

  return (
    <div className="quantity-control">
      <button
        type="button"
        aria-label="減少數量"
        onClick={() => step(-1)}
      >
        −
      </button>
      <input
        aria-label="數量"
        inputMode="numeric"
        value={draft}
        onChange={(event) => setDraft(event.target.value.replace(/\D/g, ''))}
        onBlur={() => commit(draft)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.currentTarget.blur()
        }}
      />
      <button
        type="button"
        aria-label="增加數量"
        onClick={() => step(1)}
      >
        +
      </button>
    </div>
  )
}
