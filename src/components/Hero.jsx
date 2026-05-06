import { Play } from 'lucide-react'

const Hero = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      {/* Left Content */}
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f0eeff] text-[#4F39F6] rounded-full px-4 py-1.5 text-xs font-semibold mb-6">
          <span className="w-2 h-2 bg-[#4F39F6] rounded-full"></span>
          New: AI-Powered Tools Available
        </div>

        <h1 className="font-syne text-5xl font-extrabold text-dark leading-tight mb-4">
          Supercharge Your Digital Workflow
        </h1>

        <p className="text-muted text-sm leading-relaxed mb-2">
          Access premium AI tools, design assets, templates, and productivity
          software—all in one place. Start creating faster today.
        </p>
        <a
          href="#products-section"
          onClick={(e) => { e.preventDefault(); document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' }) }}
          className="text-[#4F39F6] text-sm font-semibold inline-block mb-7 hover:underline"
        >
          Explore Products
        </a>

        <div className="flex items-center gap-4 flex-wrap">
          <button
            className="btn-primary text-base px-7 py-3"
            onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Products
          </button>
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-dark font-semibold text-sm rounded-lg px-6 py-3 hover:border-[#4F39F6] hover:text-[#4F39F6] transition-all duration-200 cursor-pointer font-dm">
            <Play size={15} className="fill-current" />
            Watch Demo
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#c8c0f5] to-[#8b7ce8] min-h-[360px] flex items-center justify-center relative">
        <div className="absolute top-8 right-10 w-28 h-28 bg-white/10 rounded-full"></div>
        <div className="absolute bottom-8 left-12 w-16 h-16 bg-white/10 rounded-full"></div>
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="80" r="35" fill="rgba(255,255,255,0.2)" />
          <circle cx="60" cy="130" r="20" fill="rgba(255,255,255,0.15)" />
          <circle cx="150" cy="140" r="25" fill="rgba(255,255,255,0.1)" />
          <path d="M85 80 L100 65 L115 80" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M100 65 L100 95" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="100" cy="100" r="6" fill="white" opacity="0.6" />
          <path d="M70 120 Q100 105 130 120" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  )
}

export default Hero
