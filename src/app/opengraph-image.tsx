import { ImageResponse } from 'next/og';

export const alt = 'Minhas Metals: stronger parts, longer life';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#F4F2EE', padding: 72 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 26, height: 44, borderRadius: 13, background: '#F26B21' }} />
          <div style={{ width: 26, height: 44, borderRadius: 13, background: '#F26B21' }} />
          <div style={{ fontSize: 34, fontWeight: 700, color: '#141414', letterSpacing: 2, marginLeft: 8 }}>MINHAS METALS</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 100, fontWeight: 800, color: '#141414', lineHeight: 1 }}>Stronger parts.</div>
          <div style={{ fontSize: 100, fontWeight: 800, color: '#E25A12', lineHeight: 1 }}>Longer life.</div>
        </div>
        <div style={{ fontSize: 28, color: '#4A4A48' }}>Grey iron · SG iron · Steel · Aluminium castings · Dera Bassi, Punjab</div>
      </div>
    ),
    size,
  );
}
