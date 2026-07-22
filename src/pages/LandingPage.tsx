import {
  forwardRef,
  useRef,
  useState,
} from 'react';
import {
  ArrowRight,
  Lock,
  CheckCircle2,
  Sparkles,
  Users,
  FileText,
  Bot,
  ChevronDown,
  Workflow,
  LibraryBig,
  LayoutTemplate,
  GraduationCap,
  RefreshCw,
} from 'lucide-react';
import { funnelConfig } from '../config/funnel.config';
import ProductMockup from '../components/ProductMockup';
import FounderSection from '../components/FounderSection';
import AnimatedCounter from '../components/AnimatedCounter';
import AvatarCluster from '../components/AvatarCluster';
import TestimonialsPreview from '../components/TestimonialsPreview';
import StickyCta from '../components/StickyCta';
import Footer from '../components/Footer';
import LegalModal from '../components/LegalModal';

type Props = {
  onSubmit: (data: {
    firstName: string;
    email: string;
  }) => void;
  submitting?: boolean;
};

const LandingPage = forwardRef<HTMLElement, Props>(
  function LandingPage(
    {
      onSubmit,
      submitting = false,
    },
    ref
  ) {
    const cfg = funnelConfig.landing;

    const formRef =
      useRef<HTMLDivElement | null>(null);

    const [firstName, setFirstName] =
      useState('');

    const [email, setEmail] =
      useState('');

    const [error, setError] =
      useState('');

    const [legal, setLegal] = useState<
      null | 'terms' | 'privacy' | 'earnings'
    >(null);

    const scrollToForm = () => {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });

      window.setTimeout(() => {
        formRef.current
          ?.querySelector<HTMLInputElement>('input')
          ?.focus();
      }, 400);
    };

    const handleSubmit = (
      event: React.FormEvent
    ) => {
      event.preventDefault();
      setError('');

      if (!firstName.trim()) {
        setError(
          'Please enter your first name.'
        );
        return;
      }

      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          email
        )
      ) {
        setError(
          'Please enter a valid email address.'
        );
        return;
      }

      onSubmit({
        firstName: firstName.trim(),
        email: email.trim(),
      });
    };

    return (
      <main
        ref={ref}
        className="relative min-h-screen overflow-hidden bg-navy-950 bg-grain"
      >
        {/* Premium animated background */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="premium-orb premium-orb-one" />
          <div className="premium-orb premium-orb-two" />
          <div className="premium-orb premium-orb-three" />
          <div className="premium-grid-overlay absolute inset-0" />
          <div className="premium-vignette absolute inset-0" />
        </div>

        {/* Trust bar */}
        <div className="border-b border-white/5 bg-navy-950/80 backdrop-blur">
          <div className="container-funnel flex items-center justify-between py-2.5 text-[11px] text-white/55">
            <span className="flex items-center gap-1.5 font-semibold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              Digital Wealth Vault
            </span>

            <span className="hidden items-center gap-2 sm:flex">
              <Users className="h-3.5 w-3.5 text-gold-400" />

              <AnimatedCounter
                target={
                  funnelConfig.brand
                    .communityMembers
                }
              />

              members worldwide
            </span>
          </div>
        </div>

        {/* Hero */}
        <section className="relative pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-16">
          <div className="container-funnel grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Left side */}
            <div className="animate-fadeUp">
              <p className="chip mb-5 max-w-xl text-balance leading-relaxed">
                {cfg.attentionLine}
              </p>

              <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-white text-balance sm:text-5xl lg:text-6xl">
                {cfg.headline
                  .split('Flexible')
                  .map((part, index) =>
                    index === 0 ? (
                      <span key={index}>
                        {part}
                      </span>
                    ) : (
                      <span key={index}>
                        <span className="text-gradient-gold">
                          Flexible
                        </span>

                        {part}
                      </span>
                    )
                  )}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {cfg.supporting}
              </p>

              <ul className="mt-6 space-y-3 text-sm text-white/80">
                {cfg.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/15">
                      <CheckCircle2 className="h-4 w-4 text-gold-400" />
                    </div>

                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex items-center gap-4">
                <AvatarCluster />

                <div className="text-sm">
                  <p className="font-bold text-white">
                    <AnimatedCounter
                      target={
                        funnelConfig.brand
                          .communityMembers
                      }
                    />
                    + members
                  </p>

                  <p className="text-white/55">
                    exploring digital business
                    opportunities
                  </p>
                </div>
              </div>

              {/* Lead form */}
              <div
                ref={formRef}
                className="mt-8 rounded-3xl border border-gold-500/30 bg-gradient-to-b from-navy-800/95 to-navy-950/95 p-5 shadow-deep sm:p-7"
              >
                <div className="mb-5">
                  <div className="flex items-center gap-2 text-gold-300">
                    <Sparkles className="h-5 w-5" />

                    <p className="text-sm font-bold uppercase tracking-wider">
                      Free Digital Business
                      Introduction
                    </p>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    Enter your details to access
                    the welcome presentation and
                    complimentary Digital Business
                    Roadmap.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="firstName"
                      className="field-label"
                    >
                      First name
                    </label>

                    <input
                      id="firstName"
                      type="text"
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(event) =>
                        setFirstName(
                          event.target.value
                        )
                      }
                      placeholder="Your first name"
                      className="field-input"
                      disabled={submitting}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="field-label"
                    >
                      Email address
                    </label>

                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) =>
                        setEmail(
                          event.target.value
                        )
                      }
                      placeholder="you@example.com"
                      className="field-input"
                      disabled={submitting}
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold-lg premium-button w-full animate-pulseGlow"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-950/40 border-t-navy-950" />
                        Opening your access…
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
                {
                  funnelConfig.disclaimers
                    .short
                }
              </p>
            </div>

            {/* Right side */}
            <div className="relative hidden lg:flex lg:flex-col animate-fadeUp animation-delay-200">
              <div className="premium-float">
                <ProductMockup className="mt-4" />
              </div>

              <div className="premium-card mt-10 rounded-3xl border border-gold-500/20 bg-gradient-to-b from-navy-900/90 to-navy-950/95 p-8 shadow-deep backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">
                  The smarter way to build a digital business
                </p>

                <h3 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white">
                  More Than Just Another{" "}
                  <span className="text-gradient-gold">
                    Online Course
                  </span>
                </h3>

                <p className="mt-6 text-base leading-8 text-white/70">
                  The internet is full of opportunities—but it is also
                  full of confusion. Thousands of videos, expensive
                  courses and conflicting advice often leave people
                  overwhelmed before they even begin.
                </p>

                <p className="mt-5 text-base leading-8 text-white/70">
                  <span className="font-semibold text-white">
                    Digital Wealth Vault
                  </span>{" "}
                  brings everything together into one premium
                  ecosystem—digital products, artificial intelligence,
                  automation, marketing systems, business frameworks
                  and practical implementation strategies—all designed
                  to help you build with confidence instead of guesswork.
                </p>

                <div className="my-8 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold-400" />

                    <p className="text-sm leading-7 text-white/80">
                      Learn practical digital business skills with a
                      clear and structured roadmap.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold-400" />

                    <p className="text-sm leading-7 text-white/80">
                      Discover how AI and automation can help you save
                      time and work more efficiently.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold-400" />

                    <p className="text-sm leading-7 text-white/80">
                      Build digital products and modern online business
                      systems with greater confidence.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold-400" />

                    <p className="text-sm leading-7 text-white/80">
                      Access premium resources designed for practical,
                      real-world implementation.
                    </p>
                  </div>
                </div>

                <div className="premium-card-soft mt-8 rounded-2xl border border-gold-500/20 bg-gold-500/5 p-5 text-center">
                  <p className="font-display text-xl font-bold leading-relaxed text-white">
                    One Platform.
                    <br />
                    One Business System.
                    <br />
                    <span className="text-gradient-gold">
                      Endless Opportunities.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile mockup */}
          <div className="container-funnel mt-12 lg:hidden">
            <div className="premium-float">
              <ProductMockup />
            </div>
          </div>
        </section>

        {/* Preview section */}
        <section className="container-funnel mt-8 animate-fadeUp animation-delay-300 sm:mt-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">
              What you will discover
            </p>

            <h2 className="mt-3 section-title">
              A practical introduction to the
              Digital Wealth Vault system
            </h2>

            <p className="mt-4 text-white/65">
              Discover how digital products,
              artificial intelligence, automation
              and modern marketing systems can work
              together to support a flexible online
              business.
            </p>

            <div className="gold-divider mt-5" />
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cfg.offerPreview.map(
              (item, index) => {
                const icons = [
                  FileText,
                  Sparkles,
                  Bot,
                  Workflow,
                ];

                const Icon =
                  icons[index] ?? Sparkles;

                return (
                  <div
                    key={item}
                    className="premium-card rounded-2xl border border-white/10 bg-navy-900/60 p-5 backdrop-blur"
                  >
                    <div className="inline-flex rounded-xl bg-gold-500/15 p-3 text-gold-300">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="mt-4 text-sm font-semibold leading-relaxed text-white/85">
                      {item}
                    </p>
                  </div>
                );
              }
            )}
          </div>
        </section>

        {/* Premium platform statistics */}
        <section className="container-funnel py-16 sm:py-20">
          <div className="premium-stats-shell">
            <div className="relative z-10">
              <div className="mx-auto max-w-2xl text-center">
                <p className="eyebrow">
                  Everything in one ecosystem
                </p>

                <h2 className="mt-3 section-title">
                  Built to support every stage of your digital journey
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Learn, create and grow using practical resources,
                  business systems and implementation tools designed to
                  work together.
                </p>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    value: 500,
                    suffix: '+',
                    label: 'Premium resources',
                    detail: 'Guides, tools and practical assets',
                    icon: LibraryBig,
                  },
                  {
                    value: 150,
                    suffix: '+',
                    label: 'Ready-made templates',
                    detail: 'Designed to save valuable time',
                    icon: LayoutTemplate,
                  },
                  {
                    value: 20,
                    suffix: '+',
                    label: 'Learning pathways',
                    detail: 'Clear steps for practical progress',
                    icon: GraduationCap,
                  },
                  {
                    value: 24,
                    suffix: '/7',
                    label: 'Digital access',
                    detail: 'Learn and build on your schedule',
                    icon: RefreshCw,
                  },
                ].map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <article
                      key={stat.label}
                      className="premium-stat-card"
                      style={{
                        animationDelay: `${index * 120}ms`,
                      }}
                    >
                      <div className="premium-stat-icon">
                        <Icon className="h-5 w-5" />
                      </div>

                      <p className="mt-5 font-display text-4xl font-extrabold text-white">
                        <AnimatedCounter target={stat.value} />
                        <span className="text-gradient-gold">
                          {stat.suffix}
                        </span>
                      </p>

                      <h3 className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-gold-300">
                        {stat.label}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-white/55">
                        {stat.detail}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Scroll cue */}
        <div className="mt-14 flex justify-center text-white/30">
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </div>

        {/* Founder */}
        <FounderSection
          photoUrl={
            funnelConfig.founder.photoUrl
          }
          name={funnelConfig.founder.name}
          role={funnelConfig.founder.role}
          location={
            funnelConfig.founder.location
          }
          headline={
            funnelConfig.founder.headline
          }
          body={funnelConfig.founder.body}
          signature={
            funnelConfig.founder.signature
          }
        />

        {/* Testimonials */}
        <TestimonialsPreview />

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-20 animate-fadeUp">
          <div className="absolute inset-0 -z-10 bg-radial-gold opacity-60" />

          <div className="container-funnel text-center">
            <p className="eyebrow">
              Your digital business introduction
              is ready
            </p>

            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl">
              Take the first step toward building
              a flexible digital business.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-white/65">
              Enter your first name and email to
              access the welcome presentation and
              complimentary Digital Business
              Roadmap.
            </p>

            <button
              type="button"
              onClick={scrollToForm}
              className="btn-gold-lg premium-button mt-8 animate-pulseGlow"
            >
              ACCESS THE FREE PRESENTATION
              <ArrowRight className="h-5 w-5" />
            </button>

            <p className="mt-4 text-xs text-white/45">
              {cfg.privacyLine}
            </p>
          </div>
        </section>

        <Footer
          onLegalClick={(href) =>
            setLegal(
              href.replace(
                '#',
                ''
              ) as typeof legal
            )
          }
        />

        <StickyCta
          label="Access Free Presentation"
          onClick={scrollToForm}
        />

        <LegalModal
          open={legal !== null}
          type={legal ?? 'terms'}
          onClose={() => setLegal(null)}
        />
      </main>
    );
  }
);

export default LandingPage;
