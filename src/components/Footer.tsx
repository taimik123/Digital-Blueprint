import { funnelConfig } from '../config/funnel.config';

export default function Footer({ onLegalClick }: { onLegalClick?: (href: string) => void }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-navy-950 py-8 text-center text-white/60">
      <div className="container-funnel flex flex-col items-center gap-3 sm:flex-row sm:justify-between sm:text-left">
        <p className="text-xs">
          {funnelConfig.brand.name} — {funnelConfig.brand.tagline}
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
          {funnelConfig.footer.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                if (onLegalClick) {
                  e.preventDefault();
                  onLegalClick(l.href);
                }
              }}
              className="font-medium text-white/60 underline-offset-4 transition hover:text-gold-300 hover:underline"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="container-funnel mt-4 text-[11px] text-white/35">
        {funnelConfig.footer.copyright.replace('{year}', String(year))}
      </p>
    </footer>
  );
}
