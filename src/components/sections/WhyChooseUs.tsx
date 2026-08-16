import { WHY_CHOOSE_US } from '@/data/siteData';

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-1/4 -right-20 w-72 h-72 bg-lavender-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 text-balance">
            What Makes <span className="gradient-text">PUSHP Different</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
            Six reasons millions of women trust PUSHP for their everyday
            feminine care needs.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={item.title}
              className="reveal group relative p-7 rounded-3xl bg-gradient-to-br from-white to-primary-50/50 border border-primary-100/50 hover:shadow-xl hover:shadow-primary-100/60 hover:-translate-y-1.5 transition-all duration-400"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-lavender-400 flex items-center justify-center mb-5 shadow-lg shadow-primary-200 group-hover:scale-110 group-hover:rotate-6 transition-all duration-400">
                <item.icon className="w-8 h-8 text-white" strokeWidth={1.8} />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-2">{item.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
