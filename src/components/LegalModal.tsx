import { useEffect } from 'react';
import { X, FileText, ShieldCheck } from 'lucide-react';
import { funnelConfig } from '../config/funnel.config';

type Props = {
  open: boolean;
  onClose: () => void;
  type: 'terms' | 'privacy' | 'earnings';
};

const CONTENT: Record<Props['type'], { title: string; body: string }> = {
  terms: {
    title: 'Terms and Conditions',
    body: `These terms govern your use of the ${funnelConfig.brand.name} website and the digital products, training, and licensing we provide. By accessing this site or purchasing any package, you agree to these terms.

1. Eligibility — You must be at least 18 years old to purchase any package.
2. Licence grant — Each package grants a specific licence (personal-use, commercial, or reseller) as described on the package card. The licence is non-transferable unless stated otherwise.
3. Reseller licence — For Business and Premium packages, qualifying members may sell eligible licensed packages at the approved retail price and retain revenue from direct sales they personally complete, according to the licence terms. You are responsible for your own sales activity, compliance with local laws, and any tax obligations arising from your sales.
4. Payments — Payments are processed by a third-party secure payment provider. We do not store your card details.
5. Refunds — A 14-day satisfaction guarantee applies to the package fee. Contact support within 14 days of purchase for a full refund.
6. Acceptable use — You may not resell, redistribute, or share access to the materials beyond the rights granted by your licence.
7. Changes — We may update these terms at any time. Continued use after changes constitutes acceptance.`,
  },
  privacy: {
    title: 'Privacy Policy',
    body: `This policy explains how ${funnelConfig.brand.name} collects, uses, and protects your information.

1. Information we collect — When you request the free Blueprint, we collect your first name and email address. When you place an order, we also collect your full name, WhatsApp number, country, and referral/promo codes.
2. How we use it — To deliver the Blueprint and PDF, send you follow-up emails about digital business, process your order, and improve our marketing. We use Meta Pixel and similar tools to measure ad performance.
3. Legal basis — Your consent when you submit a form, and our legitimate interest in fulfilling your order.
4. Sharing — We do not sell your data. We share data with our email and payment providers strictly to deliver the service.
5. Your rights — You may request access, correction, or deletion of your data at any time by emailing ${funnelConfig.brand.supportEmail}.
6. Security — Data is stored in encrypted databases with row-level security. Payment credentials never touch our servers.
7. Retention — We keep lead data for up to 24 months and order data for the period required by law.`,
  },
  earnings: {
    title: 'Earnings Disclaimer',
    body: funnelConfig.disclaimers.earnings + `

Every business involves risk. Many people who start an online business do not complete the training or take consistent action, and therefore earn little or nothing. Do not purchase if you cannot afford to invest in your own education, or if you are expecting guaranteed results.

All figures, member counts, testimonials, and examples on this site are illustrative and for educational purposes only. They are not promises or guarantees of income. Your results depend on your own effort, skill, market conditions, advertising budget, and many other factors outside our control.`,
  },
};

export default function LegalModal({ open, onClose, type }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  const { title, body } = CONTENT[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-gradient-to-b from-navy-800 to-navy-950 p-6 shadow-deep animate-scaleIn sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-gold-500/15 p-2.5 text-gold-300">
            {type === 'privacy' ? <ShieldCheck className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
          </div>
          <h3 className="font-display text-2xl font-extrabold text-white">{title}</h3>
        </div>
        <div className="space-y-4 text-sm leading-relaxed text-white/75">
          {body.split('\n\n').map((p, i) => (
            <p key={i} className="whitespace-pre-line">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
