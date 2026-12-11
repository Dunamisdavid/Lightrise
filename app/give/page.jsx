import Link from 'next/link';
import PageHero, { Eyebrow } from '@/components/PageHero';
import ToronetBox from '@/components/ToronetBox';
import DonateForm from '@/components/DonateForm';
import GiftPicker from '@/components/GiftPicker';
import { ProjectList } from '@/components/ProjectCard';
import { Section, Heading, IconBadge, Empty } from '@/components/ui';
import { projects, naira } from '@/lib/data';
import { toronetEnabled, walletRaised } from '@/lib/toronet';

export const metadata = { title: 'Give', description: 'Give to a LIGHTRISE project through its Toronet project wallet.' };

const steps = [
  ['Choose an amount', 'Pick a project, or give where it is needed most.'],
  ['Get transfer details', 'We create a payment account for your gift through Toronet.'],
  ['Pay from your bank app', 'Send the exact amount from any Nigerian bank.'],
  ['We confirm and report', 'Your gift lands in the project wallet, and we tell you what it achieved.']
];
const promise = [
  ['Recorded', 'Every gift and every expense is recorded, project by project.'],
  ['Reported', 'After each project we publish photos, what was spent and what changed.'],
  ['Safeguarded', 'Children\u2019s identities are protected and photos are shared only with permission.']
];
const other = [
  ['school', 'Sponsor a child', 'Cover school fees, books and tutoring for one child and follow their progress.', 'Sponsor'],
  ['briefcase', 'Corporate giving', 'Fund a project, sponsor an outreach or match your staff\u2019s giving.', 'Corporate'],
  ['gift', 'Give items', 'Books, school supplies, clothing and hygiene materials for our outreaches.', 'Give']
];

export default async function Give({ searchParams }) {
  const { amount, project } = await searchParams;
  const enabled = toronetEnabled();
  const raised = enabled ? await walletRaised() : null;
  const open = projects.filter(p => p.status !== 'completed');

  return (
    <>
      <PageHero eyebrow={<Eyebrow>Give</Eyebrow>} title="Give a child a reason to rise." image="/images/give-hero.webp" alt="Supplies packed with gold ribbon for an outreach">
        Your gift goes straight into the LIGHTRISE project wallet on Toronet, and we report exactly what it achieved.
        {raised > 0 && <span className="mt-4 block text-base">Raised so far: <b className="font-display text-2xl text-gold">{naira(raised)}</b></span>}
      </PageHero>

      <Section id="donate">
        <div className="grid items-start gap-[clamp(24px,4vw,64px)] md:grid-cols-[1.15fr_1fr]">
          {enabled
            ? <DonateForm projects={open.map(p => ({ id: p.id, title: p.title }))} defaultAmount={amount} defaultProject={project} />
            : <ToronetBox />}
          <div className="rv">
            <h2 className="text-[clamp(28px,3.4vw,40px)] font-extrabold">How giving works</h2>
            <ol className="mt-6 grid gap-3">
              {steps.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[auto_1fr] items-start gap-4 rounded-[20px] border border-line bg-card px-5 py-[18px]">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-display text-lg font-extrabold text-[#1b1407]">{i + 1}</span>
                  <span><b className="mb-0.5 block font-display text-[19px] font-extrabold">{t}</b><span className="text-[15px] text-mute">{d}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section id="gifts" className="!pt-0">
        <Heading title="What your gift provides" lead="Choose an amount to see what it can do for a child." />
        <GiftPicker />
      </Section>

      <Section tone="tint">
        <Heading title="Choose a project" lead="Each project has its own page with its needs, photos and progress." />
        <div className="mt-8"><ProjectList list={open} empty={<Empty title="No open projects right now" text="You can still give to LIGHTRISE where it is needed most." />} /></div>
      </Section>

      <Section tone="deep">
        <Heading title="Our promise to every giver" light />
        <div className="mt-8 grid gap-3.5 md:grid-cols-3">
          {promise.map(([t, d]) => <div key={t} className="rv rounded-[22px] bg-white/5 p-6 shadow-[inset_0_0_0_1px_#ffffff1a]"><h3 className="mb-2 text-xl font-extrabold text-gold">{t}</h3><p className="text-sage">{d}</p></div>)}
        </div>
      </Section>

      <Section>
        <Heading title="Other ways to give" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {other.map(([icon, t, d, role]) => (
            <Link key={t} href={`/get-involved?role=${role}#contact`} className="rv rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-gold">
              <IconBadge name={icon} /><h3 className="text-[22px] font-extrabold">{t}</h3><p className="mt-2 text-mute">{d}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}