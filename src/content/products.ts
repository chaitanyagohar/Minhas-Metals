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

// All product photos are cut out and set on the same pure white background, with no shadow (1200 × 1200).
// Photos showing customer part numbers or brand marks. Set to false to hide them.
export const SHOW_MARKED = true;

const P = (file: string) => `/images/parts/${file}`;
// Numbered views: prefix1.jpg … prefix8.jpg. Only files that exist are shown.
const V = (prefix: string) => Array.from({ length: 8 }, (_, i) => P(`${prefix}${i + 1}.jpg`));

export const industries: Industry[] = [
  {
    slug: 'earthmoving',
    name: 'Earthmoving and mining',
    eyebrow: 'Ground engaging tools and wear parts',
    intro: 'Ground engaging tools (GET), undercarriage parts and wear-resistant castings for excavators, loaders and mining machinery.',
    products: [
      { slug: 'tooth-points', name: 'Tooth points (excavator)', summary: 'Alloy steel tooth points for excavator buckets, for high impact and abrasion resistance.', image: P('tooth-points.jpg'), fit: 'contain', marked: true, material: 'Alloy steel' },
      { slug: 'excavator-tooth-adapters', name: 'Tooth adapters (excavator)', summary: 'Adapters for fitting tooth points to the excavator bucket lip.', image: P('tooth-points-painted.jpg'), fit: 'contain' },
      { slug: 'loader-tooth-points', name: 'Tooth points (loader)', summary: 'Alloy steel tooth points for loader buckets.', image: P('tooth-adapters-set.jpg'), marked: true, material: 'Alloy steel' },
      { slug: 'side-cutters', name: 'Side cutters', summary: 'Alloy steel side cutters that protect the bucket side plates from wear.', image: P('side-cutters.jpg'), fit: 'contain', material: 'Alloy steel' },
      { slug: 'chain-sprockets', name: 'Chain sprockets', summary: 'Drive sprockets for excavator undercarriages and industrial chain drives.', image: P('chain-sprocket.jpg') },
      { slug: 'h-links-i-links', name: 'H-links and I-links', summary: 'Bucket linkage castings for excavator arm assemblies.', image: P('two-pin-link.jpg'), fit: 'contain', marked: true },
      { slug: 'guide-strip-wear', name: 'Guide and strip wear plates', summary: 'U-guides, guide strips and wear plates for sliding and moving assemblies.', views: V('sw'), image: P('guide-strip-wear.jpg'), fit: 'contain' },
      { slug: 'support-plates', name: 'Support plates', summary: 'Laser-cut mounting and support plates for equipment assemblies.', image: P('support-plates.jpg') },
      { slug: 'two-pin-links', name: 'Two-pin links', summary: 'Two-pin linkage castings for bucket assemblies.' },
    ],
  },
  {
    slug: 'automotive',
    name: 'Automotive',
    eyebrow: 'Housings, brake and steering parts',
    intro: 'Gearbox housings, brake components and steering parts in grey iron and SG iron for automotive applications.',
    products: [
      { slug: 'gearbox-housings', name: 'Gearbox housings', summary: 'Grey iron gearbox housings, supplied as cast or machined.', views: V('gb'), image: P('gearbox-housing.jpg'), fit: 'contain', material: 'Grey cast iron · 35 kg casting' },
      { slug: 'brake-shoes', name: 'Brake shoes', summary: 'SG iron brake shoes for automotive braking systems.', image: P('brake-shoe.jpg'), fit: 'contain', material: 'SG iron' },
      { slug: 'brake-drums', name: 'Brake drums', summary: 'Grey iron brake drums for automotive braking systems.', image: P('brake-drum.jpg'), fit: 'contain', material: 'Grey cast iron' },
      { slug: 'pressure-plates', name: 'Pressure plates', summary: 'Grey iron pressure plates for automotive applications.', image: P('pressure-plate.jpg'), fit: 'contain', marked: true, material: 'Grey cast iron' },
      { slug: 'steering-knuckles', name: 'Steering knuckles', summary: 'Steering knuckle castings for wheel hub assemblies.', image: P('steering-knuckle.jpg'), fit: 'contain' },
    ],
  },
  {
    slug: 'agriculture',
    name: 'Agriculture',
    eyebrow: 'Tractor and combine harvester',
    intro: 'Grey iron castings for tractors and combine harvesters, including gearbox housings, flanges, cover plates and pulleys.',
    products: [
      { slug: 'tractor-gearbox-housings', name: 'Tractor gearbox housings', summary: 'Transmission and gearbox housings for tractors.', views: V('tg'), image: P('tractor-gearbox-housing.jpg'), fit: 'contain', material: 'Grey cast iron' },
      { slug: 'flanges', name: 'Brackets and flanges', summary: 'Mounting brackets and flanges for tractor assemblies.', image: P('flange.jpg'), fit: 'contain', marked: true, material: 'Grey cast iron' },
      { slug: 'cover-plates', name: 'Cover plates', summary: 'Cover plates for gearbox and transmission housings.', image: P('cover-plate-plain.jpg'), fit: 'contain', material: 'Grey cast iron' },
      { slug: 'reduction-gearbox-housings', name: 'Reduction gearbox housings', summary: 'Housings for reduction gearboxes.' },
      { slug: 'pulleys', name: 'Pulleys', summary: 'Belt drive pulleys for agricultural machinery.' },
      { slug: 'agri-bearing-caps', name: 'Bearing caps', summary: 'Bearing caps for tractor and harvester assemblies.' },
    ],
  },
  {
    slug: 'industrial',
    name: 'Industrial and general engineering',
    eyebrow: 'Heavy castings and machined parts',
    intro: 'Bearing housings, pump housings, die plates, weights and machined castings for industrial and general engineering applications.',
    products: [
      { slug: 'impeller-bearing-housings', name: 'Impeller bearing housings', summary: 'Heavy bearing housings for impeller assemblies.', image: P('impeller-bearing-housing.jpg'), fit: 'contain', material: 'Grey cast iron · 110 kg casting' },
      { slug: 'die-plates', name: 'Die plates', summary: 'Heavy grey iron die plates for industrial tooling.', material: 'Grey cast iron · 65 kg casting' },
      { slug: 'weights', name: 'Weights', summary: 'Split cast weights for industrial equipment.', image: P('weight.jpg'), fit: 'contain', marked: true },
      { slug: 'spacers', name: 'Spacers', summary: 'Cast spacer rings for machinery assemblies.', image: P('spacer.jpg'), fit: 'contain' },
      { slug: 'pump-housings', name: 'Pump housings', summary: 'Pump casings for industrial applications.', views: V('ph'), image: P('pump-housing.jpg'), fit: 'contain' },
      { slug: 'bearing-caps', name: 'Bearing caps', summary: 'Bearing caps for industrial housings and drives.' },
      { slug: 'wheels', name: 'Wheels', summary: 'Cast wheels, supplied fully machined.', image: P('wheels.jpg'), fit: 'contain' },
    ],
  },
  {
    slug: 'railways',
    name: 'Railways',
    eyebrow: 'Railway components',
    intro: 'Steel plates and components for railway applications.',
    products: [
      { slug: 'plate-160kn', name: '160 kN plates', summary: '160 kN rated plates for railway applications.', image: P('plate-160kn.jpg'), fit: 'contain', material: 'E250 Cu steel · 45 kg' },
    ],
  },
];

export const productImage = (p: Product) => (p.image && (!p.marked || SHOW_MARKED) ? p.image : undefined);
