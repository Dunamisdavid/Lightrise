import { confirmDeposit, toronetEnabled, walletRaised } from '@/lib/toronet';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* Called repeatedly after the giver taps "I have made the transfer".
   Toronet often credits bank deposits automatically, in which case its confirm step
   reports "no new deposit". So we also treat a rise in the wallet balance as success. */
export async function GET(req) {
  if (!toronetEnabled()) return Response.json({ error: 'Giving is not open yet' }, { status: 503 });
  const q = new URL(req.url).searchParams;
  const txid = q.get('txid');
  const startBalance = Number(q.get('b0'));
  if (!txid || !/^[\w.:-]{4,120}$/.test(txid)) return Response.json({ error: 'Invalid transaction' }, { status: 400 });
  try {
    const r = await confirmDeposit(txid);
    if (r.approved) return Response.json({ approved: true, status: 'completed' });
    if (q.get('b0') !== null && q.get('b0') !== '' && Number.isFinite(startBalance)) {
      const now = await walletRaised();
      if (now !== null && now > startBalance) return Response.json({ approved: true, status: 'credited' });
    }
    return Response.json({ approved: false, status: 'pending' });
  } catch (err) {
    console.error('Toronet confirm failed:', err.message);
    return Response.json({ approved: false, status: 'unknown' });
  }
}