export interface Product {
  slug: string;
  name: string;
  summary: string;
  image?: string;
  gallery?: string[];
  views?: string[];
  fit?: 'cover' | 'contain';
  marked?: boolean;
  material?: string;
}

export interface Industry {
  slug: string;
  name: string;
  eyebrow: string;
  intro: string;
  products: Product[];
}

// All product photos are cut out and set on the same light-grey sweep (1200 × 1200).
// Photos showing customer part numbers or brand marks. Set to false to hide them.
export const SHOW_MARKED = true;

const P = (file: string) => `/images/products/${file}`;
// Numbered views: prefix1.jpg … prefix8.jpg. Only files that exist are shown.
const V = (prefix: string) => Array.from({ length: 8 }, (_, i) => P(`${prefix}${i + 1}.jpg`));

export const industries: Industry[] = [
  {
    slug: 'earthmoving',
    name: 'Earthmoving and mining',
    eyebrow: 'Heavy earthmoving machinery',
    intro: 'Alloy steel wear parts and structural castings for excavators, loaders and mining equipment, where parts take impact and abrasion every shift.',
    products: [
      { slug: 'tooth-points', name: 'Tooth points', summary: 'Replaceable bucket teeth that take the digging load at the cutting edge.', image: P('tooth-points.jpg'), fit: 'contain', marked: true, material: 'Alloy steel' },
      { slug: 'excavator-tooth-adapters', name: 'Excavator tooth adapters', summary: 'Adapters that mount tooth points to the bucket lip.', image: P('tooth-points-painted.jpg'), fit: 'contain' },
      { slug: 'loader-tooth-points', name: 'Loader tooth points', summary: 'Tooth points for loader buckets.', image: P('tooth-adapters-set.jpg'), marked: true, material: 'Alloy steel' },
      { slug: 'side-cutters', name: 'Side cutters', summary: 'Protect the bucket sides from abrasion.', image: P('side-cutters.jpg'), fit: 'contain', material: 'Alloy steel' },
      { slug: 'chain-sprockets', name: 'Chain sprockets', summary: 'Sprockets for excavators and industrial chain drives.', image: P('chain-sprocket.jpg') },
      { slug: 'h-links-i-links', name: 'H-links and I-links', summary: 'Linkage castings for bucket and arm assemblies.', image: P('two-pin-link.jpg'), fit: 'contain', marked: true },
      { slug: 'guide-strip-wear', name: 'Guide and strip wear plates', summary: 'Guide and wear strips for moving assemblies.', views: V('sw'), image: P('guide-strip-wear.jpg'), fit: 'contain' },
      { slug: 'support-plates', name: 'Support plates', summary: 'Mounting and support plates, laser cut to drawing.', image: P('support-plates.jpg') },
      { slug: 'two-pin-links', name: 'Two-pin links', summary: 'Linkage castings with two pin bores.' },
    ],
  },
  {
    slug: 'automotive',
    name: 'Automotive',
    eyebrow: 'Housings and brake parts',
    intro: 'Gearbox housings, brake parts and steering castings for automotive assemblies.',
    products: [
      { slug: 'gearbox-housings', name: 'Gearbox housings', summary: 'Housings that enclose and align gear trains.', views: V('gb'), image: P('gearbox-housing.jpg'), fit: 'contain', material: 'Grey cast iron · 35 kg casting' },
      { slug: 'brake-shoes', name: 'Brake shoes', summary: 'Brake shoes cast to drawing.', image: P('brake-shoe.jpg'), fit: 'contain', material: 'SG iron' },
      { slug: 'brake-drums', name: 'Brake drums', summary: 'Brake drums cast to drawing.', image: P('brake-drum.jpg'), fit: 'contain', material: 'Grey cast iron' },
      { slug: 'pressure-plates', name: 'Pressure plates', summary: 'Pressure plates cast to drawing.', image: P('pressure-plate.jpg'), fit: 'contain', marked: true, material: 'Grey cast iron' },
      { slug: 'steering-knuckles', name: 'Steering knuckles', summary: 'Steering components that carry the wheel hub.', image: P('steering-knuckle.jpg'), fit: 'contain' },
    ],
  },
  {
    slug: 'agriculture',
    name: 'Agriculture',
    eyebrow: 'Tractor and combine harvester',
    intro: 'Grey iron castings for tractors and combine harvesters, from gearbox housings to flanges and cover plates.',
    products: [
      { slug: 'tractor-gearbox-housings', name: 'Tractor gearbox housings', summary: 'Gearbox housings for tractor transmissions.', views: V('tg'), image: P('tractor-gearbox-housing.jpg'), fit: 'contain', material: 'Grey cast iron' },
      { slug: 'flanges', name: 'Brackets and flanges', summary: 'Mounting brackets and flanges for tractor assemblies.', image: P('flange.jpg'), fit: 'contain', marked: true, material: 'Grey cast iron' },
      { slug: 'cover-plates', name: 'Cover plates', summary: 'Cover plates that seal and protect housings.', image: P('cover-plate-plain.jpg'), fit: 'contain', material: 'Grey cast iron' },
      { slug: 'reduction-gearbox-housings', name: 'Reduction gearbox housings', summary: 'Housings for reduction gearboxes.' },
      { slug: 'pulleys', name: 'Pulleys', summary: 'Pulleys for belt drives on farm machinery.' },
      { slug: 'agri-bearing-caps', name: 'Bearing caps', summary: 'Bearing caps for tractor and harvester assemblies.' },
    ],
  },
  {
    slug: 'industrial',
    name: 'Industrial and general engineering',
    eyebrow: 'Heavy castings and machined parts',
    intro: 'Bearing housings, die plates, weights, spacers and machined castings for industrial and general engineering equipment.',
    products: [
      { slug: 'impeller-bearing-housings', name: 'Impeller bearing housings', summary: 'Large bearing housings for impeller assemblies.', image: P('impeller-bearing-housing.jpg'), fit: 'contain', material: 'Grey cast iron · 110 kg casting' },
      { slug: 'die-plates', name: 'Die plates', summary: 'Heavy die plates cast to drawing.', material: 'Grey cast iron · 65 kg casting' },
      { slug: 'weights', name: 'Weights', summary: 'Split cast weights made to drawing.', image: P('weight.jpg'), fit: 'contain', marked: true },
      { slug: 'spacers', name: 'Spacers', summary: 'Cast spacer rings made to drawing.', image: P('spacer.jpg'), fit: 'contain' },
      { slug: 'pump-housings', name: 'Pump housings', summary: 'Casings for pumps.', views: V('ph'), image: P('pump-housing.jpg'), fit: 'contain' },
      { slug: 'bearing-caps', name: 'Bearing caps', summary: 'Caps that clamp and retain bearings.' },
      { slug: 'wheels', name: 'Wheels', summary: 'Cast wheels, machined in-house to drawing.', image: P('wheels.jpg'), fit: 'contain' },
    ],
  },
  {
    slug: 'railways',
    name: 'Railways',
    eyebrow: 'Railway components',
    intro: 'Plates and components for railway applications, made to drawing.',
    products: [
      { slug: 'plate-160kn', name: '160 kN plates', summary: '160 kN plates made to drawing.', image: P('plate-160kn.jpg'), fit: 'contain', material: 'E250 Cu steel · 45 kg' },
    ],
  },
];

export const productImage = (p: Product) => (p.image && (!p.marked || SHOW_MARKED) ? p.image : undefined);
