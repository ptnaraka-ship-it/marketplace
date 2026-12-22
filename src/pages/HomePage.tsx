import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts, type Product } from '../services/productService'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const [allProducts, setAllProducts] = useState<Product[]>([])

  useEffect(() => {
    getProducts().then(setAllProducts)
  }, [])

  const featured = allProducts.filter((p) => p.rating && p.rating >= 4.8).slice(0, 4)
  const products = allProducts

  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white">
          <h1 className="text-3xl font-bold md:text-4xl">Flash Sale Hari Ini!</h1>
          <p className="mt-2 text-white/90">Diskon spesial untuk semua produk Naraka. Buruan, stok terbatas!</p>
          <Link
            to="/products"
            className="mt-4 inline-block rounded-full bg-white px-6 py-2 font-bold text-orange-600"
          >
            Belanja Sekarang
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <h2 className="mb-4 text-xl font-bold">Produk Unggulan</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <h2 className="mb-4 text-xl font-bold">Semua Produk</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  )
}