'use client';
import Link from 'next/link';
import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { toronet, naira } from '@/lib/data';

/* enabled: online naira giving is configured on the server (see lib/toronet.js) */
export default function ToronetBox({ enabled = false, raised = null, label = 'LIGHTRISE' }) {
  const [copied, setCopied] = useState(false);
  const box = 'rv rounded-[26px] bg-deep p-[clamp(22px,3vw,32px)] text-cream shadow-[inset_0_0_0_1px_#D4A85255]';
  const copy = async () => { try { await navigator.clipboard.writeText(toronet.wallet); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };

  if (enabled) {
    return (
      <div className={box}>
        <p className="text-[15px] font-bold text-gold">Give to {label} through Toronet</p>
        <h3 className="mb-2.5 mt-1 text-[28px] font-extrabold">Bank transfer in naira, straight into the project wallet</h3>
        {raised > 0 && <p className="mb-3 text-sage">Raised so far: <b className="font-display text-xl text-gold">{naira(raised)}</b></p>}
        <p className="mb-[18px] text-sage">Choose an amount, get transfer details, and pay from any Nigerian bank app. Every gift is recorded and reported.</p>
        <Link href="/give#donate" className="inline-flex min-h-[48px] items-center rounded-full bg-gold px-6 font-bold text-[#1b1407] transition hover:-translate-y-0.5">Give now</Link>
        {toronet.wallet && (
          <p className="mt-4 break-all text-sm text-sage">Already on Toronet? Send directly to <code className="text-cream">{toronet.wallet}</code> <button onClick={copy} className="ml-1 font-bold text-gold">{copied ? 'Copied' : 'Copy'}</button></p>
        )}
      </div>
    );
  }

  if (toronet.wallet) {
    return (
      <div className={box}>
        <p className="text-[15px] font-bold text-gold">Give to {label} through Toronet</p>
        <div className="mt-3.5 flex flex-wrap items-center gap-5">
          <div className="flex-none rounded-2xl bg-white p-2.5"><QRCodeSVG value={toronet.wallet} size={132} fgColor="#153D32" /></div>
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-sage">Project wallet address</p>
            <code className="block break-all rounded-xl bg-white/10 px-3.5 py-3 font-mono text-sm">{toronet.wallet}</code>
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              <button onClick={copy} className="inline-flex min-h-[48px] items-center rounded-full bg-gold px-6 font-bold text-[#1b1407]">{copied ? 'Copied' : 'Copy address'}</button>
              {toronet.projectUrl && <a href={toronet.projectUrl} target="_blank" rel="noopener" className="inline-flex min-h-[48px] items-center rounded-full px-6 font-bold shadow-[inset_0_0_0_1.5px_currentColor]">View project on Toronet</a>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={box}>
      <p className="text-[15px] font-bold text-gold">Toronet project wallet</p>
      <h3 className="mb-2.5 mt-1 text-[28px] font-extrabold">Opening soon</h3>
      <p className="mb-[18px] text-sage">We are setting up LIGHTRISE as a project on Toronet so every gift goes straight into one transparent project wallet. Leave your details and we will tell you the moment it opens.</p>
      <Link href="/get-involved?role=Give#contact" className="inline-flex min-h-[48px] items-center rounded-full bg-gold px-6 font-bold text-[#1b1407]">Notify me when giving opens</Link>
    </div>
  );
}