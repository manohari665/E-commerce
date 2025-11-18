import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { fetchProductById } from '../features/productsSlice'
import { addToCart } from '../features/cartSlice'

export default function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selected, status } = useSelector((s) => s.products)

  useEffect(() => {
    dispatch(fetchProductById(id))
  }, [dispatch, id])

  if (status === 'loading' || !selected) return <p>Loading...</p>

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <img
        src={selected.image}
        alt={selected.name}
        loading="lazy"
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://via.placeholder.com/800x500?text=Image+Unavailable'; }}
        className="w-full h-80 object-cover rounded"
      />
      <div>
        <h2 className="text-2xl font-semibold mb-2">{selected.name}</h2>
        <p className="text-gray-600 mb-4">{selected.description}</p>
        <p className="text-blue-600 font-semibold text-xl mb-6">${selected.price.toFixed(2)}</p>
        <button onClick={() => dispatch(addToCart({ productId: selected._id, quantity: 1 }))} className="px-4 py-2 bg-blue-600 text-white rounded-md">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
