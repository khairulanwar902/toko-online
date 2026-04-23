import { useState, useEffect } from 'react'
import axios from '../utils/axios'

function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('/orders/myorders')
        setOrders(res.data)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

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
      <h1 className="text-3xl font-bold mb-8">📋 Pesanan Saya</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">Belum ada pesanan.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map(order => (
            <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-500 text-sm">Order ID: {order._id}</p>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${statusColor(order.status)}`}>
                  {order.status.toUpperCase()}
                </span>
              </div>
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between py-2 border-b">
                  <span>{item.product?.name || 'Produk'} × {item.quantity}</span>
                  <span>Rp {item.price.toLocaleString('id-ID')}</span>
                </div>
              ))}
              <div className="mt-4 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-blue-600">Rp {order.totalPrice.toLocaleString('id-ID')}</span>
              </div>
              <div className="mt-2 text-gray-500 text-sm">
                📍 {order.shippingAddress?.city}, {order.shippingAddress?.province}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders