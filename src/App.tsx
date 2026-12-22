import { Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Outlet />
      <footer className="bg-orange-500 text-white text-center py-4 font-bold mt-8">
        NARAKA STORE | Belanja Online Lebih Mudah
      </footer>

    </div>
  )
}