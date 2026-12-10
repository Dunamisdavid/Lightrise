import PageHero, { Eyebrow } from '@/components/PageHero';
import PillarGrid from '@/components/PillarGrid';
import ImpactCycle from '@/components/ImpactCycle';
import { Section, Heading, Button, CTA } from '@/components/ui';

export const metadata = { title: 'What we do', description: 'Education, child welfare, mentorship and more: what LIGHTRISE does.' };

export default function WhatWeDo() {
  return (
    <>
      <PageHero eyebrow={<Eyebrow>What we do</Eyebrow>} title="Six pillars. Three we are building first." image="/images/what-we-do-hero.webp" alt="A child writing in an exercise book with a tutor's help">
        We start focused, earn trust and show measurable impact, then grow into every area a child needs.
      </PageHero>

      <Section><PillarGrid /></Section>

      <Section tone="deep">
        <Heading title="Charity gives and leaves. Transformation stays." light lead="We build relationships with credible orphanages, schools and community organisations, find genuine needs, provide support and follow every intervention through." />
        <ImpactCycle />
        <div className="rv mt-[clamp(40px,5vw,64px)] grid overflow-hidden rounded-[28px] md:grid-cols-2">
          <div className="bg-white/5 p-7"><h3 className="mb-2.5 text-[22px] font-extrabold">Temporary assistance</h3><p className="text-sage">Distribute items, take photos, move on. Needs return next month and no one knows if anything changed.</p></div>
          <div className="bg-gold p-7 text-[#1b1407]"><h3 className="mb-2.5 text-[22px] font-extrabold">Generational impact</h3><p>Invest in children until they can stand, thrive and create opportunities for others.</p></div>
        </div>
      </Section>

      <CTA title="See these pillars at work in our projects.">
        <Button href="/projects" variant="dark">View projects</Button>
      </CTA>
    </>
  );
}