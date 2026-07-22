import { useState } from 'react';
import {
  Check,
  Crown,
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { Package } from '../config/funnel.config';

const ACCENTS: Record<
  string,
  {
    ring: string;
    badge: string;
    glow: string;
    icon: typeof Crown;
  }
> = {
  slate: {
    ring: 'border-white/10',
    badge: 'bg-white/10 text-white',
    glow: '',
    icon: ShieldCheck,
  },

  gold: {
    ring: 'border-gold-500/70',
    badge:
      'bg-gradient-to-r from-gold-400 to-gold-600 text-navy-950',
    glow: 'shadow-glow',
    icon: Sparkles,
  },

  emerald: {
    ring: 'border-emerald-400/40',
    badge: 'bg-emerald-400 text-navy-950',
    glow:
      'shadow-[0_20px_60px_-20px_rgba(52,211,153,0.45)]',
    icon: BadgeCheck,
  },

  navy: {
    ring: 'border-gold-400/70',
    badge:
      'bg-gradient-to-r from-gold-300 to-gold-600 text-navy-950',
    glow: 'shadow-glow',
    icon: Crown,
  },
};

const LICENCE_NAMES: Record<string, string> = {
  starter: 'Personal Business Licence',
  creator: 'Commercial Business Licence',
  business: 'Business Reseller Licence',
  premium: 'Premium Business & Reseller Licence',
};

type Props = {
  pkg: Package;
  onSelect: (pkg: Package) => void;
  featured?: boolean;
};

export default function PackageCard({
  pkg,
  onSelect,
  featured = false,
}: Props) {
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const accent = ACCENTS[pkg.color] ?? ACCENTS.slate;
  const Icon = accent.icon;

  const visibleFeatures = showAllFeatures
    ? pkg.features
    : pkg.features.slice(0, 6);

  const hiddenFeatureCount = Math.max(
    pkg.features.length - 6,
    0
  );

  const licenceName =
    LICENCE_NAMES[pkg.id] ?? 'Business Licence Included';

  return (
    <div
      className={`relative flex h-full flex-col overflow-visible rounded-3xl border ${
        accent.ring
      } bg-gradient-to-b from-navy-800 via-navy-900 to-navy-950 p-5 transition-all duration-300 hover:-translate-y-1.5 ${
        accent.glow
      } ${featured ? 'lg:scale-[1.03]' : ''}`}
    >
      {pkg.badge && (
        <div
          className={`absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] shadow-lg ${accent.badge}`}
        >
          {pkg.badge}
        </div>
      )}

      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
          <Icon className="h-5 w-5 text-gold-400" />
        </div>

        <div>
          <h3 className="font-display text-xl font-black leading-tight text-white">
            {pkg.name}
          </h3>

          <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-white/60">
            {pkg.tagline}
          </p>
        </div>
      </div>

      <div className="mt-4 border-y border-white/10 py-4">
        <p className="text-center font-display text-4xl font-black text-gradient-gold">
          {pkg.priceLabel}
        </p>

        <p className="mt-1 text-center text-[11px] font-medium uppercase tracking-wider text-white/40">
          One-time payment
        </p>
      </div>

      <ul className="mt-5 flex-1 space-y-2.5">
        {visibleFeatures.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5"
          >
            <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold-500/15">
              <Check className="h-3 w-3 text-gold-400" />
            </div>

            <span className="text-xs leading-relaxed text-white/80">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {hiddenFeatureCount > 0 && (
        <button
          type="button"
          onClick={() =>
            setShowAllFeatures((current) => !current)
          }
          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-bold text-gold-300 transition hover:border-gold-500/30 hover:bg-gold-500/5"
        >
          {showAllFeatures ? (
            <>
              Show fewer details
              <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              View everything included
              <span className="text-white/45">
                +{hiddenFeatureCount}
              </span>
              <ChevronDown className="h-4 w-4" />
            </>
          )}
        </button>
      )}

      <div className="mt-4 rounded-xl border border-gold-500/20 bg-gold-500/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <BadgeCheck className="h-4 w-4 shrink-0 text-gold-400" />

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/40">
              Licence included
            </p>

            <p className="mt-0.5 text-xs font-bold text-white">
              {licenceName}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(pkg)}
        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all duration-300 ${
          featured
            ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-navy-950 shadow-gold hover:scale-[1.02]'
            : 'border border-gold-500/40 bg-white/5 text-gold-300 hover:bg-gold-500/10'
        }`}
      >
        Choose Package
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}