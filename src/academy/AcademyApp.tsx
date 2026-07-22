import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock3,
  Copy,
  Download,
  FileText,
  Flame,
  GraduationCap,
  HelpCircle,
  Home,
  Info,
  Lightbulb,
  Lock,
  Menu,
  Search,
  Sparkles,
  Target,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { aiPromptVaultCourse } from './data';
import type {
  Lesson,
  LessonCallout,
  LessonCaseStudy,
  LessonComparison,
  LessonDiagram,
  LessonExample,
  LessonSection,
  Module,
  PracticeExercise,
  QuizQuestion,
} from './types';

type Screen = 'home' | 'course' | 'lesson' | 'certificate';

const COMPLETE_KEY = 'dw-academy-completed-lessons';
const NOTES_KEY = 'dw-academy-notes';
const PRACTICE_KEY = 'dw-academy-practice';
const QUIZ_KEY = 'dw-academy-quiz';

export default function AcademyApp({
  firstName = 'Taimi',
  onExit,
}: {
  firstName?: string;
  onExit?: () => void;
}) {
  const [screen, setScreen] = useState<Screen>('home');
  const [activeLessonId, setActiveLessonId] = useState('m1-l1');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState('');
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(COMPLETE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(COMPLETE_KEY, JSON.stringify(completed));
  }, [completed]);

  const lessons = aiPromptVaultCourse.modules.flatMap((module) => module.lessons);
  const activeLesson =
    lessons.find((lesson) => lesson.id === activeLessonId) ??
    aiPromptVaultCourse.modules[0].lessons[0];

  const progress = Math.round(
    (completed.length / Math.max(lessons.length, 1)) * 100
  );

  const openLesson = (id: string) => {
    setActiveLessonId(id);
    setScreen('lesson');
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-[#061126] text-white">
      <div className="flex min-h-screen">
        <Sidebar
          firstName={firstName}
          progress={progress}
          open={mobileMenu}
          onClose={() => setMobileMenu(false)}
          onHome={() => setScreen('home')}
          onCourse={() => setScreen('course')}
          onCertificate={() => setScreen('certificate')}
          onExit={onExit}
        />

        {mobileMenu && (
          <button
            className="fixed inset-0 z-40 bg-black/70 lg:hidden"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          />
        )}

        <div className="min-w-0 flex-1">
          <Topbar
            search={search}
            setSearch={setSearch}
            onMenu={() => setMobileMenu(true)}
          />

          {screen === 'home' && (
            <AcademyHome
              firstName={firstName}
              progress={progress}
              completed={completed}
              onCourse={() => setScreen('course')}
              onLesson={openLesson}
            />
          )}

          {screen === 'course' && (
            <CourseOverview
              completed={completed}
              search={search}
              onLesson={openLesson}
            />
          )}

          {screen === 'lesson' && activeLesson && (
            <LessonPlayer
              lesson={activeLesson}
              completed={completed}
              onComplete={(id) =>
                setCompleted((current) =>
                  current.includes(id) ? current : [...current, id]
                )
              }
              onLesson={openLesson}
              onBack={() => setScreen('course')}
            />
          )}

          {screen === 'certificate' && (
            <Certificate
              firstName={firstName}
              progress={progress}
              onBack={() => setScreen('home')}
            />
          )}
        </div>
      </div>
    </main>
  );
}

function Sidebar({
  firstName,
  progress,
  open,
  onClose,
  onHome,
  onCourse,
  onCertificate,
  onExit,
}: {
  firstName: string;
  progress: number;
  open: boolean;
  onClose: () => void;
  onHome: () => void;
  onCourse: () => void;
  onCertificate: () => void;
  onExit?: () => void;
}) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#07162f] p-5 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex items-center justify-between">
        <button onClick={onHome} className="flex items-center gap-3 text-left">
          <div className="grid h-11 w-11 place-items-center rounded-xl border border-amber-300/40 bg-amber-400/10 text-amber-300">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="font-display text-base font-extrabold">DIGITAL WEALTH</p>
            <p className="text-xs font-bold tracking-[0.18em] text-amber-300">
              ACADEMY
            </p>
          </div>
        </button>
        <button className="lg:hidden" onClick={onClose}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="mt-8 space-y-2">
        <Nav icon={Home} label="Academy Home" onClick={onHome} />
        <Nav icon={BookOpen} label="My Courses" onClick={onCourse} />
        <Nav icon={BrainCircuit} label="AI Prompt Vault" onClick={onCourse} />
        <Nav icon={Award} label="Certificates" onClick={onCertificate} />
      </nav>

      <div className="mt-auto space-y-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-amber-600 font-bold text-[#07152f]">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-bold">{firstName} K.</p>
              <p className="text-xs text-white/45">Premium learner</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-white/55">
              Course progress
            </p>
            <Flame className="h-5 w-5 text-orange-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold">{progress}%</p>
          <div className="mt-3 h-2 rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-lime-400"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {onExit && (
          <button
            onClick={onExit}
            className="w-full rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-white/55 hover:bg-white/5 hover:text-white"
          >
            Return to Member Vault
          </button>
        )}
      </div>
    </aside>
  );
}

function Nav({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof Home;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/65 transition hover:bg-gradient-to-r hover:from-violet-700 hover:to-indigo-700 hover:text-white"
    >
      <Icon className="h-5 w-5" />
      {label}
    </button>
  );
}

function Topbar({
  search,
  setSearch,
  onMenu,
}: {
  search: string;
  setSearch: (value: string) => void;
  onMenu: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#061126]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenu}
          className="rounded-xl border border-white/10 p-2.5 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden lg:block">
          <p className="font-display text-lg font-extrabold">
            Digital Wealth Academy
          </p>
          <p className="text-xs text-white/45">
            Learn. Practise. Complete. Grow.
          </p>
        </div>

        <div className="relative ml-auto w-full max-w-xl">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses, modules and lessons..."
            className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm outline-none placeholder:text-white/30 focus:border-violet-400/50"
          />
        </div>
      </div>
    </header>
  );
}

