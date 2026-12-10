import Image from 'next/image';
import PageHero, { Eyebrow } from '@/components/PageHero';
import { Section, Heading, Card, IconBadge } from '@/components/ui';
import { beliefs, values, founders } from '@/lib/data';

export const metadata = { title: 'About', description: 'Our story, vision, mission and values.' };

const serve = ['Orphaned and abandoned children', 'Children from low-income households', 'Out-of-school children', 'Children in vulnerable communities', 'Children facing educational disadvantage', 'Children without access to essential welfare and development'];
const road = [
  ['Now', 'Lay the foundation', 'Educational support, child welfare and mentorship, with transparent records and measurable results.'],
  ['Next', 'Sponsor children', 'Educational sponsorship programmes and lasting partnerships with orphanages and schools.'],
  ['Then', 'Build centres', 'Learning and development centres with mentorship and career development.'],
  ['Horizon', 'Nigeria, then Africa', 'Mobilise individuals, businesses and institutions to invest in children\u2019s futures across the continent.']
];

export default function About() {
  return (
    <>
      <PageHero eyebrow={<Eyebrow>About us</Eyebrow>} title="Every child deserves an opportunity to rise." image="/images/about-hero.webp" alt="A volunteer reading a picture book with three children under a tree">
        LIGHTRISE is a humanitarian and child-development initiative committed to improving the lives of vulnerable and underserved children, whatever their background, circumstances or limitations.
      </PageHero>

      <Section>
        <blockquote className="rv max-w-[22ch] font-display text-[clamp(30px,4.6vw,58px)] font-extrabold leading-[1.12] tracking-[-.02em]">
          A child&rsquo;s present circumstances should never determine the <span className="text-goldd">limits</span> of their <span className="text-goldd">future.</span>
        </blockquote>
        <div className="mt-[clamp(48px,6vw,80px)] grid items-start gap-[clamp(24px,4vw,64px)] md:grid-cols-2">
          <div className="rv">
            <h2 className="text-[clamp(32px,4.4vw,50px)] font-extrabold">Who we are</h2>
            <p className="mt-4 text-[17px] text-mute">We believe every child carries enormous potential and deserves an environment where they can grow, learn, thrive and fulfil their purpose.</p>
            <p className="mt-4 text-[17px] text-mute">Through practical compassion, educational support, mentorship, welfare and community engagement, we create real opportunities for children facing social, economic and educational disadvantage. We are committed to moving beyond temporary assistance towards sustainable support that lasts.</p>
          </div>
          <div className="grid gap-4">
            <Card><IconBadge name="eye" /><h3 className="mb-2 text-[22px] font-extrabold">Our vision</h3><p className="text-mute">A generation of children empowered with the opportunities, resources, education and support they need to thrive and fulfil their full potential, whatever their background or circumstances.</p></Card>
            <Card><IconBadge name="target" /><h3 className="mb-2 text-[22px] font-extrabold">Our mission</h3><p className="text-mute">To bring hope, nurture potential and transform the lives of vulnerable and underserved children through access to education, essential welfare, mentorship, care and empowerment.</p></Card>
          </div>
        </div>
        <ul className="mt-10 grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))]">
          {beliefs.map(b => <li key={b} className="rv rounded-[20px] bg-green p-5 font-semibold text-cream">{b}</li>)}
        </ul>
      </Section>

      <Section className="!pt-0" id="team">
        <Heading title="The people behind LIGHTRISE" lead="LIGHTRISE is led by people who believe a child's future should not be decided by where they start." />
        <div className="mt-8 grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
          {founders.map(f => (
            <div key={f.name} className="rv flex items-center gap-5 rounded-[26px] border border-line bg-card p-[22px]">
              <div className="relative grid h-[120px] w-[120px] flex-none place-items-center overflow-hidden rounded-full bg-green shadow-[0_0_0_5px_#D4A85255]">
                {f.photo ? <Image src={f.photo} alt={f.name} fill sizes="120px" className="object-cover" /> : <span className="font-display text-[38px] font-black text-gold">{f.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</span>}
              </div>
              <div>
                <h3 className="text-[22px] font-extrabold">{f.name}</h3>
                <p className="mt-1 font-bold text-goldd">{f.role}</p>
                {f.bio && <p className="mt-2 text-[15px] text-mute">{f.bio}</p>}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint" id="values">
        <Heading title="What we stand on" lead="Seven values guide every visit, every naira and every decision we make about a child." />
        <div className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([v, t]) => (
            <div key={v} className="rv group rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:bg-green hover:text-cream">
              <h3 className="mb-1.5 flex items-center gap-2.5 text-[21px] font-extrabold"><span className="h-3 w-3 rounded-full bg-gold" />{v}</h3>
              <p className="text-mute group-hover:text-sage">{t}</p>
            </div>
          ))}
          <div className="rv rounded-3xl bg-gold p-6 text-[#1b1407]"><h3 className="mb-1.5 text-[21px] font-extrabold">Helping every child rise</h3><p className="text-[#3a2c0e]">The promise behind all seven.</p></div>
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-[clamp(24px,4vw,64px)] md:grid-cols-2">
          <Heading title="Who we serve" lead="Our support is needs-based, inclusive and guided by the best interests of each child." />
          <ul className="rv grid gap-3 sm:grid-cols-2">
            {serve.map(s => <li key={s} className="rounded-[18px] border border-dashed border-gold/70 px-5 py-[18px] font-semibold">{s}</li>)}
          </ul>
        </div>
      </Section>

      <Section tone="tint" id="future">
        <Heading title="From one orphanage to thousands of children" lead="Our long-term aspiration, built one credible step at a time." />
        <div className="rv relative mt-12 grid gap-1 pl-11 md:grid-cols-4 md:gap-[18px] md:pl-0">
          <div className="absolute bottom-0 left-3 top-0 w-1 rounded bg-[linear-gradient(180deg,#D4A852_25%,color-mix(in_srgb,var(--ink)_15%,transparent)_25%)] md:inset-x-0 md:bottom-auto md:top-[22px] md:h-1 md:w-auto md:bg-[linear-gradient(90deg,#D4A852_25%,color-mix(in_srgb,var(--ink)_15%,transparent)_25%)]" />
          {road.map(([when, title, text], i) => (
            <div key={when} className="relative pb-[22px] pt-1.5 md:pb-0 md:pt-[58px]">
              <span className={`absolute -left-11 top-1.5 h-7 w-7 rounded-full shadow-[inset_0_0_0_4px_#D4A852] md:left-0 md:top-2.5 ${i === 0 ? 'bg-gold' : 'bg-bg'}`} />
              <small className="text-sm font-bold text-goldd">{when}</small>
              <h3 className="mb-2 mt-1.5 text-xl font-extrabold">{title}</h3>
              <p className="text-[15px] text-mute">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden bg-green px-[max(5vw,16px)] py-[clamp(56px,7vw,104px)] text-center text-cream">
        <div className="pointer-events-none absolute -bottom-[420px] left-1/2 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#D4A85255,transparent_62%)]" />
        <div className="relative mx-auto max-w-[860px]">
          <p className="font-bold text-gold">The LIGHTRISE Declaration</p>
          <h2 className="mb-[30px] mt-3.5 text-[clamp(32px,4.4vw,50px)] font-extrabold">Every child matters. Every future deserves a chance.</h2>
          {['We believe no child should be forgotten, neglected or denied the opportunity to become all they can be.', 'We believe love should be demonstrated, hope restored, potential nurtured and opportunities created.', 'We exist to serve, to uplift, to empower and to make a lasting difference.'].map(l => (
            <p key={l} className="rv mb-4 text-[clamp(18px,2.1vw,22px)] text-[#e3ebe5]">{l}</p>
          ))}
          <p className="rv mt-[34px] font-display text-[clamp(36px,5vw,58px)] font-black leading-none">We are LIGHT<span className="text-gold">RISE</span>.</p>
          <div className="rv mt-10 inline-block rounded-full bg-white/10 px-[26px] py-4 font-semibold shadow-[inset_0_0_0_1px_#D4A85266]">&ldquo;Arise, shine; for thy light is come.&rdquo; <b className="text-gold">Isaiah 60:1</b></div>
        </div>
      </section>
    </>
  );
}