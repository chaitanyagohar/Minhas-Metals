import { IBM_Plex_Mono, Inter_Tight } from 'next/font/google';

export const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
export const display = sans;
export const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });
