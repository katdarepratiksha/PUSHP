import { MapPin } from 'lucide-react';
import { COMPANY } from '@/data/siteData';

export default function MapSection() {
  return (
    <section className="pb-20 lg:pb-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal rounded-3xl overflow-hidden shadow-xl shadow-primary-100/40 border border-primary-100/50">
          <div className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-50 to-lavender-50">
            <MapPin className="w-5 h-5 text-primary-500" />
            <span className="text-sm font-semibold text-neutral-700">Find us here</span>
            <span className="text-sm text-neutral-400">— {COMPANY.address}</span>
          </div>
          <iframe
            title="PUSHP location map"
            src="https://www.google.com/maps?q=221+Rose+Avenue+New+York+NY+10001&output=embed"
            className="w-full h-[400px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
