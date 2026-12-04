import { useEffect, useMemo, useState } from 'react'
import { CartDrawer } from './components/CartDrawer.jsx'
import { ConfirmDialog } from './components/ConfirmDialog.jsx'
import { Header } from './components/Header.jsx'
import { ProductGrid } from './components/ProductGrid.jsx'
import { SearchBar } from './components/SearchBar.jsx'
import { ToastStack } from './components/ToastStack.jsx'
import { useCart } from './hooks/useCart.js'
import { useDebouncedValue } from './hooks/useDebouncedValue.js'
import { useProducts } from './hooks/useProducts.js'
import { useToast } from './hooks/useToast.js'
import { formatNTD } from './utils/money.js'

export default function App() {
  const { products, status } = useProducts()
  const cart = useCart()
  const { toasts, push, dismiss } = useToast()
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 250)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [checkingOut, setCheckingOut] = useState(false)

  const visibleProducts = useMemo(() => {
    const keyword = debouncedQuery.trim().toLowerCase()
    if (!keyword) return products
    return products.filter((product) => product.name.toLowerCase().includes(keyword))
  }, [products, debouncedQuery])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key !== 'Escape') return
      if (checkingOut) return
      if (dialog) {
        setDialog(null)
        return
      }
      setDrawerOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [dialog, checkingOut])

  useEffect(() => {
    document.body.style.overflow = drawerOpen || dialog ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen, dialog])

  function handleAdd(product) {
    cart.addItem(product)
    push(`已將「${product.name}」加入購物車`)
  }

  function requestRemove(item) {
    setDialog({ type: 'remove', productId: item.id, name: item.name })
  }

  function requestQuantity(item, next) {
    const quantity = Math.floor(Number(next))
    if (!Number.isFinite(quantity) || quantity < 1) {
      requestRemove(item)
      return
    }
    cart.setQuantity(item.id, quantity)
  }

  function requestStep(item, delta) {
    if (item.quantity + delta < 1) {
      requestRemove(item)
      return
    }
    cart.adjustQuantity(item.id, delta)
  }

  function requestCheckout() {
    if (cart.totalQuantity === 0) return
    setDialog({ type: 'checkout' })
  }

  async function confirmDialog() {
    if (!dialog || checkingOut) return

    if (dialog.type === 'remove') {
      cart.removeItem(dialog.productId)
      setDialog(null)
      return
    }

    setCheckingOut(true)
    await new Promise((resolve) => {
      window.setTimeout(resolve, 700)
    })
    cart.clear()
    setCheckingOut(false)
    setDialog(null)
    setDrawerOpen(false)
    push('結帳成功，感謝您的購買。')
  }

  const checkoutSummary = cart.items.map((item) => (
    <li key={item.id}>
      <span>
        {item.name} × {item.quantity}
      </span>
      <span>{formatNTD(item.price * item.quantity)}</span>
    </li>
  ))

  return (
    <>
      <Header totalQuantity={cart.totalQuantity} onOpenCart={() => setDrawerOpen(true)} />
      <main className="container page">
        <SearchBar
          value={query}
          onChange={setQuery}
          resultCount={visibleProducts.length}
          ready={status === 'ready'}
        />
        <ProductGrid
          status={status}
          products={visibleProducts}
          query={debouncedQuery}
          onAdd={handleAdd}
        />
      </main>
      <CartDrawer
        open={drawerOpen}
        items={cart.items}
        totalQuantity={cart.totalQuantity}
        totalPrice={cart.totalPrice}
        onClose={() => setDrawerOpen(false)}
        onQuantity={requestQuantity}
        onStep={requestStep}
        onRemove={requestRemove}
        onCheckout={requestCheckout}
      />
      <ConfirmDialog
        open={dialog?.type === 'remove'}
        title="移除商品"
        confirmLabel="移除"
        cancelLabel="取消"
        tone="danger"
        onConfirm={confirmDialog}
        onCancel={() => setDialog(null)}
      >
        <p>確定要從購物車移除「{dialog?.name}」？</p>
      </ConfirmDialog>
      <ConfirmDialog
        open={dialog?.type === 'checkout'}
        title="確認結帳"
        confirmLabel="確認結帳"
        cancelLabel="返回"
        busy={checkingOut}
        onConfirm={confirmDialog}
        onCancel={() => setDialog(null)}
      >
        <ul className="checkout-list">{checkoutSummary}</ul>
        <p className="checkout-total">
          共 {cart.totalQuantity} 件，總計 {formatNTD(cart.totalPrice)}
        </p>
      </ConfirmDialog>
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </>
  )
}
