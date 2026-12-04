export function SearchBar({ value, onChange, resultCount, ready }) {
  return (
    <div className="search-bar">
      <label htmlFor="product-search">搜尋商品</label>
      <input
        id="product-search"
        type="search"
        placeholder="輸入商品名稱，例如耳機"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {ready ? <p className="search-meta">顯示 {resultCount} 件商品</p> : null}
    </div>
  )
}
