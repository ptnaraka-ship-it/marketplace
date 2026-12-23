import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-white sticky top-0 z-50 shadow">
      <div className="mx-auto max-w-7xl px-4 pt-3 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-black text-white rounded flex items-center justify-center">
              <span className="font-black text-xl leading-none">N</span>
            </div>
            <div className="leading-none">
              <div className="font-black text-lg tracking-tight">NARAKA</div>
              <div className="font-black text-lg tracking-tight">STORE</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm font-medium">
            Kota Malang
          </div>

          <div className="flex items-center gap-1 ml-auto">
            <Link to="/cart" className="relative p-2">
              🛒
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </Link>
            <button className="relative p-2">🔔</button>
            <button className="p-2">👤</button>
          </div>

          <div className="order-3 w-full md:order-none md:flex-1 flex items-center bg-gray-100 rounded-full px-4 py-2">
            <span>🔍</span>
            <input
              placeholder="Cari produk, merk, atau kategori..."
              className="flex-1 bg-transparent outline-none px-2 text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}