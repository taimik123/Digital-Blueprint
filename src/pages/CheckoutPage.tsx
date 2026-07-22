import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Lock,
  ShieldCheck,
  Check,
  Loader2,
  Tag,
  Globe,
  Phone,
  Mail,
  User,
  BadgeCheck,
  ArrowRight,
} from 'lucide-react';
import { funnelConfig, type Package as Pkg } from '../config/funnel.config';
import { initiatePayTodayPayment } from '../lib/payment';
import { insertOrder } from '../lib/supabase';
import { trackPurchase } from '../lib/metaPixel';

type Props = {
  pkg: Pkg;
  lead: { firstName: string; email: string } | null;
  leadId?: string | null;
  onBack: () => void;
  onPaymentSuccess: () => void;
};

const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'New Zealand',
  'Ireland', 'India', 'Philippines', 'South Africa', 'Nigeria', 'Kenya',
  'United Arab Emirates', 'Saudi Arabia', 'Singapore', 'Malaysia', 'Other',
];

export default function CheckoutPage({
  pkg,
  lead,
  leadId,
  onBack,
  onPaymentSuccess,
}: Props) {
  const cfg = funnelConfig.checkout;
  const [form, setForm] = useState({
    fullName: lead?.firstName ?? '',
    email: lead?.email ?? '',
    whatsapp: '',
    country: '',
    referralCode: '',
    promoCode: '',
  });
  const [terms, setTerms] = useState(false);
  const [licence, setLicence] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [promoApplied, setPromoApplied] = useState(false);

  // Promo: "BLUEPRINT10" = 10% off (placeholder logic).
  const discount = useMemo(() => {
    if (!promoApplied) return 0;
    if (form.promoCode.trim().toUpperCase() === 'BLUEPRINT10') return pkg.price * 0.1;
    return 0;
  }, [promoApplied, form.promoCode, pkg.price]);

  const total = Math.max(pkg.price - discount, 0);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handlePromo = () => {
    if (!form.promoCode.trim()) return;
    setPromoApplied(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim()) return fail('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return fail('Please enter a valid email address.');
    if (form.whatsapp.replace(/\D/g, '').length < 7) return fail('Please enter a valid WhatsApp number.');
    if (!form.country) return fail('Please select your country.');
    if (!terms) return fail('Please accept the Terms and Conditions to continue.');
    if (!licence) return fail('Please accept the licence terms to continue.');

    setStatus('submitting');

    try {
      // Persist the pending order to Supabase (single source of truth).
      const { error: orderError } = await insertOrder({
        lead_id: leadId,
        first_name: form.fullName.trim(),
        email: form.email.trim(),
        whatsapp: form.whatsapp.trim(),
        country: form.country,
        package_id: pkg.id,
        package_name: pkg.name,
        amount_usd: total,
        referral_code: form.referralCode.trim() || undefined,
        promo_code: form.promoCode.trim() || undefined,
        terms_accepted: terms,
        licence_accepted: licence,
      });

      if (orderError) {
        // Order persistence failed, but we still surface the secure-payment
        // redirect so the visitor is never blocked by a backend hiccup.
        console.warn('Order insert failed:', orderError.message);
      }

      // Call the placeholder payment function (no credentials in frontend).
      const result = await initiatePayTodayPayment({
        packageId: pkg.id,
        packageName: pkg.name,
        amountUsd: total,
        customer: {
          name: form.fullName.trim(),
          email: form.email.trim(),
          whatsapp: form.whatsapp.trim(),
          country: form.country,
        },
        referralCode: form.referralCode.trim() || undefined,
        promoCode: form.promoCode.trim() || undefined,
      });

      if (!result.ok) {
        setStatus('error');
        return fail(result.error || 'Payment could not be started. Please try again.');
      }

      // Fire the Purchase pixel event (live only when a real Pixel ID is set).
      trackPurchase({
        content_name: pkg.name,
        content_ids: [pkg.id],
        value: total,
        currency: 'USD',
        num_items: 1,
      });

      setStatus('success');
    } catch (err) {
      setStatus('error');
      fail(err instanceof Error ? err.message : 'Unexpected error. Please try again.');
    }
  };

  function fail(msg: string) {
    setError(msg);
    setStatus('idle');
  }

  if (status === 'success') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-navy-950 bg-grain p-6">
        <div className="w-full max-w-lg rounded-3xl border border-gold-500/30 bg-gradient-to-b from-navy-800 to-navy-950 p-8 text-center shadow-deep animate-scaleIn sm:p-10">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/15 text-gold-300 animate-pulseGlow">
            <Check className="h-8 w-8" />
          </div>

          <p className="eyebrow">Order prepared</p>

          <h1 className="mt-3 font-display text-3xl font-extrabold text-white">
            Your member access is ready
          </h1>

          <p className="mt-4 text-sm leading-7 text-white/65">
            Your order for{' '}
            <strong className="text-gold-300">
              {pkg.name}
            </strong>{' '}
            ({pkg.priceLabel}) has been prepared successfully.
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-left">
            <p className="text-sm font-bold text-white">
              Preview mode
            </p>

            <p className="mt-1 text-xs leading-6 text-white/50">
              The real payment provider and automatic account
              activation will be connected later. For now, continue
              to the member dashboard to test the complete customer
              experience.
            </p>
          </div>

          <button
            type="button"
            onClick={onPaymentSuccess}
            className="btn-gold-lg premium-button mt-7 w-full"
          >
            Enter member dashboard
            <ArrowRight className="h-5 w-5" />
          </button>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-white/45">
            <Lock className="h-3.5 w-3.5" />
            Secure member-access preview
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-navy-950 bg-grain py-8 sm:py-12">
      <div className="container-funnel">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/60 transition hover:text-gold-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to packages
        </button>

        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Stage 3 — Secure checkout</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Complete your order
          </h1>
          <p className="mt-3 text-white/60">
            You selected <strong className="text-gold-300">{pkg.name}</strong>. Review your order and continue to secure payment.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-navy-800/90 to-navy-950/90 p-6 backdrop-blur sm:p-8"
            noValidate
          >
            <h2 className="mb-5 text-lg font-bold text-white">Your details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field icon={<User className="h-4 w-4" />} label={cfg.fields.fullName} full>
                <input
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  className="field-input pl-10"
                  placeholder="Jane Doe"
                />
              </Field>
              <Field icon={<Mail className="h-4 w-4" />} label={cfg.fields.email} full>
                <input
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className="field-input pl-10"
                  placeholder="you@example.com"
                />
              </Field>
              <Field icon={<Phone className="h-4 w-4" />} label={cfg.fields.whatsapp}>
                <input
                  type="tel"
                  inputMode="tel"
                  value={form.whatsapp}
                  onChange={(e) => update('whatsapp', e.target.value)}
                  className="field-input pl-10"
                  placeholder="+1 555 000 1234"
                />
              </Field>
              <Field icon={<Globe className="h-4 w-4" />} label={cfg.fields.country}>
                <select
                  value={form.country}
                  onChange={(e) => update('country', e.target.value)}
                  className="field-input pl-10"
                >
                  <option value="">Select country…</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c} className="bg-navy-900">
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field icon={<Tag className="h-4 w-4" />} label={cfg.fields.referralCode}>
                <input
                  type="text"
                  value={form.referralCode}
                  onChange={(e) => update('referralCode', e.target.value)}
                  className="field-input pl-10"
                  placeholder="Optional"
                />
              </Field>
              <Field icon={<Tag className="h-4 w-4" />} label={cfg.fields.promoCode}>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={form.promoCode}
                    onChange={(e) => {
                      update('promoCode', e.target.value);
                      setPromoApplied(false);
                    }}
                    className="field-input pl-10"
                    placeholder="Try BLUEPRINT10"
                  />
                  <button
                    type="button"
                    onClick={handlePromo}
                    className="shrink-0 rounded-xl border border-gold-500/40 bg-white/5 px-3 text-xs font-bold uppercase tracking-wider text-gold-300 transition hover:bg-gold-500/10"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && form.promoCode.trim().toUpperCase() === 'BLUEPRINT10' && (
                  <p className="mt-1.5 text-[11px] font-semibold text-emerald-300">Promo applied — 10% off!</p>
                )}
                {promoApplied && form.promoCode.trim().toUpperCase() !== 'BLUEPRINT10' && (
                  <p className="mt-1.5 text-[11px] font-semibold text-rose-300">Invalid promo code.</p>
                )}
              </Field>
            </div>

            {/* Acceptances */}
            <div className="mt-6 space-y-3">
              <CheckRow checked={terms} onChange={setTerms} label={cfg.termsLabel} />
              <CheckRow checked={licence} onChange={setLicence} label={cfg.licenceLabel} />
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-gold-lg mt-6 w-full animate-pulseGlow"
            >
              {status === 'submitting' ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Preparing secure payment…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  {cfg.submitLabel}
                </span>
              )}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-white/45">
              <Lock className="h-3.5 w-3.5" />
              {cfg.paymentNote}
            </p>
          </form>

          {/* Order summary */}
          <aside className="lg:sticky lg:top-8 h-fit rounded-3xl border border-gold-500/30 bg-gradient-to-b from-navy-800 to-navy-950 p-6 shadow-deep sm:p-8">
            <h2 className="text-lg font-bold text-white">Order summary</h2>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="rounded-xl bg-gold-500/15 p-2.5 text-gold-300">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-white">{pkg.name}</p>
                <p className="text-xs text-white/55">{pkg.tagline}</p>
                {pkg.reseller && (
                  <span className="mt-2 inline-flex rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    Reseller rights included
                  </span>
                )}
              </div>
            </div>

            <dl className="mt-5 space-y-2.5 text-sm">
              <Row label="Package price" value={pkg.priceLabel} />
              {discount > 0 && (
                <Row label="Promo discount" value={`- US$${discount.toFixed(2)}`} accent="text-emerald-300" />
              )}
              <Row label="Referral code" value={form.referralCode || '—'} muted />
              <div className="my-2 h-px bg-white/10" />
              <Row
                label="Total due today"
                value={`US$${total.toFixed(2)}`}
                bold
              />
            </dl>

            <div className="mt-5 rounded-xl border border-white/10 bg-navy-950/60 p-3 text-[11px] leading-relaxed text-white/55">
              {pkg.licence}
            </div>

            <div className="mt-4 flex items-center gap-2 text-[11px] text-white/45">
              <ShieldCheck className="h-4 w-4 text-gold-400" />
              14-day satisfaction guarantee · Secure encrypted checkout
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  children,
  full,
  icon,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="field-label">{label}</span>
      <span className="relative block">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
            {icon}
          </span>
        )}
        {children}
      </span>
    </label>
  );
}

function CheckRow({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white/75 transition hover:bg-white/10">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
          checked ? 'border-gold-500 bg-gold-500 text-navy-950' : 'border-white/30 bg-transparent'
        }`}
      >
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </button>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
      <span className="leading-relaxed">{label}</span>
    </label>
  );
}

function Row({
  label,
  value,
  bold,
  muted,
  accent,
}: {
  label: string;
  value: string;
  bold?: boolean;
  muted?: boolean;
  accent?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className={muted ? 'text-white/45' : 'text-white/65'}>{label}</dt>
      <dd className={`font-bold ${bold ? 'text-lg text-gradient-gold' : accent ?? 'text-white'}`}>{value}</dd>
    </div>
  );
}