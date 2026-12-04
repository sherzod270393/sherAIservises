import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 7,
          background: '#071326',
          border: '1.5px solid #38BDF8',
          color: '#F8FAFC',
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: '-0.03em',
        }}
      >
        MS
      </div>
    ),
    { ...size }
  );
}
