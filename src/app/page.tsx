import type { Metadata } from 'next';
import { site } from '@/content/site';
import { HeroStage } from '@/components/home/HeroStage';
import { HomeAbout } from '@/components/home/HomeAbout';
import { HomeProducts } from '@/components/home/HomeProducts';
import { ProcessGallery } from '@/components/home/ProcessGallery';
import { WhyUs } from '@/components/home/WhyUs';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata: Metadata = {
  title: { absolute: 'Minhas Metals | Grey Iron, SG Iron and Steel Castings Foundry in Punjab' },
  description: site.description,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <HeroStage />
      <HomeAbout />
      <HomeProducts />
      <ProcessGallery />
      <WhyUs />
      <ClosingCta />
    </>
  );
}
