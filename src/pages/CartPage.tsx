import { Link } from 'react-router-dom'
import { useCartStore } from '../stores/cartStore'

export default function CartPage() {
  const { items, removeItem, totalPrice, clear } = useCartStore()
  if (items.length === 0) return (
    <div className="max-w-6xl mx-auto px-4 py-20 text-center">
      <p className="text-2xl">🛒 Keranjang masih kosong</p>
      <Link to="/" className="inline-block mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg">Belanja Dulu</Link>
    </div>
  )
  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Keranjang Belanja</h1>
      <div className="space-y-3">
        {items.map(i => (
          <div key={i.variant.id} className="bg-white p-3 rounded-xl flex gap-3 items-center">
            <img src={i.product.image} className="w-20 h-20 object-cover rounded-lg" />
            <div className="flex-1">
              <p className="font-semibold">{i.product.name}</p>
              <p className="text-sm text-gray-500">{i.variant.color} • {i.variant.size} • Qty: {i.qty}</p>
              <p className="font-bold text-red-600">Rp {(i.product.price * i.qty).toLocaleString('id-ID')}</p>
            </div>
            <button onClick={() => removeItem(i.variant.id)} className="text-red-500">Hapus</button>
          </div>
        ))}
      </div>
      <div className="bg-white p-4 rounded-xl mt-4 flex justify-between items-center">
        <p className="font-bold text-xl">Total: Rp {totalPrice().toLocaleString('id-ID')}</p>
        <div className="flex gap-2">
          <button onClick={clear} className="border px-4 py-2 rounded-lg">Kosongkan</button>
          <button onClick={() => alert('Checkout berhasil! Terima kasih.')} className="bg-orange-500 text-white px-6 py-2 rounded-lg">Checkout</button>
        </div>
      </div>
    </main>
  )
}