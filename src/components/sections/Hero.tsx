import { ArrowRight, Phone, Sparkles } from 'lucide-react';
import { COMPANY, HERO_IMAGE } from '@/data/siteData';

export default function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 gradient-hero overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-primary-200/30 rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-lavender-200/30 rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">
        {/* Text */}
        <div className="text-center lg:text-left animate-fade-in-left">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur border border-primary-200 text-sm font-medium text-primary-600 mb-6 shadow-sm">
            <Sparkles className="w-4 h-4" />
            Trusted by 2M+ women worldwide
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] text-neutral-800 text-balance">
            Feel <span className="gradient-text">Comfortable</span>,
            <br className="hidden sm:block" /> Clean & Confident
            <br className="hidden sm:block" /> Every Day
          </h1>

          <p className="mt-6 text-lg text-neutral-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Comfort-first feminine care made for real life. Soft, breathable,
            and confidently protective — so you can move freely every day.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => scrollTo('#products')}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-primary-500 to-lavender-500 rounded-full shadow-xl shadow-primary-200 hover:shadow-2xl hover:shadow-primary-300 hover:scale-105 transition-all duration-300"
            >
              Learn More
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-primary-600 bg-white border-2 border-primary-200 rounded-full hover:bg-primary-50 hover:border-primary-300 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Contact Us
            </button>
          </div>

          {/* Mini stats */}
          <div className="mt-10 flex gap-8 justify-center lg:justify-start">
            <div>
              <div className="text-3xl font-bold gradient-text">99%</div>
              <div className="text-sm text-neutral-400">Satisfaction</div>
            </div>
            <div className="w-px bg-primary-200" />
            <div>
              <div className="text-3xl font-bold gradient-text">10h</div>
              <div className="text-sm text-neutral-400">Protection</div>
            </div>
            <div className="w-px bg-primary-200" />
            <div>
              <div className="text-3xl font-bold gradient-text">100%</div>
              <div className="text-sm text-neutral-400">Cruelty-Free</div>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative animate-fade-in-right">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-lavender-200 rounded-[2.5rem] rotate-6 opacity-50 blur-sm" />
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary-200/50">
            <img
              src={HERO_IMAGE}
              alt="Woman relaxing, representing comfort and self-care"
              className="w-full h-[420px] sm:h-[520px] object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/10 to-transparent" />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float">
            <span className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-lavender-400 flex items-center justify-center text-white text-xl font-bold">
              ✓
            </span>
            <div>
              <div className="text-sm font-semibold text-neutral-800">Dermatologist</div>
              <div className="text-xs text-neutral-400">Approved & Tested</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
