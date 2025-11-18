import { Link } from 'react-router-dom'

export default function Checkout() {
  return (
    <div className="max-w-md mx-auto bg-white border rounded p-6 text-center">
      <h2 className="text-2xl font-semibold mb-2">Checkout</h2>
      <p className="text-gray-600 mb-6">This is a mock checkout. No real payments are processed.</p>
      <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded">Back to Home</Link>
    </div>
  )
}
