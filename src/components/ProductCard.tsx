import { Link } from 'react-router-dom'
import type { Product } from '../services/productService'

export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link to={`/product/${p.id}`} className="overflow-hidden rounded-xl border bg-white shadow-sm hover:shadow-md">
      <img src={p.image || ''} alt={p.name} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold line-clamp-2">{p.name}</h3>
        <p className="mt-1 text-sm text-gray-500">{p.store} • {p.location}</p>
        <p className="mt-2 text-lg font-bold text-red-600">Rp {Number(p.price).toLocaleString('id-ID')}</p>
        {p.oldPrice && (
          <p className="text-xs text-gray-400 line-through">Rp {Number(p.oldPrice).toLocaleString('id-ID')}</p>
        )}
        <p className="mt-1 text-xs text-gray-500">⭐ {p.rating} • Terjual {p.sold}</p>
      </div>
    </Link>
  )
}