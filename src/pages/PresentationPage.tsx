import { useEffect, useRef, useState } from 'react';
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
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  funnelConfig,
  type Package as Pkg,
} from '../config/funnel.config';
import { getAllStories, avatarUrl } from '../lib/testimonials';
import PackageCard from '../components/PackageCard';
import FaqList from '../components/FaqList';
import AnimatedCounter from '../components/AnimatedCounter';
import Footer from '../components/Footer';
import LegalModal from '../components/LegalModal';

type Props = {
  lead: {
    firstName: string;
    email: string;
  } | null;
  onSelectPackage: (pkg: Pkg) => void;
};

type ResourceDetails = {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  includedIn: string[];
  cover: string;
  image?: string;
};

const ICONS = {
  Package,
  Sparkles,
  Workflow,
  PlayCircle,
  Users,
  BadgeCheck,
};

const RESOURCE_DETAILS: ResourceDetails[] = [
  {
    title: 'AI Prompt Vault',
    subtitle: 'Create better content and marketing faster',
    description:
      'A practical library of ready-to-use AI prompts for content creation, product ideas, marketing, email writing and business growth.',
    features: [
      '200+ ready-to-use AI prompts',
      'Content and social-media prompts',
      'Email and marketing prompts',
      'Digital-product and business ideas',
      'Beginner-friendly instructions',
    ],
    includedIn: ['Creator', 'Business', 'Premium'],
    cover: 'prompt-vault',
    image: '/images/ai-prompt-vault-cover.png',
  },
  {
    title: 'Faceless Content Kit',
    subtitle: 'Build a brand without appearing on camera',
    description:
      'A detailed, practical resource for creating, growing and monetising a faceless content brand using AI, Canva, social media and digital products.',
    features: [
      'Faceless brand-building roadmap',
      'Content-creation systems',
      'Scripts, hooks and caption frameworks',
      'Platform and audience-growth strategies',
      'Worksheets and implementation plans',
    ],
    includedIn: ['Creator', 'Business', 'Premium'],
    cover: 'content-kit',
  },
  {
    title: 'Digital Planner Bundle',
    subtitle: 'Plan and organise your digital business',
    description:
      'A collection of editable planners, trackers and business templates designed to organise content, products, launches and daily operations.',
    features: [
      'Content-planning templates',
      'Business and income trackers',
      'Digital-product planners',
      'Launch and marketing planners',
      'Editable layouts and worksheets',
    ],
    includedIn: ['Business', 'Premium'],
    cover: 'planner-bundle',
  },
  {
    title: 'Email Automation Pack',
    subtitle: 'Turn subscribers into customers automatically',
    description:
      'A practical collection of email sequences, templates and automation workflows for welcoming leads, promoting products and delivering purchases.',
    features: [
      'Welcome-email sequences',
      'Sales and launch emails',
      'Purchase-confirmation templates',
      'Customer follow-up messages',
      'Automation workflow guides',
    ],
    includedIn: ['Business', 'Premium'],
    cover: 'email-pack',
  },
];

