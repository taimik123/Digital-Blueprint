import { useEffect, useRef, useState } from 'react';

type Props = {
  target: number;
  durationMs?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  formatWithCommas?: boolean;
};

/** Animated count-up that starts when the element scrolls into view. */
export default function AnimatedCounter({
  target,
  durationMs = 2200,
  className = '',
  prefix = '',
  suffix = '',
  formatWithCommas = true,
}: Props) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const start = performance.now();
            const tick = (now: number) => {
              const progress = Math.min((now - start) / durationMs, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.floor(eased * target));
              if (progress < 1) requestAnimationFrame(tick);
              else setValue(target);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, durationMs]);

  const formatted = formatWithCommas ? value.toLocaleString('en-US') : String(value);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
