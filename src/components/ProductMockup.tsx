import { FileText, PlayCircle, Sparkles, Laptop, BookOpen, Bot } from 'lucide-react';

/**
 * Visually rich product mockup for the lead-capture page.
 * Combines a laptop dashboard, a PDF guide, a video lesson, digital product
 * covers, and AI prompt resources into a single hero composition. Built with
 * pure CSS/SVG (no external images required) so it always renders.
 */
export default function ProductMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Glow */}
      <div className="absolute inset-0 -z-10 bg-radial-gold blur-2xl" />

      {/* Laptop dashboard */}
      <div className="relative mx-auto w-full max-w-md animate-fadeUp rounded-2xl border border-white/10 bg-gradient-to-b from-navy-800 to-navy-950 p-3 shadow-deep">
        <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-3 text-[10px] font-semibold text-white/40">digitalincomeblueprint.com / dashboard</span>
        </div>
        <div className="rounded-xl bg-navy-950/80 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold-400/80">Today</p>
              <p className="font-display text-2xl font-extrabold text-white">$1,284.00</p>
            </div>
            <Laptop className="h-6 w-6 text-gold-400" />
          </div>
          <div className="mt-4 flex h-20 items-end gap-1.5">
            {[40, 65, 35, 80, 55, 90, 70, 100, 75, 95, 60, 88].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-gold-600/40 to-gold-400"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <Stat label="Sales" value="38" />
            <Stat label="Visitors" value="1.2k" />
            <Stat label="Conv." value="3.1%" />
          </div>
        </div>
      </div>

      {/* Floating PDF guide */}
      <FloatCard className="absolute -left-4 top-24 w-40 sm:-left-10" delay="0s">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-rose-500/15 p-2 text-rose-300">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white/50">PDF Guide</p>
            <p className="text-xs font-bold text-white">The Blueprint</p>
          </div>
        </div>
      </FloatCard>

      {/* Floating video lesson */}
      <FloatCard className="absolute -right-3 top-10 w-44 sm:-right-8" delay="1.2s">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-gold-500/15 p-2 text-gold-300">
            <PlayCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white/50">Video Lesson</p>
            <p className="text-xs font-bold text-white">Step-by-step</p>
          </div>
        </div>
      </FloatCard>

      {/* Floating AI prompts */}
      <FloatCard className="absolute -right-4 bottom-16 w-44 sm:-right-12" delay="0.6s">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-emerald-500/15 p-2 text-emerald-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white/50">AI Prompts</p>
            <p className="text-xs font-bold text-white">200+ resources</p>
          </div>
        </div>
      </FloatCard>

      {/* Floating product cover */}
      <FloatCard className="absolute -left-3 bottom-6 w-40 sm:-left-10" delay="1.8s">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-sky-500/15 p-2 text-sky-300">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white/50">Digital Product</p>
            <p className="text-xs font-bold text-white">Ready to sell</p>
          </div>
        </div>
      </FloatCard>

      {/* Bot badge */}
      <div className="absolute -bottom-4 left-1/2 z-20 -translate-x-1/2 animate-floatY">
        <div className="flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-900/90 px-4 py-2 text-xs font-bold text-gold-300 shadow-gold backdrop-blur">
          <Bot className="h-4 w-4" />
          AI-assisted automation
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/5 py-2">
      <p className="text-sm font-extrabold text-white">{value}</p>
      <p className="text-[9px] uppercase tracking-wider text-white/40">{label}</p>
    </div>
  );
}

function FloatCard({ children, className, delay }: { children: React.ReactNode; className?: string; delay?: string }) {
  return (
    <div
      className={`z-10 rounded-xl border border-white/10 bg-navy-800/90 p-3 shadow-deep backdrop-blur animate-floatYSlow ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}
