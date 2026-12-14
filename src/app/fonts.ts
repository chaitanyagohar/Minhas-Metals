import localFont from 'next/font/local';

// Oswald for headings, figures and labels; Schibsted Grotesk for body text and buttons. Both self-hosted.
export const display = localFont({
  src: [
    { path: './fonts/oswald-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/oswald-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-display',
  display: 'swap',
  fallback: ['Arial Narrow', 'Arial', 'sans-serif'],
});

export const sans = localFont({
  src: [
    { path: './fonts/schibsted-grotesk-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/schibsted-grotesk-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/schibsted-grotesk-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/schibsted-grotesk-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
});

export const mono = display;
