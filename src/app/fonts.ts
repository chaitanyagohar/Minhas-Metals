import localFont from 'next/font/local';

// Inter Tight and IBM Plex Mono, self-hosted (no request to Google at build or run time).
export const sans = localFont({
  src: [
    { path: './fonts/inter-tight-latin-300-normal.woff2', weight: '300', style: 'normal' },
    { path: './fonts/inter-tight-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/inter-tight-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/inter-tight-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/inter-tight-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', 'Arial', 'sans-serif'],
});
export const display = sans;
export const mono = localFont({
  src: [
    { path: './fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
});
