import { useState } from 'react'
import products from '../data/products.json'
import ProductCard from './ProductCard'
import Cart from './Cart'

const ProductsSection = ({ cartItems, onAddToCart, onRemove, onCheckout }) => {
  const [activeTab, setActiveTab] = useState('products')

  return (
    <section id="products-section" className="max-w-6xl mx-auto px-6 py-20">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="section-title">Premium Digital Tools</h2>
        <p className="section-subtitle">
          Choose from our curated collection of premium digital products designed
          to boost your productivity and creativity.
        </p>
      </div>

      {/* Toggle Buttons */}
      <div className="flex justify-center mb-10">
        <div className="flex border border-gray-200 rounded-full overflow-hidden">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-8 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer border-none font-dm ${
              activeTab === 'products'
                ? 'bg-[#4F39F6] text-white rounded-full'
                : 'bg-white text-muted hover:text-dark'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab('cart')}
            className={`px-8 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer border-none font-dm ${
              activeTab === 'cart'
                ? 'bg-[#4F39F6] text-white rounded-full'
                : 'bg-white text-muted hover:text-dark'
            }`}
          >
            Cart {cartItems.length > 0 ? `(${cartItems.length})` : ''}
          </button>
        </div>
      </div>

      {/* Products Grid */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              inCart={cartItems.some((c) => c.id === product.id)}
            />
          ))}
        </div>
      )}

      {/* Cart View */}
      {activeTab === 'cart' && (
        <Cart cartItems={cartItems} onRemove={onRemove} onCheckout={onCheckout} />
      )}
    </section>
  )
}

export default ProductsSection
