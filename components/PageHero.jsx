import Image from 'next/image';

/* Full-width photo header used on every inner page */
export default function PageHero({ eyebrow, title, image, alt = '', children }) {
  return (
    <header className="gold-seam relative flex min-h-[min(88svh,760px)] items-end overflow-hidden bg-[#0f2f25] px-[max(5vw,16px)] pb-16 pt-[110px] text-cream min-[901px]:min-h-[min(76svh,660px)] min-[901px]:items-center min-[901px]:py-[clamp(56px,7vw,88px)] min-[901px]:pt-[clamp(130px,16vw,170px)]">
      {image && (
        <div className="photo-blend absolute inset-y-0 right-0 w-full overflow-hidden min-[901px]:w-[54%]">
          <Image src={image} alt={alt} fill priority sizes="(max-width: 900px) 100vw, 54vw" className="kb object-cover object-[50%_20%] min-[901px]:object-[50%_30%]" />
        </div>
      )}
      <div className="relative z-[2] mx-auto w-full max-w-[1240px]">
        <div className="max-w-[600px]">
          {eyebrow}
          <h1 className="text-[clamp(40px,6vw,72px)] font-black">{title}</h1>
          <div className="mt-[18px] max-w-[52ch] text-lg text-[#d3ded7]">{children}</div>
        </div>
      </div>
    </header>
  );
}

export function Eyebrow({ children }) {
  return <span className="mb-3.5 block text-sm font-semibold text-gold">{children}</span>;
}