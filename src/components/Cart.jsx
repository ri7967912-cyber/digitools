import { ShoppingCart } from 'lucide-react'
import { toast } from 'react-toastify'

const Cart = ({ cartItems, onRemove, onCheckout }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0)

  const handleRemove = (item) => {
    onRemove(item.id)
    toast.error(`${item.name} removed from cart`)
  }

  const handleCheckout = () => {
    if (cartItems.length === 0) return
    onCheckout()
    toast.success('🎉 Checkout successful! Thank you for your purchase!')
  }

  if (cartItems.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl">
        <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
          <ShoppingCart size={56} className="text-gray-200 mb-4" />
          <p className="font-semibold text-gray-400 text-base">Your cart is empty</p>
          <p className="text-gray-300 text-sm mt-2">Add some products to get started!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <h3 className="font-syne text-lg font-bold text-dark">Your Cart</h3>
      </div>

      {/* Items */}
      {cartItems.map((item) => (
        <div key={item.id} className="flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-b-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#f0eeff] flex items-center justify-center text-xl">
              {item.icon}
            </div>
            <div>
              <p className="font-semibold text-[15px] text-dark">{item.name}</p>
              <p className="text-muted text-sm">${item.price}</p>
            </div>
          </div>
          <button
            onClick={() => handleRemove(item)}
            className="text-red-500 font-semibold text-sm hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors duration-200 cursor-pointer bg-none border-none font-dm"
          >
            Remove
          </button>
        </div>
      ))}

      {/* Total */}
      <div className="flex justify-between items-center px-6 py-4 bg-gray-50 border-t-2 border-gray-200">
        <span className="text-muted text-sm">Total</span>
        <span className="font-syne text-xl font-extrabold text-dark">${total}</span>
      </div>

      {/* Checkout */}
      <div className="px-6 py-4">
        <button
          onClick={handleCheckout}
          className="w-full bg-[#4F39F6] hover:bg-[#3a27d4] text-white font-bold text-[15px] rounded-xl py-3.5 transition-all duration-200 active:scale-[0.98] cursor-pointer border-none font-dm"
        >
          Proceed To Checkout
        </button>
      </div>
    </div>
  )
}

export default Cart
