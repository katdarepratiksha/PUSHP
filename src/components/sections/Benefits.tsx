import { BENEFITS } from '@/data/siteData';

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 lg:py-28 gradient-primary relative overflow-hidden">
      <div className="absolute top-10 left-10 w-64 h-64 bg-lavender-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/70 text-primary-600 text-sm font-medium mb-4">
            Product Benefits
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 text-balance">
            Care That Goes <span className="gradient-text">Beyond Protection</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
            Real benefits that make a real difference in your daily life.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, idx) => (
            <div
              key={benefit.title}
              className="reveal group flex gap-5 p-6 bg-white rounded-2xl shadow-md shadow-primary-100/40 hover:shadow-xl hover:shadow-primary-200/50 transition-all duration-300"
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <div className="shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-lavender-100 flex items-center justify-center group-hover:from-primary-400 group-hover:to-lavender-400 transition-all duration-300">
                <benefit.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors duration-300" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-800 mb-1">{benefit.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
