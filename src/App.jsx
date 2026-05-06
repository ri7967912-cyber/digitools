import { useState, useCallback } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import ProductsSection from './components/ProductsSection'
import StepsSection from './components/StepsSection'
import PricingSection from './components/PricingSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  const [cartItems, setCartItems] = useState([])

  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      if (prev.some((p) => p.id === product.id)) return prev
      return [...prev, product]
    })
  }, [])

  const removeFromCart = useCallback((id) => {
    setCartItems((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const checkout = useCallback(() => {
    setCartItems([])
  }, [])

  return (
    <div className="min-h-screen">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />

      <Navbar cartCount={cartItems.length} />
      <Hero />
      <StatsBar />
      <ProductsSection
        cartItems={cartItems}
        onAddToCart={addToCart}
        onRemove={removeFromCart}
        onCheckout={checkout}
      />
      <StepsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  )
}

export default App
