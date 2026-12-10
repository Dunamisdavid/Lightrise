import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const clean = (v, max = 2000) => String(v ?? '').trim().slice(0, max);
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return Response.json({ error: 'Invalid request' }, { status: 400 }); }

  // Honeypot: bots fill the hidden "company" field
  if (clean(body.company)) return Response.json({ ok: true });

  const name = clean(body.name, 120), email = clean(body.email, 200), phone = clean(body.phone, 40);
  const role = clean(body.role, 60), message = clean(body.message);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ error: 'Name and a valid email are required' }, { status: 422 });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    return Response.json({ error: 'Email is not configured' }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    secure: Number(SMTP_PORT || 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });

  const rows = [['Name', name], ['Interest', role], ['Email', email], ['Phone', phone || 'Not given'], ['Message', message || 'None']];
  try {
    await transporter.sendMail({
      from: `"LIGHTRISE website" <${SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: email,
      subject: `New ${role || 'contact'} enquiry from ${name}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<h2>New enquiry from the LIGHTRISE website</h2><table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error('Contact email failed:', err);
    return Response.json({ error: 'Could not send' }, { status: 502 });
  }
}