import { Cpu, Globe2, Briefcase, GraduationCap, MapPin, BadgeCheck } from 'lucide-react';

/**
 * Premium "Meet the Founder" section.
 *
 * Founder photo: drop your high-resolution image at
 *   public/founder-photo.jpg
 * It will render automatically. Until then, a tasteful monogram fallback
 * keeps the section looking intentional. You can also point
 * `funnelConfig.founder.photoUrl` at any absolute URL.
 */
type Props = {
  photoUrl: string;
  name: string;
  role: string;
  location: string;
  headline: string;
  body: readonly string[];
  signature: string;
};

const PILLARS = [
  { icon: GraduationCap, label: 'Digital Skills' },
  { icon: Cpu, label: 'AI' },
  { icon: Briefcase, label: 'Online Business' },
  { icon: Globe2, label: 'Global Community' },
];

export default function FounderSection({ photoUrl, name, role, location, headline, body, signature }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 py-20 sm:py-28">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-gold-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      <div className="container-funnel">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow">Meet the Founder</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl">
            The person behind Digital Wealth Vault
          </h2>
          <div className="gold-divider mt-5" />
        </div>

        {/* Premium white card with navy + gold accents */}
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-gold-500/20 bg-white shadow-deep">
          {/* Thin gold top accent */}
          <div className="h-1.5 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

          <div className="grid items-stretch gap-0 md:grid-cols-[0.9fr_1.1fr]">
            {/* Photo column */}
            <div className="relative min-h-[360px] overflow-hidden bg-navy-900 md:min-h-full">
              {/* Fallback monogram (shown if photo fails to load) */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950">
                <span className="font-display text-[8rem] font-extrabold text-gold-500/20">{name.charAt(0)}</span>
              </div>

              <img
                src={photoUrl}
                alt={`${name} — ${role}`}
                className="relative z-10 h-full w-full object-cover object-[center_20%]"
                loading="lazy"
                onError={(e) => {
                  // Hide the broken image so the monogram fallback shows.
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />

              {/* Founder badge */}
              <div className="absolute left-5 top-5 z-20 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-navy-950 shadow-gold">
                <BadgeCheck className="h-4 w-4" />
                Founder
              </div>

              {/* Location chip */}
              <div className="absolute bottom-5 left-5 z-20 flex items-center gap-2 rounded-full bg-navy-950/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
                <MapPin className="h-4 w-4 text-gold-400" />
                {location}
              </div>
            </div>

            {/* Content column */}
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="font-display text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
                {headline}
              </p>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-gold-600">{role}</p>

              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-navy-800/85">
                {body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Pillar icons */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {PILLARS.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.label}
                      className="flex flex-col items-center gap-2 rounded-2xl border border-navy-900/10 bg-cream-50 px-3 py-4 text-center transition hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-sm"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-navy-800 text-gold-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-navy-800">{p.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Signature */}
              <div className="mt-8 border-t border-navy-900/10 pt-6">
                <p
                  className="font-display text-3xl italic text-navy-900"
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                >
                  {signature}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-navy-800/50">
                  {role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
