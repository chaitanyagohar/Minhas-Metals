// Logos from the client's own company profile ("Our serving clients").
export const clients = [
  { name: 'Tata Projects', file: 'tata-projects.jpg' },
  { name: 'Afcons Infrastructure', file: 'afcons.jpg' },
  { name: 'Indian Railways', file: 'indian-railways.jpg' },
  { name: 'Coal India', file: 'coal-india.png' },
  { name: 'Ashoka Buildcon', file: 'ashoka.jpg' },
  { name: 'Bauer Engineering India', file: 'bauer.jpg' },
  { name: 'Gainwell CAT', file: 'gainwell-cat.jpg' },
  { name: 'Nuvoco', file: 'nuvoco.png' },
  { name: 'Indiabulls Enterprises', file: 'indiabulls.png' },
  { name: 'Tipco Engineering', file: 'tipco.png' },
  { name: 'Seros Energy', file: 'seros.jpg' },
  { name: 'Samrat Forgings', file: 'samrat-forgings.png' },
  { name: 'Ghorahi Cement', file: 'ghorahi.jpg' },
  { name: '20Cube', file: '20cube.jpg' },
].map((c) => ({ ...c, src: `/images/clients/${c.file}` }));
