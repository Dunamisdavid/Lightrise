'use client';
import Link from 'next/link';
import { useState } from 'react';
import { gifts, giftsNote, naira } from '@/lib/data';

export default function GiftPicker() {
  const [sel, setSel] = useState(Math.min(2, gifts.length - 1));
  const g = gifts[sel];
  return (
    <div className="mt-9 grid items-center gap-[clamp(24px,4vw,56px)] md:grid-cols-[1fr_1.1fr]">
      <div className="grid gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr))] md:grid-cols-1" role="group" aria-label="Choose an amount">
        {gifts.map((x, i) => (
          <button key={x.amount} onClick={() => setSel(i)} aria-pressed={i === sel}
            className={`min-h-[60px] whitespace-nowrap rounded-[18px] border-[1.5px] px-5 text-center font-display text-[22px] font-extrabold transition duration-300 md:text-left ${i === sel ? 'border-green bg-green text-gold md:translate-x-2' : 'border-line bg-card text-ink hover:border-gold md:hover:translate-x-1'}`}>
            {naira(x.amount)}
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-[28px] bg-deep p-[clamp(26px,4vw,44px)] text-cream shadow-[inset_0_0_0_1px_#D4A85255]" aria-live="polite">
        <div className="pointer-events-none absolute -right-28 -top-36 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,#D4A85240,transparent_65%)]" />
        <p className="relative font-semibold text-sage">Your gift of</p>
        <p key={'a' + sel} className="pop relative mb-3.5 mt-1.5 font-display text-[clamp(48px,6vw,72px)] font-black leading-none text-gold tabular-nums">{naira(g.amount)}</p>
        <p className="relative font-semibold text-sage">can provide</p>
        <h3 key={'t' + sel} className="pop relative mb-2.5 mt-1.5 text-[clamp(26px,3vw,34px)] font-extrabold">{g.title}</h3>
        <p className="relative mb-6 text-[17px] text-[#d6e1da]">{g.detail}</p>
        <Link href={`/give?amount=${g.amount}#donate`} className="relative inline-flex min-h-[48px] items-center rounded-full bg-gold px-6 font-bold text-[#1b1407] transition hover:-translate-y-0.5">Give through Toronet</Link>        <p className="relative mt-4 text-[13px] text-sage">{giftsNote}</p>
      </div>
    </div>
  );
}