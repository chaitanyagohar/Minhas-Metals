export interface Address {
  label: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
}

const works: Address = {
  label: 'Works',
  streetAddress: 'Khasra No. 541, Barwala Road, Village Bhagwanpur, Bhatta Road',
  addressLocality: 'Tehsil Dera Bassi, SAS Nagar (Mohali)',
  addressRegion: 'Punjab',
  postalCode: '140507',
  addressCountry: 'IN',
};

const headOffice: Address = {
  label: 'Head office',
  streetAddress: 'CW-178, Sanjay Gandhi Transport Nagar',
  addressLocality: 'Delhi',
  addressRegion: 'Delhi',
  postalCode: '110042',
  addressCountry: 'IN',
};

// One materials list, used everywhere on the site (hero, about, forms, SEO).
export const materials = ['Grey iron', 'SG iron', 'Steel', 'Aluminium', 'Brass'] as const;
export const materialsText = 'grey iron, SG iron, steel, aluminium and brass';

export const site = {
  legalName: 'Minhas Metals Pvt. Ltd.',
  name: 'Minhas Metals',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.minhasmetals.com').replace(/\/$/, ''),
  tagline: 'Stronger parts. Longer life.',
  description: `Manufacturer of sand castings, wear parts and machined components in ${materialsText}, located at Dera Bassi, Punjab. Supplier to OEMs across India.`,
  founded: '2011',
  incorporated: '2018',
  facts: { facilitySqFt: '30,000', castingTonsPerMonth: 200, fabricationTonsPerMonth: 30, maxPieceKg: 450 },
  phone: { display: '+91 98998 73370', href: 'tel:+919899873370', e164: '+919899873370' },
  whatsapp: { number: '919899873370', message: 'Hello Minhas Metals, I would like to request a quotation for a casting.' },
  email: 'info@minhasmetals.com',
  works,
  headOffice,
  catalogueHref: '/catalogue/minhas-metals-catalogue.pdf',
};

export const formatAddress = (a: Address) =>
  [a.streetAddress, a.addressLocality === a.addressRegion ? null : a.addressLocality, `${a.addressRegion} ${a.postalCode}`, 'India'].filter(Boolean).join(', ');

export const whatsappHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/products', label: 'Products' },
  { href: '/contact', label: 'Contact' },
];
