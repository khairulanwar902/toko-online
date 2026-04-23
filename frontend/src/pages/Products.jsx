import { useState, useEffect } from 'react'
import axios from '../utils/axios'
import { useCart } from '../context/CartContext'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/products')
        setProducts(res.data)
      } catch (err) {
        setError('Gagal memuat produk!')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <p className="text-gray-500 text-xl">Loading...</p>
    </div>
  )

  if (error) return (
    <div className="flex justify-center items-center min-h-screen">
      <p className="text-red-500 text-xl">{error}</p>
    </div>
  )

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">🛍️ Produk Kami</h1>
      {products.length === 0 ? (
        <p className="text-gray-500">Belum ada produk tersedia.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gray-200 h-48 flex items-center justify-center">
                <span className="text-6xl">👕</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{product.description}</p>
                <p className="text-blue-600 font-bold text-xl">
                  Rp {product.price.toLocaleString('id-ID')}
                </p>
                <p className="text-gray-400 text-sm">Stok: {product.stock}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                  🛒 Tambah ke Keranjang
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Products