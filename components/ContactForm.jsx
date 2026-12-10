'use client';
import { useState } from 'react';
import { contact } from '@/lib/data';

const roles = ['Volunteer', 'Sponsor', 'Partner', 'Corporate', 'Give', 'Refer a child or orphanage'];
const field = 'min-h-[48px] w-full rounded-[14px] border-[1.5px] border-line bg-bg px-3.5 py-3 text-base text-ink outline-none focus:border-gold';

export default function ContactForm({ initialRole = 'Volunteer' }) {
  const [form, setForm] = useState({ name: '', role: roles.includes(initialRole) ? initialRole : 'Volunteer', email: '', phone: '', message: '', company: '' });
  const [state, setState] = useState({ status: 'idle', error: '' });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const summary = `Name: ${form.name}\nInterest: ${form.role}\nEmail: ${form.email}\nPhone: ${form.phone || 'Not given'}\nMessage: ${form.message || 'None'}`;
  const wa = contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hello LIGHTRISE,\n' + summary)}` : '';

  const submit = async e => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) return setState({ status: 'idle', error: 'Please add your name and a valid email address.' });
    setState({ status: 'sending', error: '' });
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      setState({ status: r.ok ? 'sent' : 'fallback', error: '' });
    } catch {
      setState({ status: 'fallback', error: '' });
    }
  };

  if (state.status === 'sent') {
    return (
      <div className="rv rounded-[28px] border border-line bg-card p-[clamp(22px,3vw,34px)]">
        <h3 className="text-[26px] font-extrabold">Thank you, {form.name.split(' ')[0]}.</h3>
        <p className="mt-2 text-mute">Your details reached the LIGHTRISE team. We will be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rv grid gap-3.5 rounded-[28px] border border-line bg-card p-[clamp(22px,3vw,34px)] sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-semibold">Full name<input className={field} value={form.name} onChange={set('name')} autoComplete="name" required /></label>
      <label className="grid gap-1.5 text-sm font-semibold">I want to<select className={field} value={form.role} onChange={set('role')}>{roles.map(r => <option key={r}>{r}</option>)}</select></label>
      <label className="grid gap-1.5 text-sm font-semibold">Email<input className={field} type="email" value={form.email} onChange={set('email')} autoComplete="email" required /></label>
      <label className="grid gap-1.5 text-sm font-semibold">Phone or WhatsApp<input className={field} type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
      <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Message<textarea className={`${field} min-h-[110px] resize-y`} value={form.message} onChange={set('message')} placeholder="Tell us how you'd like to help" /></label>
      <input type="text" value={form.company} onChange={set('company')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state.error && <p role="alert" className="text-sm text-[#c2412d] sm:col-span-2">{state.error}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={state.status === 'sending'} className="inline-flex min-h-[48px] items-center rounded-full bg-gold px-6 font-bold text-[#1b1407] disabled:opacity-60">
          {state.status === 'sending' ? 'Sending\u2026' : 'Send my details'}
        </button>
      </div>
      {state.status === 'fallback' && (
        <div role="status" className="rounded-[18px] bg-gold/20 p-5 sm:col-span-2">
          <b>Thank you for wanting to help a child rise.</b>
          <p className="mt-1.5">{wa ? 'Online sending is not available right now. Send your details to us on WhatsApp instead.' : 'Online sending is not available right now. Copy your details and send them to the LIGHTRISE team.'}</p>
          <pre className="my-2.5 whitespace-pre-wrap rounded-xl bg-bg p-3 font-sans text-sm">{summary}</pre>
          <div className="flex flex-wrap gap-2.5">
            {wa && <a href={wa} target="_blank" rel="noopener" className="inline-flex min-h-[48px] items-center rounded-full bg-gold px-6 font-bold text-[#1b1407]">Send on WhatsApp</a>}
            <button type="button" onClick={() => navigator.clipboard?.writeText(summary)} className="inline-flex min-h-[48px] items-center rounded-full px-6 font-bold shadow-[inset_0_0_0_1.5px_currentColor]">Copy details</button>
          </div>
        </div>
      )}
    </form>
  );
}