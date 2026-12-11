import { startDeposit, toronetEnabled, walletRaised } from '@/lib/toronet';
import { projects } from '@/lib/data';

export const runtime = 'nodejs';

const MIN = 500;
const MAX = 10_000_000;
const clean = (v, max = 200) => String(v ?? '').trim().slice(0, max);

export async function POST(req) {
  if (!toronetEnabled()) return Response.json({ error: 'Giving is not open yet' }, { status: 503 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ error: 'Invalid request' }, { status: 400 }); }
  if (clean(body.company)) return Response.json({ error: 'Invalid request' }, { status: 400 });

  const amount = Math.round(Number(body.amount));
  const name = clean(body.name, 120), email = clean(body.email), phone = clean(body.phone, 40);
  if (!Number.isFinite(amount) || amount < MIN || amount > MAX) return Response.json({ error: `Enter an amount between \u20A6${MIN.toLocaleString()} and \u20A6${MAX.toLocaleString()}.` }, { status: 422 });
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ error: 'Add your name and a valid email address.' }, { status: 422 });

  const project = projects.find(p => p.id === body.project);
  const description = `LIGHTRISE gift${project ? `: ${project.title}` : ''}`.slice(0, 120);
  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;

  try {
    const startBalance = await walletRaised();
    const d = await startDeposit({ amount, name, email, phone, description, origin });
    console.log('LIGHTRISE deposit started', { txid: d.txid, amount, project: project?.id });
    return Response.json({
      txid: d.txid,
      url: d.url,
      bank: d.bank.accountNumber ? d.bank : null,
      amount: d.amount ?? amount,
      expires: d.expires,
      startBalance,
      ...(process.env.NODE_ENV !== 'production' && { raw: d.raw })
    });
  } catch (err) {
    console.error('Toronet deposit failed:', err.message);
    return Response.json({ error: 'We could not start your gift right now. Please try again in a moment.' }, { status: 502 });
  }
}