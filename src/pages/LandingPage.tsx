import { forwardRef, useRef, useState } from 'react';
import {
  ArrowRight,
  Lock,
  CheckCircle2,
  Sparkles,
  Users,
  PlayCircle,
  FileText,
  Bot,
  ChevronDown,
} from 'lucide-react';
import { funnelConfig } from '../config/funnel.config';
import ProductMockup from '../components/ProductMockup';
import IntroVideo from '../components/IntroVideo';
import FounderSection from '../components/FounderSection';
import AnimatedCounter from '../components/AnimatedCounter';
import AvatarCluster from '../components/AvatarCluster';
import TestimonialsPreview from '../components/TestimonialsPreview';
import StickyCta from '../components/StickyCta';
import Footer from '../components/Footer';
import LegalModal from '../components/LegalModal';

type Props = {
  onSubmit: (data: { firstName: string; email: string }) => void;
  submitting?: boolean;
};

const LandingPage = forwardRef<HTMLElement, Props>(function LandingPage({ onSubmit, submitting = false }, ref) {
  const cfg = funnelConfig.landing;
  const formRef = useRef<HTMLDivElement | null>(null);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [legal, setLegal] = useState<null | 'terms' | 'privacy' | 'earnings'>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => formRef.current?.querySelector('input')?.focus(), 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!firstName.trim()) return setError('Please enter your first name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid email address.');
    onSubmit({ firstName: firstName.trim(), email: email.trim() });
  };

  return (
    <main ref={ref} className="relative min-h-screen overflow-hidden bg-navy-950 bg-grain">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[40vh] w-[40vh] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      {/* Top trust bar — NOT a navigation menu. A single trust strip. */}
      <div className="border-b border-white/5 bg-navy-950/80 backdrop-blur">
        <div className="container-funnel flex items-center justify-between py-2.5 text-[11px] text-white/55">
          <span className="flex items-center gap-1.5 font-semibold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            Digital Income Blueprint
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <Users className="h-3.5 w-3.5 text-gold-400" />
            <AnimatedCounter target={funnelConfig.brand.communityMembers} /> members worldwide
          </span>
        </div>
      </div>

      {/* HERO — form visible above the fold on mobile */}
      <section className="relative pt-8 sm:pt-12 lg:pt-16">
        <div className="container-funnel grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left: copy + form */}
          <div className="animate-fadeUp">
            <p className="chip mb-5 max-w-xl text-balance leading-relaxed">
              {cfg.attentionLine}
            </p>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-white text-balance sm:text-5xl lg:text-6xl">
              {cfg.headline.split('Flexible').map((part, i) =>
                i === 0 ? (
                  <span key={i}>{part}</span>
                ) : (
                  <span key={i}>
                    <span className="text-gradient-gold">Flexible</span>
                    {part}
                  </span>
                ),
              )}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {cfg.supporting}
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
              {cfg.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold-400" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-4">
              <AvatarCluster />
              <div className="text-sm">
                <p className="font-bold text-white">
                  <AnimatedCounter target={funnelConfig.brand.communityMembers} />+ members
                </p>
                <p className="text-white/55">already inside the community</p>
              </div>
            </div>

            {/* Lead form */}
            <div
              ref={formRef}
              className="mt-8 rounded-3xl border border-gold-500/30 bg-gradient-to-b from-navy-800/95 to-navy-950/95 p-5 shadow-deep sm:p-7"
            >
              <div className="mb-4 flex items-center gap-2 text-gold-300">
                <PlayCircle className="h-5 w-5" />
                <p className="text-sm font-bold uppercase tracking-wider">Free: Blueprint PDF + Video</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="firstName" className="field-label">
                    First name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Your first name"
                    className="field-input"
                    disabled={submitting}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="field-input"
                    disabled={submitting}
                  />
                </div>

                {error && (
                  <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold-lg w-full animate-pulseGlow"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-950/40 border-t-navy-950" />
                      Sending…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      {cfg.submitLabel}
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  )}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-white/50">
                  <Lock className="h-3.5 w-3.5" />
                  {cfg.privacyLine}
                </p>
              </form>
            </div>

            <p className="mt-6 max-w-md text-xs leading-relaxed text-white/40">
              {funnelConfig.disclaimers.short}
            </p>
          </div>

          {/* Right: product mockup */}
          <div className="relative hidden lg:block">
            <ProductMockup className="mt-8" />
          </div>
        </div>

        {/* Official introduction video — prominent, responsive, beneath the hero */}
        <div className="mt-14 sm:mt-16">
          <IntroVideo
            videoUrl={cfg.introVideoUrl}
            title={cfg.introVideoTitle}
            watchLabel={cfg.introWatchLabel}
          />
        </div>

        {/* Mobile product mockup (below the video so form stays above the fold) */}
        <div className="container-funnel mt-10 lg:hidden">
          <ProductMockup />
        </div>
      </section>

      {/* Offer preview chips */}
      <section className="container-funnel mt-16 sm:mt-20">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.offerPreview.map((o) => (
            <div
              key={o}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-navy-900/60 p-4 backdrop-blur"
            >
              <div className="rounded-lg bg-gold-500/15 p-2 text-gold-300">
                {o.includes('PDF') ? (
                  <FileText className="h-5 w-5" />
                ) : o.includes('video') ? (
                  <PlayCircle className="h-5 w-5" />
                ) : o.includes('AI') ? (
                  <Bot className="h-5 w-5" />
                ) : (
                  <Sparkles className="h-5 w-5" />
                )}
              </div>
              <span className="text-sm font-semibold text-white/85">{o}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Scroll cue */}
      <div className="mt-14 flex justify-center text-white/30">
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </div>

      {/* Meet the Founder — directly before the Customer Testimonials */}
      <FounderSection
        photoUrl={funnelConfig.founder.photoUrl}
        name={funnelConfig.founder.name}
        role={funnelConfig.founder.role}
        location={funnelConfig.founder.location}
        headline={funnelConfig.founder.headline}
        body={funnelConfig.founder.body}
        signature={funnelConfig.founder.signature}
      />

      {/* Success-story preview */}
      <TestimonialsPreview />

      {/* Final CTA band */}
      <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-20">
        <div className="absolute inset-0 -z-10 bg-radial-gold opacity-60" />
        <div className="container-funnel text-center">
          <p className="eyebrow">Your free blueprint is one click away</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl">
            Stop scrolling. Start building a flexible digital income this week.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/65">
            Enter your first name and email to get the free Blueprint PDF and the intro video — instantly.
          </p>
          <button type="button" onClick={scrollToForm} className="btn-gold-lg mt-8 animate-pulseGlow">
            YES, SEND ME THE BLUEPRINT NOW
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className="mt-4 text-xs text-white/45">{cfg.privacyLine}</p>
        </div>
      </section>

      <Footer onLegalClick={(href) => setLegal(href.replace('#', '') as typeof legal)} />

      <StickyCta label={cfg.stickyCtaLabel} onClick={scrollToForm} />

      <LegalModal open={legal !== null} type={legal ?? 'terms'} onClose={() => setLegal(null)} />
    </main>
  );
});

export default LandingPage;
