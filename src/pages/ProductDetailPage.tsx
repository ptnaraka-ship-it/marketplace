import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById, type Product } from '../services/productService'
import { useCartStore } from '../stores/cartStore'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [p, setP] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [sel, setSel] = useState(0)
  const addItem = useCartStore((s: any) => s.addItem)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    getProductById(id).then((res) => {
      setP(res)
      setLoading(false)
    })
  }, [id])

  if (loading) return <main className="mx-auto max-w-7xl px-4 py-10">Loading...</main>
  if (!p) return <main className="mx-auto max-w-7xl px-4 py-10">Produk tidak ditemukan. <Link to="/" className="text-orange-600 underline">Kembali ke Beranda</Link></main>

  const v: any = p.variants?.[sel] || { color: '', size: '', stock: p.stock ?? 99 }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <p className="text-sm text-gray-500">{p.store} • {p.location}</p>
      <h1 className="mt-1 text-2xl font-bold">{p.name}</h1>
      <p className="mt-2 text-2xl font-bold text-red-600">Rp {Number(p.price).toLocaleString('id-ID')}</p>
      {p.oldPrice && (
        <p className="text-sm text-gray-400 line-through">Rp {Number(p.oldPrice).toLocaleString('id-ID')}</p>
      )}
      <p className="mt-3 text-gray-700">{p.description}</p>

      <p className="mt-4 font-semibold">Pilih Varian:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {(p.variants || []).map((x: any, i: number) => (
          <button
            key={x.id || i}
            onClick={() => setSel(i)}
            className={i === sel ? 'rounded border border-orange-500 bg-orange-50 px-3 py-1.5' : 'rounded border px-3 py-1.5'}
          >
            {x.color} - {x.size} (Stok {x.stock})
          </button>
        ))}
      </div>

      <button
        onClick={() => { addItem(p, v); alert('Ditambah ke keranjang!') }}
        className="mt-6 rounded-full bg-orange-500 px-8 py-3 font-bold text-white"
      >
        + Keranjang
      </button>
      <Link to="/" className="ml-3 mt-3 inline-block text-sm text-gray-500">Kembali ke Beranda</Link>
    </main>
  )
}