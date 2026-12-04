import { formatNTD } from '../utils/money.js'
import { CartItem } from './CartItem.jsx'

export function CartDrawer({
  open,
  items,
  totalQuantity,
  totalPrice,
  onClose,
  onQuantity,
  onStep,
  onRemove,
  onCheckout,
}) {
  return (
    <>
      <div
        className={open ? 'overlay visible' : 'overlay'}
        onClick={onClose}
      />
      <aside
        className={open ? 'cart-drawer open' : 'cart-drawer'}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="cart-header">
          <div>
            <h2>購物車</h2>
            <p>共 {totalQuantity} 件</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="關閉購物車">
            ×
          </button>
        </div>
        <div className="cart-items">
          {items.length === 0 ? (
            <p className="status-message">購物車是空的</p>
          ) : (
            items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQuantity={onQuantity}
                onStep={onStep}
                onRemove={onRemove}
              />
            ))
          )}
        </div>
        <footer className="cart-footer">
          <div className="total-row">
            <span>總計</span>
            <strong>{formatNTD(totalPrice)}</strong>
          </div>
          <button
            type="button"
            className="btn btn-accent"
            disabled={items.length === 0}
            onClick={onCheckout}
          >
            結帳
          </button>
        </footer>
      </aside>
    </>
  )
}
