import { ImageResponse } from 'next/og';

export const alt = 'Minhas Metals: stronger parts, longer life';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FFFFFF', padding: 72 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 26, height: 44, borderRadius: 13, background: '#FC6601' }} />
          <div style={{ width: 26, height: 44, borderRadius: 13, background: '#FC6601' }} />
          <div style={{ fontSize: 34, fontWeight: 700, color: '#2B2B2A', letterSpacing: 2, marginLeft: 8 }}>MINHAS METALS</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 100, fontWeight: 800, color: '#2B2B2A', lineHeight: 1 }}>Stronger parts.</div>
          <div style={{ fontSize: 100, fontWeight: 800, color: '#FC6601', lineHeight: 1 }}>Longer life.</div>
        </div>
        <div style={{ fontSize: 28, color: '#4A4A48' }}>Grey iron · SG iron · Steel · Aluminium · Brass · Dera Bassi, Punjab</div>
      </div>
    ),
    size,
  );
}
