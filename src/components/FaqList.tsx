import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { funnelConfig } from '../config/funnel.config';

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = funnelConfig.faqs;

  return (
    <div className="mx-auto max-w-3xl divide-y divide-white/10 rounded-3xl border border-white/10 bg-navy-900/60 backdrop-blur">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-white/5 sm:px-6"
              aria-expanded={isOpen}
            >
              <span className="text-base font-bold text-white sm:text-lg">{f.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-gold-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-white/70 sm:px-6 sm:text-base">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
