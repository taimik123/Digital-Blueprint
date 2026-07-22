import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

import LandingPage from './pages/LandingPage';
import PresentationPage from './pages/PresentationPage';
import CheckoutPage from './pages/CheckoutPage';
import MemberDashboard from './pages/MemberDashboard';
import AcademyApp from './academy/AcademyApp';

import { insertLead } from './lib/supabase';

import {
  initMetaPixel,
  trackPageView,
  trackLead,
  trackViewContent,
  trackInitiateCheckout,
} from './lib/metaPixel';

import {
  funnelConfig,
  type Package as Pkg,
} from './config/funnel.config';

type Stage =
  | 'landing'
  | 'presentation'
  | 'checkout'
  | 'member'
  | 'academy';

type Lead = {
  firstName: string;
  email: string;
};

type Utms = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  ref?: string;
};

/**
 * Pull UTM parameters and referral information from
 * the visitor's URL when the application first loads.
 */
function captureUtms(): Utms {
  if (typeof window === 'undefined') {
    return {};
  }

  const params = new URLSearchParams(
    window.location.search
  );

  const get = (key: string) =>
    params.get(key) ?? undefined;

  return {
    utm_source: get('utm_source'),
    utm_medium: get('utm_medium'),
    utm_campaign: get('utm_campaign'),
    utm_content: get('utm_content'),
    utm_term: get('utm_term'),
    ref: get('ref') ?? get('referral'),
  };
}

/**
 * Development preview links:
 *
 * Member Vault:
 * http://localhost:5173/?dashboard=1
 *
 * Digital Wealth Academy:
 * http://localhost:5173/?academy=1
 */
function getInitialStage(): Stage {
  if (typeof window === 'undefined') {
    return 'landing';
  }

  const params = new URLSearchParams(
    window.location.search
  );

  if (params.get('academy') === '1') {
    return 'academy';
  }

  if (params.get('dashboard') === '1') {
    return 'member';
  }

  return 'landing';
}

/**
 * Keep the browser URL synchronized with the current
 * member-area screen.
 */
function updatePreviewUrl(stage: Stage) {
  if (typeof window === 'undefined') {
    return;
  }

  const url = new URL(window.location.href);

  url.searchParams.delete('dashboard');
  url.searchParams.delete('academy');

  if (stage === 'member') {
    url.searchParams.set('dashboard', '1');
  }

  if (stage === 'academy') {
    url.searchParams.set('academy', '1');
  }

  window.history.replaceState(
    {},
    '',
    `${url.pathname}${url.search}${url.hash}`
  );
}

