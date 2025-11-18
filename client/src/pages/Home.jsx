import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/productsSlice'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const dispatch = useDispatch()
  const { items, status } = useSelector((s) => s.products)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts())
  }, [dispatch, status])

  if (status === 'loading') return <p>Loading products...</p>
  if (status === 'failed') return <p className="text-red-600">Failed to load products.</p>

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Products</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </section>
  )
}
