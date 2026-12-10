'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Gallery({ photos }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const k = e => e.key === 'Escape' && setOpen(null);
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, []);
  return (
    <>
      <div className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr))]">
        {photos.map((ph, i) => (
          <button key={ph.src} onClick={() => setOpen(i)} aria-label={`View photo: ${ph.alt}`} className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-[18px] bg-line">
            <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 640px) 50vw, 300px" className="object-cover transition duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo" onClick={() => setOpen(null)} className="fixed inset-0 z-[90] flex items-center justify-center bg-[#071510ee] p-5">
          <div className="relative h-[82vh] w-full max-w-5xl"><Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="rounded-xl object-contain" /></div>
          <p className="absolute inset-x-5 bottom-5 text-center text-[#e3ebe5]">{photos[open].alt}</p>
          <button aria-label="Close" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/15 text-2xl text-white">&times;</button>
        </div>
      )}
    </>
  );
}