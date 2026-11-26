import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, productImages } from './src/catalog.mjs';

const output = resolve(fileURLToPath(new URL('./dist/assets/products/', import.meta.url)));
await mkdir(output, { recursive: true });

const jobs = categories.flatMap((family) => family.products
  .filter((product) => productImages[product.name])
  .map(async (product) => {
    const response = await fetch(productImages[product.name], {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        Referer: 'https://www.indiamart.com/landwirtcropscience-rajkot/',
      },
    });
    if (!response.ok) throw new Error(`${product.name}: HTTP ${response.status}`);
    const image = Buffer.from(await response.arrayBuffer());
    await writeFile(resolve(output, `${family.id}-${product.id}.jpg`), image);
    return product.name;
  }));

const downloaded = await Promise.all(jobs);
console.log(`Downloaded ${downloaded.length} product images.`);
