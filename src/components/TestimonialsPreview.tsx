import { Star } from 'lucide-react';
import { getAllStories, avatarUrl, portraitUrl } from '../lib/testimonials';
import AnimatedCounter from './AnimatedCounter';
import { funnelConfig } from '../config/funnel.config';

/**
 * Success-story preview section.
 * Used on Stage 1 with realistic portrait photographs and short review
 * excerpts — all sourced from the editable config.
 */
export default function TestimonialsPreview({ compact = false }: { compact?: boolean }) {
  const stories = getAllStories();
  const visible = compact ? stories.slice(0, 4) : stories;

  return (
    <section className="relative overflow-hidden bg-cream-50 py-16 text-navy-900 sm:py-20">
      <div className="container-funnel">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold-600">Real members, real momentum</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
            Join{' '}
            <AnimatedCounter
              target={funnelConfig.brand.communityMembers}
              className="text-gradient-gold"
            />{' '}
            members already inside
          </h2>
          <p className="mt-4 text-base text-navy-800/70">
            Working parents, employees, students and beginners building flexible digital income
            around their real lives.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((s, i) => (
            <article
              key={i}
              className="group flex flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-navy-800 to-navy-950">
                <img
                  src={portraitUrl(s.avatar)}
                  alt={`${s.name} — ${s.role}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_15%] transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                {/* Subtle gold corner accent */}
                <div className="absolute right-0 top-0 h-16 w-16 bg-gradient-to-bl from-gold-500/30 to-transparent" />
                {s.result && (
                  <span className="absolute left-3 top-3 rounded-full bg-gold-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-navy-950 shadow">
                    {s.result}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center gap-1 text-gold-500">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-3.5 w-3.5 fill-gold-500" />
                  ))}
                </div>
                <p className="text-sm font-medium leading-snug text-navy-800">“{s.quote}”</p>
                <div className="mt-3 flex items-center gap-3 border-t border-navy-900/5 pt-3">
                  <img
                    src={avatarUrl(s.avatar)}
                    alt={s.name}
                    loading="lazy"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-navy-900">{s.name}</p>
                    <p className="text-[11px] text-navy-800/60">{s.role}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-xs text-navy-800/50">
          Testimonials are illustrative and not a guarantee of income. Individual results vary.
        </p>
      </div>
    </section>
  );
}