export default function App() {
  const [stage, setStage] = useState<Stage>(
    getInitialStage
  );

  const [lead, setLead] =
    useState<Lead | null>(null);

  const [leadId, setLeadId] =
    useState<string | null>(null);

  const [selectedPackage, setSelectedPackage] =
    useState<Pkg | null>(null);

  const [submitting, setSubmitting] =
    useState(false);

  const utms = useMemo<Utms>(
    () => captureUtms(),
    []
  );

  /*
   * Initialise the Meta Pixel and record the first
   * page view.
   */
  useEffect(() => {
    initMetaPixel();
    trackPageView();
  }, []);

  /*
   * Record a page view whenever the visitor enters a
   * different funnel or learning stage.
   */
  useEffect(() => {
    trackPageView(stage);
  }, [stage]);

  /**
   * Change application stage and move the visitor
   * back to the top of the page.
   */
  const moveToStage = (nextStage: Stage) => {
    setStage(nextStage);
    updatePreviewUrl(nextStage);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  /**
   * Stage 1 → Stage 2
   *
   * Store the lead, fire the Lead event and open the
   * presentation page.
   */
  const handleLeadSubmit = async (
    data: Lead
  ) => {
    setSubmitting(true);
    setLead(data);

    try {
      const { data: row, error } =
        await insertLead({
          first_name: data.firstName,
          email: data.email,
          source: 'landing',
          ...utms,
        });

      if (!error && row?.id) {
        setLeadId(row.id);
      }
    } catch (error) {
      console.warn(
        'Lead insert failed:',
        error
      );
    }

    trackLead({
      content_name:
        'Digital Income Blueprint — Free PDF + Video',
    });

    window.setTimeout(() => {
      setSubmitting(false);
      setStage('presentation');

      trackViewContent({
        content_name:
          'Blueprint Presentation',
        content_ids: ['blueprint'],
      });

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }, 600);
  };

  /**
   * Stage 2 → Stage 3
   *
   * Save the selected package, record the checkout
   * event and open checkout.
   */
  const handleSelectPackage = (pkg: Pkg) => {
    setSelectedPackage(pkg);

    trackInitiateCheckout({
      content_name: pkg.name,
      content_ids: [pkg.id],
      value: pkg.price,
      currency: 'USD',
      num_items: 1,
    });

    setStage('checkout');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  /**
   * Temporary member-area sign-out.
   *
   * Supabase authentication will replace this later.
   */
  const handleMemberLogout = () => {
    setStage('landing');
    setLead(null);
    setLeadId(null);
    setSelectedPackage(null);

    if (typeof window !== 'undefined') {
      const url = new URL(
        window.location.href
      );

      url.searchParams.delete('dashboard');
      url.searchParams.delete('academy');

      window.history.replaceState(
        {},
        '',
        `${url.pathname}${url.search}${url.hash}`
      );

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  /**
   * Standalone Digital Wealth Academy.
   */
  if (stage === 'academy') {
    return (
      <AcademyApp
        firstName={
          lead?.firstName || 'Taimi'
        }
        onExit={() =>
          moveToStage('member')
        }
      />
    );
  }

  /**
   * Existing Member Vault.
   *
   * The Academy launch panel is placed above the
   * existing dashboard, so MemberDashboard does not
   * need to be replaced.
   */
  if (stage === 'member') {
    return (
      <div className="relative">
        <MemberDashboard
          firstName={
            lead?.firstName || 'Taimi'
          }
          onLogout={handleMemberLogout}
        />

        <button
          type="button"
          onClick={() =>
            moveToStage('academy')
          }
          className="
            fixed bottom-6 right-6 z-[100]
            hidden items-center gap-3
            rounded-2xl border border-amber-300/40
            bg-gradient-to-r from-violet-700
            via-indigo-700 to-blue-700
            px-5 py-4 text-left text-white
            shadow-[0_22px_60px_rgba(76,29,149,0.45)]
            transition duration-300
            hover:-translate-y-1
            hover:shadow-[0_26px_75px_rgba(76,29,149,0.6)]
            sm:flex
          "
        >
          <span
            className="
              grid h-11 w-11 place-items-center
              rounded-xl bg-amber-300
              text-[#07152f]
            "
          >
            <GraduationCap className="h-6 w-6" />
          </span>

          <span>
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              New learning experience
            </span>

            <span className="mt-1 block text-sm font-extrabold">
              Launch AI Prompt Vault Academy
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            moveToStage('academy')
          }
          className="
            fixed bottom-4 left-4 right-4 z-[100]
            flex items-center justify-center gap-2
            rounded-xl bg-gradient-to-r
            from-violet-700 to-indigo-700
            px-5 py-4 text-sm font-extrabold
            text-white shadow-2xl sm:hidden
          "
        >
          <GraduationCap className="h-5 w-5" />
          Launch AI Prompt Vault Academy
        </button>
      </div>
    );
  }

  if (
    stage === 'checkout' &&
    selectedPackage
  ) {
    return (
      <CheckoutPage
        pkg={selectedPackage}
        lead={lead}
        leadId={leadId}
        onBack={() =>
          setStage('presentation')
        }
        onPaymentSuccess={() => {
          moveToStage('member');
        }}
      />
    );
  }

  if (stage === 'presentation') {
    return (
      <PresentationPage
        lead={lead}
        onSelectPackage={
          handleSelectPackage
        }
      />
    );
  }

  return (
    <LandingPage
      onSubmit={handleLeadSubmit}
      submitting={submitting}
    />
  );
}

/*
 * Keep funnelConfig referenced so tree-shaking does
 * not drop the editable configuration file from
 * type-aware tooling.
 */
void funnelConfig;