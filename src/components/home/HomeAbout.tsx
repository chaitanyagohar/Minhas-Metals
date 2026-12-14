import { materialsText, site } from '@/content/site';
import { Btn } from '@/components/Btn';

export function HomeAbout() {
  return (
    <section className="habout" data-theme="light" aria-labelledby="about-title" data-st="- - hide none">
      <div className="container habout-top front">
        <div className="st-top" data-r>
          <p className="label">About Minhas Metals</p>
          <p className="label label-ink">Est. {site.founded}</p>
        </div>
        <h2 id="about-title" className="statement-text" data-r>
          We pour <span className="o">{materialsText}</span> for the machines that move earth, work the land and drive industry.
        </h2>
      </div>
      <div className="container habout-body front">
        <div className="habout-cols">
          <div data-r>
            <p className="label">Who we are</p>
            <p className="habout-p">A precision sand-casting foundry at Dera Bassi, Punjab, making parts since {site.founded} for OEMs and contractors in earthmoving, agriculture, automotive, industry and railways.</p>
          </div>
          <div data-r>
            <p className="label">How we work</p>
            <p className="habout-p">Melting, moulding, fettling, testing and machining are all done at our own works. Every heat is checked on the spectrometer before it is poured, so the hundredth casting matches the first.</p>
          </div>
        </div>
        <div className="habout-actions" data-r>
          <Btn href="/contact">Get a quote for your part</Btn>
          <Btn href="/about" variant="ghost">More about us</Btn>
        </div>
      </div>
    </section>
  );
}
