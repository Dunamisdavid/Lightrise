import Image from 'next/image';
import Link from 'next/link';
import Motes from '@/components/Motes';
import GiftPicker from '@/components/GiftPicker';
import { toronetEnabled } from '@/lib/toronet';
import ToronetBox from '@/components/ToronetBox';
import Gallery from '@/components/Gallery';
import Icon from '@/components/Icon';
import { ProjectList } from '@/components/ProjectCard';
import { Section, Heading, Button, CTA } from '@/components/ui';
import { projects, allPhotos } from '@/lib/data';

const words = ['HOPE', 'EDUCATION', 'CARE', 'EMPOWERMENT'];
const focus = [
  ['book', 'Educational support', 'School fees, tutoring, books and digital literacy.'],
  ['bowl', 'Child welfare', 'Orphanage support, food, clothing and hygiene supplies.'],
  ['compass', 'Mentorship', 'Character, confidence, life skills and career guidance.']
];

function Impact() {
  const done = projects.filter(p => p.status === 'completed');
  const sum = k => done.reduce((t, p) => t + (+p.impact?.[k] || 0), 0);
  const partners = new Set(done.map(p => p.partner).filter(Boolean)).size;
  const stats = [[done.length, 'outreaches completed'], [sum('children'), 'children reached'], [partners, 'partner homes'], [sum('volunteers'), 'volunteer places filled']].filter(s => s[0] > 0);
  if (!stats.length) return null;
  return (
    <Section>
      <Heading title="Our impact so far" lead="Counted from completed projects only, and updated after every outreach." />
      <div className="mt-8 grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))]">
        {stats.map(([n, label]) => (
          <div key={label} className="rounded-[22px] border border-line bg-card p-6">
            <b className="block font-display text-[clamp(40px,5vw,60px)] font-black leading-none text-goldd">{n.toLocaleString()}</b>
            <span className="font-semibold text-mute">{label}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default function Home() {
  const photos = allPhotos();
  return (
    <>
      <header className="gold-seam relative flex min-h-[min(100svh,860px)] items-end overflow-hidden bg-deep px-[max(5vw,16px)] pb-16 pt-[110px] text-cream min-[901px]:min-h-[min(100svh,920px)] min-[901px]:items-center min-[901px]:pb-[90px] min-[901px]:pt-[130px]">
        <div className="photo-blend absolute inset-y-0 right-0 w-full overflow-hidden min-[901px]:w-[54%]">
          <Image src="/images/hero.webp" alt="A girl in school uniform raising her arms toward the sunrise" fill priority sizes="(max-width: 900px) 100vw, 54vw" className="kb object-cover object-[50%_20%] min-[901px]:object-[50%_35%]" />
        </div>
        <div className="pointer-events-none absolute right-[18%] top-[22%] hidden h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,#F7D78A40,transparent_65%)] mix-blend-screen min-[901px]:block" />
        <Motes />
        <div className="relative z-[2] mx-auto w-full max-w-[1240px]">
          <div className="max-w-[600px]">
            <Link href="/projects/christmas-outreach-2026" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-sm font-semibold shadow-[inset_0_0_0_1px_#ffffff26] backdrop-blur">
              <i className="pulse-dot h-2 w-2 rounded-full bg-gold" />Christmas Outreach 2026 is coming up
            </Link>
            <h1 className="mb-3.5 mt-4 text-[clamp(46px,13vw,64px)] font-black leading-[.95] tracking-[-.035em] min-[901px]:mb-[22px] min-[901px]:mt-6 min-[901px]:text-[clamp(52px,7.4vw,104px)]">
              <span className="block overflow-hidden pb-[.04em]"><span className="line-up">Helping</span></span>
              <span className="block overflow-hidden pb-[.04em]"><span className="line-up text-gold" style={{ animationDelay: '.12s' }}>every child</span></span>
              <span className="block overflow-hidden pb-[.04em]"><span className="line-up" style={{ animationDelay: '.24s' }}>rise.</span></span>
            </h1>
            <p className="fade-in max-w-[44ch] text-base text-[#dbe5de] min-[901px]:text-[19px]" style={{ animationDelay: '.45s' }}>
              LIGHTRISE gives vulnerable and underserved children the education, care and mentorship to grow into their full potential.
            </p>
            <div className="fade-in mt-8 flex flex-wrap gap-3 min-[901px]:mt-[34px]" style={{ animationDelay: '.6s' }}>
              <Button href="/give" arrow className="min-h-[54px] w-full px-7 text-[17px] min-[901px]:w-auto">Give to a project</Button>
              <Button href="/projects" variant="ghost" className="min-h-[54px] w-full px-7 text-[17px] min-[901px]:w-auto">See our projects</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="overflow-hidden whitespace-nowrap bg-gold py-3.5 font-display text-[19px] font-extrabold tracking-[.08em] text-[#1b1407]" aria-label="Hope, Education, Care, Empowerment">
        {[0, 1].map(k => (
          <div key={k} className="marquee inline-flex gap-10 pr-10" aria-hidden={k === 1}>
            {[...words, ...words].map((w, i) => <span key={i} className="after:ml-10 after:text-sm after:content-['\2726']">{w}</span>)}
          </div>
        ))}
      </div>

      <Section>
        <div className="grid items-start gap-[clamp(24px,4vw,64px)] md:grid-cols-2">
          <div className="rv">
            <h2 className="text-[clamp(32px,4.4vw,50px)] font-extrabold">More than an outreach. A commitment to every child&rsquo;s future.</h2>
            <p className="mt-4 max-w-[62ch] text-[17px] text-mute">A child&rsquo;s present circumstances should never determine the limits of their future. We move beyond temporary assistance to sustainable support: we find genuine needs, meet them, and stay to see what changes.</p>
            <Button href="/about" variant="ghost" className="mt-5">Our story and values</Button>
          </div>
          <div className="grid gap-4">
            {focus.map(([icon, title, text]) => (
              <Link key={title} href="/what-we-do" className="rv flex items-start gap-[18px] rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-gold">
                <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-2xl bg-gold/20 text-goldd"><Icon name={icon} size={26} stroke={1.9} /></span>
                <span><h3 className="text-[22px] font-extrabold">{title}</h3><span className="mt-1.5 block text-mute">{text}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="green">
        <div className="rv flex flex-wrap items-end justify-between gap-5">
          <Heading title="Our projects" lead="Every initiative is a project you can follow, give to and see reported back with photos." light />
          <Button href="/projects" variant="ghost">All projects</Button>
        </div>
        <div className="mt-9"><ProjectList list={projects.slice(0, 3)} /></div>
      </Section>

      <Impact />

      <Section id="gifts">
        <Heading title="What your gift provides" lead="Choose an amount to see what it can do for a child." />
        <GiftPicker />
      </Section>

      {photos.length > 0 && (
        <Section>
          <Heading title="Moments from our outreaches" lead="Shared with permission. Every picture is a reason for the next person to join in." />
          <div className="mt-8"><Gallery photos={photos} /></div>
        </Section>
      )}

      <Section tone="tint">
        <div className="grid items-center gap-[clamp(24px,4vw,64px)] md:grid-cols-2">
          <div className="rv">
            <h2 className="text-[clamp(32px,4.4vw,50px)] font-extrabold">Give through Toronet, straight into the project</h2>
            <p className="mt-4 text-[17px] text-mute">LIGHTRISE runs as a project on Toronet, so gifts go into one project wallet that we account for openly. You choose the project; we report what it achieved.</p>
            <Button href="/give" className="mt-5">How to give</Button>
          </div>

          <ToronetBox enabled={toronetEnabled()} />
        </div>
      </Section>

      <CTA title="Every act of compassion can change a child's future.">
        <Button href="/get-involved#volunteer" variant="dark">Volunteer</Button>
        <Button href="/get-involved#partner" variant="ghost">Partner with us</Button>
      </CTA>
    </>
  );
}