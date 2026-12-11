import 'server-only';
import { initializeSDK, getBalance, getPaymentTransactionStatus, verifyWebhookSignature } from 'torosdk';

/* =====================================================================
   Toronet giving (server only). Credentials come from .env.local:
   TORONET_NETWORK, TORONET_ADMIN, TORONET_ADMIN_PWD, TORONET_WALLET,
   TORONET_WEBHOOK_SECRET. Nothing here is ever sent to the browser.
   ===================================================================== */

const NETWORK = process.env.TORONET_NETWORK === 'testnet' ? 'testnet' : 'mainnet';
const BASE = process.env.TORONET_API_URL || (NETWORK === 'testnet' ? 'http://testnet.toronet.org' : 'https://api.toronet.org');
initializeSDK({ network: NETWORK, ...(process.env.TORONET_API_URL && { baseURL: process.env.TORONET_API_URL }) });

const env = () => ({
  admin: process.env.TORONET_ADMIN,
  adminpwd: process.env.TORONET_ADMIN_PWD,
  wallet: process.env.TORONET_WALLET
});

export const toronetEnabled = () => {
  const { admin, adminpwd, wallet } = env();
  return Boolean(admin && adminpwd && wallet);
};

/* Find the first value whose key matches, anywhere in Toronet's response */
function pick(obj, pattern, depth = 0) {
  if (!obj || typeof obj !== 'object' || depth > 4) return undefined;
  for (const [k, v] of Object.entries(obj)) {
    if (pattern.test(k) && v !== null && v !== '' && typeof v !== 'object') return v;
  }
  for (const v of Object.values(obj)) {
    const found = pick(v, pattern, depth + 1);
    if (found !== undefined) return found;
  }
  return undefined;
}

function normalize(data) {
  const url = pick(data, /^(url|link|paymenturl|payment_url|checkout_?url|authorization_url|redirect_?url)$/i);
  return {
    txid: pick(data, /^(txid|tx_id|transactionid|transaction_id|reference|ref|id)$/i) ?? null,
    url: typeof url === 'string' && /^https?:\/\//.test(url) ? url : null,
    bank: {
      accountNumber: pick(data, /^(accountnumber|account_number|accountno|acctno|tx_accountnumber)$/i) ?? null,
      accountName: pick(data, /^(accountname|account_name|acctname|tx_accountname)$/i) ?? null,
      bankName: pick(data, /^(bankname|bank_name|bank)$/i) ?? null
    },
    amount: pick(data, /^(amount|tx_amount)$/i) ?? null,
    expires: pick(data, /^(expires?|expiry|expires_at|expiry_date)$/i) ?? null
  };
}

/* Start a naira deposit into the LIGHTRISE project wallet.
   Calls the payment endpoint directly: torosdk's depositFunds ignores success_url. */
export async function startDeposit({ amount, name, email, phone, description, origin }) {
  const { admin, adminpwd, wallet } = env();
  const params = {
    currency: 'NGN',
    token: 'NGN',
    address: wallet,
    amount: String(amount),
    success_url: `${origin}/give/thank-you`,
    cancel_url: `${origin}/give`,
    paymenttype: 'bank',
    feetype: '1',
    exchange: '72',
    reusewallet: '0',
    payername: `LIGHTRISE ${name}`.slice(0, 60),
    payeremail: email,
    payerphone: phone || '',
    payeraddress: '',
    payercity: '',
    payerstate: '',
    payercountry: 'Nigeria',
    payerzipcode: '',
    description,
    commissionrate: '0'
  };
  const res = await fetch(`${BASE}/payment/toro/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', admin, adminpwd },
    body: JSON.stringify({ op: 'paymentinitialize', params: Object.entries(params).map(([name, value]) => ({ name, value })) }),
    cache: 'no-store'
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.result) throw new Error(data.error || data.message || `Toronet responded ${res.status}`);
  return { ...normalize(data), raw: data };
}

export async function depositStatus(txid) {
  const { admin, adminpwd } = env();
  const r = await getPaymentTransactionStatus({ transactionId: txid, admin, adminpwd });
  const d = r?.data || r || {};
  const status = String(d.status ?? d.TX_Status ?? '').toLowerCase();
  const approved = d.TX_Approved === 1 || d.TX_Approved === '1' || /complete|success|approved|paid/.test(status);
  return { approved, status: status || (approved ? 'completed' : 'pending'), amount: d.TX_Amount ?? null };
}

/* Naira balance of the project wallet, used as "Raised so far" */
export async function walletRaised() {
  const { wallet } = env();
  if (!wallet) return null;
  try {
    const b = await getBalance({ address: wallet });
    const n = Number(b?.ngnBalance);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

export function verifyWebhook(payload, headers) {
  const secret = process.env.TORONET_WEBHOOK_SECRET;
  if (!secret) return false;
  try {
    return verifyWebhookSignature({
      payload,
      secret,
      svixId: headers.get('svix-id'),
      svixTimestamp: headers.get('svix-timestamp'),
      svixSignature: headers.get('svix-signature')
    });
  } catch {
    return false;
  }
}