import Link from 'next/link';
import Icon from './Icon';

/* Small building blocks shared by every page */

export function Section({ id, tone = 'plain', className = '', children }) {
  const tones = { plain: '', tint: 'bg-[var(--tint)]', green: 'bg-green text-cream', deep: 'bg-deep text-cream' };
  return (
    <section id={id} className={`px-[max(5vw,16px)] py-[clamp(56px,7vw,104px)] ${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-[1240px]">{children}</div>
    </section>
  );
}

export function Heading({ title, lead, light = false, className = '' }) {
  return (
    <div className={`rv ${className}`}>
      <h2 className="text-[clamp(32px,4.4vw,50px)] font-extrabold">{title}</h2>
      {lead && <p className={`mt-4 max-w-[62ch] text-[17px] ${light ? 'text-sage' : 'text-mute'}`}>{lead}</p>}
    </div>
  );
}

const btnBase = 'inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 font-bold transition duration-300';
const variants = {
  gold: 'bg-gold text-[#1b1407] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_#D4A852]',
  dark: 'bg-green text-cream hover:-translate-y-0.5',
  ghost: 'shadow-[inset_0_0_0_1.5px_currentColor] hover:bg-current/10'
};

export function Button({ href, variant = 'gold', arrow = false, className = '', children, ...rest }) {
  return (
    <Link href={href} className={`${btnBase} ${variants[variant]} ${className}`} {...rest}>
      {children}{arrow && <Icon name="arrow" size={18} stroke={2.4} />}
    </Link>
  );
}

export function IconBadge({ name, className = '' }) {
  return (
    <span className={`mb-4 grid h-[52px] w-[52px] place-items-center rounded-2xl bg-gold/20 text-goldd ${className}`}>
      <Icon name={name} />
    </span>
  );
}

export function Card({ className = '', children }) {
  return <div className={`rv rounded-3xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-gold ${className}`}>{children}</div>;
}

export function Ticks({ items }) {
  return (
    <ul className="grid gap-2.5">
      {items.map(t => (
        <li key={t} className="flex gap-3">
          <span className="mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-full bg-gold text-[#1b1407]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"><path d="M6 12l4 4 8-9" /></svg>
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function CTA({ title, children }) {
  return (
    <Section>
      <div className="rv flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-[32px] bg-gold p-[clamp(28px,5vw,56px)] text-[#1b1407]">
        <h2 className="max-w-[18ch] text-[clamp(32px,4.4vw,50px)] font-extrabold">{title}</h2>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </Section>
  );
}

export function SunMark({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="flex-none">
      <circle cx="20" cy="24" r="9" fill="#D4A852" />
      <g stroke="#D4A852" strokeWidth="2.4" strokeLinecap="round"><path d="M20 6v5M8 12l3.4 3.4M32 12l-3.4 3.4M3.5 24h4.5M32 24h4.5" /></g>
      <path d="M2 33h36" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Empty({ title, text }) {
  return (
    <div className="flex flex-col items-start gap-5 rounded-3xl border-2 border-dashed border-gold/60 p-[clamp(24px,4vw,40px)] sm:flex-row sm:items-center">
      <SunMark />
      <div><h3 className="mb-1.5 text-[22px] font-extrabold">{title}</h3><p className="text-mute">{text}</p></div>
    </div>
  );
}