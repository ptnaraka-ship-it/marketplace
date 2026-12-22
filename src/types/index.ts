export interface ProductVariant { id: string; color: string; size: string; stock: number; price: number }
export interface Product {
  id: number; name: string; price: number; oldPrice: number; sold: number; rating: number;
  store: string; location: string; image: string; category: string; description: string;
  variants: ProductVariant[]; freeShipping: boolean; isFlashSale: boolean
}
export interface CartItem { product: Product; variant: ProductVariant; qty: number }
export interface User { id: string; name: string; email: string; role: 'customer' | 'seller' | 'admin' }
