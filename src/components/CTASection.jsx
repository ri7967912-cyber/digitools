const CTASection = () => {
  return (
    <section className="bg-[#4F39F6] py-20 text-center px-6">
      <h2 className="font-syne text-4xl font-extrabold text-white mb-4">
        Ready To Transform Your Workflow?
      </h2>
      <p className="text-white/80 text-sm max-w-md mx-auto mb-8 leading-relaxed">
        Join thousands of professionals who are already using DigiTools to work smarter.
        Start your free trial today.
      </p>
      <div className="flex items-center justify-center gap-4 flex-wrap">
        <button
          onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white text-[#4F39F6] font-bold text-sm rounded-xl px-7 py-3.5 hover:bg-[#f0eeff] transition-all duration-200 cursor-pointer border-none font-dm"
        >
          Explore Products
        </button>
        <button
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white/15 text-white border-2 border-white/50 font-semibold text-sm rounded-xl px-7 py-3.5 hover:bg-white/25 transition-all duration-200 cursor-pointer font-dm"
        >
          View Pricing
        </button>
      </div>
      <p className="text-white/50 text-xs mt-5">
        14-day free trial • No credit card required • Cancel anytime
      </p>
    </section>
  )
}

export default CTASection
