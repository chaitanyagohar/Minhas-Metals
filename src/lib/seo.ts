import type { Metadata } from 'next';
import { site, type Address } from '@/content/site';
import type { Industry } from '@/content/products';

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: 'en_IN', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

const postal = (a: Address) => ({
  '@type': 'PostalAddress',
  streetAddress: a.streetAddress,
  addressLocality: a.addressLocality,
  addressRegion: a.addressRegion,
  postalCode: a.postalCode,
  addressCountry: a.addressCountry,
});

export function organizationJsonLd() {
  const org = `${site.url}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: site.legalName,
        alternateName: site.name,
        url: site.url,
        logo: `${site.url}/icon`,
        email: site.email,
        telephone: site.phone.e164,
        foundingDate: site.founded,
        description: site.description,
        address: postal(site.headOffice),
        knowsAbout: ['Sand casting', 'Grey iron castings', 'SG iron castings', 'Steel castings', 'Aluminium castings', 'Brass castings', 'CNC machining', 'Laser cutting'],
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${site.url}/#works`,
        name: `${site.legalName} Works`,
        url: site.url,
        telephone: site.phone.e164,
        email: site.email,
        address: postal(site.works),
        parentOrganization: { '@id': org },
      },
      { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': org }, inLanguage: 'en-IN' },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

export function productListJsonLd(list: Industry[]) {
  const items = list.flatMap((ind) => ind.products.map((p) => ({ name: p.name, url: `${site.url}/products#${ind.slug}` })));
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Castings manufactured by Minhas Metals',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: it.url })),
  };
}
