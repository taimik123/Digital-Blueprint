import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase = createClient(
  supabaseUrl ?? 'http://localhost:54321',
  supabaseAnonKey ?? 'public-anon-key',
  {
    auth: { persistSession: false },
  },
);

export type LeadPayload = {
  first_name: string;
  email: string;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  ref?: string;
};

export async function insertLead(payload: LeadPayload) {
  const { data, error } = await supabase
    .from('leads')
    .insert({
      first_name: payload.first_name,
      email: payload.email.toLowerCase().trim(),
      source: payload.source ?? 'landing',
      utm_source: payload.utm_source,
      utm_medium: payload.utm_medium,
      utm_campaign: payload.utm_campaign,
      utm_content: payload.utm_content,
      utm_term: payload.utm_term,
      ref: payload.ref,
    })
    .select('id')
    .maybeSingle();

  return { data, error };
}

export type OrderPayload = {
  lead_id?: string | null;
  first_name: string;
  email: string;
  whatsapp: string;
  country: string;
  package_id: string;
  package_name: string;
  amount_usd: number;
  referral_code?: string;
  promo_code?: string;
  terms_accepted: boolean;
  licence_accepted: boolean;
};

export async function insertOrder(payload: OrderPayload) {
  const { data, error } = await supabase
    .from('orders')
    .insert({
      lead_id: payload.lead_id ?? null,
      first_name: payload.first_name,
      email: payload.email.toLowerCase().trim(),
      whatsapp: payload.whatsapp,
      country: payload.country,
      package_id: payload.package_id,
      package_name: payload.package_name,
      amount_usd: payload.amount_usd,
      referral_code: payload.referral_code || null,
      promo_code: payload.promo_code || null,
      terms_accepted: payload.terms_accepted,
      licence_accepted: payload.licence_accepted,
      status: 'pending',
    })
    .select('id')
    .maybeSingle();

  return { data, error };
}
