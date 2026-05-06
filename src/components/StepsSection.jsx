const steps = [
  {
    num: '01',
    icon: '👤',
    title: 'Create Account',
    desc: 'Sign up for free in seconds. No credit card required to get started.',
  },
  {
    num: '02',
    icon: '📦',
    title: 'Choose Products',
    desc: 'Browse our catalog and select the tools that fit your needs.',
  },
  {
    num: '03',
    icon: '🚀',
    title: 'Start Creating',
    desc: 'Download and start using your premium tools immediately.',
  },
]

const StepsSection = () => {
  return (
    <section className="bg-gray-50 py-20" id="features">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="section-title">Get Started In 3 Steps</h2>
          <p className="section-subtitle">Start using premium digital tools in minutes, not hours.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="bg-white border border-gray-200 rounded-2xl p-8 text-center relative">
              {/* Step Number Badge */}
              <span className="absolute top-[-14px] right-6 bg-[#4F39F6] text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-syne">
                {step.num}
              </span>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-[#f0eeff] flex items-center justify-center text-3xl mx-auto mb-5">
                {step.icon}
              </div>

              <h3 className="font-syne text-[17px] font-bold text-dark mb-2">{step.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StepsSection