export default function PresentationPage({
  lead,
  onSelectPackage,
}: Props) {
  const cfg = funnelConfig.presentation;

  const videoRef = useRef<HTMLDivElement | null>(null);
  const packagesRef = useRef<HTMLDivElement | null>(null);

  const [legal, setLegal] =
    useState<null | 'terms' | 'privacy' | 'earnings'>(null);

  const [selectedResource, setSelectedResource] =
    useState<ResourceDetails | null>(null);

  const [activeResource, setActiveResource] = useState(0);

  useEffect(() => {
    videoRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveResource((current) =>
        current === RESOURCE_DETAILS.length - 1
          ? 0
          : current + 1
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const scrollToPackages = () => {
    packagesRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const showPreviousResource = () => {
    setActiveResource((current) =>
      current === 0
        ? RESOURCE_DETAILS.length - 1
        : current - 1
    );
  };

  const showNextResource = () => {
    setActiveResource((current) =>
      current === RESOURCE_DETAILS.length - 1
        ? 0
        : current + 1
    );
  };

  return (
    <main className="relative min-h-screen bg-navy-950 bg-grain">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[50vh] w-[50vh] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[120px]" />
      </div>

      {/* Welcome and video */}
      <section className="pt-10 sm:pt-14">
        <div className="container-funnel">
          <p className="eyebrow text-center">
            Stage 2 — Your blueprint
          </p>

          <h1 className="mx-auto mt-3 max-w-3xl text-center font-display text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-5xl">
            {cfg.welcomeHeading}

            {lead?.firstName ? (
              <span className="text-gradient-gold">
                , {lead.firstName}
              </span>
            ) : null}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-center text-white/65">
            Watch the short presentation below to understand how
            Digital Wealth Vault works, then download and keep your
            free Blueprint PDF.
          </p>

          <div
            ref={videoRef}
            className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-gold-500/30 bg-navy-900 shadow-deep"
          >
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
                <p className="text-sm font-bold text-white">
                  Your Blueprint PDF is ready
                </p>

                <p className="text-xs text-white/55">
                  Download the complete introductory guide and keep
                  it for future reference.
                </p>
              </div>
            </div>

            <a
              href={cfg.pdfUrl}
              download
              className="btn-gold w-full sm:w-auto"
              onClick={(event) => {
                if (cfg.pdfUrl.startsWith('#')) {
                  event.preventDefault();

                  alert(
                    'The Blueprint download link is still a placeholder. Add the real PDF URL in funnel.config.ts.'
                  );
                }
              }}
            >
              <Download className="h-5 w-5" />
              {cfg.downloadLabel}
            </a>
          </div>
        </div>
      </section>

      {/* How the system works */}
      <section className="container-funnel mt-20 sm:mt-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">How the system works</p>

          <h2 className="mt-3 section-title">
            A simple four-step path to building your digital
            business
          </h2>

          <div className="gold-divider mt-5" />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.howItWorks.map((step, index) => (
            <div
              key={step.step}
              className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-navy-800/80 to-navy-950/80 p-6 transition hover:-translate-y-1.5"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <span className="font-display text-5xl font-extrabold text-gold-500/20">
                {step.step}
              </span>

              <h3 className="mt-2 text-lg font-bold text-white">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What is included */}
      <section className="container-funnel mt-20 sm:mt-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">
            What is inside the programme
          </p>

          <h2 className="mt-3 section-title">
            A complete system supported by practical resources
          </h2>

          <p className="mt-4 text-white/65">
            Your selected package determines which training,
            resources, templates and licence permissions you
            unlock.
          </p>

          <div className="gold-divider mt-5" />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cfg.whatsIncluded.map((item) => {
            const Icon =
              ICONS[item.icon as keyof typeof ICONS] ??
              Sparkles;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-white/10 bg-navy-900/60 p-6 backdrop-blur transition hover:border-gold-500/40 hover:bg-navy-900/90"
              >
                <div className="mb-4 inline-flex rounded-xl bg-gold-500/15 p-3 text-gold-300 transition group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Included resource library */}
      <section className="container-funnel mt-20 sm:mt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">
            Included resource library
          </p>

          <h2 className="mt-3 section-title">
            A preview of what is inside Digital Wealth Vault
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/65">
            Explore sample guides, planners and business tools
            available inside selected packages. These are resources
            within the programme, not separate purchases.
          </p>

          <div className="gold-divider mt-5" />
        </div>

        <div className="relative mt-14">
          <button
            type="button"
            onClick={showPreviousResource}
            className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-500/40 bg-navy-950 text-gold-300 shadow-deep transition hover:bg-gold-500 hover:text-navy-950 lg:flex"
            aria-label="Show previous resource"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCE_DETAILS.map((resource, index) => {
              const isActive = index === activeResource;

              return (
                <button
                  key={resource.title}
                  type="button"
                  onClick={() => {
                    setActiveResource(index);
                    setSelectedResource(resource);
                  }}
                  className={`resource-float group block w-full text-left transition-all duration-500 ${
                    isActive
                      ? 'relative z-10 -translate-y-3 scale-[1.03]'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{
                    animationDelay: `${index * 0.45}s`,
                  }}
                >
                  <ResourceCover
                    resource={resource}
                    active={isActive}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={showNextResource}
            className="absolute right-0 top-1/2 z-20 hidden h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-500/40 bg-navy-950 text-gold-300 shadow-deep transition hover:bg-gold-500 hover:text-navy-950 lg:flex"
            aria-label="Show next resource"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="mt-8 flex justify-center gap-2">
            {RESOURCE_DETAILS.map((resource, index) => (
              <button
                key={resource.title}
                type="button"
                onClick={() => setActiveResource(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeResource
                    ? 'w-8 bg-gold-400'
                    : 'w-2.5 bg-white/25 hover:bg-white/50'
                }`}
                aria-label={`Show ${resource.title}`}
              />
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-gold-500/20 bg-gold-500/5 px-6 py-4 text-center">
            <p className="text-sm font-semibold text-white">
              These resources form part of your Digital Wealth
              Vault programme.
            </p>

            <p className="mt-1 text-xs leading-relaxed text-white/55">
              Click any resource to see what it contains and which
              packages include it.
            </p>
          </div>
        </div>
      </section>

      {/* AI tools */}
      <section className="mt-20 sm:mt-28">
        <div className="container-funnel">
          <div className="relative overflow-hidden rounded-3xl border border-gold-500/20 bg-gradient-to-br from-navy-800 to-navy-950 p-8 sm:p-12">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold-500/10 blur-3xl" />

            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="eyebrow">
                  Artificial intelligence tools
                </p>

                <h2 className="mt-3 section-title">
                  Let AI support your content, marketing and
                  product ideas
                </h2>

                <p className="mt-4 text-white/70">
                  The included AI resources help you develop
                  content, email copy, product ideas and marketing
                  materials faster. No prompt-engineering
                  experience is required.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-white/80">
                  {[
                    '200+ practical AI prompts',
                    'Beginner-friendly examples and guidance',
                    'Designed to work with accessible AI tools',
                  ].map((text) => (
                    <li
                      key={text}
                      className="flex items-center gap-2.5"
                    >
                      <CheckCircle2 className="h-4 w-4 text-gold-400" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-navy-950/70 p-5">
                <div className="flex items-center gap-2 text-gold-300">
                  <Bot className="h-5 w-5" />

                  <span className="text-xs font-bold uppercase tracking-wider">
                    AI prompt preview
                  </span>
                </div>

                <pre className="mt-3 overflow-x-auto rounded-xl bg-black/40 p-4 text-[12px] leading-relaxed text-emerald-300">
{`You are an experienced digital marketer.

Write five social-media hooks for a
beginner-friendly digital product.

Audience: working parents and beginners.
Tone: encouraging, clear and practical.
End each hook with one call to action.`}
                </pre>

                <p className="mt-3 text-[11px] text-white/45">
                  One example from the AI Prompt Vault.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="container-funnel mt-20 sm:mt-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The community</p>

          <h2 className="mt-3 section-title">
            <AnimatedCounter
              target={funnelConfig.brand.communityMembers}
              className="text-gradient-gold"
            />{' '}
            members learning and sharing daily
          </h2>

          <p className="mt-4 text-white/65">
            Connect with other members, learn from shared
            experiences and receive answers while building your
            digital business.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {getAllStories()
            .slice(0, 6)
            .map((story, index) => (
              <article
                key={`${story.name}-${index}`}
                className="flex flex-col rounded-3xl border border-white/10 bg-navy-900/60 p-6 backdrop-blur transition hover:-translate-y-1.5 hover:border-gold-500/30"
              >
                <div className="mb-3 flex items-center gap-1 text-gold-400">
                  {Array.from({
                    length: 5,
                  }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-3.5 w-3.5 fill-gold-400"
                    />
                  ))}
                </div>

                <p className="flex-1 text-sm leading-relaxed text-white/80">
                  “{story.quote}”
                </p>

                <div className="mt-4 flex items-center gap-3 border-t border-white/5 pt-4">
                  <img
                    src={avatarUrl(story.avatar)}
                    alt={story.name}
                    loading="lazy"
                    className="h-10 w-10 rounded-full object-cover"
                  />

                  <div>
                    <p className="text-sm font-bold text-white">
                      {story.name}
                    </p>

                    <p className="text-[11px] text-white/55">
                      {story.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>

      {/* Packages */}
      <section
        ref={packagesRef}
        className="container-funnel mt-24 scroll-mt-8 sm:mt-32"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">
            Choose your package
          </p>

          <h2 className="mt-3 section-title">
            Choose the access level that fits your goals
          </h2>

          <p className="mt-4 text-white/65">
            Each package unlocks a different level of training,
            resources, templates and licence permissions.
          </p>

          <div className="gold-divider mt-5" />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {funnelConfig.packages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              onSelect={onSelectPackage}
              featured={pkg.id === 'creator'}
            />
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-gold-500/30 bg-gradient-to-r from-navy-800 to-navy-950 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-gold-500/15 p-3 text-gold-300">
              <ShieldCheck className="h-6 w-6" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                Commercial and reseller rights explained
              </h3>

              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70">
                Each package has its own licence permissions.
                Commercial-use rights may allow you to create,
                customise and sell your own products using selected
                resources. Direct resale rights apply only to
                eligible products specifically identified in the
                relevant licence terms.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={scrollToPackages}
            className="btn-gold-lg"
          >
            Choose your package
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-funnel mt-24 sm:mt-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">
            Frequently asked questions
          </p>

          <h2 className="mt-3 section-title">
            Everything you want to know
          </h2>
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
            Ready to start building your flexible digital
            business?
          </h2>

          <button
            type="button"
            onClick={scrollToPackages}
            className="btn-gold-lg mt-8 animate-pulseGlow"
          >
            See the packages
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      <div className="mt-20">
        <Footer
          onLegalClick={(href) =>
            setLegal(
              href.replace('#', '') as typeof legal
            )
          }
        />
      </div>

      {/* Resource information popup */}
      {selectedResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedResource(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-dialog-title"
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-gold-500/30 bg-navy-900 p-6 shadow-deep sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedResource(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Close resource details"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr]">
              <div className="mx-auto w-full max-w-sm">
                <ResourceCover
                  resource={selectedResource}
                  active
                />
              </div>

              <div>
                <p className="eyebrow">
                  Included digital resource
                </p>

                <h2
                  id="resource-dialog-title"
                  className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl"
                >
                  {selectedResource.title}
                </h2>

                <p className="mt-2 text-lg font-semibold text-gold-300">
                  {selectedResource.subtitle}
                </p>

                <p className="mt-5 leading-relaxed text-white/70">
                  {selectedResource.description}
                </p>

                <div className="mt-6">
                  <p className="text-sm font-bold uppercase tracking-wider text-white/55">
                    What is included
                  </p>

                  <ul className="mt-4 space-y-3 text-sm text-white/85">
                    {selectedResource.features.map(
                      (feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />

                          <span>{feature}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="mt-7 rounded-2xl border border-gold-500/20 bg-gold-500/10 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/55">
                    Included in
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedResource.includedIn.map(
                      (packageName) => (
                        <span
                          key={packageName}
                          className="rounded-full border border-gold-500/30 bg-navy-950/60 px-4 py-2 text-sm font-bold text-gold-300"
                        >
                          {packageName}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    className="btn-gold flex-1"
                    onClick={() => {
                      setSelectedResource(null);

                      window.setTimeout(() => {
                        scrollToPackages();
                      }, 150);
                    }}
                  >
                    View package options
                    <ArrowRight className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedResource(null)
                    }
                    className="flex-1 rounded-xl border border-white/15 px-5 py-3 font-bold text-white transition hover:bg-white/10"
                  >
                    Keep browsing
                  </button>
                </div>

                <p className="mt-4 text-center text-xs leading-relaxed text-white/45">
                  Availability and licence permissions depend on
                  the package selected.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <LegalModal
        open={legal !== null}
        type={legal ?? 'terms'}
        onClose={() => setLegal(null)}
      />
    </main>
  );
}

function ResourceCover({
  resource,
  active,
}: {
  resource: ResourceDetails;
  active: boolean;
}) {
  const palettes: Record<string, string> = {
    'prompt-vault':
      'from-blue-950 via-blue-800 to-blue-600',
    'content-kit':
      'from-rose-950 via-rose-800 to-rose-600',
    'planner-bundle':
      'from-cyan-950 via-sky-800 to-sky-600',
    'email-pack':
      'from-amber-950 via-orange-800 to-orange-600',
  };

  const gradient =
    palettes[resource.cover] ??
    'from-navy-800 to-navy-950';

  return (
    <article
      className={`relative overflow-hidden rounded-3xl border bg-navy-900/70 p-4 backdrop-blur transition-all duration-500 ${
        active
          ? 'border-gold-400/70 shadow-[0_0_35px_rgba(234,179,8,0.18)]'
          : 'border-white/10 hover:border-gold-500/40'
      }`}
    >
      <div
        className={`relative aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br ${gradient}`}
      >
        {resource.image ? (
          <img
            src={resource.image}
            alt={resource.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-grain opacity-40" />

            <div className="absolute -right-12 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

            <div className="relative flex h-full flex-col justify-between p-5">
              <div>
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Included resource
                </span>

                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-white">
                  {resource.title}
                </h3>
              </div>

              <div>
                <Package className="h-7 w-7 text-white/75" />

                <p className="mt-3 text-xs leading-relaxed text-white/70">
                  {resource.subtitle}
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="px-1 pb-1 pt-4">
        <h3 className="text-base font-bold text-white">
          {resource.title}
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-white/55">
          {resource.subtitle}
        </p>

        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-gold-300">
          Click to explore
        </p>
      </div>
    </article>
  );
}