import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function LoginPage() {
  const [email, setEmail] = useState('')
  const nav = useNavigate()
  return (
    <main className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-center">Masuk</h1>
        <p className="text-center text-sm text-gray-500 mt-1">Akun dummy, isi email apa saja</p>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full border rounded-lg px-3 py-2.5 mt-5" />
        <input type="password" placeholder="Password" className="w-full border rounded-lg px-3 py-2.5 mt-3" />
        <button onClick={() => { alert('Selamat datang, ' + (email || 'user') + '!'); nav('/') }} className="w-full bg-orange-500 text-white py-2.5 rounded-lg mt-4 font-bold">Masuk</button>
      </div>
    </main>
  )
}