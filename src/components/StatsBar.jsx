const StatsBar = () => {
  const stats = [
    { value: '50K+', label: 'Active Users' },
    { value: '200+', label: 'Premium Tools' },
    { value: '4.9', label: 'Rating' },
  ]

  return (
    <section className="bg-[#4F39F6] py-8">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-around flex-wrap gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <div className="text-center">
              <h3 className="font-syne text-3xl font-extrabold text-white">{stat.value}</h3>
              <p className="text-white/70 text-sm mt-1">{stat.label}</p>
            </div>
            {idx < stats.length - 1 && (
              <div className="w-px h-12 bg-white/25 hidden sm:block"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default StatsBar
