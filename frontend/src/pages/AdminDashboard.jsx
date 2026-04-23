import { useState, useEffect } from 'react'
import axios from '../utils/axios'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('orders')

  // Form tambah produk
  const [form, setForm] = useState({
    name: '', description: '', price: '', stock: '', category: '', image: ''
  })

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/')
      return
    }
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [ordersRes, productsRes] = await Promise.all([
        axios.get('/orders'),
        axios.get('/products')
      ])
      setOrders(ordersRes.data)
      setProducts(productsRes.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/products', {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      })
      alert('Produk berhasil ditambahkan!')
      setForm({ name: '', description: '', price: '', stock: '', category: '', image: '' })
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal tambah produk!')
    }
  }

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Yakin hapus produk ini?')) return
    try {
      await axios.delete(`/products/${id}`)
      fetchData()
    } catch (err) {
      alert('Gagal hapus produk!')
    }
  }

  const handleUpdateStatus = async (orderId, status) => {
    try {
      await axios.put(`/orders/${orderId}/status`, { status })
      fetchData()
    } catch (err) {
      alert('Gagal update status!')
    }
  }

  const statusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700',
      paid: 'bg-blue-100 text-blue-700',
      shipped: 'bg-purple-100 text-purple-700',
      delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700'
    }
    return colors[status] || 'bg-gray-100 text-gray-700'
  }

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <p className="text-gray-500 text-xl">Loading...</p>
    </div>
  )

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">⚙️ Dashboard Admin</h1>

      {/* Tab Navigation */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-6 py-2 rounded font-bold ${activeTab === 'orders' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
        >
          📋 Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`px-6 py-2 rounded font-bold ${activeTab === 'products' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
        >
          📦 Produk ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('add')}
          className={`px-6 py-2 rounded font-bold ${activeTab === 'add' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
        >
          ➕ Tambah Produk
        </button>
      </div>

      {/* Tab Orders */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Semua Order</h2>
          {orders.length === 0 ? (
            <p className="text-gray-500">Belum ada order.</p>
          ) : (
            orders.map(order => (
              <div key={order._id} className="border rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <p className="font-bold">{order.user?.name || 'User'}</p>
                    <p className="text-gray-500 text-sm">{order.user?.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${statusColor(order.status)}`}>
                    {order.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-blue-600 font-bold">
                  Total: Rp {order.totalPrice.toLocaleString('id-ID')}
                </p>
                <div className="mt-2">
                  <select
                    value={order.status}
                    onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                    className="border rounded px-3 py-1 text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab Produk */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Semua Produk</h2>
          {products.map(product => (
            <div key={product._id} className="flex justify-between items-center border-b py-3">
              <div>
                <p className="font-bold">{product.name}</p>
                <p className="text-gray-500 text-sm">Stok: {product.stock} | Rp {product.price.toLocaleString('id-ID')}</p>
              </div>
              <button
                onClick={() => handleDeleteProduct(product._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab Tambah Produk */}
      {activeTab === 'add' && (
        <div className="bg-white rounded-lg shadow-md p-6 max-w-lg">
          <h2 className="text-xl font-bold mb-4">Tambah Produk Baru</h2>
          <form onSubmit={handleAddProduct}>
            {['name', 'description', 'price', 'stock', 'category', 'image'].map(field => (
              <div key={field} className="mb-4">
                <label className="block text-gray-700 mb-2 capitalize">{field}</label>
                <input
                  type={field === 'price' || field === 'stock' ? 'number' : 'text'}
                  name={field}
                  value={form[field]}
                  onChange={handleFormChange}
                  className="w-full border rounded px-3 py-2 focus:outline-none focus:border-blue-500"
                  required={field !== 'image'}
                />
              </div>
            ))}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-bold"
            >
              ➕ Tambah Produk
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard