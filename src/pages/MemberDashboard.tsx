import { useMemo, useState } from 'react';
import {
  BookOpen,
  Bot,
  ChevronRight,
  Clock3,
  Download,
  FileText,
  GraduationCap,
  Heart,
  Home,
  LibraryBig,
  LogOut,
  Menu,
  Play,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  User,
  X,
} from 'lucide-react';

type DashboardSection =
  | 'overview'
  | 'library'
  | 'courses'
  | 'prompts'
  | 'downloads'
  | 'favorites'
  | 'profile';

type Props = {
  firstName?: string;
  onLogout?: () => void;
};

type LibraryItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  progress: number;
  coverImage?: string;
  coverGradient?: string;
  icon: typeof BookOpen;
  featured?: boolean;
  pages?: number;
  chapters?: number;
  fileUrl?: string;
  downloadable?: boolean;
  comingSoon?: boolean;
};

const NAVIGATION = [
  {
    id: 'overview' as const,
    label: 'Overview',
    icon: Home,
  },
  {
    id: 'library' as const,
    label: 'My Library',
    icon: LibraryBig,
  },
  {
    id: 'courses' as const,
    label: 'My Courses',
    icon: GraduationCap,
  },
  {
    id: 'prompts' as const,
    label: 'AI Prompt Vault',
    icon: Bot,
  },
  {
    id: 'downloads' as const,
    label: 'Downloads',
    icon: Download,
  },
  {
    id: 'favorites' as const,
    label: 'Favorites',
    icon: Heart,
  },
  {
    id: 'profile' as const,
    label: 'Profile',
    icon: User,
  },
];

const LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 1,
    title: 'AI Prompt Vault',
    category: 'AI & Business Guide',
    description:
      'Master AI communication across business, marketing, technology and everyday life with practical frameworks, prompts, worksheets and exercises.',
    progress: 0,
    coverImage: '/library/ai-prompt-vault-cover.png',
    coverGradient: 'from-blue-950 via-blue-800 to-blue-500',
    icon: Bot,
    featured: true,
    pages: 253,
    chapters: 30,
    fileUrl: '/library/AI_Prompt_Vault.pdf',
    downloadable: true,
  },
  {
    id: 2,
    title: 'Digital Business Roadmap',
    category: 'Business Guide',
    description:
      'A practical roadmap for choosing, building and launching a digital income stream.',
    progress: 0,
    coverGradient: 'from-amber-950 via-orange-800 to-amber-500',
    icon: TrendingUp,
    comingSoon: true,
  },
  {
    id: 3,
    title: 'Faceless Content Kit',
    category: 'Content System',
    description:
      'Build and grow a digital brand without needing to appear on camera.',
    progress: 0,
    coverGradient: 'from-rose-950 via-rose-800 to-rose-500',
    icon: Sparkles,
    comingSoon: true,
  },
  {
    id: 4,
    title: 'Digital Planner Bundle',
    category: 'Business Templates',
    description:
      'Plan your content, products, launches and daily business activities.',
    progress: 0,
    coverGradient: 'from-cyan-950 via-sky-800 to-cyan-500',
    icon: FileText,
    comingSoon: true,
  },
];

const DOWNLOADS = [
  {
    title: 'AI Prompt Vault',
    type: 'PDF Guide',
    size: '253 pages',
    fileUrl: '/library/AI_Prompt_Vault.pdf',
  },
];

