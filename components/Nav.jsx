'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Wordmark from './Wordmark';
import Icon from './Icon';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/what-we-do', 'What we do'],
  ['/projects', 'Projects'],
  ['/get-involved', 'Get involved']
];

export default function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setSolid(scrollY > 30);
      setProgress(h > 0 ? (scrollY / h) * 100 : 0);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  const active = href => (href === '/' ? path === '/' : path.startsWith(href));

  return (
    <>
      <div className="fixed left-0 top-0 z-[60] h-[3px] bg-gold" style={{ width: `${progress}%` }} />
      <nav className={`fixed inset-x-0 top-0 z-50 px-[max(5vw,16px)] text-cream transition-all duration-300 ${solid ? 'bg-deep/95 py-2.5 shadow-[0_1px_0_#ffffff14] backdrop-blur-md' : 'py-3.5'}`} aria-label="Main">
        <div className="mx-auto flex max-w-[1240px] items-center gap-4">
          <Link href="/" aria-label="LIGHTRISE home" className="pt-3"><Wordmark className="text-[25px]" /></Link>
          <button onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="menu" aria-label="Menu"
            className="ml-auto grid h-[46px] w-[46px] place-items-center rounded-xl bg-white/10 lg:hidden">
            <Icon name={open ? 'close' : 'menu'} size={22} stroke={2.2} />
          </button>
          <div id="menu"
            className={`fixed inset-x-3 top-[66px] flex flex-col gap-0.5 rounded-[20px] bg-deep p-3.5 shadow-2xl transition-all duration-300 lg:static lg:ml-auto lg:flex-row lg:items-center lg:bg-transparent lg:p-0 lg:shadow-none ${open ? 'opacity-100' : 'pointer-events-none -translate-y-3 opacity-0 lg:pointer-events-auto lg:translate-y-0 lg:opacity-100'}`}>
            {links.map(([href, label]) => (
              <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-4 py-3.5 text-[15px] font-semibold transition lg:px-3 lg:py-2.5 ${active(href) ? 'bg-white/10 opacity-100 shadow-[inset_0_-2px_0_#D4A852]' : 'opacity-85 hover:bg-white/10 hover:opacity-100'}`}>
                {label}
              </Link>
            ))}
            <Link href="/give" className="mt-1.5 inline-flex min-h-[42px] items-center justify-center rounded-full bg-gold px-6 font-bold text-[#1b1407] transition hover:-translate-y-0.5 lg:ml-2 lg:mt-0">Give</Link>
          </div>
        </div>
      </nav>
    </>
  );
}