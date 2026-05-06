import { ShoppingCart } from 'lucide-react'

const Navbar = ({ cartCount }) => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-syne text-2xl font-extrabold text-[#4F39F6] no-underline">
          DigiTools
        </a>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {['Products', 'Features', 'Pricing', 'Testimonials', 'FAQ'].map((item) => (
            <li key={item}>
              <button
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-muted text-sm font-medium bg-none border-none cursor-pointer hover:text-dark transition-colors duration-200 font-dm"
              >
                {item}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => scrollTo('products-section')}
            className="flex items-center gap-1.5 text-muted text-sm bg-none border-none cursor-pointer hover:text-dark transition-colors duration-200 relative"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#4F39F6] text-white rounded-full w-5 h-5 text-[11px] flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <span className="text-muted text-sm cursor-pointer hover:text-dark transition-colors">Login</span>
          <button className="btn-primary">Get Started</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
