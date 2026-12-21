import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Krunal Kaklotar · AI, ML & Intelligent Systems';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Link-preview card for LinkedIn, WhatsApp, Slack, X, etc.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public/images/profile.jpg'));
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #09090b 0%, #0b1530 60%, #09090b 100%)',
          color: '#fafafa',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, color: '#a1a1aa', letterSpacing: 4, textTransform: 'uppercase' }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: '#10b981' }} />
            Open to Werkstudent roles · AI / ML
          </div>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 800, marginTop: 28, letterSpacing: -2 }}>
            Krunal Kaklotar<span style={{ color: '#3b82f6' }}>.</span>
          </div>
          <div style={{ display: 'flex', fontSize: 34, color: '#d4d4d8', marginTop: 18, lineHeight: 1.3 }}>
            M.Sc. Digital Technology at Ostfalia. Building Python, AI/ML and IoT systems.
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: '#3b82f6', marginTop: 40 }}>krunal-018.vercel.app</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={photoSrc} width={340} height={340} style={{ borderRadius: 24, border: '2px solid #27272a', objectFit: 'cover' }} />
      </div>
    ),
    size
  );
}
