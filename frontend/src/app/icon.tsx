import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

// "K." monogram in the site's blue.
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
          background: '#09090b',
          borderRadius: 7,
          color: '#fafafa',
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: -1,
        }}
      >
        K<span style={{ color: '#3b82f6' }}>.</span>
      </div>
    ),
    size
  );
}
