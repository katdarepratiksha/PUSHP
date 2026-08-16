import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/siteData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 text-balance">
            Loved by <span className="gradient-text">Women Everywhere</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
            Don’t just take our word for it — hear what our community has to say.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <figure
              key={t.name}
              className="reveal group relative p-7 rounded-3xl bg-gradient-to-br from-primary-50/50 to-lavender-50/50 border border-primary-100/50 hover:shadow-xl hover:shadow-primary-100/50 hover:-translate-y-1.5 transition-all duration-400"
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary-200 group-hover:text-primary-300 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary-400 fill-primary-400" />
                ))}
              </div>

              <blockquote className="text-sm text-neutral-600 leading-relaxed mb-6">
                “{t.text}”
              </blockquote>

              <figcaption className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary-200"
                  loading="lazy"
                />
                <div>
                  <div className="text-sm font-semibold text-neutral-800">{t.name}</div>
                  <div className="text-xs text-neutral-400">{t.location}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
