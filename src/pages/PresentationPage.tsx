import { useEffect, useRef } from 'react';
import {
  Download,
  PlayCircle,
  Package,
  Sparkles,
  Workflow,
  Users,
  BadgeCheck,
  CheckCircle2,
  ArrowRight,
  Bot,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { funnelConfig, type Package as Pkg } from '../config/funnel.config';
import { getAllStories, avatarUrl } from '../lib/testimonials';
import PackageCard from '../components/PackageCard';
import FaqList from '../components/FaqList';
import AnimatedCounter from '../components/AnimatedCounter';
import Footer from '../components/Footer';
import LegalModal from '../components/LegalModal';
import { useState } from 'react';

type Props = {
  lead: { firstName: string; email: string } | null;
  onSelectPackage: (pkg: Pkg) => void;
};

const ICONS = { Package, Sparkles, Workflow, PlayCircle, Users, BadgeCheck };

export default function PresentationPage({ lead, onSelectPackage }: Props) {
  const cfg = funnelConfig.presentation;
  const videoRef = useRef<HTMLDivElement | null>(null);
  const packagesRef = useRef<HTMLDivElement | null>(null);
  const [legal, setLegal] = useState<null | 'terms' | 'privacy' | 'earnings'>(null);

  useEffect(() => {
    videoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const scrollToPackages = () =>
    packagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <main className="relative min-h-screen bg-navy-950 bg-grain">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[50vh] w-[50vh] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[120px]" />
      </div>

      {/* Welcome + video */}
      <section className="pt-10 sm:pt-14">
        <div className="container-funnel">
          <p className="eyebrow text-center">Stage 2 — Your blueprint</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-center font-display text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-5xl">
            {cfg.welcomeHeading}
            {lead?.firstName ? <span className="text-gradient-gold">, {lead.firstName}</span> : null}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center text-white/65">
            Watch the short presentation below to see exactly how the system works — then download your PDF.
          </p>

          {/* Video */}
          <div ref={videoRef} className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-gold-500/30 bg-navy-900 shadow-deep">
            <div className="relative aspect-video w-full">
              <iframe
                title="Digital Income Blueprint presentation"
                src={cfg.videoEmbedUrl}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="mx-auto mt-6 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-navy-900/60 p-5 backdrop-blur sm:flex-row">
            <div className="flex items-center gap-3 text-left">
              <div className="rounded-xl bg-gold-500/15 p-3 text-gold-300">
                <Download className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Your Blueprint PDF is ready</p>
                <p className="text-xs text-white/55">The full step-by-step guide — download and keep.</p>
              </div>
            </div>
            <a
              href={cfg.pdfUrl}
              download
              className="btn-gold w-full sm:w-auto"
              onClick={(e) => {
                // Placeholder: replace with real PDF URL.
                if (cfg.pdfUrl.startsWith('#')) e.preventDefault();
                alert('PDF download link is a placeholder. Add your real PDF URL in funnel.config.ts → presentation.pdfUrl.');
              }}
            >
              <Download className="h-5 w-5" />
              {cfg.downloadLabel}
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-funnel mt-20 sm:mt-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 section-title">A simple 4-step system you can run from your phone</h2>
          <div className="gold-divider mt-5" />
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.howItWorks.map((s, i) => (
            <div
              key={s.step}
              className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-navy-800/80 to-navy-950/80 p-6 transition hover:-translate-y-1.5"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="font-display text-5xl font-extrabold text-gold-500/20">{s.step}</span>
              <h3 className="mt-2 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What's included */}
      <section className="container-funnel mt-20 sm:mt-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What's included</p>
          <h2 className="mt-3 section-title">Everything you get inside the Blueprint</h2>
          <div className="gold-divider mt-5" />
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cfg.whatsIncluded.map((w) => {
            const Icon = ICONS[w.icon as keyof typeof ICONS] ?? Sparkles;
            return (
              <div
                key={w.title}
                className="group rounded-3xl border border-white/10 bg-navy-900/60 p-6 backdrop-blur transition hover:border-gold-500/40 hover:bg-navy-900/90"
              >
                <div className="mb-4 inline-flex rounded-xl bg-gold-500/15 p-3 text-gold-300 transition group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{w.title}</h3>
                <p className="mt-1.5 text-sm text-white/65">{w.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Digital product examples */}
      <section className="container-funnel mt-20 sm:mt-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Digital product examples</p>
          <h2 className="mt-3 section-title">Ready-to-sell products you can launch today</h2>
          <p className="mt-4 text-white/65">
            A sample from the library — each comes with cover artwork, sales copy, and delivery automation.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.productExamples.map((p, i) => (
            <ProductCover key={p.title} title={p.title} price={p.price} cover={p.cover} index={i} />
          ))}
        </div>
      </section>

      {/* AI tools band */}
      <section className="mt-20 sm:mt-28">
        <div className="container-funnel">
          <div className="relative overflow-hidden rounded-3xl border border-gold-500/20 bg-gradient-to-br from-navy-800 to-navy-950 p-8 sm:p-12">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold-500/10 blur-3xl" />
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="eyebrow">Artificial intelligence tools</p>
                <h2 className="mt-3 section-title">Let AI write your posts, emails, and product ideas</h2>
                <p className="mt-4 text-white/70">
                  The included AI prompt library turns hours of work into minutes — content, ad copy, email
                  sequences, product ideas, and more. No prompt-engineering experience needed.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-white/80">
                  {['200+ done-for-you prompts', 'Beginner-friendly video walkthroughs', 'Works with free AI tools'].map((t) => (
                    <li key={t} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-400" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-navy-950/70 p-5">
                <div className="flex items-center gap-2 text-gold-300">
                  <Bot className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">AI prompt preview</span>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-black/40 p-4 text-[12px] leading-relaxed text-emerald-300">
{`You are an expert digital marketer.
Write 5 Instagram hooks for a digital
product about ${cfg.productExamples[0]?.title ?? 'AI prompts'}.
Tone: warm, beginner-friendly.
End each with a clear call to action.`}
                </pre>
                <p className="mt-3 text-[11px] text-white/45">One of 200+ prompts included in the vault.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community + member stories */}
      <section className="container-funnel mt-20 sm:mt-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The community</p>
          <h2 className="mt-3 section-title">
            <AnimatedCounter target={funnelConfig.brand.communityMembers} className="text-gradient-gold" />{' '}
            members learning and sharing daily
          </h2>
          <p className="mt-4 text-white/65">
            You are not doing this alone. Get feedback, wins, and answers from real members worldwide.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {getAllStories().slice(0, 6).map((s, i) => (
            <article
              key={i}
              className="flex flex-col rounded-3xl border border-white/10 bg-navy-900/60 p-6 backdrop-blur transition hover:-translate-y-1.5 hover:border-gold-500/30"
            >
              <div className="mb-3 flex items-center gap-1 text-gold-400">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-3.5 w-3.5 fill-gold-400" />
                ))}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-white/80">“{s.quote}”</p>
              <div className="mt-4 flex items-center gap-3 border-t border-white/5 pt-4">
                <img src={avatarUrl(s.avatar)} alt={s.name} loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-bold text-white">{s.name}</p>
                  <p className="text-[11px] text-white/55">{s.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section ref={packagesRef} className="container-funnel mt-24 scroll-mt-8 sm:mt-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Choose your blueprint</p>
          <h2 className="mt-3 section-title">Four packages — pick the licence that fits your goals</h2>
          <p className="mt-4 text-white/65">
            Each package includes a different level of products, training, and licence rights. Business and
            Premium include reseller rights for eligible packages.
          </p>
          <div className="gold-divider mt-5" />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {funnelConfig.packages.map((p) => (
            <PackageCard
              key={p.id}
              pkg={p}
              onSelect={onSelectPackage}
              featured={p.id === 'creator'}
            />
          ))}
        </div>

        {/* Commercial / reseller rights callout */}
        <div className="mt-10 rounded-3xl border border-gold-500/30 bg-gradient-to-r from-navy-800 to-navy-950 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-gold-500/15 p-3 text-gold-300">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Commercial & reseller rights — explained</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70">
                <strong className="text-gold-300">Creator</strong> includes a commercial licence — create and sell your own
                products built from the library. <strong className="text-gold-300">Business</strong> and{' '}
                <strong className="text-gold-300">Premium</strong> include reseller rights: qualifying members may sell
                eligible licensed packages at the approved retail price and retain revenue from direct sales they
                personally complete, according to the licence terms. You are responsible for your own sales activity
                and any applicable taxes.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <button type="button" onClick={scrollToPackages} className="btn-gold-lg">
            Choose your package
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-funnel mt-24 sm:mt-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Frequently asked questions</p>
          <h2 className="mt-3 section-title">Everything you want to know</h2>
        </div>
        <div className="mt-10">
          <FaqList />
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-funnel mt-24 sm:mt-32">
        <div className="relative overflow-hidden rounded-3xl border border-gold-500/30 bg-gradient-to-br from-navy-800 to-navy-950 p-10 text-center sm:p-14">
          <div className="absolute inset-0 -z-10 bg-radial-gold opacity-60" />
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl">
            Ready to turn your phone into a flexible digital business?
          </h2>
          <button type="button" onClick={scrollToPackages} className="btn-gold-lg mt-8 animate-pulseGlow">
            See the packages
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      <div className="mt-20">
        <Footer onLegalClick={(href) => setLegal(href.replace('#', '') as typeof legal)} />
      </div>

      <LegalModal open={legal !== null} type={legal ?? 'terms'} onClose={() => setLegal(null)} />
    </main>
  );
}

/** Stylised digital product cover — pure CSS, no external images. */
function ProductCover({ title, price, cover, index }: { title: string; price: string; cover: string; index: number }) {
  const palettes: Record<string, string> = {
    'prompt-vault': 'from-emerald-900 to-emerald-700',
    'content-kit': 'from-rose-900 to-rose-700',
    'planner-bundle': 'from-sky-900 to-sky-700',
    'email-pack': 'from-amber-900 to-amber-700',
  };
  const grad = palettes[cover] ?? 'from-navy-800 to-navy-950';
  return (
    <article
      className="group rounded-3xl border border-white/10 bg-navy-900/60 p-4 backdrop-blur transition hover:-translate-y-1.5 hover:border-gold-500/40"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className={`relative aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br ${grad} p-5`}>
        <div className="absolute inset-0 bg-grain opacity-40" />
        <div className="relative flex h-full flex-col justify-between">
          <div>
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              Digital product
            </span>
            <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white">{title}</h3>
          </div>
          <div className="flex items-center justify-between">
            <Package className="h-6 w-6 text-white/70" />
            <span className="rounded-lg bg-black/30 px-2.5 py-1 text-xs font-bold text-white">{price}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
