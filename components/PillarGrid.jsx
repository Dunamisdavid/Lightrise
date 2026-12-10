'use client';
import Image from 'next/image';
import { useState } from 'react';
import { pillars } from '@/lib/data';
import Icon from './Icon';

const filters = [['all', 'All pillars'], ['now', 'Starting now'], ['next', 'Growing into']];

export default function PillarGrid() {
  const [f, setF] = useState('all');
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter pillars">
        {filters.map(([k, label]) => (
          <button key={k} onClick={() => setF(k)} aria-pressed={f === k}
            className={`min-h-[44px] rounded-full border-[1.5px] px-[18px] text-[15px] font-semibold transition ${f === k ? 'border-green bg-green text-cream' : 'border-line bg-card text-ink'}`}>{label}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map(p => {
          const now = p.status === 'now';
          const off = f !== 'all' && p.status !== f;
          return (
            <article key={p.title}
              className={`rv relative overflow-hidden rounded-[26px] border transition duration-300 hover:-translate-y-1.5 hover:border-gold ${now ? 'border-green bg-green text-cream' : 'border-line bg-card'} ${off ? 'scale-[.98] opacity-25' : ''}`}>
              <div className="relative aspect-video">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                <span className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-[13px] font-bold ${now ? 'bg-gold text-[#1b1407]' : 'bg-[#fffdf8] text-green'}`}>{now ? 'Starting now' : 'Growing into'}</span>
              </div>
              <div className="p-7">
                <span className={`mb-5 grid h-[60px] w-[60px] place-items-center rounded-[18px] bg-gold/15 ${now ? 'text-gold' : 'text-goldd'}`}><Icon name={p.icon} size={28} stroke={1.9} /></span>
                <h3 className="mb-3.5 text-[23px] font-extrabold">{p.title}</h3>
                <ul className={`grid gap-2 ${now ? 'text-[#d6e1da]' : 'text-mute'}`}>
                  {p.items.map(x => <li key={x} className="flex gap-2.5"><span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-gold" />{x}</li>)}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}