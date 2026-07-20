import { funnelConfig } from '../config/funnel.config';

/**
 * Stable Pexels photo IDs for each testimonial reviewer.
 * Realistic, professional portrait photographs of real people —
 * a diverse mix of ages, backgrounds, and professions.
 * Swap these for your own verified customer photos when ready.
 */
const PHOTO_IDS: Record<string, string> = {
  aisha: '1181686', // Mum of 2, UK
  daniel: '2379004', // Full-time employee, US
  priya: '1858175', // Student, India
  carla: '1130626', // Couple, Australia
  mike: '3777943', // Job seeker, Canada
  lina: '3763188', // Stay-at-home mum, Philippines
  jason: '3778602', // Reviewer
  sofia: '415829', // Reviewer
};

const DEFAULT_KEY = 'daniel';

function buildUrl(id: string, w: number, h: number, facepad: number): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop&crop=faces&facepad=${facepad}`;
}

/** Small circular avatar (card footer). */
export function avatarUrl(key?: string): string {
  const id = PHOTO_IDS[key ?? ''] ?? PHOTO_IDS[DEFAULT_KEY];
  return buildUrl(id, 200, 200, 2);
}

/** Large 4:3 portrait for the card image — generous headroom so the
 * full head and face display naturally without cropping. */
export function portraitUrl(key?: string): string {
  const id = PHOTO_IDS[key ?? ''] ?? PHOTO_IDS[DEFAULT_KEY];
  return buildUrl(id, 600, 450, 4);
}

/** Pull the testimonial avatars from the editable config. */
export function getTestimonialAvatars() {
  const stories = funnelConfig.presentation.memberStories;
  return stories.map((s) => ({ src: avatarUrl(s.avatar), alt: `${s.name} — ${s.role}` }));
}

const EXTRA_STORIES = [
  {
    name: 'Carla & Tom',
    role: 'Couple, Australia',
    quote: 'We replaced a side gig with this in 3 months. The automation does the work while we parent.',
    avatar: 'carla',
    location: 'Perth, AU',
    result: 'First sale in 9 days',
  },
  {
    name: 'Mike L.',
    role: 'Job seeker, Canada',
    quote: 'I went from zero to a working funnel in a weekend. The AI prompts are gold.',
    avatar: 'mike',
    location: 'Toronto, CA',
    result: 'Working funnel in 48h',
  },
  {
    name: 'Lina K.',
    role: 'Stay-at-home mum, Philippines',
    quote: 'I earn during naptime. Never thought a phone business could feel this real.',
    avatar: 'lina',
    location: 'Manila, PH',
    result: '$480 in first month',
  },
];

export type Story = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  location: string;
  result: string;
};

/** Merge editable member stories with extra rich-preview stories. */
export function getAllStories(): Story[] {
  const base = funnelConfig.presentation.memberStories.map((s) => ({
    name: s.name,
    role: s.role,
    quote: s.quote,
    avatar: s.avatar,
    location: '',
    result: '',
  }));
  return [...base, ...EXTRA_STORIES];
}
