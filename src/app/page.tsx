import type { Metadata } from 'next';
import { site } from '@/content/site';
import { Hero } from '@/components/home/Hero';
import { HomeIntro } from '@/components/home/HomeIntro';
import { Services } from '@/components/home/Services';
import { Industries } from '@/components/home/Industries';
import { Process } from '@/components/home/Process';
import { Clients } from '@/components/Clients';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata: Metadata = {
  title: { absolute: 'Minhas Metals | Grey Iron, SG Iron, Steel, Aluminium and Brass Castings, Punjab' },
  description: site.description,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeIntro />
      <Services />
      <Industries />
      <Process />
      <Clients />
      <ClosingCta />
    </>
  );
}
