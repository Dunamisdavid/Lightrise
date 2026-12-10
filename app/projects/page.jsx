import PageHero, { Eyebrow } from '@/components/PageHero';
import Gallery from '@/components/Gallery';
import { ProjectList } from '@/components/ProjectCard';
import { Section, Heading, Button, CTA, Empty, IconBadge } from '@/components/ui';
import { projects, allPhotos } from '@/lib/data';

export const metadata = { title: 'Projects', description: 'Follow LIGHTRISE projects, see the photos and give to the next one.' };

const how = [
  ['search', 'We find a real need', 'With a trusted orphanage, school or community partner.'],
  ['wallet', 'We open the project', 'Publish what it needs, with its Toronet project wallet.'],
  ['heart', 'We deliver', 'Volunteers show up, with safeguarding and consent for every photo.'],
  ['report', 'We report back', 'Photos, what was received and spent, and what changed.']
];

export default function Projects() {
  const open = projects.filter(p => p.status !== 'completed');
  const done = projects.filter(p => p.status === 'completed');
  const photos = allPhotos();
  return (
    <>
      <PageHero eyebrow={<Eyebrow>Projects</Eyebrow>} title="Every outreach is a project you can follow." image="/images/projects-hero.webp" alt="Volunteers carrying supplies at a children's home">
        See what we are planning, give straight into a project through Toronet, and see the photos and report when it is done.
      </PageHero>

      <Section>
        <Heading title="Open for support" lead="Projects we are preparing or running now." />
        <div className="mt-8"><ProjectList list={open} empty={<Empty title="No open projects right now" text="Our next outreach will appear here as soon as it is planned." />} /></div>
      </Section>

      <Section tone="tint">
        <Heading title="How a LIGHTRISE project works" lead="The same four steps, every time, so every giver can see where their support went." />
        <div className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {how.map(([icon, title, text]) => (
            <div key={title} className="rv rounded-[22px] border border-line bg-card p-6"><IconBadge name={icon} className="mb-3.5" /><h3 className="mb-1.5 text-[19px] font-extrabold">{title}</h3><p className="text-[15px] text-mute">{text}</p></div>
          ))}
        </div>
      </Section>

      <Section>
        <Heading title="Completed projects" lead="Photos and reports from outreaches we have finished." />
        <div className="mt-8"><ProjectList list={done} empty={<Empty title="Our first report is on its way" text="After the Christmas Outreach, its photos, spending and results will be published here." />} /></div>
      </Section>

      {photos.length > 0 && (
        <Section tone="green" id="gallery">
          <Heading title="Gallery" light lead="Moments from every LIGHTRISE outreach, shared with permission." />
          <div className="mt-8"><Gallery photos={photos} /></div>
        </Section>
      )}

      <CTA title="Help us make the next project bigger.">
        <Button href="/give" variant="dark">Give through Toronet</Button>
        <Button href="/get-involved#volunteer" variant="ghost">Volunteer</Button>
      </CTA>
    </>
  );
}