'use client';
import { useEffect, useRef, useState } from 'react';
import { gifts, naira } from '@/lib/data';

const field = 'min-h-[48px] w-full rounded-[14px] border-[1.5px] border-white/20 bg-white/5 px-3.5 py-3 text-base text-cream outline-none placeholder:text-sage/60 focus:border-gold';

function Copy({ value, label }) {
    const [done, setDone] = useState(false);
    return (
        <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(String(value)); setDone(true); setTimeout(() => setDone(false), 1600); } catch { } }}
            className="min-h-[36px] rounded-full bg-white/10 px-3.5 text-sm font-bold text-gold hover:bg-white/15" aria-label={`Copy ${label}`}>
            {done ? 'Copied' : 'Copy'}
        </button>
    );
}

export default function DonateForm({ projects, defaultAmount, defaultProject }) {
    const start = Number(defaultAmount) > 0 ? Math.round(Number(defaultAmount)) : gifts[2]?.amount || 15000;
    const [form, setForm] = useState({ amount: String(start), project: defaultProject || '', name: '', email: '', phone: '', company: '' });
    const [step, setStep] = useState('form'); // form | sending | pay | checking | done
    const [error, setError] = useState('');
    const [pay, setPay] = useState(null);
    const poll = useRef(null);
    const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

    useEffect(() => () => clearInterval(poll.current), []);

    const submit = async e => {
        e.preventDefault();
        setError('');
        const amount = Number(form.amount);
        if (!Number.isFinite(amount) || amount < 500) return setError('Enter an amount of at least \u20A6500.');
        if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) return setError('Add your name and a valid email address.');
        setStep('sending');
        try {
            const r = await fetch('/api/give', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, amount }) });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error || 'Something went wrong.');
            if (d.url && !d.bank) { window.location.href = d.url; return; }
            setPay(d);
            setStep('pay');
        } catch (err) {
            setError(err.message);
            setStep('form');
        }
    };

    const checkPaid = () => {
        if (!pay?.txid) return setStep('done');
        setStep('checking');
        let tries = 0;
        const check = async () => {
            tries++;
            try {
                const r = await fetch(`/api/give/status?txid=${encodeURIComponent(pay.txid)}&b0=${pay.startBalance ?? ''}`);
                const d = await r.json();
                if (d.approved) { clearInterval(poll.current); setStep('done'); return; }
            } catch { }
            if (tries >= 40) { clearInterval(poll.current); setStep('done'); }
        };
        check();
        poll.current = setInterval(check, 8000);
    };

    const box = 'rounded-[26px] bg-deep p-[clamp(22px,3vw,34px)] text-cream shadow-[inset_0_0_0_1px_#D4A85255]';

    if (step === 'done') {
        return (
            <div className={box} role="status">
                <p className="font-bold text-gold">Thank you, {form.name.split(' ')[0]}</p>
                <h3 className="mb-2.5 mt-1 text-[28px] font-extrabold">Your gift is on its way to a child</h3>
                <p className="text-sage">Once Toronet confirms your transfer, it lands in the LIGHTRISE project wallet. We will email you at {form.email} with what it achieved.</p>
            </div>
        );
    }

    if (step === 'pay' || step === 'checking') {
        const rows = [['Amount', naira(pay.amount)], ['Bank', pay.bank?.bankName], ['Account number', pay.bank?.accountNumber], ['Account name', pay.bank?.accountName], ['Reference', pay.txid]].filter(r => r[1]);
        return (
            <div className={box} aria-live="polite">
                <p className="font-bold text-gold">Almost done</p>
                <h3 className="mb-2 mt-1 text-[28px] font-extrabold">Transfer {naira(pay.amount)} to complete your gift</h3>
                <p className="mb-5 text-sage">Use your bank app to send exactly this amount to the account below. It goes straight into the LIGHTRISE project wallet on Toronet.</p>
                <dl className="grid gap-2.5">
                    {rows.map(([k, v]) => (
                        <div key={k} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3">
                            <div><dt className="text-sm text-sage">{k}</dt><dd className="font-display text-xl font-extrabold tabular-nums">{v}</dd></div>
                            {k !== 'Bank' && k !== 'Account name' && <Copy value={k === 'Amount' ? pay.amount : v} label={k} />}
                        </div>
                    ))}
                </dl>
                <p className="mt-3 text-sm text-sage">This is a personal payment account created for your gift, so your name appears on it. Everything paid in goes straight to the LIGHTRISE project wallet.</p>
                {!pay.bank && pay.url && <a href={pay.url} className="mt-5 inline-flex min-h-[48px] items-center rounded-full bg-gold px-6 font-bold text-[#1b1407]">Continue to payment</a>}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button onClick={checkPaid} disabled={step === 'checking'} className="inline-flex min-h-[52px] items-center rounded-full bg-gold px-7 font-bold text-[#1b1407] disabled:opacity-70">
                        {step === 'checking' ? 'Waiting for confirmation\u2026' : 'I have made the transfer'}
                    </button>
                    <button onClick={() => { clearInterval(poll.current); setStep('form'); }} className="min-h-[48px] px-3 font-semibold text-sage underline-offset-4 hover:underline">Change amount</button>
                </div>
                {step === 'checking' && <p className="mt-3 text-sm text-sage">Bank transfers usually confirm within a few minutes. You can leave this page; we will still receive it.</p>}
            </div>
        );
    }

    return (
        <form onSubmit={submit} noValidate className={box}>
            <p className="font-bold text-gold">Give in naira</p>
            <h3 className="mb-5 mt-1 text-[28px] font-extrabold">Straight into the LIGHTRISE project wallet</h3>
            <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Quick amounts">
                {gifts.map(g => (
                    <button type="button" key={g.amount} onClick={() => setForm(f => ({ ...f, amount: String(g.amount) }))} aria-pressed={Number(form.amount) === g.amount}
                        className={`min-h-[44px] rounded-full px-4 font-display text-lg font-extrabold transition ${Number(form.amount) === g.amount ? 'bg-gold text-[#1b1407]' : 'bg-white/10 text-cream hover:bg-white/15'}`}>{naira(g.amount)}</button>
                ))}
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-semibold">Amount (₦)<input className={field} inputMode="numeric" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value.replace(/[^\d]/g, '') }))} /></label>
                <label className="grid gap-1.5 text-sm font-semibold">Give to
                    <select className={field} value={form.project} onChange={set('project')}>
                        <option value="" className="bg-white text-[#153D32]">Where it&rsquo;s needed most</option>
                        {projects.map(p => <option key={p.id} value={p.id} className="bg-white text-[#153D32]">{p.title}</option>)}
                    </select>
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">Full name<input className={field} value={form.name} onChange={set('name')} autoComplete="name" /></label>
                <label className="grid gap-1.5 text-sm font-semibold">Email<input className={field} type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
                <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Phone or WhatsApp (optional)<input className={field} type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
                <input type="text" value={form.company} onChange={set('company')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            </div>
            {error && <p role="alert" className="mt-3 text-sm font-semibold text-[#ff9b85]">{error}</p>}
            <button type="submit" disabled={step === 'sending'} className="mt-5 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-gold px-7 text-[17px] font-bold text-[#1b1407] transition hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto">
                {step === 'sending' ? 'Preparing your transfer\u2026' : `Give ${Number(form.amount) > 0 ? naira(form.amount) : ''}`}
            </button>
            <p className="mt-3 text-[13px] text-sage">Secured by Toronet. You will get bank transfer details on the next step.</p>
        </form>
    );
}