import { ImageResponse } from 'next/og';

/* The branded card WhatsApp, X and LinkedIn show when someone shares the site */
export const alt = 'LIGHTRISE: Helping Every Child Rise';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#153D32', position: 'relative' }}>
        <div style={{ position: 'absolute', right: -160, top: -120, width: 640, height: 640, borderRadius: 640, background: 'radial-gradient(circle, rgba(247,215,138,.55), rgba(212,168,82,0) 65%)' }} />
        <div style={{ position: 'absolute', right: 110, top: 170, width: 220, height: 220, borderRadius: 220, background: '#D4A852' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px', color: '#F5F1E7' }}>
          <div style={{ display: 'flex', fontSize: 112, fontWeight: 900, letterSpacing: 4 }}>
            <span>LIGHT</span><span style={{ color: '#D4A852' }}>RISE</span>
          </div>
          <div style={{ fontSize: 44, color: '#D4A852', marginTop: 12 }}>Helping Every Child Rise.</div>
          <div style={{ fontSize: 30, color: '#c7d5cd', marginTop: 22 }}>Education · Care · Mentorship</div>
        </div>
      </div>
    ),
    size
  );
}