function AcademyHome({
  firstName,
  progress,
  completed,
  onCourse,
  onLesson,
}: {
  firstName: string;
  progress: number;
  completed: string[];
  onCourse: () => void;
  onLesson: (id: string) => void;
}) {
  return (
    <div className="px-5 py-7 sm:px-8 lg:px-10">
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1d3e] via-[#10234e] to-[#07152f] p-6 shadow-2xl sm:p-8">
        <div className="grid gap-7 xl:grid-cols-[1fr_270px]">
          <div>
            <p className="text-sm font-bold text-violet-300">
              Welcome back, {firstName} 👋
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">
              Continue building your future.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/60">
              Your academy brings lessons, exercises, quizzes, notes, progress
              and certificates into one premium learning experience.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => onLesson(completed.length ? 'm1-l3' : 'm1-l1')}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 font-bold shadow-xl"
              >
                Continue learning <ChevronRight className="h-5 w-5" />
              </button>
              <button
                onClick={onCourse}
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-bold"
              >
                View course
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/15 p-5 text-center">
            <p className="text-sm font-bold text-white/60">Overall progress</p>
            <div
              className="mx-auto mt-4 grid h-36 w-36 place-items-center rounded-full p-3"
              style={{
                background: `conic-gradient(#8b5cf6 ${progress * 3.6}deg, rgba(255,255,255,.08) 0deg)`,
              }}
            >
              <div className="grid h-full w-full place-items-center rounded-full bg-[#0a1835]">
                <div>
                  <p className="text-3xl font-extrabold">{progress}%</p>
                  <p className="text-xs text-white/45">Complete</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
          Continue learning
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold">
          Your flagship course
        </h2>

        <button
          onClick={onCourse}
          className="mt-6 grid w-full overflow-hidden rounded-3xl border border-white/10 bg-white text-left shadow-2xl md:grid-cols-[250px_1fr]"
        >
          <div className="relative grid min-h-72 place-items-center overflow-hidden bg-gradient-to-br from-violet-800 via-blue-800 to-[#07152f] p-8">
            <Sparkles className="h-12 w-12 text-amber-300" />
            <div className="text-center text-white">
              <p className="font-display text-3xl font-black leading-tight">
                AI PROMPT
                <br />
                VAULT
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                Academy
              </p>
            </div>
          </div>

          <div className="p-7 text-[#0c1730] sm:p-9">
            <p className="text-sm font-bold text-violet-600">
              FLAGSHIP PROGRAMME
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold">
              AI Prompt Vault Academy
            </h3>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              Learn how to create stronger AI instructions across business,
              marketing, writing, sales, data, coding, education and more.
            </p>
          </div>
        </button>
      </section>
    </div>
  );
}

function CourseOverview({
  completed,
  search,
  onLesson,
}: {
  completed: string[];
  search: string;
  onLesson: (id: string) => void;
}) {
  const filtered = aiPromptVaultCourse.modules.filter((module) =>
    [module.title, module.description, ...module.lessons.map((lesson) => lesson.title)]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="px-5 py-7 sm:px-8 lg:px-10">
      <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0c1d40] to-[#07152f] p-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
          AI Prompt Vault
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold">
          Course curriculum
        </h1>
      </section>

      <div className="mt-7 space-y-4">
        {filtered.map((module) => (
          <ModuleCard
            key={module.id}
            module={module}
            completed={completed}
            onLesson={onLesson}
          />
        ))}
      </div>
    </div>
  );
}

