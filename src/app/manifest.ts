import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'browser',
    background_color: '#F4F2EE',
    theme_color: '#F4F2EE',
    icons: [{ src: '/icon', sizes: '512x512', type: 'image/png' }],
  };
}
