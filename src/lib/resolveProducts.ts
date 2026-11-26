import fs from 'node:fs';
import path from 'node:path';
import { industries, type Industry } from '@/content/products';

const exists = (src: string) => fs.existsSync(path.join(process.cwd(), 'public', src));

export function resolvedIndustries(): Industry[] {
  return industries.map((ind) => ({
    ...ind,
    products: ind.products.map((p) => {
      const views = (p.views ?? []).filter(exists);
      const single = p.image && exists(p.image) ? p.image : undefined;
      const image = views[0] ?? single;
      const gallery = [...views.slice(1), ...(p.gallery ?? []).filter(exists)];
      return { ...p, image, gallery };
    }),
  }));
}
