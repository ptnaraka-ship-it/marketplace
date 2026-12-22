import { supabase } from '../lib/supabase'

export type Product = {
  id: string
  name: string
  price: number
  image_url: string
  description: string
  category?: string
  stock?: number
  rating?: number
  sold?: number
  [key: string]: any
}

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false })
  if (error) { console.error(error); return [] }
  return data || []
}

export async function getProductById(id: string) {
  const { data } = await supabase.from('products').select('*').eq('id', id).single()
  return data
}