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
          Manufacturer and supplier of <span className="o">sand castings and wear parts</span> in {materialsText}.
        </h2>
      </div>
      <div className="container habout-body front">
        <div className="habout-cols">
          <div data-r>
            <p className="label">Company profile</p>
            <p className="habout-p">{site.legalName}, founded in {site.founded}, is a sand-casting foundry located at Dera Bassi, Punjab. The company supplies castings and machined components to OEMs and contractors in the earthmoving, automotive, agriculture, industrial and railway sectors.</p>
          </div>
          <div data-r>
            <p className="label">Manufacturing facility</p>
            <p className="habout-p">The works is equipped for induction melting, machine and hand moulding, shot blasting, CNC machining, and laser and plasma cutting, supported by a metallurgical laboratory for chemistry, microstructure and hardness testing.</p>
          </div>
        </div>
        <div className="habout-actions" data-r>
          <Btn href="/about" variant="ghost">Read company profile</Btn>
        </div>
      </div>
    </section>
  );
}
