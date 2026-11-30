import { mkdir, readdir, rm, unlink, writeFile } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brandName, categories, categoryUrl, crops, cropUrl, productUrl } from './src/catalog.mjs';
import { aboutPage, catalogPage, categoryPage, contactPage, cropPage, escape, homePage, productPage, servicesPage } from './src/pages.mjs';

const dist = fileURLToPath(new URL('./dist/', import.meta.url));
await rm(resolve(dist, 'categories'), { recursive: true, force: true });
await rm(resolve(dist, 'products'), { recursive: true, force: true });
await rm(resolve(dist, 'crops'), { recursive: true, force: true });
for (const entry of await readdir(dist, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.html')) await unlink(resolve(dist, entry.name));
}

const pages = new Map([
  ['index.html', homePage()],
  ['about-us.html', aboutPage()],
  ['services-details.html', servicesPage()],
  ['products.html', catalogPage()],
  ['contact.html', contactPage()],
]);

function alias(target) {
  const href = escape('./' + target);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${brandName}</title>
  <meta http-equiv="refresh" content="0; url=${href}">
  <link rel="canonical" href="${href}">
</head>
<body><a href="${href}">Continue to ${brandName}</a></body>
</html>
`;
}

for (const family of categories) {
  pages.set(categoryUrl(family), categoryPage(family));
  pages.set(family.legacy, alias(categoryUrl(family)));
  for (const product of family.products) {
    pages.set(productUrl(family, product), productPage(family, product));
  }
}
for (const crop of crops) pages.set(cropUrl(crop[0]), cropPage(crop));
pages.set('Our Product.html', alias('products.html'));
pages.set('contact-us.html', alias('contact.html'));

await Promise.all([...pages].map(async ([filename, markup]) => {
  const path = resolve(dist, filename);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, markup, 'utf8');
}));
console.log(`Built ${pages.size} pages in ${basename(dist)}.`);
