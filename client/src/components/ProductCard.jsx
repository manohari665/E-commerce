import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Image+Unavailable'; }}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-blue-600 font-semibold mb-3">${product.price.toFixed(2)}</p>
        <Link to={`/product/${product._id}`} className="inline-block px-3 py-2 text-sm bg-blue-600 text-white rounded-md">View Details</Link>
      </div>
    </div>
  )
}
