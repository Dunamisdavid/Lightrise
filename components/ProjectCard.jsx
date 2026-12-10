import Image from 'next/image';
import Link from 'next/link';
import { statusLabel } from '@/lib/data';

export default function ProjectCard({ project: p, feature = false }) {
  const cover = p.photos?.[0]?.src || p.cover;
  return (
    <Link href={`/projects/${p.id}`}
      className={`rv group flex flex-col overflow-hidden rounded-[26px] border border-line bg-card text-ink transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-28px_#153D32] ${feature ? 'md:grid md:grid-cols-[1.2fr_1fr]' : ''}`}>
      <div className={`relative overflow-hidden bg-green ${feature ? 'min-h-[220px] md:min-h-[340px]' : 'aspect-[16/10]'}`}>
        {cover && <Image src={cover} alt={p.photos?.[0]?.alt || p.title} fill sizes={feature ? '(max-width: 768px) 100vw, 55vw' : '(max-width: 768px) 100vw, 400px'} className="object-cover transition duration-700 group-hover:scale-105" />}
        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full bg-[#fffdf8] px-3 py-1.5 text-[13px] font-bold text-green">
          <span className="h-2 w-2 rounded-full bg-current" />{statusLabel[p.status]}
        </span>
      </div>
      <div className={`flex flex-1 flex-col gap-2.5 ${feature ? 'justify-center p-[clamp(24px,4vw,48px)]' : 'px-6 pb-6 pt-5'}`}>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-semibold text-mute">
          <span>{p.date}</span>{p.place && <span>{p.place}</span>}{p.photos?.length > 0 && <span>{p.photos.length} photos</span>}
        </div>
        <h3 className={`font-extrabold ${feature ? 'text-[clamp(28px,3.4vw,40px)]' : 'text-[22px]'}`}>{p.title}</h3>
        <p className={`text-mute ${feature ? 'text-[17px]' : ''}`}>{p.summary}</p>
        <span className="mt-auto pt-2 font-bold text-goldd">{p.status === 'completed' ? 'See the photos and report' : 'See the project'} &rarr;</span>
      </div>
    </Link>
  );
}

export function ProjectList({ list, empty }) {
  if (!list.length) return empty;
  if (list.length === 1) return <ProjectCard project={list[0]} feature />;
  return <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))]">{list.map(p => <ProjectCard key={p.id} project={p} />)}</div>;
}