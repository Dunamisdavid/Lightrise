import { revalidatePath } from 'next/cache';
import { verifyWebhook } from '@/lib/toronet';

export const runtime = 'nodejs';

/* Toronet calls this when a deposit completes.
   Register https://YOUR-DOMAIN/api/toronet/webhook in your payments.connectw.com project. */
export async function POST(req) {
  const payload = await req.text();
  if (!verifyWebhook(payload, req.headers)) return new Response('Invalid signature', { status: 401 });

  let event;
  try { event = JSON.parse(payload); } catch { return new Response('Bad payload', { status: 400 }); }

  const tx = event?.data || {};
  if (event?.event === 'transaction.completed' || event?.event === 'transaction.approved') {
    console.log('LIGHTRISE gift received', { amount: tx.TX_Amount, currency: tx.TX_Currency, txid: tx.TX_ChainTXID, project: tx.TX_Project });
    revalidatePath('/');
    revalidatePath('/give');
  }
  return new Response('ok', { status: 200 });
}