export default function MemberDashboard({
  firstName = 'Taimi',
  onLogout,
}: Props) {
  const [activeSection, setActiveSection] =
    useState<DashboardSection>('overview');
  const [sidebarOpen, setSidebarOpen] =
    useState(false);
  const [searchQuery, setSearchQuery] =
    useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return LIBRARY_ITEMS;
    }

    return LIBRARY_ITEMS.filter((item) =>
      [
        item.title,
        item.category,
        item.description,
      ].some((value) =>
        value.toLowerCase().includes(query)
      )
    );
  }, [searchQuery]);

  const selectSection = (
    section: DashboardSection
  ) => {
    setActiveSection(section);
    setSidebarOpen(false);
  };

  return (
    <main className="min-h-screen bg-navy-950 text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-gold-500/10 blur-[130px]" />
        <div className="absolute -right-48 top-1/3 h-[34rem] w-[34rem] rounded-full bg-blue-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-grain opacity-40" />
      </div>

      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-navy-950/95 p-5 shadow-2xl backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen
              ? 'translate-x-0'
              : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() =>
                selectSection('overview')
              }
              className="text-left"
            >
              <p className="font-display text-lg font-extrabold text-white">
                Digital Wealth
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
                Member Vault
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-xl border border-white/10 p-2 text-white/70 transition hover:bg-white/10 lg:hidden"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8 rounded-2xl border border-gold-500/20 bg-gold-500/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 font-display text-lg font-extrabold text-navy-950">
                {firstName.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  {firstName}
                </p>
                <p className="text-xs text-white/50">
                  Premium Member
                </p>
              </div>
            </div>
          </div>

          <nav className="mt-8 flex-1 space-y-1.5">
            {NAVIGATION.map((item) => {
              const Icon = item.icon;
              const active =
                activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    selectSection(item.id)
                  }
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                    active
                      ? 'bg-gold-500 text-navy-950 shadow-gold'
                      : 'text-white/65 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/55 transition hover:bg-white/5 hover:text-white"
            >
              <LogOut className="h-5 w-5" />
              Sign out
            </button>
          </div>
        </aside>

        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          />
        )}

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-white/10 bg-navy-950/80 backdrop-blur-xl">
            <div className="flex items-center gap-4 px-5 py-4 sm:px-8 lg:px-10">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="rounded-xl border border-white/10 p-2.5 text-white/80 lg:hidden"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />

                <input
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(
                      event.target.value
                    )
                  }
                  placeholder="Search your library..."
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-gold-500/50 focus:ring-2 focus:ring-gold-500/15"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  selectSection('profile')
                }
                className="hidden rounded-xl border border-white/10 p-3 text-white/65 transition hover:bg-white/5 hover:text-white sm:block"
                aria-label="Account settings"
              >
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </header>

          <div className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
            {activeSection === 'overview' && (
              <Overview
                firstName={firstName}
                items={filteredItems}
                onOpenLibrary={() =>
                  selectSection('library')
                }
              />
            )}

            {activeSection === 'library' && (
              <LibrarySection
                items={filteredItems}
              />
            )}

            {activeSection === 'courses' && (
              <SimpleSection
                eyebrow="My courses"
                heading="Continue learning"
                description="Your active courses and progress will appear here."
                icon={GraduationCap}
              />
            )}

            {activeSection === 'prompts' && (
              <LibrarySection
                items={LIBRARY_ITEMS.filter(
                  (item) => item.id === 1
                )}
              />
            )}

            {activeSection === 'downloads' && (
              <DownloadsSection />
            )}

            {activeSection === 'favorites' && (
              <SimpleSection
                eyebrow="Favorites"
                heading="Your saved resources"
                description="Keep your most useful lessons, templates and prompts close at hand."
                icon={Heart}
              />
            )}

            {activeSection === 'profile' && (
              <ProfileSection
                firstName={firstName}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function Overview({
  firstName,
  items,
  onOpenLibrary,
}: {
  firstName: string;
  items: LibraryItem[];
  onOpenLibrary: () => void;
}) {
  const featured =
    items.find((item) => item.featured) ??
    items[0] ??
    LIBRARY_ITEMS[0];

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl border border-gold-500/20 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-7 shadow-deep sm:p-10">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/12 blur-[80px]" />

        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow">
            Welcome to your vault
          </p>

          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Welcome back,{' '}
            <span className="text-gradient-gold">
              {firstName}.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Continue learning, access your digital
            resources and take the next practical
            step in building your online business.
          </p>

          <button
            type="button"
            onClick={onOpenLibrary}
            className="btn-gold premium-button mt-7"
          >
            Explore your library
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Resources unlocked',
            value: '1',
            icon: LibraryBig,
          },
          {
            label: 'Courses active',
            value: '0',
            icon: GraduationCap,
          },
          {
            label: 'Downloads',
            value: '1',
            icon: Download,
          },
          {
            label: 'Overall progress',
            value: '0%',
            icon: TrendingUp,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="premium-card rounded-2xl border border-white/10 bg-white/[0.035] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-3xl font-extrabold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
                    {stat.label}
                  </p>
                </div>

                <div className="rounded-xl border border-gold-500/20 bg-gold-500/10 p-3 text-gold-300">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-10 grid gap-8 xl:grid-cols-[1.25fr_0.75fr]">
        <div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                Continue learning
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Pick up where you left off
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenLibrary}
              className="hidden text-sm font-bold text-gold-300 transition hover:text-gold-200 sm:inline-flex"
            >
              View all
            </button>
          </div>

          <div className="mt-6">
            <LibraryCard item={featured} large />
          </div>
        </div>

        <div>
          <p className="eyebrow">
            Quick actions
          </p>

          <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Keep your momentum
          </h2>

          <div className="mt-6 space-y-3">
            {[
              {
                label: 'Open AI Prompt Vault',
                icon: Bot,
                href: '/library/AI_Prompt_Vault.pdf',
              },
              {
                label: 'Download AI Prompt Vault',
                icon: Download,
                href: '/library/AI_Prompt_Vault.pdf',
                download: true,
              },
              {
                label: 'Browse your full library',
                icon: LibraryBig,
                section: 'library' as const,
              },
              {
                label: 'Update your profile',
                icon: Settings,
                section: 'profile' as const,
              },
            ].map((action) => {
              const Icon = action.icon;

              const content = (
                <>
                  <div className="rounded-xl bg-gold-500/10 p-3 text-gold-300">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="flex-1 text-sm font-bold text-white/80 group-hover:text-white">
                    {action.label}
                  </span>

                  <ChevronRight className="h-5 w-5 text-white/30 transition group-hover:translate-x-1 group-hover:text-gold-300" />
                </>
              );

              const className =
                'group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-left transition hover:border-gold-500/30 hover:bg-white/[0.06]';

              if ('href' in action && action.href) {
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target={'download' in action && action.download ? undefined : '_blank'}
                    rel={'download' in action && action.download ? undefined : 'noreferrer'}
                    download={'download' in action ? action.download : undefined}
                    className={className}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => selectSection(action.section)}
                  className={className}
                >
                  {content}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-12">
        <div>
          <p className="eyebrow">
            Recently added
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            New inside your membership
          </h2>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.slice(1, 4).map((item) => (
            <LibraryCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function LibrarySection({
  items,
}: {
  items: LibraryItem[];
}) {
  return (
    <section>
      <p className="eyebrow">My library</p>

      <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
        Everything you have unlocked
      </h1>

      <p className="mt-3 max-w-2xl text-white/60">
        Access your guides, templates, business
        systems and premium learning resources.
      </p>

      {items.length > 0 ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <LibraryCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.035] p-10 text-center">
          <Search className="mx-auto h-8 w-8 text-white/30" />
          <p className="mt-4 font-bold text-white">
            No resources found
          </p>
          <p className="mt-2 text-sm text-white/50">
            Try a different search term.
          </p>
        </div>
      )}
    </section>
  );
}

function LibraryCard({
  item,
  large = false,
}: {
  item: LibraryItem;
  large?: boolean;
}) {
  const Icon = item.icon;

  return (
    <article
      className={`premium-card group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] ${
        large
          ? 'grid md:grid-cols-[0.85fr_1.15fr]'
          : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${
          item.coverGradient ?? 'from-navy-800 to-navy-950'
        } ${large ? 'min-h-80' : 'aspect-[4/5]'}`}
      >
        {item.coverImage && (
          <img
            src={item.coverImage}
            alt={`${item.title} cover`}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
        <div className="absolute inset-0 bg-grain opacity-20" />

        <div className="relative flex h-full flex-col justify-between p-6">
          <div className="flex items-start justify-between">
            <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur">
              {item.category}
            </span>

            <button
              type="button"
              className="rounded-full border border-white/15 bg-black/20 p-2 text-white/70 backdrop-blur transition hover:bg-white/20 hover:text-white"
              aria-label={`Favorite ${item.title}`}
            >
              <Heart className="h-4 w-4" />
            </button>
          </div>

          {!item.coverImage && (
            <Icon className="h-9 w-9 text-white/85" />
          )}
        </div>
      </div>

      <div className="flex flex-col p-6">
        <h3 className="font-display text-xl font-extrabold text-white">
          {item.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-6 text-white/55">
          {item.description}
        </p>

        {(item.pages || item.chapters) && (
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-white/55">
            {item.pages && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                {item.pages} pages
              </span>
            )}
            {item.chapters && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                {item.chapters} chapters
              </span>
            )}
          </div>
        )}

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-white/45">
              Progress
            </span>
            <span className="font-bold text-gold-300">
              {item.progress}%
            </span>
          </div>

          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300"
              style={{
                width: `${item.progress}%`,
              }}
            />
          </div>
        </div>

        {item.comingSoon ? (
          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-bold text-white/45">
            Coming soon
          </div>
        ) : (
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <a
              href={item.fileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3 text-sm font-extrabold text-navy-950 transition hover:bg-gold-300"
            >
              <BookOpen className="h-4 w-4" />
              Read now
            </a>

            {item.downloadable && (
              <a
                href={item.fileUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-500/25 bg-gold-500/10 px-4 py-3 text-sm font-bold text-gold-300 transition hover:bg-gold-500 hover:text-navy-950"
              >
                <Download className="h-4 w-4" />
                Download
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function DownloadsSection() {
  return (
    <section>
      <p className="eyebrow">Downloads</p>

      <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
        Your downloadable resources
      </h1>

      <p className="mt-3 max-w-2xl text-white/60">
        Download your guides and templates for
        offline access.
      </p>

      <div className="mt-8 space-y-4">
        {DOWNLOADS.map((item) => (
          <article
            key={item.title}
            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:flex-row sm:items-center"
          >
            <div className="rounded-xl bg-gold-500/10 p-3 text-gold-300">
              <FileText className="h-6 w-6" />
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-1 text-xs text-white/45">
                {item.type} · {item.size}
              </p>
            </div>

            <a
              href={item.fileUrl}
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-500/25 bg-gold-500/10 px-5 py-3 text-sm font-bold text-gold-300 transition hover:bg-gold-500 hover:text-navy-950"
            >
              <Download className="h-4 w-4" />
              Download
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProfileSection({
  firstName,
}: {
  firstName: string;
}) {
  return (
    <section>
      <p className="eyebrow">Profile</p>

      <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
        Account settings
      </h1>

      <div className="mt-8 max-w-2xl rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 font-display text-2xl font-extrabold text-navy-950">
            {firstName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              {firstName}
            </h2>
            <p className="text-sm text-white/50">
              Premium Member
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <label>
            <span className="field-label">
              First name
            </span>
            <input
              defaultValue={firstName}
              className="field-input"
            />
          </label>

          <label>
            <span className="field-label">
              Email address
            </span>
            <input
              defaultValue="member@example.com"
              className="field-input"
            />
          </label>
        </div>

        <button
          type="button"
          className="btn-gold mt-7"
        >
          Save changes
        </button>
      </div>
    </section>
  );
}

function SimpleSection({
  eyebrow,
  heading,
  description,
  icon: Icon,
}: {
  eyebrow: string;
  heading: string;
  description: string;
  icon: typeof BookOpen;
}) {
  return (
    <section>
      <p className="eyebrow">{eyebrow}</p>

      <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
        {heading}
      </h1>

      <p className="mt-3 max-w-2xl text-white/60">
        {description}
      </p>

      <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.035] p-10 text-center">
        <div className="mx-auto inline-flex rounded-2xl border border-gold-500/20 bg-gold-500/10 p-4 text-gold-300">
          <Icon className="h-8 w-8" />
        </div>

        <h2 className="mt-5 font-display text-2xl font-extrabold text-white">
          Your content is ready
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/50">
          This dashboard section is prepared for
          your real membership content. We will
          connect it to Supabase after the complete
          interface is approved.
        </p>

        <div className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/15 px-4 py-3 text-xs text-white/45">
          <Clock3 className="h-4 w-4 text-gold-300" />
          Content connection is the next stage.
        </div>
      </div>
    </section>
  );
}
