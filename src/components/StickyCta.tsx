type Props = {
  label: string;
  onClick: () => void;
  visible?: boolean;
};

/**
 * Mobile sticky call-to-action bar that stays pinned to the bottom of the
 * viewport on small screens. Hidden on desktop (the main form/button is
 * already visible there).
 */
export default function StickyCta({ label, onClick, visible = true }: Props) {
  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-500/30 bg-navy-950/95 px-4 py-3 backdrop-blur-md sm:hidden">
      <button
        type="button"
        onClick={onClick}
        className="btn-gold w-full animate-pulseGlow text-base"
      >
        {label}
      </button>
    </div>
  );
}
