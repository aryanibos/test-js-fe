import { ProductCard } from './ProductCard.jsx'

export function ProductGrid({ status, products, query, onAdd }) {
  if (status === 'loading') {
    return <p className="status-message">載入中...</p>
  }

  if (products.length === 0) {
    return <p className="status-message">找不到符合「{query.trim()}」的商品</p>
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  )
}
