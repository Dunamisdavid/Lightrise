import { Button } from '@/components/ui';
import Wordmark from '@/components/Wordmark';

export const metadata = { title: 'Thank you', robots: { index: false } };

/* Toronet sends givers here after a successful payment (success_url) */
export default function ThankYou() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-deep px-[max(5vw,16px)] py-32 text-center text-cream">
      <div className="pointer-events-none absolute -bottom-[380px] left-1/2 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#D4A85255,transparent_62%)]" />
      <div className="relative max-w-[640px]">
        <Wordmark className="text-[34px]" />
        <h1 className="mt-10 text-[clamp(40px,6vw,64px)] font-black">Thank you for helping a child rise.</h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg text-sage">Your gift is on its way into the LIGHTRISE project wallet on Toronet. We will report back on exactly what it achieved.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/projects">See our projects</Button>
          <Button href="/get-involved#volunteer" variant="ghost">Volunteer with us</Button>
        </div>
      </div>
    </section>
  );
}