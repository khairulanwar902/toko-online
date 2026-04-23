import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import axios from '../utils/axios'

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [address, setAddress] = useState({
    street: '',
    city: '',
    province: '',
    postalCode: ''
  })

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const items = cart.map(item => ({
        productId: item._id,
        quantity: item.quantity
      }))

      await axios.post('/orders', {
        items,
        shippingAddress: address
      })

      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout gagal!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">📦 Checkout</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Form Alamat */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Alamat Pengiriman</h2>
          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Jalan / Alamat Lengkap</label>
              <input
                type="text"
                name="street"
                value={address.street}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:border-blue-500"
                placeholder="Jl. Contoh No. 123"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Kota</label>
              <input
                type="text"
                name="city"
                value={address.city}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:border-blue-500"
                placeholder="Jakarta"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Provinsi</label>
              <input
                type="text"
                name="province"
                value={address.province}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:border-blue-500"
                placeholder="DKI Jakarta"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Kode Pos</label>
              <input
                type="text"
                name="postalCode"
                value={address.postalCode}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:border-blue-500"
                placeholder="12345"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 disabled:opacity-50 font-bold"
            >
              {loading ? 'Memproses...' : '✅ Buat Pesanan'}
            </button>
          </form>
        </div>

        {/* Ringkasan Order */}
        <div className="bg-white rounded-lg shadow-md p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Ringkasan Pesanan</h2>
          {cart.map(item => (
            <div key={item._id} className="flex justify-between py-2 border-b">
              <span>{item.name} × {item.quantity}</span>
              <span>Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
            </div>
          ))}
          <div className="mt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-blue-600">Rp {totalPrice.toLocaleString('id-ID')}</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Checkout