import { PRODUCTS, CATEGORIES } from '../data/products.js'

function wait(ms){ return new Promise(r => setTimeout(r, ms)) }

export async function fetchCategories(){
  await wait(120)
  return CATEGORIES
}

export async function fetchProducts(){
  await wait(180)
  return PRODUCTS
}

export async function fetchProductBySlug(slug){
  await wait(160)
  const p = PRODUCTS.find(x => x.slug === slug)
  if (!p) throw new Error('Mahsulot topilmadi')
  return p
}
