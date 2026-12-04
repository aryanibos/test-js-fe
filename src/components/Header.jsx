export function Header({ totalQuantity, onOpenCart }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            品
          </span>
          <div>
            <p className="brand-kicker">Boutique</p>
            <h1>精品商店</h1>
          </div>
        </div>
        <button type="button" className="cart-button" onClick={onOpenCart}>
          <span>購物車</span>
          <span className="cart-count">{totalQuantity}</span>
        </button>
      </div>
    </header>
  )
}
