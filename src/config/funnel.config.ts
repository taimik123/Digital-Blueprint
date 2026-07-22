/**
 * Digital Wealth Vault — Funnel Configuration
 * --------------------------------------------------------------
 * Edit this file to change the copy, pricing, testimonials,
 * Meta Pixel ID, member count and other funnel information.
 */

export const funnelConfig = {
  brand: {
    name: 'Digital Wealth Vault',
    tagline:
      'A flexible digital business system built around your life.',
    communityMembers: 46000,
    communityLabel: '46,000+ members',
    supportEmail: 'support@digitalwealthvault.com',
  },

  /**
   * Meta (Facebook) Pixel.
   * Replace this placeholder with your real Pixel ID before launching ads.
   */
  metaPixelId: 'YOUR_META_PIXEL_ID',

  /**
   * Social sharing information.
   */
  social: {
    title: 'Discover Digital Wealth Vault',
    description:
      'Explore digital marketing, artificial intelligence, digital products, automation and flexible online business systems.',
    shareImageUrl: '/og-image.svg',
    shareImageWidth: 1200,
    shareImageHeight: 630,
  },

  /**
   * Stage 1 — Lead-capture page
   */
  landing: {
    introVideoUrl: 'https://youtu.be/okj9mfTGsng',
    introVideoTitle:
      'Digital Wealth Vault × The Digital Income Blueprint',
    introWatchLabel: 'Watch Introduction',

    attentionLine:
      'For working parents, stay-at-home parents, employees, job seekers, students and beginners looking for flexible online business opportunities.',

    headline:
      'Build a Flexible Digital Business Around Your Family, Work and Life.',

    supporting:
      'Get the free Digital Income Blueprint and discover practical training, digital business resources, automation systems and AI tools you can use to build an online business from your phone or computer.',

    bullets: [
      'No previous experience or large audience required',
      'Designed to work alongside employment, parenting or studies',
      'Powered by digital systems, automation and AI tools',
    ],

    privacyLine: 'We respect your privacy. No spam.',

    submitLabel: 'YES, SEND ME THE BLUEPRINT NOW',

    stickyCtaLabel: 'Send Me The Blueprint',

    successMessage:
      'Your blueprint is ready. Continue to the presentation.',

    offerPreview: [
      'The Digital Income Blueprint',
      'Step-by-step video presentation',
      'AI business resources and templates',
      'Digital marketing and business systems',
    ],
  },

  /**
   * Stage 2 — Video sales presentation
   */
  presentation: {
    welcomeHeading: 'Welcome — Your Free Blueprint Is Ready',

    videoEmbedUrl:
    'https://www.youtube.com/embed/okj9mfTGsng',

    videoPoster:
      'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=1280',

    pdfUrl: '#download-blueprint-pdf',

    downloadLabel: 'Download The Blueprint PDF',

    howItWorks: [
      {
        step: '01',
        title: 'Choose your digital business direction',
        body:
          'Identify a practical digital product, service or online business model that matches your interests, skills and target audience.',
      },
      {
        step: '02',
        title: 'Build your digital business system',
        body:
          'Use structured business resources, planning systems, sales pages and marketing tools to prepare your online offer.',
      },
      {
        step: '03',
        title: 'Promote using AI and digital marketing',
        body:
          'Use AI-assisted content, social media strategies, email marketing and customer-attraction systems to reach the right audience.',
      },
      {
        step: '04',
        title: 'Generate revenue from direct sales',
        body:
          'Sell your approved digital products, services or licensed resources and retain the revenue from the direct sales you complete.',
      },
    ],

    whatsIncluded: [
      {
        title: 'Digital Business Resource Library',
        desc:
          'Premium guides, practical systems, templates and implementation resources.',
        icon: 'Package',
      },
      {
        title: 'AI Business Prompt Library',
        desc:
          'Practical prompts for content, marketing, sales, emails and business ideas.',
        icon: 'Sparkles',
      },
      {
        title: 'Business Automation Systems',
        desc:
          'Sales funnel, customer follow-up and digital-delivery frameworks.',
        icon: 'Workflow',
      },
      {
        title: 'Step-by-Step Training',
        desc:
          'Beginner-friendly guidance designed to help you implement each system.',
        icon: 'PlayCircle',
      },
      {
        title: 'Business Community Access',
        desc:
          'Connect with other creators and entrepreneurs building digital businesses.',
        icon: 'Users',
      },
      {
        title: 'Commercial and Reseller Licences',
        desc:
          'Selected packages include commercial or reseller permissions.',
        icon: 'BadgeCheck',
      },
    ],

    productExamples: [
      {
        title: 'AI Prompt Vault',
        price: 'Included Resource',
        cover: 'prompt-vault',
      },
      {
        title: 'Faceless Content Kit',
        price: 'Included Resource',
        cover: 'content-kit',
      },
      {
        title: 'Digital Planner Bundle',
        price: 'Included Resource',
        cover: 'planner-bundle',
      },
      {
        title: 'Email Automation Pack',
        price: 'Included Resource',
        cover: 'email-pack',
      },
    ],

    memberStories: [
      {
        name: 'Aisha M.',
        role: 'Mum of 2, UK',
        quote:
          'The structured resources helped me understand how to organise my first digital offer.',
        avatar: 'aisha',
      },
      {
        name: 'Daniel R.',
        role: 'Full-time employee, US',
        quote:
          'The AI tools and business templates helped me save hours of planning and writing.',
        avatar: 'daniel',
      },
      {
        name: 'Priya S.',
        role: 'Student, India',
        quote:
          'The step-by-step system made digital business feel much easier to understand.',
        avatar: 'priya',
      },
    ],
  },

  /**
   * Stage 2 — Package pricing
   */
  packages: [
    {
      id: 'starter',
      name: 'Starter Blueprint',
      price: 49,
      priceLabel: 'US$49',

      tagline:
        'Perfect for beginners ready to launch their first digital income stream.',

      color: 'slate',

      features: [
        'Complete Digital Business Blueprint',
        'AI Business Prompt Library',
        'Ready-to-Use Digital Product Collection',
        'Business Planning System',
        'Sales Page Templates',
        'Social Media Marketing Guide',
        'Personal Business Licence',
      ],

      licence:
        'Personal Business Licence — designed for individuals who want to build and operate their own digital business using the included resources. The original Digital Wealth Vault materials may not be resold, shared or redistributed.',

      reseller: false,

      badge: null,
    },

    {
      id: 'creator',
      name: 'Creator Blueprint',
      price: 149,
      priceLabel: 'US$149',

      tagline:
        'Everything in Starter, plus the complete creator toolkit to build, market and sell with confidence.',

      color: 'gold',

      features: [
        'Everything in Starter Blueprint',
        'Commercial Business Licence',
        'Faceless Content Business System',
        'Email Marketing System',
        'Sales Funnel Templates',
        'Content Creation Toolkit',
        'Branding Resources',
        'Customer Attraction Strategies',
        'AI Marketing Workflows',
        'Creator Community Access',
      ],

      licence:
        'Commercial Business Licence — create, customise and sell your own original digital products using the included strategies, systems and permitted resources. The original Digital Wealth Vault package may not be resold unless specifically authorised.',

      reseller: false,

      badge: 'Most Popular',
    },

    {
      id: 'business',
      name: 'Business Blueprint',
      price: 299,
      priceLabel: 'US$299',

      tagline:
        'Built for entrepreneurs ready to turn digital products into a serious online business.',

      color: 'emerald',

      features: [
        'Everything in Creator Blueprint',
        'Reseller Business Licence',
        'Business Automation System',
        'Digital Product Launch Framework',
        'Lead Generation Toolkit',
        'Client Acquisition Resources',
        'Sales Copy Library',
        'High-Converting Marketing Templates',
        'Business Growth Strategies',
        'Priority Support',
      ],

      licence:
        'Business Reseller Licence — qualifying members may promote and sell approved eligible Digital Wealth Vault resources according to the reseller licence terms and retain the revenue from their direct sales.',

      reseller: true,

      badge: 'Reseller Rights',
    },

    {
      id: 'premium',
      name: 'Premium Blueprint',
      price: 499,
      priceLabel: 'US$499',

      tagline:
        'The complete Digital Wealth Vault Business Ecosystem.',

      color: 'navy',

      features: [
        'Everything in Business Blueprint',
        'Premium Business and Reseller Licence',
        'Complete Digital Wealth Vault Library',
        'Business Scaling Framework',
        'Premium Automation Suite',
        'Advanced AI Marketing Systems',
        'High-Ticket Sales Strategies',
        'Premium Business Templates',
        'Private Mastermind Community',
        'Priority Support',
        'Exclusive Business Resources',
      ],

      licence:
        'Premium Business and Reseller Licence — provides the highest level of approved access, business resources and reseller privileges within the Digital Wealth Vault ecosystem, subject to the complete licence terms.',

      reseller: true,

      badge: 'Ultimate Access',
    },
  ],

  /**
   * Frequently asked questions
   */
  faqs: [
    {
      q: 'Do I need experience or a large audience?',
      a:
        'No. Digital Wealth Vault is designed to support beginners. The training and resources guide you through the process of selecting, building, marketing and selling a digital offer.',
    },
    {
      q: 'How much time will I need?',
      a:
        'The time required depends on your business goals and schedule. You can work through the system at your own pace and build around employment, parenting, studies or other responsibilities.',
    },
    {
      q: 'What are digital products?',
      a:
        'Digital products are resources delivered electronically, such as guides, templates, planners, prompt libraries, training materials and business toolkits.',
    },
    {
      q: 'What does a commercial licence mean?',
      a:
        'A commercial licence allows you to use approved resources and systems to create and sell your own original products or business materials, subject to the applicable licence terms.',
    },
    {
      q: 'What do reseller rights mean?',
      a:
        'Reseller rights allow qualifying Business and Premium members to sell specifically approved eligible resources according to the applicable reseller licence terms.',
    },
    {
      q: 'Is this a guaranteed-income programme?',
      a:
        'No. Digital Wealth Vault provides education, resources and licensing opportunities. Business results depend on your effort, implementation, skills, audience and market conditions.',
    },
    {
      q: 'How will customers pay me?',
      a:
        'You can connect an available payment provider to your own sales system. Payment-provider availability depends on your country and chosen platform.',
    },
    {
      q: 'What happens after purchasing?',
      a:
        'After successful payment, you receive access to the materials and permissions included with your selected package.',
    },
    {
      q: 'What if I am not satisfied?',
      a:
        'Refund eligibility is governed by the refund terms displayed during checkout. Because digital content can be accessed immediately, certain purchases may become non-refundable after access or download.',
    },
  ],

  /**
   * Stage 3 — Checkout
   */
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
      'I agree to the Terms and Conditions and understand that Digital Wealth Vault is an educational, business-resource and licensing programme.',

    licenceLabel:
      'I accept the licence terms for the selected package and confirm that I am 18 years or older.',

    submitLabel: 'Continue to Secure Payment',

    paymentNote:
      'You will be redirected to a secure payment provider to complete your purchase. Card details are not stored on this website.',

    successMessage: 'Redirecting to secure payment…',
  },

  /**
   * Founder section
   */
  founder: {
    photoUrl: '/founder-photo.png',

    name: 'Taimi K.',

    role: 'Founder of Digital Wealth Vault',

    location: 'Windhoek, Namibia',

    headline: "Hi, I'm Taimi K.",

    body: [
      'I created Digital Wealth Vault because I believe people should have access to practical digital skills and modern online business opportunities, regardless of where they live.',
      'After years of learning, researching and building digital solutions, I decided to create one complete platform that brings together artificial intelligence, digital products, automation, marketing and practical business resources.',
      'My mission is to help aspiring entrepreneurs, professionals, students and creators build valuable digital skills, launch online businesses with confidence and create new opportunities for themselves.',
    ],

    signature: 'Taimi K.',
  },

  /**
   * Disclaimers
   */
  disclaimers: {
    short:
      'Results vary according to effort, experience, implementation, audience and market conditions. Digital Wealth Vault is an educational and licensing programme and does not guarantee earnings.',

    earnings:
      'Earnings Disclaimer: Digital Wealth Vault provides educational materials, business resources, training and licensing opportunities. Any examples, testimonials or figures shown are illustrative and are not promises or guarantees of income. Your results depend on your effort, skills, implementation, audience, market conditions and other factors. There is no guarantee that you will earn money using these materials.',
  },

  /**
   * Footer
   */
  footer: {
    links: [
      {
        label: 'Terms and Conditions',
        href: '#terms',
      },
      {
        label: 'Privacy Policy',
        href: '#privacy',
      },
      {
        label: 'Earnings Disclaimer',
        href: '#earnings',
      },
    ],

    copyright:
      '© {year} Digital Wealth Vault. All rights reserved.',
  },
} as const;

/**
 * Standalone AI Prompt Vault checkout product.
 *
 * This remains available in case another part of the website imports it.
 * The Presentation Page no longer sells this product separately.
 */
export const promptVaultPackage = {
  id: 'ai-prompt-vault',

  name: 'AI Prompt Vault',

  price: 49,

  priceLabel: 'US$49',

  tagline:
    'A practical collection of ready-to-use AI business prompts.',

  color: 'navy',

  features: [
    'Ready-to-use AI business prompts',
    'Content and social-media prompts',
    'Digital product and business ideas',
    'Email and marketing copy prompts',
    'Beginner-friendly instructions',
    'Instant digital access after purchase',
  ],

  licence:
    'Personal-use licence — for your own learning, content creation and business use. The original vault may not be resold, shared or redistributed.',

  reseller: false,

  badge: 'Digital Resource',
} as const;

export type FunnelConfig = typeof funnelConfig;

export type Package =
  | (typeof funnelConfig.packages)[number]
  | typeof promptVaultPackage;

export type FAQ = (typeof funnelConfig.faqs)[number];