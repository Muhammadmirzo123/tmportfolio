import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { readJSON, writeJSON } from '../lib/storage.js'

const CartContext = createContext(null)
const KEY = 'demoshop_cart_v1'

function reducer(state, action){
  switch(action.type){
    case 'ADD': {
      const { product, qty } = action
      const existing = state.items.find(i => i.id === product.id)
      let items
      if (existing){
        items = state.items.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i)
      } else {
        items = [{ id: product.id, slug: product.slug, name: product.name, price: product.price, image: product.image, qty }, ...state.items]
      }
      return { ...state, items }
    }
    case 'SET_QTY': {
      const { id, qty } = action
      const items = state.items
        .map(i => i.id === id ? { ...i, qty } : i)
        .filter(i => i.qty > 0)
      return { ...state, items }
    }
    case 'REMOVE': {
      const items = state.items.filter(i => i.id !== action.id)
      return { ...state, items }
    }
    case 'CLEAR':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }){
  const [state, dispatch] = useReducer(reducer, null, () => readJSON(KEY, { items: [] }))

  useEffect(() => {
    writeJSON(KEY, state)
  }, [state])

  const api = useMemo(() => {
    const itemsCount = state.items.reduce((a, b) => a + b.qty, 0)
    const subtotal = state.items.reduce((a, b) => a + b.qty * b.price, 0)
    return {
      items: state.items,
      itemsCount,
      subtotal,
      add(product, qty=1){ dispatch({ type:'ADD', product, qty }) },
      setQty(id, qty){ dispatch({ type:'SET_QTY', id, qty }) },
      remove(id){ dispatch({ type:'REMOVE', id }) },
      clear(){ dispatch({ type:'CLEAR' }) },
    }
  }, [state])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart(){
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart faqat CartProvider ichida ishlaydi')
  return ctx
}
