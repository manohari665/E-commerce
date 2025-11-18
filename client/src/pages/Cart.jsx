import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, fetchCart, updateQuantity } from '../features/cartSlice'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items, status } = useSelector((s) => s.cart)

  useEffect(() => { if (status === 'idle') dispatch(fetchCart()) }, [dispatch, status])

  const total = items.reduce((sum, i) => sum + i.totalPrice, 0)

  if (items.length === 0) return (
    <div>
      <p>Your cart is empty.</p>
      <Link className="text-blue-600" to="/">Go shopping</Link>
    </div>
  )

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Shopping Cart</h2>
      <ul className="space-y-4">
        {items.map((i) => (
          <li key={i._id} className="bg-white border rounded p-4 flex items-center justify-between">
            <div>
              <p className="font-medium">{i.productId.name}</p>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <button
                  className="px-2 py-1 border rounded"
                  onClick={() => dispatch(updateQuantity({ id: i._id, quantity: i.quantity - 1 }))}
                >-</button>
                <span>Qty: {i.quantity}</span>
                <button
                  className="px-2 py-1 border rounded"
                  onClick={() => dispatch(updateQuantity({ id: i._id, quantity: i.quantity + 1 }))}
                >+</button>
              </div>
              <p className="text-sm text-blue-600 font-semibold">${i.totalPrice.toFixed(2)}</p>
            </div>
            <button onClick={() => dispatch(removeFromCart(i._id))} className="px-3 py-2 text-sm bg-red-600 text-white rounded">Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between">
        <p className="text-lg">Total: <span className="font-semibold">${total.toFixed(2)}</span></p>
        <button onClick={() => navigate('/checkout')} className="px-4 py-2 bg-green-600 text-white rounded">Proceed to Checkout</button>
      </div>
    </div>
  )
}
