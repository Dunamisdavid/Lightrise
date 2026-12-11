import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import Gallery from '@/components/Gallery';
import ToronetBox from '@/components/ToronetBox';
import Icon from '@/components/Icon';
import { Section, Ticks, Empty } from '@/components/ui';
import { projects, statusLabel, naira } from '@/lib/data';
import { toronetEnabled } from '@/lib/toronet';

export function generateStaticParams() {
  return projects.map(p => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = projects.find(x => x.id === id);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function Project({ params }) {
  const { id } = await params;
  const p = projects.find(x => x.id === id);
  if (!p) notFound();
  const pct = p.goal ? Math.min(100, Math.round(((p.raised || 0) / p.goal) * 100)) : 0;

  return (
    <>
      <PageHero
        eyebrow={<Link href="/projects" className="mb-3.5 block text-sm font-semibold text-gold">&larr; All projects</Link>}
        title={p.title} image={p.photos?.[0]?.src || p.cover} alt={p.photos?.[0]?.alt || p.title}>
        {p.summary}
        <div className="mt-5 flex flex-wrap items-center gap-x-[18px] gap-y-2.5 text-base font-semibold">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fffdf8] px-3 py-1.5 text-[13px] font-bold text-green"><span className="h-2 w-2 rounded-full bg-current" />{statusLabel[p.status]}</span>
          <span>{p.date}</span>{p.place && <span>{p.place}</span>}{p.pillar && <span>{p.pillar}</span>}
        </div>
      </PageHero>

      <Section>
        <div className="grid items-start gap-[clamp(28px,4vw,56px)] lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="rv">{p.story.map(t => <p key={t} className="mb-4 max-w-[65ch] text-[17px] text-mute">{t}</p>)}</div>
            <div className="rv mt-3 rounded-3xl border border-line bg-card p-6"><h3 className="mb-4 text-[22px] font-extrabold">What this project needs</h3><Ticks items={p.needs} /></div>
            {p.report && <div className="rv mt-4 rounded-3xl border border-gold bg-card p-6"><h3 className="mb-2.5 text-[22px] font-extrabold">Project report</h3><p className="whitespace-pre-line text-mute">{p.report}</p></div>}
            <h2 className="mb-6 mt-[clamp(40px,5vw,64px)] text-[clamp(28px,3.4vw,38px)] font-extrabold">Photos</h2>
            {p.photos?.length ? <Gallery photos={p.photos} /> : <Empty title="Photos from this outreach will appear here" text="We share pictures only with permission and never in a way that exposes a child's identity or story." />}
          </div>
          <aside className="grid gap-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-line bg-card p-6">
              {p.goal ? (
                <>
                  <p className="font-bold text-goldd">Raised so far</p>
                  <h3 className="text-[30px] font-extrabold">{naira(p.raised || 0)}</h3>
                  <div className="mb-2 mt-2.5 flex justify-between gap-3 font-semibold text-mute tabular-nums"><span>{pct}% of goal</span><span>Goal {naira(p.goal)}</span></div>
                  <div className="h-3 overflow-hidden rounded-full bg-ink/10"><i className="block h-full rounded-full bg-gold" style={{ width: `${pct}%` }} /></div>
                </>
              ) : (
                <>
                  <p className="font-bold text-goldd">Funding</p>
                  <h3 className="mb-2 mt-1.5 text-2xl font-extrabold">Every gift counts</h3>
                  <p className="text-mute">We will publish this project&rsquo;s budget and progress here, and report exactly how gifts were used.</p>
                </>
              )}
            </div>
            <ToronetBox enabled={toronetEnabled()} label={p.title} />
            {toronetEnabled() && <Link href={`/give?project=${p.id}#donate`} className="inline-flex min-h-[54px] items-center justify-center rounded-full bg-gold px-7 text-[17px] font-bold text-[#1b1407] transition hover:-translate-y-0.5">Give to this project</Link>}
            <Link href="/get-involved?role=Volunteer#contact" className="flex items-center gap-4 rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-gold">
              <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-2xl bg-gold/20 text-goldd"><Icon name="heart" /></span>
              <span><b className="block font-display text-[19px] font-extrabold">Volunteer on this project</b><span className="text-[15px] text-mute">Join the visit or help prepare.</span></span>
            </Link>
          </aside>
        </div>
      </Section>
    </>
  );
}