/* Checks your Toronet setup before going live.
   node --env-file=.env.local scripts/toronet-check.mjs                 credentials + wallet
   node --env-file=.env.local scripts/toronet-check.mjs deposit         start a real ₦500 test deposit
   node --env-file=.env.local scripts/toronet-check.mjs confirm <ref>   try Toronet's confirm step */
import { initializeSDK, getBalance } from 'torosdk';

const { TORONET_NETWORK, TORONET_ADMIN, TORONET_ADMIN_PWD, TORONET_WALLET } = process.env;
const network = TORONET_NETWORK === 'testnet' ? 'testnet' : 'mainnet';
const BASE = network === 'testnet' ? 'http://testnet.toronet.org' : 'https://api.toronet.org';
const CONNECTW = 'https://payments.connectw.com';
initializeSDK({ network });

const ok = (m) => console.log('\u2705', m);
const bad = (m) => { console.log('\u274C', m); process.exitCode = 1; };
const headers = { 'Content-Type': 'application/json', admin: String(TORONET_ADMIN ?? ''), adminpwd: String(TORONET_ADMIN_PWD ?? '') };
const post = async (url, body) => { const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) }); return r.json().catch(() => ({ result: false, error: `HTTP ${r.status}` })); };

console.log(`\nLIGHTRISE Toronet check v3 (${network})\n`);
TORONET_ADMIN ? ok('TORONET_ADMIN is set') : bad('TORONET_ADMIN is missing');
TORONET_ADMIN_PWD ? ok('TORONET_ADMIN_PWD is set') : bad('TORONET_ADMIN_PWD is missing');
TORONET_WALLET ? ok(`TORONET_WALLET is ${TORONET_WALLET}`) : bad('TORONET_WALLET is missing');

if (TORONET_WALLET) {
  try { const b = await getBalance({ address: TORONET_WALLET }); ok(`Wallet readable. Balance: NGN ${b.ngnBalance} | USD ${b.usdBalance}`); }
  catch (e) { bad(`Could not read the wallet balance: ${e.message}`); }
}

if (process.argv.includes('deposit')) {
  const params = { currency: 'NGN', token: 'NGN', address: TORONET_WALLET, amount: '500', success_url: 'http://localhost:3000/give/thank-you', cancel_url: 'http://localhost:3000/give', paymenttype: 'bank', feetype: '1', exchange: '72', reusewallet: '0', payername: 'LIGHTRISE test', payeremail: 'test@example.com', payerphone: '', payercountry: 'Nigeria', description: 'LIGHTRISE test deposit', commissionrate: '0' };
  try {
    const data = await post(`${BASE}/payment/toro/`, { op: 'paymentinitialize', params: Object.entries(params).map(([name, value]) => ({ name, value })) });
    data.result ? ok('Test deposit started. Toronet replied:') : bad('Test deposit failed. Toronet replied:');
    console.dir(data, { depth: 6 });
  } catch (e) { bad(`Could not reach the payment service: ${e.message}`); }
}

const ci = process.argv.indexOf('confirm');
if (ci > -1) {
  const ref = process.argv[ci + 1];
  if (!ref) bad('Add a reference after "confirm", e.g. confirm 7010838992');
  else {
    console.log(`\nTrying Toronet confirm with reference: ${ref}`);
    try {
      const data = await post(`${BASE}/payment/toro/`, { op: 'recordfiattransaction', params: [{ name: 'currency', value: 'NGN' }, { name: 'txid', value: ref }, { name: 'paymenttype', value: 'bank' }] });
      data.result ? ok('Confirmed and credited. Toronet replied:') : bad('Not confirmed. Toronet replied:');
      console.dir(data, { depth: 6 });
      const b = await getBalance({ address: TORONET_WALLET }); ok(`Wallet balance now: NGN ${b.ngnBalance}`);
    } catch (e) { bad(`Could not reach the payment service: ${e.message}`); }
  }
}
console.log('');