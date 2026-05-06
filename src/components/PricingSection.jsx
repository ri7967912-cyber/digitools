const plans = [
  {
    name: 'Starter',
    subtitle: 'Perfect for getting started',
    price: 0,
    period: '/Month',
    featured: false,
    features: ['Access to 10 free tools', 'Basic templates', 'Community support', '1 project per month'],
    btnText: 'Get Started Free',
  },
  {
    name: 'Pro',
    subtitle: 'Best for professionals',
    price: 29,
    period: '/Month',
    featured: true,
    badge: 'Most Popular',
    features: ['Access to all premium tools', 'Unlimited templates', 'Priority support', 'Unlimited projects', 'Cloud sync', 'Advanced analytics'],
    btnText: 'Start Pro Trial',
  },
  {
    name: 'Enterprise',
    subtitle: 'For teams and businesses',
    price: 99,
    period: '/Month',
    featured: false,
    features: ['Everything in Pro', 'Team collaboration', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'Custom branding'],
    btnText: 'Contact Sales',
  },
]

const PricingSection = () => {
  return (
    <section id="pricing" className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">Simple, Transparent Pricing</h2>
        <p className="section-subtitle">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-8 border-2 ${
              plan.featured
                ? 'bg-[#4F39F6] border-[#4F39F6]'
                : 'bg-white border-gray-200 hover:border-[#4F39F6] transition-colors duration-200'
            }`}
          >
            {/* Badge */}
            {plan.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-[10px] font-extrabold px-4 py-1 rounded-full whitespace-nowrap">
                {plan.badge}
              </span>
            )}

            <p className={`font-syne text-xl font-extrabold mb-1 ${plan.featured ? 'text-white' : 'text-dark'}`}>
              {plan.name}
            </p>
            <p className={`text-xs mb-5 ${plan.featured ? 'text-white/70' : 'text-muted'}`}>
              {plan.subtitle}
            </p>

            <div className="flex items-baseline gap-1 mb-5">
              <span className={`font-syne text-4xl font-extrabold ${plan.featured ? 'text-white' : 'text-dark'}`}>
                ${plan.price}
              </span>
              <span className={`text-sm ${plan.featured ? 'text-white/70' : 'text-muted'}`}>
                {plan.period}
              </span>
            </div>

            <ul className="flex flex-col gap-2.5 mb-7">
              {plan.features.map((f, i) => (
                <li key={i} className={`flex items-center gap-2 text-[13px] ${plan.featured ? 'text-white/85' : 'text-muted'}`}>
                  <span className={`font-bold text-xs ${plan.featured ? 'text-white' : 'text-[#4F39F6]'}`}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              className={`w-full rounded-xl py-3 font-semibold text-sm transition-all duration-200 cursor-pointer border-2 font-dm ${
                plan.featured
                  ? 'bg-white text-[#4F39F6] border-white hover:bg-[#f0eeff]'
                  : 'bg-white text-[#4F39F6] border-[#4F39F6] hover:bg-[#4F39F6] hover:text-white'
              }`}
            >
              {plan.btnText}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PricingSection
