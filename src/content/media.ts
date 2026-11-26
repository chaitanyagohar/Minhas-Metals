// Real Minhas Metals photography. Files live in /public/images.
export interface MediaItem {
  src: string;
  alt: string;
}

const F = (file: string, alt: string): MediaItem => ({ src: `/images/facility/${file}`, alt });
const L = (file: string, alt: string): MediaItem => ({ src: `/images/lab/${file}`, alt });
const P = (file: string, alt: string): MediaItem => ({ src: `/images/products/${file}`, alt });

const pouring = F('pouring.jpg', 'Workers pouring molten metal into sand moulds at the Minhas Metals foundry');
const floor = F('foundry-floor.jpg', 'Moulding line and sand plant on the Minhas Metals foundry floor');
const furnace = F('furnace.jpg', 'Electrotherm induction furnaces in the melting shop');
const sandMould = F('sand-mould.jpg', 'Assembled sand mould with cores, ready for pouring');
const cnc = F('cnc-turning.jpg', 'CNC turning centre in the Minhas Metals machine shop');
const machineShop = F('machine-shop.jpg', 'CNC machines and finished parts in the machine shop');
const moulding = F('moulding-machine.jpg', 'Darpa machine moulding on the moulding line');
const blasting = F('shot-blasting.jpg', 'Tumbler shot blasting machine at the works');
const adaptersSet = P('tooth-adapters-set.jpg', 'Tooth adapters cast by Minhas Metals');

export const media = {
  hero: pouring,
  pouring,
  floor,
  furnace,
  sandMould,
  cnc,
  machineShop,
  moulding,
  blasting,
  adaptersSet,
  spectro: L('spectrometer.jpg', 'Spectrometer in the Minhas Metals testing laboratory'),
  microscope: L('microscope.jpg', 'Microstructure review under the microscope'),
  brinell: L('brinell.jpg', 'Brinell hardness testing in the laboratory'),
  // Older keys kept so existing components keep working
  molten: furnace,
  pourCrew: sandMould,
  sparks: blasting,
  archive: floor,
  archive2: moulding,
  excavator: adaptersSet,
  tractor: P('tractor-gearbox-housing.jpg', 'Tractor gearbox housing cast by Minhas Metals'),
  lathe: cnc,
  laser: P('support-plates.jpg', 'Laser-cut support plates'),
  drawing: machineShop,
} satisfies Record<string, MediaItem>;
