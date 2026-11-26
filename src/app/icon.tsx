import { ImageResponse } from 'next/og';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, background: '#141414' }}>
        <div style={{ width: 120, height: 260, borderRadius: 60, background: '#F26B21' }} />
        <div style={{ width: 120, height: 260, borderRadius: 60, background: '#F26B21' }} />
      </div>
    ),
    size,
  );
}
