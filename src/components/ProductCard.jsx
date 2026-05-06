import { useState } from 'react'
import { toast } from 'react-toastify'

const tagStyles = {
  bestseller: 'tag-bestseller',
  popular: 'tag-popular',
  new: 'tag-new',
}

const ProductCard = ({ product, onAddToCart, inCart }) => {
  const [added, setAdded] = useState(false)

  const handleBuy = () => {
    if (inCart) {
      toast.info(`${product.name} is already in your cart!`)
      return
    }
    onAddToCart(product)
    setAdded(true)
    toast.success(`🛒 ${product.name} added to cart!`)
    setTimeout(() => setAdded(false), 2500)
  }

  return (
    <div className="card relative flex flex-col">
      {/* Tag */}
      {product.tag && (
        <span className={`absolute top-4 right-4 ${tagStyles[product.tagType] || 'tag-new'}`}>
          {product.tag}
        </span>
      )}

      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-[#f0eeff] flex items-center justify-center text-2xl mb-4">
        {product.icon}
      </div>

      {/* Name */}
      <h3 className="font-syne text-[17px] font-bold text-dark mb-1.5">{product.name}</h3>

      {/* Description */}
      <p className="text-muted text-[13px] leading-relaxed mb-4">{product.description}</p>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-4">
        <span className="font-syne text-2xl font-extrabold text-dark">${product.price}</span>
        <span className="text-muted text-xs">/{product.period}</span>
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-1.5 mb-5 flex-1">
        {product.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-muted text-[13px]">
            <span className="text-[#4F39F6] font-bold text-xs">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      {/* Buy Button */}
      <button
        onClick={handleBuy}
        className={`w-full rounded-lg py-2.5 font-semibold text-sm text-white transition-all duration-200 active:scale-[0.98] cursor-pointer border-none font-dm ${
          added || inCart
            ? 'bg-green-500 hover:bg-green-600'
            : 'bg-[#4F39F6] hover:bg-[#3a27d4]'
        }`}
      >
        {added || inCart ? '✓ Added to Cart' : 'Buy Now'}
      </button>
    </div>
  )
}

export default ProductCard
