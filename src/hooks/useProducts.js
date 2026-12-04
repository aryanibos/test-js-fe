import { useEffect, useState } from 'react'
import { PRODUCTS } from '../data/products.js'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    const timer = window.setTimeout(() => {
      if (!active) return
      setProducts(PRODUCTS)
      setStatus('ready')
    }, 500)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [])

  return { products, status }
}
