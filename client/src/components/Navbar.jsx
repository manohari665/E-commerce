import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Navbar() {
  const cartCount = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.quantity, 0))
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">Diligent Store</Link>
        <nav className="flex gap-4">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-blue-600' : 'text-gray-700'}>Home</NavLink>
          <NavLink to="/cart" className={({isActive}) => isActive ? 'text-blue-600' : 'text-gray-700'}>
            Cart {cartCount > 0 && <span className="ml-1 inline-flex items-center justify-center text-xs bg-blue-600 text-white rounded-full w-5 h-5">{cartCount}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
