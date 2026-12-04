import { formatNTD } from '../utils/money.js'
import { QuantityControl } from './QuantityControl.jsx'

export function CartItem({ item, onQuantity, onStep, onRemove }) {
  return (
    <article className="cart-item">
      <div className="cart-visual" style={{ backgroundColor: item.tone }}>
        {item.name.slice(0, 1)}
      </div>
      <div className="cart-item-body">
        <div className="cart-item-top">
          <h3>{item.name}</h3>
          <button type="button" className="text-button" onClick={() => onRemove(item)}>
            移除
          </button>
        </div>
        <p className="cart-item-price">{formatNTD(item.price)}</p>
        <div className="cart-item-bottom">
          <QuantityControl
            quantity={item.quantity}
            onChange={(next) => onQuantity(item, next)}
            onStep={(delta) => onStep(item, delta)}
          />
          <p className="line-total">{formatNTD(item.price * item.quantity)}</p>
        </div>
      </div>
    </article>
  )
}
