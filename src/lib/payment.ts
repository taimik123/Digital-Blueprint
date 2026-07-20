/**
 * Payment integration placeholder.
 * -------------------------------
 * `initiatePayTodayPayment()` is the single entry point the checkout button
 * calls. Replace the body with your real payment-provider integration
 * (e.g. Stripe Checkout, PayPal, PayToday, etc.).
 *
 * IMPORTANT: NEVER expose payment credentials (API keys, secrets) in the
 * frontend. All sensitive work must happen server-side via an Edge Function.
 */

export type PayTodayPayload = {
  packageId: string;
  packageName: string;
  amountUsd: number;
  customer: {
    name: string;
    email: string;
    whatsapp: string;
    country: string;
  };
  referralCode?: string;
  promoCode?: string;
};

export type PayTodayResult =
  | { ok: true; checkoutUrl?: string; reference?: string }
  | { ok: false; error: string };

/**
 * Placeholder implementation.
 * In production this would POST to a Supabase Edge Function that creates a
 * secure checkout session server-side and returns a hosted checkout URL.
 */
export async function initiatePayTodayPayment(payload: PayTodayPayload): Promise<PayTodayResult> {
  // Simulate a network call to a secure payment endpoint.
  await new Promise((resolve) => setTimeout(resolve, 900));

  // eslint-disable-next-line no-console
  console.info('[initiatePayTodayPayment] Would redirect to secure checkout for:', {
    package: payload.packageName,
    amount: `US$${payload.amountUsd.toFixed(2)}`,
    customer: payload.customer.email,
  });

  return {
    ok: true,
    checkoutUrl: undefined,
    reference: `DIB-${Date.now().toString(36).toUpperCase()}`,
  };
}
