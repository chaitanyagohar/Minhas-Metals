// Real Minhas Metals photography, all given the same natural colour correction. Files live in /public/images.
export interface MediaItem {
  src: string;
  alt: string;
}

const F = (file: string, alt: string): MediaItem => ({ src: `/images/facility/${file}`, alt });
const L = (file: string, alt: string): MediaItem => ({ src: `/images/lab/${file}`, alt });

export const media = {
  hero: F('pour-hero.jpg', 'Molten metal being poured into sand moulds at the Minhas Metals foundry'),
  pouring: F('pouring.jpg', 'Molten metal being poured into sand moulds at the Minhas Metals foundry'),
  floor: F('foundry-floor.jpg', 'Moulding line and sand plant on the Minhas Metals foundry floor'),
  plant: F('plant-wide.jpg', 'Wide view of the moulding and sand-plant floor'),
  furnace: F('furnace.jpg', 'Electrotherm induction furnace in the melting shop'),
  sandMould: F('sand-mould.jpg', 'Assembled sand mould with cores, ready for pouring'),
  sandPlant: F('sand-plant.jpg', 'Sand preparation at the works'),
  moulding: F('moulding-machine.jpg', 'Darpa machine moulding on the moulding line'),
  blasting: F('shot-blasting.jpg', 'Tumbler shot blasting machines'),
  cnc: F('cnc-turning.jpg', 'CNC turning centre in the machine shop'),
  machineShop: F('machine-shop.jpg', 'CNC machines in the machine shop'),
  lab: L('lab-bench.jpg', 'Spectrometer bench in the metallurgical laboratory'),
  spectro: L('spectrometer.jpg', 'Spectrometer in the testing laboratory'),
  microscope: L('microscope.jpg', 'Microstructure review under the microscope'),
  brinell: L('brinell.jpg', 'Brinell hardness testing in the laboratory'),
} satisfies Record<string, MediaItem>;
