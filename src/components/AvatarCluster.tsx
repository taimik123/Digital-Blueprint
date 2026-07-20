import { getTestimonialAvatars } from '../lib/testimonials';

type Avatar = { src: string; alt: string };

/**
 * Round avatar cluster used to visually establish social proof.
 * Pulls from the editable testimonials config via the helper in lib/testimonials.
 */
export default function AvatarCluster({ avatars, size = 'md' }: { avatars?: Avatar[]; size?: 'sm' | 'md' | 'lg' }) {
  const list = avatars ?? getTestimonialAvatars().slice(0, 5);
  const dims = size === 'lg' ? 'h-12 w-12' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const ring = 'ring-2 ring-navy-900';

  return (
    <div className="flex items-center -space-x-3">
      {list.map((a, i) => (
        <img
          key={i}
          src={a.src}
          alt={a.alt}
          loading="lazy"
          className={`${dims} ${ring} rounded-full object-cover shadow-deep`}
          style={{ zIndex: list.length - i }}
        />
      ))}
      <span
        className={`${dims} ${ring} flex items-center justify-center rounded-full bg-gold-500 text-[10px] font-extrabold text-navy-950`}
        style={{ zIndex: 0 }}
      >
        +46k
      </span>
    </div>
  );
}
