import { Link } from 'react-router-dom'
import type { Product } from '../services/productService'

export default function ProductCard({ product }: { product: Product }) {
  const price = Number((product as any).price || 0)
  const oldPrice = Math.round(price * 1.5)
  const discount = 50
  const img = (product as any).image_url || (product as any).image || 'https://via.placeholder.com/400'
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition">
      <Link to={`/products/${product.id}`} className="relative block">
        <span className="absolute top-0 left-0 bg-[#EE3E2D] text-white text-[11px] font-bold px-2 py-1 rounded-br-lg z-10">{discount}%<br/>OFF</span>
        <img src={img} alt={product.name} className="w-full h-[160px] md:h-[200px] object-cover" />
      </Link>
      <div className="p-3">
        <Link to={`/products/${product.id}`}><h3 className="text-sm font-medium line-clamp-2 min-h-[40px]">{product.name}</h3></Link>
        <div className="mt-1"><span className="text-[#EE3E2D] font-bold">Rp{price.toLocaleString('id-ID')}</span> <span className="text-gray-400 text-xs line-through">Rp{oldPrice.toLocaleString('id-ID')}</span></div>
        <div className="text-xs text-gray-600 mt-1">⭐ {(product as any).rating || 4.8} | {((product as any).sold || 10)}RB+ terjual</div>
        <button onClick={()=>alert('Masuk keranjang!')} className="w-full mt-2 bg-[#EE3E2D] text-white py-2 rounded-lg text-sm font-bold">🛒 + Keranjang</button>
      </div>
    </div>
  )
}