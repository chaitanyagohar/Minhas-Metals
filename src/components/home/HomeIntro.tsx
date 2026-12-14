import Image from 'next/image';
import { media } from '@/content/media';
import { Eyebrow } from '@/components/Spec';
import { Btn } from '@/components/Btn';

export function HomeIntro() {
  return (
    <section className="section" aria-labelledby="intro-title">
      <div className="container split">
        <figure className="photo" data-r>
          <Image src={media.machineShop.src} alt={media.machineShop.alt} fill sizes="(min-width: 900px) 50vw, 100vw" style={{ objectFit: 'cover' }} />
        </figure>
        <div data-r>
          <Eyebrow>About us</Eyebrow>
          <h2 id="intro-title" className="h2">Melt to machined, under one roof.</h2>
          <p className="lead">Minhas Metals is a precision sand-casting foundry at Dera Bassi, Punjab, making parts for OEMs and contractors in earthmoving, agriculture, automotive, industry and railways.</p>
          <p>We cast and machine to your drawing and grade, and test every batch in our own lab, so the hundredth casting matches the first.</p>
          <div className="acts"><Btn href="/about" variant="outline" icon="→">About the company</Btn></div>
        </div>
      </div>
    </section>
  );
}
