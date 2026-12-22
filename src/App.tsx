import { Outlet } from 'react-router-dom'
import Header from './components/Header'

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <Outlet />
      <footer className="bg-orange-500 text-white text-center py-4 font-bold mt-8">
        NARAKA STORE | Belanja Online Lebih Mudah
      </footer>
    </div>
  )
}