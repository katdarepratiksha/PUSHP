import { Target, Eye, Heart, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { STATS } from '@/data/siteData';

const VALUES = [
  { icon: Heart, title: 'Care & Empathy', text: 'We put every woman’s comfort and dignity at the heart of everything we create.' },
  { icon: ShieldCheck, title: 'Safety First', text: 'Rigorous testing and medical-grade standards ensure products you can trust.' },
  { icon: Leaf, title: 'Sustainability', text: 'Eco-conscious materials and recyclable packaging for a healthier planet.' },
  { icon: Sparkles, title: 'Innovation', text: 'Continuous research drives smarter, softer, and more effective designs.' },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-lavender-100/50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 text-balance">
            Empowering Women Through <span className="gradient-text">Thoughtful Care</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
            PUSHP was built with one simple belief: every woman deserves
            care that feels safe, gentle, and empowering. We create feminine
            care essentials designed to support comfort, confidence, and daily
            freedom at every stage of life.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5 reveal">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-lavender-50 border border-primary-100/50 hover:shadow-lg hover:shadow-primary-100 transition-all duration-300"
            >
              <div className="text-3xl lg:text-4xl font-bold gradient-text">{stat.value}</div>
              <div className="mt-1 text-sm text-neutral-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <div className="reveal p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-primary-50 to-white border border-primary-100 hover:shadow-xl hover:shadow-primary-100/50 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-primary-400 flex items-center justify-center mb-5">
              <Target className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-800 mb-3">Our Mission</h3>
            <p className="text-neutral-500 leading-relaxed">
              To provide every woman with access to high-quality, safe, and
              affordable feminine hygiene products. We are committed to
              breaking taboos around menstrual health and empowering women
              with the confidence to live fully — every single day.
            </p>
          </div>

          <div className="reveal p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-lavender-50 to-white border border-lavender-100 hover:shadow-xl hover:shadow-lavender-100/50 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-lavender-400 flex items-center justify-center mb-5">
              <Eye className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-800 mb-3">Our Vision</h3>
            <p className="text-neutral-500 leading-relaxed">
              To be the world’s most trusted feminine care brand — recognized
              for innovation, sustainability, and an unwavering commitment to
              women’s health. We envision a future where no woman ever has to
              compromise on comfort, safety, or dignity.
            </p>
          </div>
        </div>

        {/* Brand Values */}
        <div className="mt-20">
          <h3 className="text-center text-2xl lg:text-3xl font-bold text-neutral-800 mb-10 reveal">
            Our Brand Values
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="reveal group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-primary-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                  <value.icon className="w-6 h-6 text-primary-500" />
                </div>
                <h4 className="text-lg font-semibold text-neutral-800 mb-2">{value.title}</h4>
                <p className="text-sm text-neutral-500 leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
