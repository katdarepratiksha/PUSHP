import { Flower2, Facebook, Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';
import { COMPANY, NAV_LINKS, PRODUCTS } from '@/data/siteData';

const socials = [
  { icon: Facebook, href: COMPANY.socials.facebook, label: 'Facebook' },
  { icon: Instagram, href: COMPANY.socials.instagram, label: 'Instagram' },
  { icon: Twitter, href: COMPANY.socials.twitter, label: 'Twitter' },
  { icon: Youtube, href: COMPANY.socials.youtube, label: 'YouTube' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-neutral-800 text-neutral-300 relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-lavender-400 flex items-center justify-center shadow-md">
                <Flower2 className="w-5 h-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-serif text-2xl font-bold text-white">{COMPANY.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              {COMPANY.tagline} Premium feminine care products designed for
              comfort, hygiene, and confidence.
            </p>
            <div className="flex gap-3 mt-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center hover:bg-primary-500 hover:scale-110 transition-all duration-300"
                >
                  <s.icon className="w-5 h-5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-primary-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">Products</h4>
            <ul className="space-y-2.5">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a
                    href="#products"
                    className="text-sm text-neutral-400 hover:text-primary-300 transition-colors"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="leading-relaxed">{COMPANY.address}</li>
              <li>
                <a href={COMPANY.phoneHref} className="hover:text-primary-300 transition-colors">
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="hover:text-primary-300 transition-colors">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-neutral-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-400">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <button
            onClick={scrollTop}
            className="group flex items-center gap-2 text-sm text-neutral-400 hover:text-primary-300 transition-colors"
          >
            Back to top
            <span className="w-8 h-8 rounded-full bg-neutral-700 flex items-center justify-center group-hover:bg-primary-500 group-hover:scale-110 transition-all">
              <ArrowUp className="w-4 h-4 text-white" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
