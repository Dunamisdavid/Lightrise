'use client';
import { useEffect, useRef, useState } from 'react';
import { steps } from '@/lib/data';

const pos = i => { const a = ((-90 + i * 72) * Math.PI) / 180; return [200 + Math.cos(a) * 150, 200 + Math.sin(a) * 150]; };

export default function ImpactCycle() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setCur(c => (c + 1) % steps.length), 3200);
    return () => clearInterval(t);
  }, [paused, visible]);

  return (
    <div className="mt-11 grid items-center gap-[clamp(28px,5vw,80px)] md:grid-cols-2">
      <div ref={ref} className="mx-auto aspect-square w-full max-w-[340px] md:max-w-[480px]">
        <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" role="img" aria-label="The LIGHTRISE impact cycle">
          <circle cx="200" cy="200" r="150" fill="none" stroke="#ffffff1f" strokeWidth="10" />
          <circle cx="200" cy="200" r="150" fill="none" stroke="#D4A852" strokeWidth="10" strokeLinecap="round" pathLength="100"
            strokeDasharray={`${(cur / 5) * 100 + 2} 100`} transform="rotate(-90 200 200)" style={{ transition: 'stroke-dasharray .8s cubic-bezier(.2,.8,.2,1)' }} />
          <circle cx="200" cy="200" r="92" fill="#ffffff0a" stroke="#ffffff1f" />
          <circle cx="200" cy="184" r="22" fill="#D4A852" />
          <path d="M168 212h64" stroke="#F5F1E7" strokeWidth="4" strokeLinecap="round" />
          <text x="200" y="246" textAnchor="middle" fill="#F5F1E7" style={{ font: '800 22px var(--font-urbanist), sans-serif' }}>{steps[cur][0]}</text>
          {steps.map(([name], i) => {
            const [x, y] = pos(i);
            return (
              <g key={name} className="cursor-pointer" onClick={() => setCur(i)}>
                <circle cx={x} cy={y} r="26" fill={i <= cur ? '#D4A852' : '#0d2a22'} stroke="#D4A852" strokeWidth="4" style={{ transition: 'fill .35s' }} />
                <text x={x} y={y + 7} textAnchor="middle" fill={i <= cur ? '#1b1407' : '#F5F1E7'} className="pointer-events-none" style={{ font: '800 20px var(--font-urbanist), sans-serif' }}>{name[0]}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <ol className="grid gap-2.5">
        {steps.map(([name, text], i) => (
          <li key={name}>
            <button onClick={() => setCur(i)} onMouseEnter={() => { setCur(i); setPaused(true); }} onMouseLeave={() => setPaused(false)}
              className={`grid w-full grid-cols-[auto_1fr] gap-4 rounded-[20px] border px-5 py-[18px] text-left transition duration-300 ${i === cur ? 'translate-x-1.5 border-gold bg-white/10' : 'border-white/15 bg-white/[.03]'}`}>
              <span className={`grid h-11 w-11 place-items-center rounded-full font-display text-lg font-extrabold transition ${i === cur ? 'bg-gold text-[#1b1407]' : 'bg-gold/15 text-gold'}`}>{name[0]}</span>
              <span><b className="mb-1 mt-0.5 block font-display text-xl font-extrabold">{name}</b><span className="text-[15px] text-sage">{text}</span></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}