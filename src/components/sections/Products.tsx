import { Check, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/siteData';

export default function Products() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="products" className="py-20 lg:py-28 gradient-primary relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/70 text-primary-600 text-sm font-medium mb-4">
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 text-balance">
            Designed for <span className="gradient-text">Every Need</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
            From everyday comfort to overnight protection, our range is
            crafted to keep you confident and cared for through every moment.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => {
            const isOrganicPure = product.id === 'organic-pure';

            return (
            <article
              key={product.id}
              className="reveal group bg-white rounded-3xl overflow-hidden shadow-lg shadow-primary-100/50 hover:shadow-2xl hover:shadow-primary-200/60 hover:-translate-y-2 transition-all duration-500"
            >
              {/* Image */}
              <div className={`relative h-[300px] sm:h-[320px] overflow-hidden ${isOrganicPure ? 'bg-[#f8edf3]' : 'bg-[#f9edf6]'}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-full h-full scale-[1.02] group-hover:scale-110 transition-transform duration-700 ${
                    isOrganicPure ? 'object-cover object-center' : 'object-cover object-center'
                  }`}
                  style={isOrganicPure ? { objectPosition: 'center 25%' } : { objectPosition: 'center' }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/5" />
              </div>

              {/* Body */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-800 mb-2">{product.name}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                  {product.description}
                </p>

                <ul className="space-y-2 mb-5">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-neutral-600">
                      <span className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-primary-600" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollTo('#contact')}
                  className="group/btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-400 to-lavender-400 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Know More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
