// Real Minhas Metals photography, all given the same natural colour correction. Files live in /public/images.
export interface MediaItem {
  src: string;
  alt: string;
}

const F = (file: string, alt: string): MediaItem => ({ src: `/images/facility/${file}`, alt });
const L = (file: string, alt: string): MediaItem => ({ src: `/images/lab/${file}`, alt });

const pouring = F('pouring.jpg', 'Molten metal being poured into sand moulds at the Minhas Metals foundry');
const floor = F('foundry-floor.jpg', 'Moulding line and sand plant on the Minhas Metals foundry floor');
const furnace = F('furnace.jpg', 'Electrotherm induction furnace in the melting shop');
const sandMould = F('sand-mould.jpg', 'Assembled sand mould with cores, ready for pouring');
const cnc = F('cnc-turning-centre.jpg', 'CNC turning centre in the Minhas Metals machine shop');
const machineShop = F('machine-shop.jpg', 'CNC machines in the machine shop');
const moulding = F('moulding-machine.jpg', 'Darpa machine moulding on the moulding line');
const blasting = F('shot-blasting.jpg', 'Tumbler shot blasting machines at the works');

export const media = {
  hero: pouring,
  pouring,
  floor,
  plant: F('plant-wide.jpg', 'Wide view of the moulding and sand-plant floor'),
  furnace,
  sandMould,
  sandPlant: F('sand-plant.jpg', 'Sand preparation at the works'),
  cnc,
  machineShop,
  moulding,
  blasting,
  lab: L('lab-bench.jpg', 'Spectrometer bench in the metallurgical laboratory'),
  spectro: L('spectrometer.jpg', 'Spectrometer in the Minhas Metals testing laboratory'),
  microscope: L('microscope.jpg', 'Microstructure review under the microscope'),
  brinell: L('brinell.jpg', 'Brinell hardness testing in the laboratory'),
  // Older keys kept so existing components keep working
  excavator: { src: '/images/parts/tooth-adapters-set.jpg', alt: 'Loader tooth points cast by Minhas Metals' },
  drawing: machineShop,
} satisfies Record<string, MediaItem>;
