import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle2,
  User,
  AtSign,
} from 'lucide-react';
import { COMPANY } from '@/data/siteData';

const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(COMPANY.whatsappMessage)}`;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-4">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 text-balance">
            We’d Love to <span className="gradient-text">Hear From You</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
            Have a question, feedback, or just want to say hello? Reach out —
            our team is here to help.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-8 items-start">
          {/* Form */}
          <div className="reveal p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-primary-50/50 to-lavender-50/50 border border-primary-100/50 shadow-lg shadow-primary-100/40">
            <h3 className="text-2xl font-bold text-neutral-800 mb-6">Send us a message</h3>

            {submitted && (
              <div className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 animate-scale-in">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">Thank you! Your message has been sent successfully.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border border-neutral-200 text-sm text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@email.com"
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border border-neutral-200 text-sm text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Phone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border border-neutral-200 text-sm text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-neutral-200 text-sm text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-primary-500 to-lavender-500 rounded-xl shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300 hover:scale-[1.02] transition-all duration-300"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Contact info + WhatsApp */}
          <div className="reveal space-y-5">
            {/* Info cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={COMPANY.phoneHref}
                className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-primary-200 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-3 group-hover:bg-primary-100 transition-colors">
                  <Phone className="w-6 h-6 text-primary-500" />
                </div>
                <div className="text-xs text-neutral-400 mb-0.5">Phone</div>
                <div className="text-sm font-semibold text-neutral-800">{COMPANY.phone}</div>
              </a>

              <a
                href={`mailto:${COMPANY.email}`}
                className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-primary-200 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-lavender-50 flex items-center justify-center mb-3 group-hover:bg-lavender-100 transition-colors">
                  <Mail className="w-6 h-6 text-lavender-500" />
                </div>
                <div className="text-xs text-neutral-400 mb-0.5">Email</div>
                <div className="text-sm font-semibold text-neutral-800">{COMPANY.email}</div>
              </a>
            </div>

            {/* Address */}
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 mb-0.5">Business Address</div>
                  <div className="text-sm font-semibold text-neutral-800 leading-relaxed">
                    {COMPANY.address}
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 hover:shadow-lg hover:shadow-green-100 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-base font-bold text-neutral-800">Chat on WhatsApp</div>
                <div className="text-sm text-neutral-500">Quick replies, Mon–Sat, 9am–6pm</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
