import Image from 'next/image';
import PageHero, { Eyebrow } from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import { Section, Heading, Button, Ticks } from '@/components/ui';

export const metadata = { title: 'Get involved', description: 'Volunteer, sponsor a child or partner with LIGHTRISE.' };

const ways = [
  { id: 'volunteer', title: 'Volunteer', role: 'Volunteer', cta: 'Become a volunteer', image: '/images/volunteer.webp', alt: 'Volunteers unloading supplies at a children\u2019s home gate',
    lead: 'Join an outreach, tutor children, mentor a young person or lend your professional skills.', card: 'What volunteers do',
    items: ['Help plan and run outreach visits', 'Tutor and read with children', 'Mentor young people on character, confidence and careers', 'Support with photography, logistics, design or accounts'] },
  { id: 'sponsor', title: 'Sponsor a child', role: 'Sponsor', cta: 'Ask about sponsorship', image: '/images/sponsor.webp', alt: 'A school bag, books and uniform laid out on a bed',
    lead: 'Stand with one child through school: fees, books, learning materials and tutoring, with updates on their progress.', card: 'What sponsorship covers',
    items: ['School fees and scholarships', 'Books and learning materials', 'Tutoring and academic support', 'Mentorship and personal development'] },
  { id: 'partner', title: 'Partner with us', role: 'Partner', cta: 'Start a partnership', image: '/images/partner.webp', alt: 'Two people planning together',
    lead: 'We work with credible orphanages, schools, churches, community groups and businesses who care about children.', card: 'Who we partner with',
    items: ['Orphanages and children\u2019s homes', 'Schools for school-based support', 'Churches and community organisations', 'Companies and individual sponsors'] }
];

export default async function GetInvolved({ searchParams }) {
  const { role } = await searchParams;
  return (
    <>
      <PageHero eyebrow={<Eyebrow>Get involved</Eyebrow>} title="Rise with us." image="/images/get-involved-hero.webp" alt="Volunteers sorting books into boxes">
        Every act of compassion can change a child&rsquo;s future. Choose how you want to stand with LIGHTRISE.
      </PageHero>

      <Section className="!pt-[clamp(24px,3vw,40px)]">
        {ways.map(w => (
          <div key={w.id} id={w.id} className="grid scroll-mt-24 items-center gap-[clamp(24px,4vw,64px)] border-b border-line py-[clamp(32px,4vw,48px)] last:border-b-0 md:grid-cols-[1fr_1.2fr]">
            <div className="rv">
              <h2 className="text-[clamp(28px,3.4vw,40px)] font-extrabold">{w.title}</h2>
              <p className="mt-4 text-[17px] text-mute">{w.lead}</p>
              <Button href={`/get-involved?role=${w.role}#contact`} className="mt-5" scroll={false}>{w.cta}</Button>
            </div>
            <div className="rv grid gap-3 rounded-3xl border border-line bg-card p-6">
              <div className="relative mb-1.5 aspect-video overflow-hidden rounded-[18px]"><Image src={w.image} alt={w.alt} fill sizes="(max-width: 768px) 100vw, 640px" className="object-cover" /></div>
              <h3 className="text-[22px] font-extrabold">{w.card}</h3>
              <Ticks items={w.items} />
            </div>
          </div>
        ))}
      </Section>

      <Section tone="deep">
        <div className="rv flex items-start gap-[18px]">
          <span className="flex-none text-gold"><Icon name="shield" size={48} stroke={1.8} /></span>
          <Heading title="Child safeguarding comes first" light lead="Every volunteer follows our safeguarding procedures. We protect children's identities, photograph only with proper permission, and never share a child's story in a way that could harm them." />
        </div>
      </Section>

      <Section id="contact">
        <div className="grid items-start gap-[clamp(24px,4vw,64px)] md:grid-cols-2">
          <Heading title="Let's talk about a child's future" lead="Whether you want to volunteer, sponsor, partner, give, or refer a child or orphanage to us, tell us a little about yourself and the LIGHTRISE team will reach out." />
          <ContactForm key={role || 'none'} initialRole={role} />
        </div>
      </Section>
    </>
  );
}