function ModuleCard({
  module,
  completed,
  onLesson,
}: {
  module: Module;
  completed: string[];
  onLesson: (id: string) => void;
}) {
  const [open, setOpen] = useState(module.number === 1);

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white">
      <button
        onClick={() => !module.locked && setOpen(!open)}
        className="grid w-full text-left md:grid-cols-[180px_1fr]"
      >
        <div className="relative min-h-36 bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 p-6 text-white">
          <BrainCircuit className="mt-10 h-11 w-11" />
        </div>
        <div className="flex items-center gap-5 p-6 text-[#0c1730]">
          <div className="flex-1">
            <h3 className="font-display text-xl font-extrabold">{module.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {module.description}
            </p>
          </div>
          {module.locked ? (
            <Lock className="h-5 w-5 text-slate-400" />
          ) : (
            <ChevronRight className={`h-5 w-5 ${open ? 'rotate-90' : ''}`} />
          )}
        </div>
      </button>

      {open && !module.locked && (
        <div className="border-t border-slate-100 bg-slate-50 p-4 sm:p-6">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {module.lessons.map((lesson) => (
              <button
                key={lesson.id}
                onClick={() => onLesson(lesson.id)}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-violet-600">LESSON</span>
                  {completed.includes(lesson.id) ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300" />
                  )}
                </div>
                <p className="mt-3 font-bold text-[#0c1730]">{lesson.title}</p>
                <p className="mt-2 text-xs text-slate-400">{lesson.duration}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}


type LessonLearningItem = {
  id: string;
  title: string;
  subtitle: string;
  category: 'content' | 'practice' | 'quiz' | 'resources' | 'completion';
  content: React.ReactNode;
};

function chunkArray<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

function buildLessonLearningItems(lesson: Lesson): LessonLearningItem[] {
  const items: LessonLearningItem[] = [
    {
      id: `${lesson.id}-overview`,
      title: lesson.title,
      subtitle: 'Lesson overview',
      category: 'content',
      content: <CourseraOverview lesson={lesson} />,
    },
    {
      id: `${lesson.id}-objectives`,
      title: 'Learning objectives',
      subtitle: 'What you will learn',
      category: 'content',
      content: <CourseraObjectives lesson={lesson} />,
    },
  ];

  lesson.sections.forEach((section) => {
    if (section.type === 'text') {
      const groups = chunkArray(section.paragraphs, 2);

      groups.forEach((paragraphs, index) => {
        items.push({
          id: `${section.id}-page-${index + 1}`,
          title:
            groups.length > 1
              ? `${section.title} — Part ${index + 1}`
              : section.title,
          subtitle: section.eyebrow || 'Reading',
          category: 'content',
          content: (
            <CourseraReading
              eyebrow={section.eyebrow}
              title={section.title}
              introduction={index === 0 ? section.introduction : undefined}
              paragraphs={paragraphs}
              part={groups.length > 1 ? index + 1 : undefined}
              totalParts={groups.length > 1 ? groups.length : undefined}
            />
          ),
        });
      });

      return;
    }

    if (section.type === 'bullets') {
      const groups = chunkArray(section.list.items, 4);

      groups.forEach((bulletItems, index) => {
        items.push({
          id: `${section.id}-page-${index + 1}`,
          title:
            groups.length > 1
              ? `${section.title} — Part ${index + 1}`
              : section.title,
          subtitle: section.eyebrow || 'Key points',
          category: 'content',
          content: (
            <CourseraBullets
              eyebrow={section.eyebrow}
              title={section.title}
              introduction={index === 0 ? section.introduction : undefined}
              items={bulletItems}
              part={groups.length > 1 ? index + 1 : undefined}
              totalParts={groups.length > 1 ? groups.length : undefined}
            />
          ),
        });
      });

      return;
    }

    if (section.type === 'example') {
      section.examples.forEach((example, index) => {
        items.push({
          id: `${section.id}-example-${index + 1}`,
          title:
            section.examples.length > 1
              ? `${section.title} — Example ${index + 1}`
              : section.title,
          subtitle: section.eyebrow || 'Worked example',
          category: 'content',
          content: (
            <CourseraExample
              title={section.title}
              introduction={index === 0 ? section.introduction : undefined}
              example={example}
              number={index + 1}
              total={section.examples.length}
            />
          ),
        });
      });

      return;
    }

    if (section.type === 'diagram') {
      const groups = chunkArray(section.diagram.steps, 4);

      groups.forEach((steps, index) => {
        items.push({
          id: `${section.id}-diagram-${index + 1}`,
          title:
            groups.length > 1
              ? `${section.diagram.title} — Part ${index + 1}`
              : section.diagram.title,
          subtitle: 'Visual guide',
          category: 'content',
          content: (
            <CourseraDiagram
              title={section.diagram.title}
              description={index === 0 ? section.diagram.description : undefined}
              steps={steps}
              startNumber={index * 4}
              part={groups.length > 1 ? index + 1 : undefined}
              totalParts={groups.length > 1 ? groups.length : undefined}
            />
          ),
        });
      });

      return;
    }

    if (section.type === 'practice') {
      section.exercises.forEach((exercise, index) => {
        items.push({
          id: `${section.id}-exercise-${index + 1}`,
          title: exercise.title,
          subtitle: 'Practice exercise',
          category: 'practice',
          content: (
            <CourseraActivityFrame
              label="Practice"
              title={exercise.title}
              description={section.introduction}
            >
              <PracticeCard lessonId={lesson.id} exercise={exercise} />
            </CourseraActivityFrame>
          ),
        });
      });

      return;
    }

    if (section.type === 'quiz') {
      items.push({
        id: section.id,
        title: section.title,
        subtitle: 'Graded knowledge check',
        category: 'quiz',
        content: (
          <CourseraActivityFrame
            label="Quiz"
            title={section.title}
            description={section.introduction}
          >
            <QuizSection
              lessonId={lesson.id}
              title={section.title}
              introduction={section.introduction}
              questions={section.questions}
            />
          </CourseraActivityFrame>
        ),
      });

      return;
    }

    if (section.type === 'downloads') {
      items.push({
        id: section.id,
        title: section.title,
        subtitle: 'Files and resources',
        category: 'resources',
        content: (
          <CourseraActivityFrame
            label="Resources"
            title={section.title}
          >
            <div className="grid gap-4 md:grid-cols-2">
              {section.resources.map((resource) => (
                <div
                  key={resource.id}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <FileText className="h-6 w-6 text-[#0056d2]" />
                  <p className="mt-4 font-semibold text-slate-900">
                    {resource.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {resource.description}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      alert('Download file will be connected in the next build.')
                    }
                    className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#0056d2] px-4 py-2 text-sm font-semibold text-[#0056d2]"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </button>
                </div>
              ))}
            </div>
          </CourseraActivityFrame>
        ),
      });

      return;
    }

    items.push({
      id: section.id,
      title:
        section.type === 'callout'
          ? section.callout.title
          : section.type === 'comparison'
            ? section.comparison.title
            : section.type === 'case-study'
              ? section.caseStudy.title
              : section.type === 'summary'
                ? section.title
                : 'Lesson content',
      subtitle:
        section.type === 'case-study'
          ? 'Case study'
          : section.type === 'summary'
            ? 'Lesson summary'
            : 'Reading',
      category: 'content',
      content: (
        <div className="mx-auto w-full max-w-4xl">
          <SectionRenderer section={section} lessonId={lesson.id} />
        </div>
      ),
    });
  });

  items.push({
    id: `${lesson.id}-takeaways`,
    title: 'Key takeaways',
    subtitle: 'Lesson recap',
    category: 'content',
    content: <CourseraTakeaways lesson={lesson} />,
  });

  items.push({
    id: `${lesson.id}-complete`,
    title: 'Complete this lesson',
    subtitle: 'Save your progress',
    category: 'completion',
    content: <CourseraCompletion lesson={lesson} />,
  });

  return items;
}

function LessonPlayer({
  lesson,
  completed,
  onComplete,
  onLesson,
  onBack,
}: {
  lesson: Lesson;
  completed: string[];
  onComplete: (id: string) => void;
  onLesson: (id: string) => void;
  onBack: () => void;
}) {
  const module =
    aiPromptVaultCourse.modules.find(
      (item) => item.id === lesson.moduleId
    ) ?? aiPromptVaultCourse.modules[0];

  const lessons = module.lessons;
  const lessonIndex = lessons.findIndex(
    (item) => item.id === lesson.id
  );
  const previousLesson = lessons[lessonIndex - 1];
  const nextLesson = lessons[lessonIndex + 1];

  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState(() =>
    readStoredValue(NOTES_KEY, lesson.id)
  );
  const contentViewportRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(
    () => buildLessonLearningItems(lesson),
    [lesson]
  );

  const safeIndex = Math.min(
    activeItemIndex,
    Math.max(items.length - 1, 0)
  );
  const activeItem = items[safeIndex];
  const progress = Math.round(
    ((safeIndex + 1) / Math.max(items.length, 1)) * 100
  );

  const contentItems = items.filter(
    (item) => item.category === 'content'
  );
  const practiceItems = items.filter(
    (item) => item.category === 'practice'
  );
  const quizItems = items.filter(
    (item) => item.category === 'quiz'
  );
  const resourceItems = items.filter(
    (item) => item.category === 'resources'
  );
  const completionItems = items.filter(
    (item) => item.category === 'completion'
  );

  useEffect(() => {
    setActiveItemIndex(0);
    setShowNotes(false);
    setNotes(readStoredValue(NOTES_KEY, lesson.id));
  }, [lesson.id]);

  useEffect(() => {
    if (contentViewportRef.current) {
      contentViewportRef.current.scrollTop = 0;
    }
  }, [safeIndex]);

  const openItem = (id: string) => {
    const nextIndex = items.findIndex(
      (item) => item.id === id
    );

    if (nextIndex >= 0) {
      setActiveItemIndex(nextIndex);
    }
  };

  const goPrevious = () => {
    if (safeIndex > 0) {
      setActiveItemIndex(safeIndex - 1);
      return;
    }

    if (previousLesson) {
      onLesson(previousLesson.id);
    }
  };

  const goNext = () => {
    if (safeIndex < items.length - 1) {
      setActiveItemIndex(safeIndex + 1);
      return;
    }

    onComplete(lesson.id);

    if (nextLesson) {
      onLesson(nextLesson.id);
    }
  };

  const completedItemCount = completed.includes(lesson.id)
    ? items.length
    : safeIndex;

  return (
    <div className="h-[calc(100vh-81px)] overflow-hidden bg-[#f5f7fb] text-slate-900">
      <div className="grid h-full grid-cols-1 lg:grid-cols-[350px_minmax(0,1fr)_92px]">
        <aside className="hidden min-h-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
          <div className="border-b border-slate-200 px-5 py-5">
            <button
              type="button"
              onClick={onBack}
              className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#0056d2]"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to course
            </button>

            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Module {module.number}
            </p>
            <h2 className="mt-1 text-lg font-semibold leading-6 text-slate-900">
              {module.title}
            </h2>
          </div>

          <div className="border-b border-slate-200 p-4">
            <div className="rounded-xl border border-slate-200 bg-[#f7f9fc] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">
                  Today's goal
                </p>
                <Target className="h-5 w-5 text-[#0056d2]" />
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <GoalRow
                  complete={completed.includes(lesson.id)}
                  label="Complete this lesson"
                />
                <GoalRow
                  complete={safeIndex >= Math.ceil(items.length / 2)}
                  label="Finish half of the learning items"
                />
                <GoalRow
                  complete={quizItems.length === 0 || safeIndex >= items.findIndex((item) => item.category === 'quiz')}
                  label="Reach the knowledge check"
                />
              </div>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
            <CurriculumGroup
              title="Lesson content"
              items={contentItems}
              allItems={items}
              activeItemId={activeItem.id}
              completedCount={completedItemCount}
              onOpen={openItem}
            />

            {practiceItems.length > 0 && (
              <CurriculumGroup
                title="Practice"
                items={practiceItems}
                allItems={items}
                activeItemId={activeItem.id}
                completedCount={completedItemCount}
                onOpen={openItem}
              />
            )}

            {quizItems.length > 0 && (
              <CurriculumGroup
                title="Quiz"
                items={quizItems}
                allItems={items}
                activeItemId={activeItem.id}
                completedCount={completedItemCount}
                onOpen={openItem}
              />
            )}

            {resourceItems.length > 0 && (
              <CurriculumGroup
                title="Resources"
                items={resourceItems}
                allItems={items}
                activeItemId={activeItem.id}
                completedCount={completedItemCount}
                onOpen={openItem}
              />
            )}

            <CurriculumGroup
              title="Finish"
              items={completionItems}
              allItems={items}
              activeItemId={activeItem.id}
              completedCount={completedItemCount}
              onOpen={openItem}
            />
          </div>
        </aside>

        <section className="flex min-h-0 min-w-0 flex-col">
          <header className="border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
            <div className="mx-auto flex max-w-6xl items-start justify-between gap-6">
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-500">
                  {activeItem.subtitle}
                </p>
                <h1 className="mt-1 truncate text-xl font-semibold text-slate-950 sm:text-2xl">
                  {activeItem.title}
                </h1>
              </div>

              <div className="hidden shrink-0 text-right sm:block">
                <p className="text-xs font-medium text-slate-500">
                  {safeIndex + 1} of {items.length}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0056d2]">
                  {progress}% complete
                </p>
              </div>
            </div>

            <div className="mx-auto mt-4 h-1 max-w-6xl overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#0056d2] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </header>

          <div
            ref={contentViewportRef}
            className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-7 sm:py-6"
          >
            <div className="mx-auto flex min-h-full max-w-6xl items-center justify-center">
              <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
                {activeItem.content}
              </div>
            </div>
          </div>

          <footer className="border-t border-slate-200 bg-white px-4 py-4 sm:px-7">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
              <button
                type="button"
                disabled={safeIndex === 0 && !previousLesson}
                onClick={goPrevious}
                className="inline-flex items-center gap-2 rounded-md border border-[#0056d2] px-4 py-2.5 text-sm font-semibold text-[#0056d2] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <p className="hidden text-sm text-slate-500 md:block">
                {lesson.title}
              </p>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-2 rounded-md bg-[#0056d2] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00419e]"
              >
                {safeIndex === items.length - 1
                  ? nextLesson
                    ? 'Go to next lesson'
                    : 'Finish lesson'
                  : 'Go to next item'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </footer>
        </section>

        <aside className="hidden border-l border-slate-200 bg-white lg:flex lg:flex-col lg:items-center">
          <UtilityButton
            icon={<FileText className="h-5 w-5" />}
            label="Notes"
            active={showNotes}
            onClick={() => setShowNotes(!showNotes)}
          />
          <UtilityButton
            icon={<BookOpen className="h-5 w-5" />}
            label="Outline"
            active={false}
            onClick={() => undefined}
          />
          <UtilityButton
            icon={<Download className="h-5 w-5" />}
            label="Files"
            active={false}
            onClick={() => {
              const firstResource = resourceItems[0];
              if (firstResource) openItem(firstResource.id);
            }}
          />
        </aside>
      </div>

      {showNotes && (
        <div className="fixed inset-y-[81px] right-0 z-40 w-full max-w-md border-l border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Lesson notes
              </p>
              <p className="text-xs text-slate-500">
                Saved automatically
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNotes(false)}
              className="rounded-md p-2 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <textarea
            value={notes}
            onChange={(event) => {
              const value = event.target.value;
              setNotes(value);
              writeStoredValue(NOTES_KEY, lesson.id, value);
            }}
            placeholder="Write your notes here..."
            className="h-[calc(100%-73px)] w-full resize-none p-5 text-base leading-7 outline-none"
          />
        </div>
      )}
    </div>
  );
}

function GoalRow({
  complete,
  label,
}: {
  complete: boolean;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3">
      {complete ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
      ) : (
        <Circle className="h-5 w-5 shrink-0 text-slate-300" />
      )}
      <span className={complete ? 'text-slate-500 line-through' : 'text-slate-700'}>
        {label}
      </span>
    </div>
  );
}

function CurriculumGroup({
  title,
  items,
  allItems,
  activeItemId,
  completedCount,
  onOpen,
}: {
  title: string;
  items: LessonLearningItem[];
  allItems: LessonLearningItem[];
  activeItemId: string;
  completedCount: number;
  onOpen: (id: string) => void;
}) {
  return (
    <div className="mb-5">
      <p className="px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </p>

      <div className="mt-2 space-y-1">
        {items.map((item) => {
          const itemIndex = allItems.findIndex(
            (candidate) => candidate.id === item.id
          );
          const isActive = item.id === activeItemId;
          const isComplete = itemIndex < completedCount;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpen(item.id)}
              className={`flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition ${
                isActive
                  ? 'border-l-4 border-[#0056d2] bg-[#eef4ff] text-slate-950'
                  : 'border-l-4 border-transparent text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isComplete ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : isActive ? (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#0056d2]" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
              )}

              <span className="min-w-0">
                <span className="block text-sm font-medium leading-5">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  {item.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function UtilityButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full flex-col items-center gap-2 border-b border-slate-200 px-2 py-6 text-xs font-medium transition ${
        active
          ? 'bg-[#eef4ff] text-[#0056d2]'
          : 'text-slate-600 hover:bg-slate-50'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function CourseraOverview({
  lesson,
}: {
  lesson: Lesson;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <span className="inline-flex items-center gap-2">
          <Clock3 className="h-4 w-4" />
          {lesson.duration}
        </span>
        <span>•</span>
        <span>{lesson.difficulty}</span>
        <span>•</span>
        <span>{lesson.xp} XP</span>
      </div>

      <h2 className="mt-5 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
        {lesson.title}
      </h2>

      <p className="mt-3 text-lg font-medium text-slate-600">
        {lesson.subtitle}
      </p>

      <p className="mt-7 text-lg leading-8 text-slate-700">
        {lesson.summary}
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-[#f7f9fc] p-5">
        <p className="font-semibold text-slate-900">
          Why this lesson matters
        </p>
        <p className="mt-2 leading-7 text-slate-600">
          {lesson.whyItMatters}
        </p>
      </div>
    </div>
  );
}

function CourseraObjectives({
  lesson,
}: {
  lesson: Lesson;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-sm font-semibold text-[#0056d2]">
        Learning objectives
      </p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-950">
        By the end of this lesson, you will be able to:
      </h2>

      <div className="mt-7 space-y-4">
        {lesson.objectives.map((objective) => (
          <div
            key={objective.id}
            className="flex items-start gap-3 rounded-xl border border-slate-200 p-4"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <p className="leading-7 text-slate-700">
              {objective.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CourseraReading({
  eyebrow,
  title,
  introduction,
  paragraphs,
  part,
  totalParts,
}: {
  eyebrow?: string;
  title: string;
  introduction?: string;
  paragraphs: { id: string; text: string }[];
  part?: number;
  totalParts?: number;
}) {
  return (
    <article className="mx-auto max-w-4xl">
      <p className="text-sm font-semibold text-[#0056d2]">
        {eyebrow || 'Reading'}
      </p>
      <h2 className="mt-2 text-3xl font-semibold leading-tight text-slate-950">
        {title}
      </h2>

      {part && totalParts && (
        <p className="mt-2 text-sm text-slate-500">
          Part {part} of {totalParts}
        </p>
      )}

      {introduction && (
        <p className="mt-6 text-lg font-medium leading-8 text-slate-700">
          {introduction}
        </p>
      )}

      <div className="mt-6 space-y-5">
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph.id}
            className="text-[17px] leading-8 text-slate-700"
          >
            {paragraph.text}
          </p>
        ))}
      </div>
    </article>
  );
}

function CourseraBullets({
  eyebrow,
  title,
  introduction,
  items,
  part,
  totalParts,
}: {
  eyebrow?: string;
  title: string;
  introduction?: string;
  items: string[];
  part?: number;
  totalParts?: number;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-sm font-semibold text-[#0056d2]">
        {eyebrow || 'Key points'}
      </p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-950">
        {title}
      </h2>

      {part && totalParts && (
        <p className="mt-2 text-sm text-slate-500">
          Part {part} of {totalParts}
        </p>
      )}

      {introduction && (
        <p className="mt-5 text-lg leading-8 text-slate-700">
          {introduction}
        </p>
      )}

      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-start gap-3 rounded-xl border border-slate-200 p-4"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <p className="leading-7 text-slate-700">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CourseraExample({
  title,
  introduction,
  example,
  number,
  total,
}: {
  title: string;
  introduction?: string;
  example: LessonExample;
  number: number;
  total: number;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-sm font-semibold text-[#0056d2]">
        Worked example {number} of {total}
      </p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-950">
        {title}
      </h2>

      {introduction && (
        <p className="mt-5 text-lg leading-8 text-slate-700">
          {introduction}
        </p>
      )}

      <div className="mt-6">
        <ExampleCard example={example} />
      </div>
    </div>
  );
}

function CourseraDiagram({
  title,
  description,
  steps,
  startNumber,
  part,
  totalParts,
}: {
  title: string;
  description?: string;
  steps: LessonDiagram['steps'];
  startNumber: number;
  part?: number;
  totalParts?: number;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-sm font-semibold text-[#0056d2]">
        Visual guide
      </p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-950">
        {title}
      </h2>

      {part && totalParts && (
        <p className="mt-2 text-sm text-slate-500">
          Part {part} of {totalParts}
        </p>
      )}

      {description && (
        <p className="mt-5 text-lg leading-8 text-slate-700">
          {description}
        </p>
      )}

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="rounded-xl border border-slate-200 p-5"
          >
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#0056d2] text-sm font-semibold text-white">
              {startNumber + index + 1}
            </div>
            <p className="mt-4 font-semibold text-slate-900">
              {step.title}
            </p>
            {step.description && (
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CourseraActivityFrame({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-sm font-semibold text-[#0056d2]">
        {label}
      </p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-950">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-8 text-slate-700">
          {description}
        </p>
      )}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function CourseraTakeaways({
  lesson,
}: {
  lesson: Lesson;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-sm font-semibold text-[#0056d2]">
        Lesson recap
      </p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-950">
        Key takeaways
      </h2>

      <div className="mt-6 space-y-3">
        {lesson.keyTakeaways.map((takeaway) => (
          <div
            key={takeaway}
            className="flex items-start gap-3 rounded-xl border border-slate-200 p-4"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <p className="leading-7 text-slate-700">
              {takeaway}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-center gap-2 font-semibold text-amber-900">
          <Lightbulb className="h-5 w-5" />
          Pro tip
        </div>
        <p className="mt-2 leading-7 text-amber-950/80">
          {lesson.proTip}
        </p>
      </div>
    </div>
  );
}

function CourseraCompletion({
  lesson,
}: {
  lesson: Lesson;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100">
        <CheckCircle2 className="h-10 w-10 text-emerald-600" />
      </div>

      <h2 className="mt-6 text-3xl font-semibold text-slate-950">
        You reached the end of this lesson
      </h2>

      <p className="mt-4 text-lg leading-8 text-slate-600">
        Complete {lesson.title} to save your progress and earn {lesson.xp} XP.
      </p>
    </div>
  );
}


function LessonHero({
  lesson,
  index,
  total,
}: {
  lesson: Lesson;
  index: number;
  total: number;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1835] via-[#111f46] to-violet-900 p-7 text-white sm:p-10 lg:p-12">
      <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-400/10 blur-3xl" />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="rounded-full bg-white/10 px-3 py-1.5">
            Lesson {index + 1} of {total}
          </span>
          <span className="flex items-center gap-1.5 text-white/60">
            <Clock3 className="h-4 w-4" />
            {lesson.duration}
          </span>
          <span className="rounded-full bg-amber-300/15 px-3 py-1.5 text-amber-200">
            {lesson.difficulty}
          </span>
          <span className="rounded-full bg-emerald-300/15 px-3 py-1.5 text-emerald-200">
            +{lesson.xp} XP
          </span>
        </div>

        <h1 className="mt-6 max-w-5xl font-display text-4xl font-extrabold leading-[1.04] sm:text-5xl lg:text-6xl">
          {lesson.title}
        </h1>
        <p className="mt-3 text-lg font-semibold text-violet-200">
          {lesson.subtitle}
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-white/70">
          {lesson.summary}
        </p>
      </div>
    </section>
  );
}

function SectionRenderer({
  section,
  lessonId,
}: {
  section: LessonSection;
  lessonId: string;
}) {
  switch (section.type) {
    case 'text':
      return (
        <ContentCard eyebrow={section.eyebrow} title={section.title}>
          {section.introduction && (
            <p className="mb-5 text-lg font-medium leading-8 text-slate-700">
              {section.introduction}
            </p>
          )}
          <div className="space-y-5">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.id} className="text-[17px] leading-8 text-slate-700">
                {paragraph.text}
              </p>
            ))}
          </div>
        </ContentCard>
      );

    case 'bullets':
      return (
        <ContentCard eyebrow={section.eyebrow} title={section.title}>
          {section.introduction && (
            <p className="mb-5 leading-7 text-slate-600">{section.introduction}</p>
          )}
          <ul className="grid gap-3">
            {section.list.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
                <span className="leading-7">{item}</span>
              </li>
            ))}
          </ul>
        </ContentCard>
      );

    case 'callout':
      return <CalloutCard callout={section.callout} />;

    case 'comparison':
      return <ComparisonCard comparison={section.comparison} />;

    case 'diagram':
      return <DiagramCard diagram={section.diagram} />;

    case 'case-study':
      return <CaseStudyCard caseStudy={section.caseStudy} />;

    case 'example':
      return (
        <ContentCard eyebrow={section.eyebrow} title={section.title}>
          {section.introduction && (
            <p className="mb-5 leading-7 text-slate-600">{section.introduction}</p>
          )}
          <div className="space-y-4">
            {section.examples.map((example) => (
              <ExampleCard key={example.id} example={example} />
            ))}
          </div>
        </ContentCard>
      );

    case 'practice':
      return (
        <ContentCard eyebrow={section.eyebrow} title={section.title}>
          {section.introduction && (
            <p className="mb-5 leading-7 text-slate-600">{section.introduction}</p>
          )}
          <div className="space-y-5">
            {section.exercises.map((exercise) => (
              <PracticeCard
                key={exercise.id}
                lessonId={lessonId}
                exercise={exercise}
              />
            ))}
          </div>
        </ContentCard>
      );

    case 'quiz':
      return (
        <QuizSection
          lessonId={lessonId}
          title={section.title}
          introduction={section.introduction}
          questions={section.questions}
        />
      );

    case 'summary':
      return (
        <section className="rounded-3xl bg-gradient-to-br from-violet-700 to-indigo-800 p-7 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-200">
            Recap
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold">
            {section.title}
          </h2>
          <div className="mt-6 grid gap-3">
            {section.points.map((point) => (
              <div
                key={point}
                className="flex gap-3 rounded-xl border border-white/10 bg-white/10 p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                <span className="leading-7 text-white/90">{point}</span>
              </div>
            ))}
          </div>
        </section>
      );

    case 'downloads':
      return (
        <ContentCard title={section.title}>
          <div className="grid gap-4 xl:grid-cols-2">
            {section.resources.map((resource) => (
              <div
                key={resource.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <FileText className="h-7 w-7 text-violet-600" />
                <p className="mt-4 font-bold">{resource.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {resource.description}
                </p>
                <button
                  className="mt-4 flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white"
                  onClick={() =>
                    alert('Download file will be connected in the next build.')
                  }
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
              </div>
            ))}
          </div>
        </ContentCard>
      );

    default:
      return null;
  }
}

function ContentCard({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl font-extrabold">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  text,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  text?: string;
  items?: string[];
}) {
  return (
    <div className="rounded-2xl border border-violet-200 bg-violet-50 p-6">
      <div className="flex items-center gap-2 font-bold text-violet-800">
        {icon}
        {title}
      </div>
      {text && <p className="mt-3 leading-7 text-slate-700">{text}</p>}
      {items && (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CalloutCard({ callout }: { callout: LessonCallout }) {
  const styles = {
    info: 'border-blue-200 bg-blue-50 text-blue-900',
    tip: 'border-amber-200 bg-amber-50 text-amber-900',
    warning: 'border-rose-200 bg-rose-50 text-rose-900',
    success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    important: 'border-violet-200 bg-violet-50 text-violet-900',
  };

  const icon =
    callout.tone === 'warning' ? (
      <AlertTriangle className="h-6 w-6" />
    ) : callout.tone === 'tip' ? (
      <Lightbulb className="h-6 w-6" />
    ) : callout.tone === 'success' ? (
      <CheckCircle2 className="h-6 w-6" />
    ) : (
      <Info className="h-6 w-6" />
    );

  return (
    <section className={`rounded-3xl border p-6 sm:p-8 ${styles[callout.tone]}`}>
      <div className="flex items-center gap-3 font-bold">
        {icon}
        <h3 className="text-xl">{callout.title}</h3>
      </div>
      <p className="mt-4 leading-8 opacity-80">{callout.text}</p>
    </section>
  );
}

function ComparisonCard({
  comparison,
}: {
  comparison: LessonComparison;
}) {
  return (
    <ContentCard title={comparison.title}>
      <div className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-600">
            {comparison.leftLabel}
          </p>
          <p className="mt-4 whitespace-pre-line leading-7 text-slate-700">
            {comparison.leftContent}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            {comparison.rightLabel}
          </p>
          <p className="mt-4 whitespace-pre-line leading-7 text-slate-700">
            {comparison.rightContent}
          </p>
        </div>
      </div>
      {comparison.explanation && (
        <p className="mt-5 rounded-xl bg-slate-100 p-4 leading-7 text-slate-700">
          {comparison.explanation}
        </p>
      )}
    </ContentCard>
  );
}

function DiagramCard({ diagram }: { diagram: LessonDiagram }) {
  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a1835] to-[#111f46] p-6 text-white shadow-xl sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
        Visual guide
      </p>
      <h2 className="mt-2 font-display text-3xl font-extrabold">
        {diagram.title}
      </h2>
      {diagram.description && (
        <p className="mt-3 max-w-3xl leading-7 text-white/60">
          {diagram.description}
        </p>
      )}

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {diagram.steps.map((step, index) => (
          <div
            key={step.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-5"
          >
            <div className="grid h-9 w-9 place-items-center rounded-full bg-amber-300 font-extrabold text-[#07152f]">
              {index + 1}
            </div>
            <p className="mt-4 font-bold">{step.title}</p>
            {step.description && (
              <p className="mt-2 text-sm leading-6 text-white/55">
                {step.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function CaseStudyCard({
  caseStudy,
}: {
  caseStudy: LessonCaseStudy;
}) {
  return (
    <ContentCard eyebrow="CASE STUDY" title={caseStudy.title}>
      <div className="grid gap-4 xl:grid-cols-2">
        <CaseBlock title="Scenario" text={caseStudy.scenario} />
        <CaseBlock title="Challenge" text={caseStudy.challenge} />
        <CaseBlock title="Solution" text={caseStudy.solution} />
        <CaseBlock title="Result" text={caseStudy.result} />
      </div>

      {caseStudy.steps && caseStudy.steps.length > 0 && (
        <div className="mt-6 space-y-3">
          {caseStudy.steps.map((step, index) => (
            <div
              key={step.id}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-600 font-bold text-white">
                {index + 1}
              </div>
              <div>
                <p className="font-bold">{step.title}</p>
                <p className="mt-2 leading-7 text-slate-600">{step.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </ContentCard>
  );
}

function CaseBlock({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
        {title}
      </p>
      <p className="mt-3 leading-7 text-slate-700">{text}</p>
    </div>
  );
}

function ExampleCard({ example }: { example: LessonExample }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="font-bold">{example.label}</p>
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(example.prompt);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
          }}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-3 py-2 text-xs font-bold text-white"
        >
          {copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">
        {example.prompt}
      </pre>
      {example.explanation && (
        <p className="mt-4 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">
          {example.explanation}
        </p>
      )}
    </div>
  );
}

function PracticeCard({
  lessonId,
  exercise,
}: {
  lessonId: string;
  exercise: PracticeExercise;
}) {
  const storageId = `${lessonId}:${exercise.id}`;
  const [answer, setAnswer] = useState(() =>
    readStoredValue(PRACTICE_KEY, storageId)
  );
  const [showHint, setShowHint] = useState(false);
  const [showModel, setShowModel] = useState(false);

  const saveAnswer = (value: string) => {
    setAnswer(value);
    writeStoredValue(PRACTICE_KEY, storageId, value);
  };

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
      <p className="font-bold text-emerald-950">{exercise.title}</p>
      <p className="mt-3 leading-7 text-emerald-950/70">
        {exercise.instructions}
      </p>

      {exercise.startingPrompt && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-white p-4">
          <p className="text-xs font-bold uppercase text-emerald-700">
            Starting prompt
          </p>
          <p className="mt-2 leading-7 text-slate-700">
            {exercise.startingPrompt}
          </p>
        </div>
      )}

      <textarea
        value={answer}
        onChange={(event) => saveAnswer(event.target.value)}
        placeholder={exercise.placeholder || 'Write your response here...'}
        className="mt-4 min-h-40 w-full rounded-xl border border-emerald-200 bg-white p-4 outline-none focus:border-violet-400"
      />

      <div className="mt-4 flex flex-wrap gap-3">
        {exercise.hint && (
          <button
            onClick={() => setShowHint(!showHint)}
            className="rounded-lg border border-emerald-300 bg-white px-4 py-2 text-sm font-bold text-emerald-800"
          >
            {showHint ? 'Hide hint' : 'Show hint'}
          </button>
        )}
        {exercise.modelAnswer && (
          <button
            onClick={() => setShowModel(!showModel)}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white"
          >
            {showModel ? 'Hide model answer' : 'Compare with model answer'}
          </button>
        )}
      </div>

      {showHint && exercise.hint && (
        <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          <strong>Hint:</strong> {exercise.hint}
        </div>
      )}

      {showModel && exercise.modelAnswer && (
        <div className="mt-4 rounded-xl bg-white p-4 text-sm leading-7 text-slate-700">
          <strong>Model answer:</strong> {exercise.modelAnswer}
        </div>
      )}
    </div>
  );
}

function QuizSection({
  lessonId,
  title,
  introduction,
  questions,
}: {
  lessonId: string;
  title: string;
  introduction?: string;
  questions: QuizQuestion[];
}) {
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem(QUIZ_KEY) || '{}')[lessonId] || {};
    } catch {
      return {};
    }
  });
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () =>
      questions.filter(
        (question) => answers[question.id] === question.correctOptionId
      ).length,
    [answers, questions]
  );

  const choose = (questionId: string, optionId: string) => {
    const next = { ...answers, [questionId]: optionId };
    setAnswers(next);

    let stored: Record<string, Record<string, string>> = {};
    try {
      stored = JSON.parse(localStorage.getItem(QUIZ_KEY) || '{}');
    } catch {
      stored = {};
    }
    stored[lessonId] = next;
    localStorage.setItem(QUIZ_KEY, JSON.stringify(stored));
  };

  return (
    <ContentCard eyebrow="KNOWLEDGE CHECK" title={title}>
      {introduction && (
        <p className="mb-6 leading-7 text-slate-600">{introduction}</p>
      )}

      <div className="space-y-6">
        {questions.map((question, questionIndex) => {
          const selected = answers[question.id];
          const isCorrect = selected === question.correctOptionId;

          return (
            <div
              key={question.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <p className="font-bold leading-7">
                {questionIndex + 1}. {question.question}
              </p>

              <div className="mt-4 grid gap-3">
                {question.options.map((option) => {
                  const chosen = selected === option.id;
                  const correct = option.id === question.correctOptionId;

                  let className =
                    'border-slate-200 bg-white hover:border-violet-300';

                  if (submitted && correct) {
                    className = 'border-emerald-400 bg-emerald-50';
                  } else if (submitted && chosen && !correct) {
                    className = 'border-rose-400 bg-rose-50';
                  } else if (chosen) {
                    className = 'border-violet-500 bg-violet-50';
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => choose(question.id, option.id)}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${className}`}
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-current text-xs font-bold">
                        {option.id.toUpperCase()}
                      </span>
                      <span className="flex-1 text-sm leading-6">
                        {option.text}
                      </span>
                      {submitted && correct && (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      )}
                      {submitted && chosen && !correct && (
                        <XCircle className="h-5 w-5 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-4 rounded-xl p-4 text-sm leading-6 ${
                    isCorrect
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  <strong>{isCorrect ? 'Correct.' : 'Review this answer.'}</strong>{' '}
                  {question.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={() => setSubmitted(true)}
        disabled={Object.keys(answers).length < questions.length}
        className="mt-6 rounded-xl bg-violet-700 px-6 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        Submit quiz
      </button>

      {submitted && (
        <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white">
          <p className="text-sm text-white/60">Your result</p>
          <p className="mt-1 text-3xl font-extrabold">
            {score} / {questions.length}
          </p>
        </div>
      )}
    </ContentCard>
  );
}

function Certificate({
  firstName,
  progress,
  onBack,
}: {
  firstName: string;
  progress: number;
  onBack: () => void;
}) {
  return (
    <div className="px-5 py-8 sm:px-8 lg:px-10">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-bold text-white/60"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to academy
      </button>

      <section className="mx-auto mt-8 max-w-5xl rounded-3xl border border-amber-400/40 bg-gradient-to-br from-[#07152f] via-[#10234c] to-[#061127] p-8 text-center shadow-2xl sm:p-14">
        <Trophy className="mx-auto h-16 w-16 text-amber-300" />
        <p className="mt-5 text-sm font-bold uppercase tracking-[0.25em] text-amber-300">
          Certificate of completion
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          AI Prompt Vault Academy
        </h1>
        <p className="mt-6 text-white/55">Awarded to</p>
        <p className="mt-2 font-display text-3xl font-extrabold text-amber-100">
          {firstName} K.
        </p>

        <div className="mx-auto mt-7 max-w-xl rounded-2xl border border-white/10 bg-white/5 p-5">
          {progress === 100 ? (
            <p className="font-bold text-emerald-300">
              Congratulations. Your certificate is unlocked.
            </p>
          ) : (
            <>
              <Lock className="mx-auto h-7 w-7 text-white/45" />
              <p className="mt-3 font-bold">Complete the course to unlock</p>
              <p className="mt-2 text-sm text-white/45">
                Current progress: {progress}%
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function readStoredValue(key: string, id: string): string {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '{}');
    return stored[id] || '';
  } catch {
    return '';
  }
}

function writeStoredValue(key: string, id: string, value: string) {
  let stored: Record<string, string> = {};
  try {
    stored = JSON.parse(localStorage.getItem(key) || '{}');
  } catch {
    stored = {};
  }
  stored[id] = value;
  localStorage.setItem(key, JSON.stringify(stored));
}