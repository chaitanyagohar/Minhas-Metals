import { ImageResponse } from 'next/og';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, background: '#2B2B2A' }}>
        <div style={{ width: 120, height: 260, borderRadius: 60, background: '#FC6601' }} />
        <div style={{ width: 120, height: 260, borderRadius: 60, background: '#FC6601' }} />
      </div>
    ),
    size,
  );
}
