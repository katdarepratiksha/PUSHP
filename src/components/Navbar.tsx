import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, COMPANY } from '@/data/siteData';
import PUSHLogo from '@/images/PUSHP.jpeg';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-[0_2px_20px_rgba(252,231,243,0.6)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-5xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

      
       {/* Logo */}
<a
  href="#home"
  onClick={(e) => {
    e.preventDefault();
    handleNav('#home');
  }}
  className="flex items-center group"
  aria-label="PUSHP home"
>
  <img
    src={PUSHLogo}
    alt="PUSHP logo"
    className="w-[9rem] h-[5rem] object-contain group-hover:scale-105 transition-transform duration-300"
  />
</a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="px-4 py-2 text-sm font-medium text-neutral-600 rounded-full hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleNav('#contact');
          }}
          className="hidden lg:inline-flex items-center px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-400 to-lavender-400 rounded-full shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300 hover:scale-105 transition-all duration-300"
        >
          Shop Now
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-primary-50 text-primary-600"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-md ${
          open ? 'max-h-[600px] border-t border-primary-100' : 'max-h-0'
        }`}
      >
        <ul className="px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="block px-4 py-3 text-sm font-medium text-neutral-700 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#contact');
              }}
              className="block text-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary-400 to-lavender-400 rounded-full shadow-lg"
            >
              Shop Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
