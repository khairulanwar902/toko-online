import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

function Cart() {
  const { cart, removeFromCart, totalPrice, clearCart } = useCart()

  if (cart.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <p className="text-gray-500 text-xl mb-4">Keranjang kamu kosong!</p>
      <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Belanja Sekarang
      </Link>
    </div>
  )

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">🛒 Keranjang Belanja</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        {cart.map(item => (
          <div key={item._id} className="flex justify-between items-center border-b py-4">
            <div>
              <h3 className="font-bold">{item.name}</h3>
              <p className="text-gray-500">Rp {item.price.toLocaleString('id-ID')} × {item.quantity}</p>
            </div>
            <div className="flex items-center gap-4">
              <p className="font-bold text-blue-600">
                Rp {(item.price * item.quantity).toLocaleString('id-ID')}
              </p>
              <button
                onClick={() => removeFromCart(item._id)}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
        <div className="mt-6 flex justify-between items-center">
          <div>
            <p className="text-xl font-bold">
              Total: Rp {totalPrice.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={clearCart}
              className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
            >
              Kosongkan
            </button>
            <Link
              to="/checkout"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Checkout →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart