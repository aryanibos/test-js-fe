import { formatNTD } from '../utils/money.js'

export function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-visual" style={{ backgroundColor: product.tone }}>
        <span>{product.name.slice(0, 1)}</span>
      </div>
      <h2>{product.name}</h2>
      <p className="product-price">{formatNTD(product.price)}</p>
      <button type="button" className="btn btn-primary" onClick={() => onAdd(product)}>
        加入購物車
      </button>
    </article>
  )
}
