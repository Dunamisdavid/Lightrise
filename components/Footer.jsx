import Link from 'next/link';
import Wordmark from './Wordmark';
import { contact } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-night px-[max(5vw,16px)] pb-8 pt-14 text-sage">
      <div className="mx-auto grid max-w-[1240px] gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-block pt-3 text-cream"><Wordmark className="text-[30px]" /></Link>
          <p className="mt-4 max-w-[40ch]">Hope, education, care and empowerment for vulnerable and underserved children in Nigeria.</p>
        </div>
        <div>
          <h4 className="mb-3 font-display text-[17px] font-extrabold text-cream">Explore</h4>
          <ul className="grid gap-2">
            <li><Link className="hover:text-gold" href="/about">About us</Link></li>
            <li><Link className="hover:text-gold" href="/what-we-do">What we do</Link></li>
            <li><Link className="hover:text-gold" href="/projects">Projects</Link></li>
            <li><Link className="hover:text-gold" href="/about#future">Our future</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display text-[17px] font-extrabold text-cream">Get involved</h4>
          <ul className="grid gap-2">
            <li><Link className="hover:text-gold" href="/give">Give through Toronet</Link></li>
            <li><Link className="hover:text-gold" href="/get-involved#volunteer">Volunteer</Link></li>
            <li><Link className="hover:text-gold" href="/get-involved#partner">Partner with us</Link></li>
            <li><Link className="hover:text-gold" href="/get-involved#contact">Contact</Link></li>
          </ul>
          {(contact.email || contact.phone) && <p className="mt-4">{contact.email}<br />{contact.phone}</p>}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1240px] flex-wrap justify-between gap-2.5 border-t border-white/10 pt-5 text-sm">
        <span>&copy; {new Date().getFullYear()} LIGHTRISE</span>
        <span>Helping Every Child Rise. Some photos are illustrative.</span>
      </div>
    </footer>
  );
}