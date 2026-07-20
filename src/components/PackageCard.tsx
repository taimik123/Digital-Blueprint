import { Check, Crown, BadgeCheck, ShieldCheck, Sparkles } from 'lucide-react';
import type { Package } from '../config/funnel.config';

const ACCENTS: Record<string, { ring: string; badge: string; glow: string; icon: typeof Crown }> = {
  slate: {
    ring: 'border-white/10',
    badge: 'bg-white/10 text-white/80',
    glow: '',
    icon: ShieldCheck,
  },
  gold: {
    ring: 'border-gold-500/50',
    badge: 'bg-gold-500 text-navy-950',
    glow: 'shadow-gold',
    icon: Sparkles,
  },
  emerald: {
    ring: 'border-emerald-400/40',
    badge: 'bg-emerald-400 text-navy-950',
    glow: 'shadow-[0_10px_40px_-10px_rgba(52,211,153,0.4)]',
    icon: BadgeCheck,
  },
  navy: {
    ring: 'border-gold-400/60',
    badge: 'bg-gradient-to-r from-gold-400 to-gold-600 text-navy-950',
    glow: 'shadow-glow',
    icon: Crown,
  },
};

type Props = {
  pkg: Package;
  onSelect: (pkg: Package) => void;
  featured?: boolean;
};

export default function PackageCard({ pkg, onSelect, featured = false }: Props) {
  const a = ACCENTS[pkg.color] ?? ACCENTS.slate;
  const Icon = a.icon;

  return (
    <div
      className={`relative flex h-full flex-col rounded-3xl border ${a.ring} bg-gradient-to-b from-navy-800/90 to-navy-950/90 p-6 backdrop-blur transition duration-300 hover:-translate-y-1.5 ${a.glow} ${
        featured ? 'lg:scale-[1.04] lg:shadow-glow' : ''
      }`}
    >
      {pkg.badge && (
        <span
          className={`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow ${a.badge}`}
        >
          {pkg.badge}
        </span>
      )}

      <div className="flex items-center gap-2">
        <div className={`rounded-lg p-2 ${a.badge.includes('gold') ? 'text-navy-950' : 'text-white'}`} style={{ background: 'rgba(255,255,255,0.06)' }}>
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-xl font-extrabold text-white">{pkg.name}</h3>
      </div>

      <p className="mt-1 text-sm text-white/60">{pkg.tagline}</p>

      <div className="mt-4 flex items-end gap-1">
        <span className="font-display text-4xl font-extrabold text-gradient-gold">{pkg.priceLabel}</span>
      </div>

      <ul className="mt-5 flex-1 space-y-2.5">
        {pkg.features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-white/80">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-white/55">
        {pkg.licence}
      </div>

      <button
        type="button"
        onClick={() => onSelect(pkg)}
        className={`mt-5 w-full rounded-2xl px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide transition active:translate-y-0.5 ${
          featured
            ? 'bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950 shadow-gold hover:from-gold-300 hover:to-gold-500'
            : 'border border-gold-500/40 bg-white/5 text-gold-300 hover:bg-gold-500/10'
        }`}
      >
        Choose {pkg.name.replace(' Blueprint', '')}
      </button>
    </div>
  );
}
