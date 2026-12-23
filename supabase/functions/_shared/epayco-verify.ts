import { PLAN_PRICES } from './plans.ts';

export interface VerifiedPayment {
  ref: string;
  transactionId: string;
  amount: number;
  currency: string;
  /** 1 = approved, 2 = rejected, 3 = pending, 4 = failed */
  code: string;
  reason: string;
  extra1: string;
  extra2: string;
  isTest: boolean;
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function readWebhookBody(req: Request): Promise<Record<string, string>> {
  const contentType = req.headers.get('content-type') || '';
  const out: Record<string, string> = {};
  // ePayco may also send the fields in the query string.
  new URL(req.url).searchParams.forEach((v, k) => (out[k] = v));
  if (req.method === 'GET') return out;
  if (contentType.includes('application/json')) {
    const json = await req.json().catch(() => ({}));
    for (const [k, v] of Object.entries(json ?? {})) out[k] = String(v ?? '');
  } else {
    const form = await req.formData().catch(() => null);
    form?.forEach((v, k) => (out[k] = String(v)));
  }
  return out;
}

/**
 * Never trusts the notification itself: the payment is looked up at ePayco by its
 * reference and must belong to this merchant account. Returns null when it cannot
 * be confirmed. When EPAYCO_P_KEY is set, the notification signature is checked too.
 */
export async function verifyEpaycoPayment(
  body: Record<string, string>,
): Promise<VerifiedPayment | null> {
  const custId = Deno.env.get('EPAYCO_P_CUST_ID');
  const ref = body.x_ref_payco || body.ref_payco;
  if (!custId || !ref || !/^[A-Za-z0-9_-]{1,64}$/.test(ref)) return null;

  const pKey = Deno.env.get('EPAYCO_P_KEY');
  if (pKey) {
    const expected = await sha256Hex(
      `${custId}^${pKey}^${body.x_ref_payco}^${body.x_transaction_id}^${body.x_amount}^${body.x_currency_code}`,
    );
    if (expected !== String(body.x_signature || '').toLowerCase()) return null;
  }

  const res = await fetch(`https://secure.epayco.co/validation/v1/reference/${encodeURIComponent(ref)}`);
  if (!res.ok) return null;
  const json = await res.json().catch(() => null);
  const d = json?.data;
  if (!json?.success || !d) return null;
  if (String(d.x_cust_id_cliente) !== String(custId)) return null;

  return {
    ref: String(d.x_ref_payco ?? ref),
    transactionId: String(d.x_transaction_id ?? ''),
    amount: Number(d.x_amount) || 0,
    currency: String(d.x_currency_code ?? '').toUpperCase(),
    code: String(d.x_cod_response ?? d.x_cod_transaction_state ?? ''),
    reason: String(d.x_response_reason_text ?? d.x_response ?? ''),
    extra1: String(d.x_extra1 ?? ''),
    extra2: String(d.x_extra2 ?? ''),
    isTest: String(d.x_test_request ?? '').toUpperCase() === 'TRUE',
  };
}

/** A payment only unlocks a plan when it is real, approved, and for at least the plan's price. */
export function paymentCoversPlan(payment: VerifiedPayment, plan: string): boolean {
  const price = PLAN_PRICES[plan];
  if (!price) return false;
  if (payment.code !== '1') return false;
  if (payment.isTest && Deno.env.get('EPAYCO_TEST_MODE') !== 'true') return false;
  return payment.currency === 'USD' && payment.amount >= price;
}
