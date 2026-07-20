import { useEffect, useMemo, useState } from 'react';
import LandingPage from './pages/LandingPage';
import PresentationPage from './pages/PresentationPage';
import CheckoutPage from './pages/CheckoutPage';
import { insertLead } from './lib/supabase';
import { initMetaPixel, trackPageView, trackLead, trackViewContent, trackInitiateCheckout } from './lib/metaPixel';
import { funnelConfig, type Package as Pkg } from './config/funnel.config';

type Stage = 'landing' | 'presentation' | 'checkout';

type Lead = { firstName: string; email: string };

type Utms = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  ref?: string;
};

/** Pull UTM params + ref from the ad URL once, on load. */
function captureUtms(): Utms {
  if (typeof window === 'undefined') return {};
  const p = new URLSearchParams(window.location.search);
  const get = (k: string) => p.get(k) ?? undefined;
  return {
    utm_source: get('utm_source'),
    utm_medium: get('utm_medium'),
    utm_campaign: get('utm_campaign'),
    utm_content: get('utm_content'),
    utm_term: get('utm_term'),
    ref: get('ref') ?? get('referral'),
  };
}

export default function App() {
  const [stage, setStage] = useState<Stage>('landing');
  const [lead, setLead] = useState<Lead | null>(null);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<Pkg | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const utms = useMemo<Utms>(() => captureUtms(), []);

  // Initialise Meta Pixel + fire PageView on first load.
  useEffect(() => {
    initMetaPixel();
    trackPageView();
  }, []);

  // Fire PageView whenever the stage changes.
  useEffect(() => {
    trackPageView(stage);
  }, [stage]);

  /** Stage 1 → Stage 2: persist the lead, fire Lead pixel, advance. */
  const handleLeadSubmit = async (data: Lead) => {
    setSubmitting(true);
    setLead(data);

    // Persist lead to Supabase (best-effort — funnel still advances on error).
    try {
      const { data: row, error } = await insertLead({
        first_name: data.firstName,
        email: data.email,
        source: 'landing',
        ...utms,
      });
      if (!error && row?.id) setLeadId(row.id);
    } catch (err) {
      console.warn('Lead insert failed:', err);
    }

    // Fire Meta Pixel Lead event (no-op until a real Pixel ID is set).
    trackLead({ content_name: 'Digital Income Blueprint — Free PDF + Video' });

    // Brief beat so the visitor sees the success state of the button.
    setTimeout(() => {
      setSubmitting(false);
      setStage('presentation');
      trackViewContent({ content_name: 'Blueprint Presentation', content_ids: ['blueprint'] });
      window.scrollTo({ top: 0 });
    }, 600);
  };

  /** Stage 2 → Stage 3: package chosen, fire InitiateCheckout, advance. */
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
    window.scrollTo({ top: 0 });
  };

  if (stage === 'checkout' && selectedPackage) {
    return (
      <CheckoutPage
        pkg={selectedPackage}
        lead={lead}
        leadId={leadId}
        onBack={() => setStage('presentation')}
      />
    );
  }

  if (stage === 'presentation') {
    return <PresentationPage lead={lead} onSelectPackage={handleSelectPackage} />;
  }

  return <LandingPage onSubmit={handleLeadSubmit} submitting={submitting} />;
}

// Keep funnelConfig referenced so tree-shaking doesn't drop the editable file
// from type-aware tooling — it is the source of truth for the whole funnel.
void funnelConfig;
