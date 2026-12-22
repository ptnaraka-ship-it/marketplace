import { Link } from 'react-router-dom'
import { ShoppingCart, Search } from 'lucide-react'
import { useCartStore } from '../stores/cartStore'

export default function Header() {
  const qty = useCartStore(s => s.totalQty())
  return (
    <header className="bg-white shadow sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="text-xl font-bold text-orange-500">Marketplace</Link>
        <div className="flex-1 flex items-center border rounded-lg px-3 py-1.5">
          <Search size={18} className="text-gray-400" />
          <input placeholder="Cari produk..." className="flex-1 outline-none px-2 text-sm" />
        </div>
        <Link to="/cart" className="relative">
          <ShoppingCart />
          {qty > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{qty}</span>}
        </Link>
        <Link to="/login" className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm">Masuk</Link>
      </div>
    </header>
  )
}