import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const CAT = [
  { n:'Fashion Pria', img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80' },
  { n:'Fashion Wanita', img:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&q=80' },
  { n:'Elektronik', img:'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&q=80' },
  { n:'HP & Aksesoris', img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&q=80' },
  { n:'Rumah Tangga', img:'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=200&q=80' },
  { n:'Kecantikan', img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&q=80' },
  { n:'Kesehatan', img:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=200&q=80' },
  { n:'Olahraga', img:'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=200&q=80' },
  { n:'Otomotif', img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200&q=80' },
  { n:'Lainnya', img:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&q=80' },
]

const ALL_PRODUCTS = [
  { id:1, name:'Kaos Oversize Premium Cotton', price:59000, old:99000, off:'-40%', rating:'4.8', sold:'10rb terjual', store:'Toko Fashion', cat:'Fashion Pria', img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80', badge:'NEW', best:true },
  { id:2, name:'Skintific Serum Acne Care', price:89000, old:129000, off:'-31%', rating:'4.9', sold:'5rb terjual', store:'Beauty Store', cat:'Kecantikan', img:'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80', best:true },
  { id:3, name:'TWS Bluetooth 5.3', price:99000, old:149000, off:'-34%', rating:'4.7', sold:'8rb terjual', store:'Tech Store', cat:'Elektronik', img:'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80', best:false },
  { id:4, name:'Sepatu Sneakers Putih', price:249000, old:349000, off:'-29%', rating:'4.8', sold:'7rb terjual', store:'Sporty Store', cat:'Olahraga', img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', best:true },
  { id:5, name:'Dress Wanita Korean Style', price:129000, old:199000, off:'-35%', rating:'4.9', sold:'12rb terjual', store:'Fashion Wanita Malang', cat:'Fashion Wanita', img:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80', best:true },
  { id:6, name:'Case HP Premium Malang', price:35000, old:55000, off:'-36%', rating:'4.6', sold:'3rb terjual', store:'Tech Store', cat:'HP & Aksesoris', img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80', best:false },
]

const SLIDES = [
  { tag:'NARAKA STORE', t1:'Belanja Online', t2:'Lebih Hemat!', desc:'Diskon s/d 70% + Gratis Ongkir', btn:'Belanja Sekarang →', action:'belanja', img:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80' },
  { tag:'PENGIRIMAN INTERNASIONAL ✈️', t1:'Indonesia → Malaysia', t2:'Kita Melayani!', desc:'Pengiriman dari Indonesia ke Malaysia. Aman, Cepat, Terlacak.', btn:'Cek Ongkir Malaysia →', action:'ongkir', img:'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&q=80' },
  { tag:'PENGAJUAN RESELLER / DROPSHIPPER 🤝', t1:'Jadi Reseller /', t2:'Dropshipper!', desc:'Daftar gratis. Tanpa stok, kami yang kirimkan barangnya.', btn:'Ajukan Reseller →', action:'reseller', img:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80' },
  { tag:'KERJASAMA EKSPEDISI 📦', t1:'Iklan Ekspedisi', t2:'Partner Kami!', desc:'Bekerjasama dengan JNE, J&T, SiCepat, AnterAja & Pos Indonesia.', btn:'Lihat Ekspedisi →', action:'ekspedisi', img:'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80' },
]

const rp = (n:number)=> 'Rp'+n.toLocaleString('id-ID')

export default function HomePage(){
  const [t,setT]=useState(1*3600+23*60+45)
  const [slide,setSlide]=useState(0)
  const [touchX,setTouchX]=useState<number|null>(null)
  const [showCat,setShowCat]=useState(false)
  const [activeCat,setActiveCat]=useState('Semua')
  const [mode,setMode]=useState<'flash'|'best'|'all'|'promo'>('flash')
  const [showVoucher,setShowVoucher]=useState(false)
  const [showToko,setShowToko]=useState(false)
  const [showBantuan,setShowBantuan]=useState(false)
  const [showPromo,setShowPromo]=useState(false)
  const [claimed,setClaimed]=useState<string[]>([])
  const [q,setQ]=useState('')
  const [cart,setCart]=useState<{id:number, qty:number}[]>([{id:1,qty:1},{id:3,qty:1}])
  const [showCart,setShowCart]=useState(false)
  const [showNotif,setShowNotif]=useState(false)
  const [showLogin,setShowLogin]=useState(false)
  const [user,setUser]=useState<string|null>(null)
  const [loginName,setLoginName]=useState('')
  const [loginEmail,setLoginEmail]=useState('')
  const [loginWA,setLoginWA]=useState('')
  const [loginStep,setLoginStep]=useState<'form'|'otp'>('form')
  const [generatedOtp,setGeneratedOtp]=useState('')
  const [otpInput,setOtpInput]=useState('')
  const [notifRead,setNotifRead]=useState(false)
  const [showOngkir,setShowOngkir]=useState(false)
  const [showReseller,setShowReseller]=useState(false)
  const [showEkspedisi,setShowEkspedisi]=useState(false)
  const [berat,setBerat]=useState(1)
  const [kotaMY,setKotaMY]=useState('Kuala Lumpur')
  const [resNama,setResNama]=useState('')
  const [resWA,setResWA]=useState('')
  const [resKota,setResKota]=useState('Malang')
  const [soundOn,setSoundOn]=useState(true)
  const [showWelcome,setShowWelcome]=useState(true)
  const [toast,setToast]=useState('')
  const audioRef = useRef<AudioContext|null>(null)
  const getAudio = ()=>{ if(!audioRef.current){ audioRef.current = new (window.AudioContext || (window as any).webkitAudioContext)() } if(audioRef.current.state==='suspended') audioRef.current.resume(); return audioRef.current }
  const tone = (freq:number, start:number, dur:number, vol=0.25)=>{
    try{
      const ctx=getAudio(); const o=ctx.createOscillator(); const g=ctx.createGain()
      o.type='sine'; o.frequency.value=freq
      g.gain.setValueAtTime(0, ctx.currentTime+start)
      g.gain.linearRampToValueAtTime(vol, ctx.currentTime+start+0.02)
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+start+dur)
      o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime+start); o.stop(ctx.currentTime+start+dur+0.05)
    }catch{}
  }
  const playNotif = ()=>{ if(!soundOn) return; tone(880,0,0.35,0.28); tone(1174,0.15,0.45,0.28); tone(1568,0.32,0.6,0.22) }
  const speakFemale = (text:string)=>{
    try{
      window.speechSynthesis.cancel()
      const voices = window.speechSynthesis.getVoices()
      const female = voices.find(v=>/google bahasa indonesia/i.test(v.name))
        || voices.find(v=>/ayu|andini|siti|gadis|putri/i.test(v.name) && v.lang.includes('id'))
        || voices.find(v=>v.lang==='id-ID' && /female|perempuan|wanita/i.test(v.name))
        || voices.find(v=>v.lang.includes('id') && !/male|laki|david|mark|daniel|ardi|budi|agus/i.test(v.name))
        || voices.find(v=>v.lang.includes('id'))
      const u = new SpeechSynthesisUtterance(text)
      u.lang='id-ID'
      u.pitch=1.05
      u.rate=0.95
      u.volume=1
      if(female) u.voice=female
      window.speechSynthesis.speak(u)
    }catch{}
  }
  const speakWelcome = ()=>{
    if(!soundOn) return
    speakFemale('Selamat datang di Naraka Store, selamat berbelanja!')
  }
  const showToast = (msg:string)=>{ setToast(msg); setTimeout(()=>setToast(''),3000) }
  const handleWelcome = ()=>{ setShowWelcome(false); playNotif(); speakWelcome(); showToast('🔔 Selamat Datang neng NARAKA STORE!') }
  useEffect(()=>{ try{ const load=()=>window.speechSynthesis.getVoices(); load(); window.speechSynthesis.onvoiceschanged=load }catch{} },[])
  useEffect(()=>{ if(!showWelcome){ const tm=setTimeout(()=>{ playNotif(); showToast('🎁 Kamu dapat Voucher Rp50.000! Cek neng Lonceng 🔔') },5000); return ()=>clearTimeout(tm) } },[showWelcome])
  useEffect(()=>{ const i=setInterval(()=>setT(s=>s>0?s-1:0),1000); return()=>clearInterval(i)},[])
  useEffect(()=>{ const i=setInterval(()=>setSlide(s=>(s+1)%SLIDES.length),4000); return()=>clearInterval(i)},[])
  const hh=String(Math.floor(t/3600)).padStart(2,'0'), mm=String(Math.floor((t%3600)/60)).padStart(2,'0'), ss=String(t%60).padStart(2,'0')
  const scrollTo = (id:string)=>{ document.getElementById(id)?.scrollIntoView({behavior:'smooth'}) }
  const filtered = ALL_PRODUCTS.filter(p => (activeCat==='Semua'||p.cat===activeCat) && (mode==='all'||mode==='promo'||(mode==='best'?p.best:true)) && (q===''||p.name.toLowerCase().includes(q.toLowerCase())||p.store.toLowerCase().includes(q.toLowerCase())||p.cat.toLowerCase().includes(q.toLowerCase())))
  const title = q!=='' ? `🔍 Hasil "${q}" (${filtered.length})` : mode==='best' ? '🏆 Best Seller - Paling Laris' : mode==='promo' ? '🎁 Promo Hari Ini' : activeCat!=='Semua' ? `📂 ${activeCat}` : '⚡ Flash Sale'
  const cartItems = cart.map(c=>({...ALL_PRODUCTS.find(p=>p.id===c.id)!, qty:c.qty}))
  const cartTotal = cartItems.reduce((s,i)=>s+i.price*i.qty,0)
  const cartCount = cart.reduce((s,i)=>s+i.qty,0)
  const addToCart = (id:number)=>{ setCart(c=>{ const f=c.find(x=>x.id===id); return f ? c.map(x=>x.id===id?{...x,qty:x.qty+1}:x) : [...c,{id,qty:1}]}); showToast('✅ Ditambah neng Keranjang!'); setShowCart(true) }
  const handleSlideBtn = (action:string)=>{
    if(action==='belanja'){ setMode('flash'); setActiveCat('Semua'); setQ(''); scrollTo('produk') }
    if(action==='ongkir') setShowOngkir(true)
    if(action==='reseller') setShowReseller(true)
    if(action==='ekspedisi') setShowEkspedisi(true)
  }
  const kotaRate:Record<string, number> = {'Kuala Lumpur':85000,'Selangor':90000,'Johor Bahru':95000,'Penang':100000,'Sabah':145000,'Sarawak':140000}
  const ongkirMY = (kotaRate[kotaMY]||85000) + Math.max(0, berat-1)*45000
  return (
    <div className="bg-[#F5F5F5] min-h-screen pb-8">
      {toast && <div className="fixed top-[130px] left-1/2 -translate-x-1/2 bg-black text-white text-[13px] font-bold px-4 py-2.5 rounded-full shadow-2xl z-[200] whitespace-nowrap animate-bounce">{toast}</div>}
      {showWelcome && (
        <div className="fixed inset-0 bg-black/70 z-[300] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-[420px] rounded-[20px] p-6 text-center shadow-2xl">
            <div className="w-[64px] h-[64px] bg-[#E31E24] rounded-[16px] flex items-center justify-center text-white font-black text-[36px] mx-auto">N</div>
            <h3 className="font-black text-[22px] mt-3">Selamat Datang neng<br/>NARAKA STORE! 🎉</h3>
            <p className="text-[13px] text-gray-500 mt-2">Jl. Kresno RT 08 RW 01, Kota Malang<br/>Same Day Malang • COD iso • Kirim Malaysia iso</p>
            <button onClick={handleWelcome} className="w-full bg-[#E31E24] text-white font-bold py-3 rounded-full mt-4 text-[15px]">Masuk →</button>
            <button onClick={()=>setShowWelcome(false)} className="w-full text-gray-500 text-[13px] mt-2">Lewati</button>
          </div>
        </div>
      )}
      <div className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-wrap items-center gap-3 py-2">
          <Link to="/" className="flex items-center gap-2 shrink-0"><span className="w-[38px] h-[38px] bg-[#E31E24] rounded-[10px] flex items-center justify-center text-white font-black text-[24px]">N</span><span className="font-black text-[18px] leading-none hidden md:block">NARAKA STORE</span></Link>
          <div className="order-3 w-full md:order-none md:flex-1 flex items-center bg-gray-100 rounded-full px-4 py-2.5 relative">
            <input value={q} onChange={e=>{setQ(e.target.value); if(e.target.value) scrollTo('produk')}} placeholder="Cari produk, merek, dan kategori..." className="flex-1 bg-transparent outline-none text-[14px]" />
            {q && <button onClick={()=>setQ('')} className="text-gray-400 px-1">✕</button>}
            <button onClick={()=>scrollTo('produk')} className="bg-[#E31E24] text-white w-[28px] h-[28px] rounded-full shrink-0">🔍</button>
            {q && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-[12px] shadow-2xl z-[70] p-2 max-h-[300px] overflow-y-auto">
                {filtered.length===0 ? <p className="p-3 text-[13px] text-gray-500">Gak ketemu "{q}" 😢</p> : filtered.map(p=>(
                  <button key={p.id} onClick={()=>{setQ(p.name); scrollTo('produk')}} className="w-full flex gap-3 items-center text-left p-2 hover:bg-gray-50 rounded-lg"><img src={p.img} className="w-[40px] h-[40px] rounded-lg object-cover" alt={p.name}/><span className="flex-1"><span className="block text-[13px] font-medium leading-tight">{p.name}</span><span className="text-[13px] font-bold text-[#E31E24]">{rp(p.price)}</span></span><span>›</span></button>
                ))}
              </div>
            )}
          </div>
          <button onClick={()=>{ const next=!soundOn; setSoundOn(next); if(!next){ window.speechSynthesis.cancel() } else { setTimeout(()=>playNotif(),50) } }} className="text-[20px] shrink-0" title={soundOn ? 'Matikan Berdering' : 'Hidupkan Berdering'}>{soundOn ? '🔊' : '🔇'}</button>
          <button onClick={()=>setShowCart(true)} className="relative text-[22px] shrink-0">🛒{cartCount>0 && <b className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-[18px] h-[18px] rounded-full flex items-center justify-center">{cartCount}</b>}</button>
          <div className="relative shrink-0">
            <button onClick={()=>{ playNotif(); setShowNotif(v=>!v); setNotifRead(true)}} className="text-[22px] relative">🔔{!notifRead && <span className="absolute top-0 right-0 w-[9px] h-[9px] bg-red-600 rounded-full border border-white"></span>}</button>
            {showNotif && (
              <>
                <div className="fixed inset-0 z-[89]" onClick={()=>setShowNotif(false)}></div>
                <div className="fixed right-4 md:right-[max(16px,calc((100vw-1200px)/2+16px))] top-[68px] w-[320px] bg-white text-black rounded-[12px] shadow-2xl z-[100] p-3">
                  <p className="font-black">🔔 Notifikasi</p>
                  {[['📦','Pesananmu dikirim!','Kaos Oversize lagi di jalan ke Malang • 5 menit lalu'],['🎫','Voucher Rp50.000 baru!','Klaim neng menu Voucher, berlaku hari ini • 1 jam lalu'],['🎁','Promo Flash Sale 70%','Berakhir dalam 01:23:45, buruan! • 2 jam lalu']].map((n,i)=>(
                    <div key={i} className="flex gap-2 p-2 hover:bg-gray-50 rounded-lg mt-1"><span className="text-[20px]">{n[0]}</span><span><span className="block text-[13px] font-bold">{n[1]}</span><span className="block text-[12px] text-gray-500">{n[2]}</span></span></div>
                  ))}
                  <button onClick={()=>{ setShowNotif(false); setShowVoucher(true)}} className="w-full bg-[#E31E24] text-white font-bold py-2 rounded-full mt-2 text-[13px]">Lihat Voucher →</button>
                </div>
              </>
            )}
          </div>
          <button onClick={()=>{ if(user){ setShowBantuan(true) } else { setShowLogin(true) } }} className="flex items-center gap-2 text-[13px] font-semibold text-gray-800 shrink-0">
            <img src="https://i.pravatar.cc/100?img=12" className="w-[36px] h-[36px] rounded-full object-cover" alt="user"/>
            <span className="hidden md:block text-left leading-tight">{user ? <>{user}<br/><span className="text-[11px] text-gray-500 font-normal">Akun Saya ›</span></> : <>Masuk<br/>Daftar</>}</span>
          </button>
        </div>
        <div className="bg-[#E31E24] text-white relative">
          <div className="max-w-[1200px] mx-auto px-4 flex gap-1 text-[14px] font-semibold overflow-x-auto whitespace-nowrap">
            <button onClick={()=>setShowCat(v=>!v)} className="py-2.5 px-3 hover:bg-black/20 rounded shrink-0">☰ Kategori {showCat?'▲':'▼'}</button>
            <button onClick={()=>{setMode('flash'); setActiveCat('Semua'); setQ(''); scrollTo('produk')}} className="py-2.5 px-3 hover:bg-black/20 rounded shrink-0">⚡ Flash Sale</button>
            <button onClick={()=>setShowPromo(true)} className="py-2.5 px-3 hover:bg-black/20 rounded shrink-0">🎁 Promo</button>
            <button onClick={()=>{setMode('best'); setActiveCat('Semua'); setQ(''); scrollTo('produk')}} className="py-2.5 px-3 hover:bg-black/20 rounded shrink-0">🏆 Best Seller</button>
            <button onClick={()=>{playNotif(); setShowVoucher(true)}} className="py-2.5 px-3 hover:bg-black/20 rounded shrink-0">🎫 Voucher</button>
            <button onClick={()=>setShowToko(true)} className="py-2.5 px-3 hover:bg-black/20 rounded shrink-0">🏪 Toko</button>
            <button onClick={()=>setShowBantuan(true)} className="py-2.5 px-3 hover:bg-black/20 rounded shrink-0">❓ Bantuan</button>
          </div>
        </div>
        {showCat && (
          <>
            <div className="fixed inset-0 z-[90]" onClick={()=>setShowCat(false)}></div>
            <div className="fixed left-4 md:left-[max(16px,calc((100vw-1200px)/2+16px))] top-[118px] w-[280px] bg-white text-black rounded-[12px] shadow-2xl z-[100] p-2 max-h-[70vh] overflow-y-auto">
              <button onClick={()=>{setActiveCat('Semua'); setMode('all'); setShowCat(false); scrollTo('produk')}} className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-red-50 font-bold">📂 Semua Kategori</button>
              {CAT.map(c=>(
                <button key={c.n} onClick={()=>{setActiveCat(c.n); setMode('all'); setShowCat(false); scrollTo('produk')}} className="w-full flex items-center gap-3 text-left px-3 py-2 rounded-lg hover:bg-red-50"><img src={c.img} className="w-[32px] h-[32px] rounded-full object-cover" alt={c.n}/>{c.n}<span className="ml-auto text-gray-400">›</span></button>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="max-w-[1200px] mx-auto px-4 pt-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1 relative rounded-[14px] overflow-hidden min-h-[300px] bg-[#D60000] text-white select-none"
            onTouchStart={(e)=>setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e)=>{ if(touchX===null) return; const dx=e.changedTouches[0].clientX-touchX; if(dx<-50) setSlide(s=>(s+1)%SLIDES.length); if(dx>50) setSlide(s=>(s-1+SLIDES.length)%SLIDES.length); setTouchX(null)}}>
            {SLIDES.map((s,i)=>(
              <div key={s.t1} className={`absolute inset-0 transition-opacity duration-700 ${i===slide?'opacity-100 z-10':'opacity-0'}`} style={{backgroundImage:`url(${s.img})`, backgroundSize:'cover', backgroundPosition:'center'}}>
                <div className="absolute inset-0 bg-gradient-to-r from-[#D60000] via-[#D60000]/85 to-transparent"></div>
                <div className="relative p-7 max-w-[520px]"><p className="font-bold tracking-widest text-[14px]">{s.tag}</p><h1 className="text-[42px] font-black leading-[1] mt-2">{s.t1}<br/><span className="text-[#FFD700] italic">{s.t2}</span></h1><p className="text-[14px] mt-3 text-white/90">{s.desc}</p>
                <button onClick={()=>handleSlideBtn(s.action)} className="bg-[#FF2A1A] border border-white/40 text-white text-[14px] font-bold px-4 py-2.5 rounded-full mt-5 hover:bg-white hover:text-[#D60000] transition cursor-pointer">{s.btn}</button>
                </div>
              </div>
            ))}
            <div className="absolute bottom-4 left-7 flex gap-1.5 z-20">{SLIDES.map((_,i)=>(<button key={i} onClick={()=>setSlide(i)} className={`h-[6px] rounded-full ${i===slide?'w-[28px] bg-white':'w-[10px] bg-white/50'}`}></button>))}</div>
          </div>
          <div className="w-full lg:w-[260px] flex flex-row lg:flex-col gap-3" style={{perspective:'1000px'}}>
            <style>{`@keyframes float3d{0%,100%{transform:translateY(0) rotateY(-8deg)}50%{transform:translateY(-8px) rotateY(-4deg)}} @keyframes blinkLive{0%,100%{opacity:1}50%{opacity:.2}} @keyframes goyang{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}`}</style>
            <a href="https://wa.me/6285725325488?text=Halo%20NARAKA%20STORE%2C%20mau%20order%20Same%20Day%20Malang" target="_blank" rel="noreferrer" className="flex-1 rounded-[16px] p-4 flex items-center justify-between text-left text-white overflow-hidden relative transition-transform hover:scale-[1.03] active:scale-95" style={{background:'linear-gradient(135deg,#DC2626 0%,#EF4444 50%,#F97316 100%)', boxShadow:'0 18px 30px -10px rgba(220,38,38,.65), inset 0 2px 0 rgba(255,255,255,.4)', animation:'float3d 3.5s ease-in-out infinite'}}>
              <div className="relative"><p className="text-[11px] font-bold bg-black/25 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full"><span className="w-[8px] h-[8px] bg-white rounded-full" style={{animation:'blinkLive 1s infinite'}}></span> KHUSUS MALANG • READY</p><p className="text-[19px] font-black leading-tight mt-2">SAME DAY<br/>MALANG ⚡</p><p className="text-[12px] text-white/90 leading-tight">Pesan saiki, sore teko!<br/>Malang Kota, Batu, <b className="text-[#FFD700]">COD iso!</b></p><p className="text-[11px] font-bold mt-2 bg-white text-[#DC2626] inline-block px-2.5 py-1 rounded-full">Order Saiki →</p></div><span className="relative text-[52px] drop-shadow-[0_10px_10px_rgba(0,0,0,.4)]" style={{animation:'goyang 2s ease-in-out infinite'}}>🛵</span>
            </a>
            <a href="https://www.google.com/maps/search/?api=1&query=Jl.+Kresno+RT+08+RW+01+Kota+Malang" target="_blank" rel="noreferrer" className="flex-1 rounded-[16px] p-4 flex items-center justify-between text-left text-white overflow-hidden relative transition-transform hover:scale-[1.03] active:scale-95" style={{background:'linear-gradient(135deg,#065F46 0%,#059669 55%,#10B981 100%)', boxShadow:'0 18px 30px -10px rgba(5,150,105,.65), inset 0 2px 0 rgba(255,255,255,.4)', animation:'float3d 4s ease-in-out infinite'}}>
              <div className="relative"><p className="text-[11px] font-bold bg-white/20 inline-block px-2 py-0.5 rounded-full">🏪 NENG KOTA MALANG</p><p className="text-[19px] font-black leading-tight mt-2">AMBIL NENG<br/>TOKO 🏪</p><p className="text-[12px] text-white/90 leading-tight mt-1">Jl. Kresno RT 08 RW 01<br/>Kota Malang</p><p className="text-[11px] font-bold mt-2 bg-white text-[#059669] inline-block px-2.5 py-1 rounded-full">📍 Lihat Maps →</p></div><span className="relative text-[52px] drop-shadow-[0_10px_10px_rgba(0,0,0,.4)]">📍</span>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-2 mt-6 bg-white rounded-[14px] p-4">{CAT.map(c=>(<button key={c.n} onClick={()=>{setActiveCat(c.n); setMode('all'); scrollTo('produk')}} className={`flex flex-col items-center gap-2 p-1 rounded-lg ${activeCat===c.n?'bg-red-50 ring-2 ring-red-500':''}`}><img src={c.img} className="w-[56px] h-[56px] rounded-full object-cover bg-blue-50" alt={c.n}/><span className="text-[12px] font-medium text-center leading-tight">{c.n}</span></button>))}</div>
        <div id="produk" className="bg-white rounded-[14px] p-4 mt-4">
          <div className="flex items-center justify-between flex-wrap gap-2"><div className="flex items-center gap-3"><h2 className="font-black text-[20px]">{title}</h2>{mode==='flash' && q==='' && <span className="flex gap-1"><b className="bg-[#E31E24] text-white px-1.5 py-0.5 rounded text-[13px]">{hh}</b><b className="bg-[#E31E24] text-white px-1.5 py-0.5 rounded text-[13px]">{mm}</b><b className="bg-[#E31E24] text-white px-1.5 py-0.5 rounded text-[13px]">{ss}</b></span>}</div><button onClick={()=>{setActiveCat('Semua'); setMode('all'); setQ('')}} className="text-[13px] text-gray-500">Reset → Tampilno Kabeh</button></div>
          {filtered.length===0 ? <p className="text-center py-8 text-gray-500">Gak ketemu "{q}" neng {activeCat}<br/><button onClick={()=>{setQ(''); setActiveCat('Semua')}} className="text-red-600 font-bold">Balik neng Semua</button></p> : <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">{filtered.map(p=>(
            <div key={p.id} className="block">
              <Link to="/products"><div className="relative"><img src={p.img} className="w-full aspect-square object-cover rounded-[10px] bg-gray-100" alt={p.name}/>{p.badge && <span className="absolute top-2 left-2 bg-[#FFD700] text-black text-[10px] font-black px-2 py-0.5 rounded">NEW</span>}</div><p className="text-[13px] font-medium leading-tight mt-2 line-clamp-2 min-h-[36px]">{p.name}</p><p className="font-black text-[#E31E24] text-[16px]">{rp(p.price)} <span className="text-[12px] text-gray-400 line-through font-normal">{rp(p.old)}</span> <span className="text-[11px] bg-red-100 text-red-600 px-1 rounded">{p.off}</span></p><p className="text-[12px] text-gray-600 mt-1">⭐ {p.rating} | {p.sold}</p><p className="text-[12px] text-gray-500">🏪 {p.store} • {p.cat}</p></Link>
              <button onClick={()=>addToCart(p.id)} className="w-full mt-2 bg-[#E31E24] text-white text-[13px] font-bold py-2 rounded-full">+ Keranjang</button>
            </div>
          ))}</div>}
        </div>
      {showOngkir && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-end md:items-center justify-center p-4" onClick={()=>setShowOngkir(false)}>
          <div className="bg-white w-full max-w-[480px] rounded-[16px] p-5" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">✈️ Cek Ongkir Malaysia</h3><button onClick={()=>setShowOngkir(false)}>✕</button></div>
            <p className="text-[13px] text-gray-500 mt-1">Dari: Jl. Kresno RT 08 RW 01, Kota Malang → Malaysia</p>
            <label className="block text-[13px] font-bold mt-4">Kota Tujuan Malaysia</label>
            <select value={kotaMY} onChange={e=>setKotaMY(e.target.value)} className="w-full border rounded-full px-4 py-2.5 mt-1 outline-none">{Object.keys(kotaRate).map(k=>(<option key={k} value={k}>{k} - {rp(kotaRate[k])}/kg</option>))}</select>
            <label className="block text-[13px] font-bold mt-3">Berat (kg)</label>
            <div className="flex items-center gap-3 mt-1"><button onClick={()=>setBerat(b=>Math.max(1,b-1))} className="w-[36px] h-[36px] border rounded-full font-black">-</button><span className="font-black text-[18px]">{berat} kg</span><button onClick={()=>setBerat(b=>b+1)} className="w-[36px] h-[36px] border rounded-full font-black">+</button><span className="text-[12px] text-gray-500">Estimasi 3-7 hari</span></div>
            <div className="bg-red-50 rounded-[12px] p-4 mt-4 flex justify-between items-center"><span><span className="block text-[12px] text-gray-500">Ongkir {kotaMY} • {berat} kg</span><span className="block font-black text-[22px] text-[#E31E24]">{rp(ongkirMY)}</span></span><span className="text-[28px]">✈️</span></div>
            <a href={`https://wa.me/6285725325488?text=${encodeURIComponent(`Halo NARAKA STORE, mau cek ongkir Malaysia:\nTujuan: ${kotaMY}\nBerat: ${berat} kg\nOngkir: ${rp(ongkirMY)}`)}`} target="_blank" rel="noreferrer" className="block text-center bg-green-500 text-white font-bold py-3 rounded-full mt-4">💬 Order via WA 0857-2532-5488</a>
          </div>
        </div>
      )}
      {showReseller && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-end md:items-center justify-center p-4" onClick={()=>setShowReseller(false)}>
          <div className="bg-white w-full max-w-[480px] rounded-[16px] p-5" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">🤝 Ajukan Reseller / Dropshipper</h3><button onClick={()=>setShowReseller(false)}>✕</button></div>
            <p className="text-[13px] text-gray-500 mt-1">Daftar gratis • Tanpa stok • Untung s/d 30% • Kami yang kirimkan</p>
            <input value={resNama} onChange={e=>setResNama(e.target.value)} placeholder="Nama lengkap" className="w-full border rounded-full px-4 py-2.5 mt-4 outline-none" />
            <input value={resWA} onChange={e=>setResWA(e.target.value)} placeholder="No. WA (0857...)" className="w-full border rounded-full px-4 py-2.5 mt-2 outline-none" />
            <select value={resKota} onChange={e=>setResKota(e.target.value)} className="w-full border rounded-full px-4 py-2.5 mt-2 outline-none"><option>Malang</option><option>Batu</option><option>Surabaya</option><option>Jakarta</option><option>Malaysia</option><option>Lainnya</option></select>
            <div className="bg-yellow-50 rounded-[12px] p-3 mt-3 text-[13px]">✅ <b>Keuntungan:</b> Harga reseller khusus, foto produk gratis, dibimbing admin, COD Malang + kirim Malaysia iso.</div>
            <a href={`https://wa.me/6285725325488?text=${encodeURIComponent(`Halo NARAKA STORE, mau AJUKAN RESELLER:\nNama: ${resNama||'-'}\nWA: ${resWA||'-'}\nKota: ${resKota}`)}`} target="_blank" rel="noreferrer" onClick={()=>{ if(!resNama.trim()||!resWA.trim()){ alert('Isi Nama + No. WA dulu Bos!') } }} className="block text-center bg-[#E31E24] text-white font-bold py-3 rounded-full mt-4">Ajukan Reseller via WA →</a>
          </div>
        </div>
      )}
      {showEkspedisi && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-end md:items-center justify-center p-4" onClick={()=>setShowEkspedisi(false)}>
          <div className="bg-white w-full max-w-[480px] rounded-[16px] p-5" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">📦 Ekspedisi Partner Kami</h3><button onClick={()=>setShowEkspedisi(false)}>✕</button></div>
            {[['🛵','Same Day Malang','Sore teko • COD iso • Rp10.000','Same Day'],['📦','JNE','Reguler / YES • 2-5 hari • Cek resi','Nasional'],['🚚','J&T Express','Reguler • 2-4 hari','Nasional'],['⚡','SiCepat','BEST / GOKIL • 1-3 hari','Nasional'],['📬','AnterAja','Reguler • 2-4 hari','Nasional'],['📮','Pos Indonesia','Kilat / Express • 3-7 hari','Nasional + Malaysia'],['✈️','Ekspedisi Malaysia','Kuala Lumpur, Johor, Penang • 3-7 hari','Internasional']].map((x,i)=>(
              <div key={i} className="flex gap-3 items-center border rounded-[12px] p-3 mt-2"><span className="text-[24px]">{x[0]}</span><span className="flex-1"><span className="block font-bold text-[14px]">{x[1]}</span><span className="block text-[12px] text-gray-500">{x[2]}</span></span><span className="text-[11px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">{x[3]}</span></div>
            ))}
            <a href="https://wa.me/6285725325488?text=Halo%20NARAKA%20STORE%2C%20mau%20tanya%20ongkir%20ekspedisi" target="_blank" rel="noreferrer" className="block text-center bg-green-500 text-white font-bold py-3 rounded-full mt-4">💬 Tanya Ongkir via WA</a>
          </div>
        </div>
      )}
      {showCart && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex justify-end" onClick={()=>setShowCart(false)}>
          <div className="bg-white w-full max-w-[420px] h-full p-5 overflow-y-auto" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">🛒 Keranjang ({cartCount})</h3><button onClick={()=>setShowCart(false)}>✕</button></div>
            {cartItems.length===0 ? <p className="text-center py-10 text-gray-500">Keranjang kosong<br/>Yuk belanja dulu!</p> : cartItems.map(i=>(
              <div key={i.id} className="flex gap-3 border rounded-[12px] p-3 mt-3"><img src={i.img} className="w-[64px] h-[64px] rounded-lg object-cover" alt={i.name}/><div className="flex-1"><p className="text-[13px] font-bold leading-tight">{i.name}</p><p className="text-[13px] font-bold text-[#E31E24] mt-1">{rp(i.price)}</p><div className="flex items-center gap-2 mt-1"><button onClick={()=>setCart(c=>c.map(x=>x.id===i.id?{...x,qty:Math.max(1,x.qty-1)}:x))} className="w-[24px] h-[24px] border rounded-full">-</button><span className="text-[13px] font-bold">{i.qty}</span><button onClick={()=>setCart(c=>c.map(x=>x.id===i.id?{...x,qty:x.qty+1}:x))} className="w-[24px] h-[24px] border rounded-full">+</button><button onClick={()=>setCart(c=>c.filter(x=>x.id!==i.id))} className="text-red-500 text-[12px] ml-2">Hapus</button></div></div></div>
            ))}
            <div className="border-t mt-4 pt-3 flex justify-between font-black"><span>Total</span><span className="text-[#E31E24]">{rp(cartTotal)}</span></div>
            <a href={`https://wa.me/6285725325488?text=${encodeURIComponent('Halo NARAKA STORE, mau checkout:\n'+cartItems.map(i=>`- ${i.name} x${i.qty} = ${rp(i.price*i.qty)}`).join('\n')+'\nTotal: '+rp(cartTotal))}`} target="_blank" rel="noreferrer" className="block text-center bg-green-500 text-white font-bold py-3 rounded-full mt-3">💬 Checkout via WA 0857-2532-5488</a>
            <button onClick={()=>setShowCart(false)} className="block w-full text-center border font-bold py-2.5 rounded-full mt-2">Lanjut Belanja</button>
          </div>
        </div>
      )}
           {showLogin && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-end md:items-center justify-center p-4" onClick={()=>{setShowLogin(false); setLoginStep('form')}}>
          <div className="bg-white w-full max-w-[420px] rounded-[16px] p-5" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">{loginStep==='form' ? 'Masuk / Daftar' : 'Verifikasi Kode OTP'}</h3><button onClick={()=>{setShowLogin(false); setLoginStep('form')}}>✕</button></div>
            {loginStep==='form' ? (
              <>
                <p className="text-[13px] text-gray-500 mt-1">Masuk neng NARAKA STORE - Jl. Kresno, Malang</p>
                <input value={loginName} onChange={e=>setLoginName(e.target.value)} placeholder="Nama Lengkap (contoh: Budi Malang)" className="w-full border rounded-full px-4 py-2.5 mt-4 outline-none" />
                <input value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} placeholder="Email Aktif (contoh: budi@gmail.com)" type="email" className="w-full border rounded-full px-4 py-2.5 mt-2 outline-none" />
                <input value={loginWA} onChange={e=>setLoginWA(e.target.value)} placeholder="No. HP / WA Aktif (contoh: 0857...)" type="tel" className="w-full border rounded-full px-4 py-2.5 mt-2 outline-none" />
                <p className="text-[11px] text-gray-400 mt-2">🔒 Data aman. Kode verifikasi akan dikirim ke Email & WA kamu.</p>
                <button onClick={()=>{
                  if(!loginName.trim()){ alert('Isi Nama Lengkap dulu Bos!'); return }
                  if(!loginEmail.includes('@') || !loginEmail.includes('.')){ alert('Email-e salah, contoh: budi@gmail.com'); return }
                  if(loginWA.replace(/\D/g,'').length < 10){ alert('No. HP / WA aktif-e kurang lengkap!'); return }
                  const code = String(Math.floor(1000 + Math.random()*9000))
                  setGeneratedOtp(code); setOtpInput(''); setLoginStep('otp')
                  playNotif(); showToast(`📩 Kode OTP dikirim ke ${loginEmail}`)
                }} className="w-full bg-[#E31E24] text-white font-bold py-2.5 rounded-full mt-4">Kirim Kode Verifikasi →</button>
                <p className="text-[11px] text-gray-400 text-center mt-2">Dengan daftar, kamu setuju Syarat & Ketentuan NARAKA STORE</p>
              </>
            ) : (
              <>
                <p className="text-[13px] text-gray-500 mt-1">Kode dikirim ke<br/><b className="text-black">{loginEmail}</b> & WA <b className="text-black">{loginWA}</b></p>
                <div className="bg-yellow-50 border border-dashed border-yellow-400 rounded-[12px] p-3 mt-4 text-center">
                  <p className="text-[11px] text-gray-500">DEMO - Kode dari NARAKA STORE:</p>
                  <p className="font-black text-[28px] tracking-[8px] text-[#E31E24]">{generatedOtp}</p>
                  <p className="text-[11px] text-gray-400">Nek wes live, kode dikirim otomatis via WA/Email</p>
                </div>
                <input value={otpInput} onChange={e=>setOtpInput(e.target.value.replace(/\D/g,'').slice(0,4))} placeholder="Masukkan 4 Digit Kode OTP" inputMode="numeric" className="w-full border-2 border-red-200 rounded-full px-4 py-3 mt-4 outline-none text-center font-black text-[20px] tracking-[8px]" />
                <button onClick={()=>{
                  if(otpInput !== generatedOtp){ alert('Kode OTP salah! Cek lagi Bos.'); return }
                  setUser(loginName); playNotif(); showToast(`✅ Terverifikasi! Halo ${loginName}`); setShowLogin(false); setLoginStep('form')
                }} className="w-full bg-[#E31E24] text-white font-bold py-2.5 rounded-full mt-3">Verifikasi & Masuk →</button>
                <button onClick={()=>{ const code = String(Math.floor(1000 + Math.random()*9000)); setGeneratedOtp(code); showToast('📩 Kode baru dikirim!') }} className="w-full text-[13px] text-gray-500 mt-2">Kirim Ulang Kode</button>
                <button onClick={()=>setLoginStep('form')} className="w-full text-[13px] text-red-600 font-bold mt-1">← Ganti Email / No. HP</button>
                {user && <button onClick={()=>{setUser(null); setShowLogin(false)}} className="w-full border font-bold py-2.5 rounded-full mt-2">Keluar (Logout)</button>}
              </>
            )}
          </div>
        </div>
      )}
  {showPromo && (
          <div className="fixed inset-0 bg-black/60 z-[100] flex items-end md:items-center justify-center p-4" onClick={()=>setShowPromo(false)}>
          <div className="bg-white w-full max-w-[480px] rounded-[16px] p-5" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">🎁 Promo Hari Ini</h3><button onClick={()=>setShowPromo(false)}>✕</button></div>
            <div className="bg-[#E31E24] text-white rounded-[12px] p-4 mt-3"><p className="font-black text-[20px]">Diskon s/d 70%</p><p className="text-[13px]">Semua produk Flash Sale + Gratis Ongkir Same Day Malang</p></div>
            <button onClick={()=>{setShowPromo(false); setMode('flash'); setActiveCat('Semua'); setQ(''); scrollTo('produk')}} className="block w-full text-center bg-[#E31E24] text-white font-bold py-2.5 rounded-full mt-4">Lihat Promo →</button>
          </div>
        </div>
      )}
      {showVoucher && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end md:items-center justify-center p-4" onClick={()=>setShowVoucher(false)}>
          <div className="bg-white w-full max-w-[480px] rounded-[16px] p-5" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">🎫 Voucher Kamu</h3><button onClick={()=>setShowVoucher(false)}>✕</button></div>
            {[{id:'V50K', t:'Voucher Rp50.000', d:'Min. belanja Rp100.000 • Berlaku s/d 31 Des'}, {id:'ONGKIR', t:'Gratis Ongkir Malang', d:'Same Day Malang • Tanpa minimal'}, {id:'DISC70', t:'Diskon 70% Flash Sale', d:'Khusus produk Flash Sale'}].map(v=>(
              <div key={v.id} className="flex items-center justify-between border-2 border-dashed border-red-300 rounded-[12px] p-3 mt-3"><div><p className="font-bold">{v.t}</p><p className="text-[12px] text-gray-500">{v.d}</p></div><button onClick={()=>{playNotif(); setClaimed(c=>c.includes(v.id)?c:[...c,v.id]); showToast('🎫 Voucher diklaim!')}} className={`px-3 py-1.5 rounded-full text-[13px] font-bold ${claimed.includes(v.id)?'bg-green-100 text-green-700':'bg-[#E31E24] text-white'}`}>{claimed.includes(v.id)?'✓ Diklaim':'Klaim'}</button></div>
            ))}
          </div>
        </div>
      )}
      {showToko && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end md:items-center justify-center p-4" onClick={()=>setShowToko(false)}>
          <div className="bg-white w-full max-w-[480px] rounded-[16px] p-5" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">🏪 Toko Neng Malang</h3><button onClick={()=>setShowToko(false)}>✕</button></div>
            {[['Toko Fashion','Jl. Kresno RT 08 RW 01, Kota Malang','4.9'],['Beauty Store','Jl. Kresno, Kota Malang','4.8'],['Tech Store','Malang Kota','4.7'],['Sporty Store','Batu, Malang','4.8']].map(t=>(
              <div key={t[0]} className="flex justify-between items-center border rounded-[12px] p-3 mt-3"><div><p className="font-bold">{t[0]}</p><p className="text-[12px] text-gray-500">📍 {t[1]}</p></div><span>⭐ {t[2]}</span></div>
            ))}
            <a href="https://www.google.com/maps/search/?api=1&query=Jl.+Kresno+RT+08+RW+01+Kota+Malang" target="_blank" rel="noreferrer" className="block text-center bg-[#E31E24] text-white font-bold py-2.5 rounded-full mt-4">📍 Buka Maps Toko Utama</a>
          </div>
        </div>
      )}
      {showBantuan && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end md:items-center justify-center p-4" onClick={()=>setShowBantuan(false)}>
          <div className="bg-white w-full max-w-[480px] rounded-[16px] p-5" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="font-black text-[18px]">❓ Bantuan</h3><button onClick={()=>setShowBantuan(false)}>✕</button></div>
            <p className="text-[14px] mt-2">📍 Jl. Kresno RT 08 RW 01, Kota Malang<br/>🕘 Buka tiap hari 08.00 - 21.00 WIB<br/>🛵 Same Day Malang • COD iso<br/>📱 WA: 0857-2532-5488{user && <><br/>👤 Login sebagai: <b>{user}</b></>}</p>
            <a href="https://wa.me/6285725325488?text=Halo%20NARAKA%20STORE%2C%20mau%20tanya" target="_blank" rel="noreferrer" className="block text-center bg-green-500 text-white font-bold py-2.5 rounded-full mt-4">💬 Chat WhatsApp 0857-2532-5488</a>
            {user && <button onClick={()=>{setUser(null); setShowBantuan(false)}} className="block w-full text-center border font-bold py-2.5 rounded-full mt-2">Keluar (Logout)</button>}
            <button onClick={()=>setShowBantuan(false)} className="block w-full text-center border font-bold py-2.5 rounded-full mt-2">Tutup</button>
          </div>
        </div>
      )}
    </div>
    </div>
  )
}