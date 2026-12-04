import { useMemo, useReducer } from 'react'
import { CartContext } from './cart-context.js'

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const exists = state.items.some((item) => item.id === action.product.id)
      if (!exists) {
        return {
          items: [
            ...state.items,
            {
              id: action.product.id,
              name: action.product.name,
              price: action.product.price,
              tone: action.product.tone,
              quantity: 1,
            },
          ],
        }
      }
      return {
        items: state.items.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      }
    }
    case 'setQuantity': {
      const quantity = Math.floor(Number(action.quantity))
      if (!Number.isFinite(quantity) || quantity < 1) return state
      return {
        items: state.items.map((item) =>
          item.id === action.productId ? { ...item, quantity } : item,
        ),
      }
    }
    case 'adjustQuantity': {
      const delta = Number(action.delta)
      if (!Number.isFinite(delta) || delta === 0) return state
      return {
        items: state.items.map((item) => {
          if (item.id !== action.productId) return item
          return { ...item, quantity: Math.max(1, item.quantity + delta) }
        }),
      }
    }
    case 'remove':
      return {
        items: state.items.filter((item) => item.id !== action.productId),
      }
    case 'clear':
      return { items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  const value = useMemo(() => {
    const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = state.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    )
    return {
      items: state.items,
      totalQuantity,
      totalPrice,
      addItem(product) {
        dispatch({ type: 'add', product })
      },
      setQuantity(productId, quantity) {
        dispatch({ type: 'setQuantity', productId, quantity })
      },
      adjustQuantity(productId, delta) {
        dispatch({ type: 'adjustQuantity', productId, delta })
      },
      removeItem(productId) {
        dispatch({ type: 'remove', productId })
      },
      clear() {
        dispatch({ type: 'clear' })
      },
    }
  }, [state.items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
