import type { Metadata } from 'next';
import { site } from '@/content/site';
import { HeroStage } from '@/components/home/HeroStage';
import { HomeAbout } from '@/components/home/HomeAbout';
import { StatsMarquee } from '@/components/home/StatsMarquee';
import { HomeProducts } from '@/components/home/HomeProducts';
import { ProcessGallery } from '@/components/home/ProcessGallery';
import { WhyUs } from '@/components/home/WhyUs';
import { ClosingCta } from '@/components/ClosingCta';
import { Clients } from '@/components/Clients';

export const metadata: Metadata = {
  title: { absolute: 'Minhas Metals | Grey Iron, SG Iron, Steel, Aluminium and Brass Castings, Punjab' },
  description: site.description,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <HeroStage />
      <StatsMarquee />
      <HomeAbout />
      <HomeProducts />
      <ProcessGallery />
      <WhyUs />
      <Clients />
      <ClosingCta />
    </>
  );
}
