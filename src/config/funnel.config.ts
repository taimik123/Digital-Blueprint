/**
 * Digital Income Blueprint — Funnel Configuration
 * --------------------------------------------------------------
 * Edit this file to change every piece of copy, pricing, testimonials,
 * Meta Pixel ID, member count, etc. across the entire funnel.
 */

export const funnelConfig = {
  brand: {
    name: 'Digital Income Blueprint',
    tagline: 'A flexible digital business system built around your life.',
    communityMembers: 46000,
    communityLabel: '46,000+ members',
    supportEmail: 'support@digitalincomeblueprint.com',
  },

  /**
   * Meta (Facebook) Pixel — placeholder ID only.
   * Replace with your real Pixel ID before launching ads.
   */
  metaPixelId: 'YOUR_META_PIXEL_ID',

  /**
   * Open Graph / social share metadata (used in index.html + share image).
   */
  social: {
    title: 'Discover the Digital Income Blueprint',
    description:
      'See how over 46,000 members are exploring digital marketing, artificial intelligence, digital products, automation, and flexible online business systems.',
    shareImageUrl: '/og-image.svg',
    shareImageWidth: 1200,
    shareImageHeight: 630,
  },

  /** Stage 1 — lead-capture page copy */
  landing: {
    /** Official promotional introduction video (YouTube).
     * Shown prominently beneath the hero headline + CTA. Autoplays muted;
     * falls back to a "Watch Introduction" button if autoplay is blocked. */
    introVideoUrl: 'https://youtu.be/okj9mfTGsng',
    introVideoTitle: 'Digital Wealth Vault × The Digital Income Blueprint',
    introWatchLabel: 'Watch Introduction',
    attentionLine:
      'For working parents, stay-at-home parents, employees, job seekers, students & beginners looking for flexible online business opportunities.',
    headline: 'Build a Flexible Digital Business Around Your Family, Work & Life.',
    supporting:
      'Get the free Digital Income Blueprint — step-by-step training, ready-to-sell digital products, automation, and AI tools you can run from your phone in a few focused hours a week.',
    bullets: [
      'No experience or big audience required',
      'Works alongside a job, parenting, or studies',
      'Built on automation + AI — not cold calling',
    ],
    privacyLine: 'We respect your privacy. No spam.',
    submitLabel: 'YES, SEND ME THE BLUEPRINT NOW',
    stickyCtaLabel: 'Send Me The Blueprint',
    successMessage: 'Your blueprint is on the way — check your inbox!',
    offerPreview: [
      'The Digital Income Blueprint (PDF guide)',
      'A step-by-step video lesson',
      'AI prompt library & templates',
      'Digital product covers ready to sell',
    ],
  },

  /** Stage 2 — video sales presentation */
  presentation: {
    welcomeHeading: 'Welcome — Your Free Blueprint Is Ready',
    videoEmbedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoPoster:
      'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=1280',
    pdfUrl: '#download-blueprint-pdf',
    downloadLabel: 'Download The Blueprint PDF',
    howItWorks: [
      {
        step: '01',
        title: 'Pick your digital product',
        body: 'Choose from a library of ready-made digital products — templates, guides, planners, AI prompt packs — all crafted to sell online.',
      },
      {
        step: '02',
        title: 'Set up your automated funnel',
        body: 'Plug your product into the simple funnel template. Automation handles delivery, follow-up emails, and payment confirmation.',
      },
      {
        step: '03',
        title: 'Promote with AI + organic reach',
        body: 'Use the included AI prompt resources to write posts, ads, and emails in minutes. Share across social platforms — no paid ads required.',
      },
      {
        step: '04',
        title: 'Earn from direct sales',
        body: 'When someone buys through your funnel, you keep the revenue from the direct sales you complete — according to your licence terms.',
      },
    ],
    whatsIncluded: [
      { title: 'Digital Product Library', desc: 'Done-for-you guides, templates & planners you can sell today.', icon: 'Package' },
      { title: 'AI Prompt Resources', desc: '100+ prompts for content, emails, ads & product ideas.', icon: 'Sparkles' },
      { title: 'Automation Templates', desc: 'Funnel, email & delivery blueprints that run on autopilot.', icon: 'Workflow' },
      { title: 'Step-by-Step Video Training', desc: 'Beginner-friendly lessons you can follow on your phone.', icon: 'PlayCircle' },
      { title: 'Community Access', desc: 'Join 46,000+ members learning and sharing daily.', icon: 'Users' },
      { title: 'Reseller & Commercial Rights', desc: 'Sell eligible products and keep 100% of direct sales revenue.', icon: 'BadgeCheck' },
    ],
    productExamples: [
      { title: 'AI Prompt Vault', price: 'Sold at $49', cover: 'prompt-vault' },
      { title: 'Faceless Content Kit', price: 'Sold at $39', cover: 'content-kit' },
      { title: 'Digital Planner Bundle', price: 'Sold at $27', cover: 'planner-bundle' },
      { title: 'Email Automation Pack', price: 'Sold at $59', cover: 'email-pack' },
    ],
    memberStories: [
      { name: 'Aisha M.', role: 'Mum of 2, UK', quote: 'I made my first sale within a week — around naptime.', avatar: 'aisha' },
      { name: 'Daniel R.', role: 'Full-time employee, US', quote: 'The AI prompts saved me hours. I run my funnel on lunch breaks.', avatar: 'daniel' },
      { name: 'Priya S.', role: 'Student, India', quote: 'No audience, no problem. The templates did the heavy lifting.', avatar: 'priya' },
    ],
  },

  /** Stage 2 — packages */
  packages: [
    {
      id: 'starter',
      name: 'Starter Blueprint',
      price: 30,
      priceLabel: 'US$30',
      tagline: 'Everything you need to launch your first digital product.',
      color: 'slate',
      features: [
        'Digital Product Library (10 products)',
        'Beginner video training (5 lessons)',
        'Basic funnel template',
        'Community access',
        'Personal-use licence',
      ],
      licence: 'Personal-use licence — for your own learning and use only. No resale rights.',
      reseller: false,
      badge: null,
    },
    {
      id: 'creator',
      name: 'Creator Blueprint',
      price: 100,
      priceLabel: 'US$100',
      tagline: 'For creators ready to publish and sell their own products.',
      color: 'gold',
      features: [
        'Digital Product Library (30 products)',
        'Full video training (20+ lessons)',
        'Advanced funnel + email automation',
        'AI prompt starter pack (50 prompts)',
        'Community + weekly Q&A',
        'Commercial licence',
      ],
      licence:
        'Commercial licence — create, modify, and sell your own digital products built from the library. You keep 100% of your direct sales revenue.',
      reseller: false,
      badge: 'Most Popular',
    },
    {
      id: 'business',
      name: 'Business Blueprint',
      price: 300,
      priceLabel: 'US$300',
      tagline: 'Resell eligible licensed packages and keep the revenue.',
      color: 'emerald',
      features: [
        'Everything in Creator Blueprint',
        'Digital Product Library (60+ products)',
        'Full AI prompt vault (200+ prompts)',
        'Done-for-you funnel + ad templates',
        'Priority community + monthly coaching',
        'Reseller licence (eligible packages)',
      ],
      licence:
        'Reseller licence — qualifying members may sell eligible licensed packages at the approved retail price and retain revenue from direct sales they personally complete, according to the licence terms.',
      reseller: true,
      badge: 'Reseller Rights',
    },
    {
      id: 'premium',
      name: 'Premium Blueprint',
      price: 900,
      priceLabel: 'US$900',
      tagline: 'Full reseller rights + premium coaching and support.',
      color: 'navy',
      features: [
        'Everything in Business Blueprint',
        'Full product library + future releases',
        'Priority 1:1 onboarding call',
        'Private mentor channel',
        'White-label funnel branding',
        'Premium reseller licence (all eligible packages)',
      ],
      licence:
        'Premium reseller licence — qualifying members may sell all eligible licensed packages at the approved retail price and retain revenue from direct sales they personally complete, according to the licence terms.',
      reseller: true,
      badge: 'Full Reseller',
    },
  ],

  faqs: [
    {
      q: 'Do I need any experience or a big audience?',
      a: 'No. The Blueprint is designed for complete beginners. The video training walks you through every step, and the templates + AI prompts do the heavy lifting — no existing audience required.',
    },
    {
      q: 'How much time does this take each week?',
      a: 'Most members start with 30–60 focused minutes a day. Because the funnels are automated, most of the work is upfront setup; after that, your system runs on autopilot.',
    },
    {
      q: 'What are digital products and what do I actually sell?',
      a: 'Digital products are downloadable guides, templates, planners, and AI prompt packs. You sell access to them through your funnel — no inventory, no shipping, no overhead.',
    },
    {
      q: 'What does "reseller rights" actually mean?',
      a: 'On Business and Premium packages, qualifying members may sell eligible licensed packages at the approved retail price and retain revenue from the direct sales they personally complete, according to the licence terms. You are responsible for running your own sales activity.',
    },
    {
      q: 'Is this a get-rich-quick scheme?',
      a: 'No. This is an educational and licensing program. Building a real online income takes consistent effort. We share what works, but your results depend on your own effort and market conditions — see the Earnings Disclaimer.',
    },
    {
      q: 'How do I get paid?',
      a: 'You connect your own payment processor (e.g. Stripe, PayPal) to your funnel. Direct sales you complete are paid directly to you, according to your licence terms.',
    },
    {
      q: 'What if I am not happy?',
      a: 'Every package comes with a 14-day satisfaction guarantee. If you are not satisfied, contact support within 14 days of purchase for a full refund of the package fee.',
    },
  ],

  /** Stage 3 — checkout fields & labels */
  checkout: {
    fields: {
      fullName: 'Full name',
      email: 'Email address',
      whatsapp: 'WhatsApp number',
      country: 'Country',
      referralCode: 'Referral code (optional)',
      promoCode: 'Promo code (optional)',
    },
    termsLabel:
      'I agree to the Terms and Conditions and understand this is an educational and licensing program.',
    licenceLabel:
      'I accept the licence terms for the selected package and confirm I am 18 or older.',
    submitLabel: 'Continue to Secure Payment',
    paymentNote:
      'You will be redirected to a secure payment provider to complete your purchase. No card details are stored on this site.',
    successMessage: 'Redirecting to secure payment…',
  },

  /** Founder section — shown directly before the Customer Testimonials. */
  founder: {
    photoUrl: '/founder-photo.png',
    name: 'Taimi K.',
    role: 'Founder of Digital Wealth Vault',
    location: 'Windhoek, Namibia',
    headline: "Hi, I'm Taimi K.",
    body: [
      'I created Digital Wealth Vault because I believe everyone deserves the opportunity to build digital skills and create sustainable online income, regardless of where they live.',
      'After years of learning, researching, and building digital solutions, I decided to create one complete platform that brings together AI, digital products, automation, marketing, and practical business resources in one place.',
      'My mission is to help aspiring entrepreneurs, professionals, students, and creators build real digital skills, launch online businesses with confidence, and create opportunities that can change their future.',
    ],
    signature: 'Taimi K.',
  },

  disclaimers: {
    short:
      'Results are not typical and vary based on effort, market conditions, and many other factors. This page is an educational offer, not a guarantee of income. See the Earnings Disclaimer for full details.',
    earnings:
      'Earnings Disclaimer: This program provides education, training, and licensing for digital products. Figures and testimonials shown are illustrative and are not promises of income. Your results depend on your own effort, skill, market conditions, and many other factors. There is no guarantee that you will earn any money using the techniques and ideas in these materials.',
  },

  footer: {
    links: [
      { label: 'Terms and Conditions', href: '#terms' },
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Earnings Disclaimer', href: '#earnings' },
    ],
    copyright: '© {year} Digital Income Blueprint. All rights reserved.',
  },
} as const;

export type FunnelConfig = typeof funnelConfig;
export type Package = (typeof funnelConfig.packages)[number];
export type FAQ = (typeof funnelConfig.faqs)[number];
