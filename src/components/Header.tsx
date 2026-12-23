import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-[#EE3E2D] text-white sticky top-0 z-50 shadow-md">
      <div className="mx-auto max-w-7xl px-4 pt-3 pb-3">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-white rounded-xl w-11 h-11 flex items-center justify-center shadow">
              <span className="text-[#EE3E2D] font-black text-3xl leading-none">N</span>
            </div>
            <div className="leading-none">
              <div className="font-black text-xl tracking-tight">NARAKA</div>
              <div className="font-black text-xl tracking-tight">STORE</div>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-1 text-sm font-medium">📍 Kota Malang ⌄</div>
          <div className="flex items-center gap-2 text-lg shrink-0">
            <Link to="/cart" className="relative">🛒<span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">2</span></Link>
            <span className="relative">🔔<span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">1</span></span>
            <span className="w-9 h-9 rounded-full bg-white/30 overflow-hidden flex items-center justify-center text-base">👤</span>
          </div>
        </div>
        <div className="md:hidden flex items-center gap-1 text-xs mt-1">📍 Kota Malang ⌄</div>
        {/* SEARCH - Persis Gambar */}
        <div className="bg-white rounded-full flex items-center px-4 py-2.5 mt-2 shadow">
          <span>🔍</span>
          <input placeholder="Cari produk, merek, atau kategori..." className="flex-1 outline-none text-gray-700 text-sm px-2" onKeyDown={(e)=>{if(e.key==='Enter') window.location.href='/products'}} />
        </div>
      </div>
    </header>
  )
}
