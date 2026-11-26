# Landwirt Crop Science

A responsive crop science website with a sample fertilizer catalog, crop enquiries, and English, Hindi, and Gujarati navigation and page copy.

## Run locally

Use Node.js 18 or newer. The project has no package dependencies.

```powershell
npm.cmd run build
npm.cmd start
```

Open http://127.0.0.1:4173/. You can also open `dist/index.html` directly or upload the contents of `dist/` to a static host.

Edit the product and contact data in `src/catalog.mjs` and the page templates in `src/pages.mjs`. Run the build after either changes. Styles and browser interactions live in `dist/assets/`.

The enquiry form prepares a draft addressed to `landwritcropscience@gmail.com`, the email listed in the [company registration profile](https://www.indiafilings.com/search/landwirt-crop-science-llp-AAP-0720). Visitors send the draft through their email app. Product and crop links can populate the message.

## Imagery

The built-in image generator restored the supplied Landwirt mark for `dist/assets/landwirt-logo.png`. The prompt specified a faithful restoration of the green plant-shaped monogram, dark green leaves, and navy serif C, with blur and the gray background removed for a transparent logo.

The built-in image generator produced the photographs in `dist/assets/field.jpg` and `dist/assets/seedling.jpg`.

- Field photograph prompt. Original wide 3:2 editorial hero photograph for an agricultural fertilizer website in western India. Low drone view across green rows of young crops near Rajkot with golden sunrise at upper right and deep natural greens. Leave the left half in shadow for white text. No tractors, people, foreground buildings, text, logos, or watermarks.
- Seedling photograph prompt. Original landscape 3:2 editorial photograph of a Gujarat grower’s hands checking a small crop seedling in dark soil, with a pinch of crumbly soil and crop rows out of focus. Use soft natural light. Keep faces, text, logos, packaging, and watermarks out of frame.

Bundled font licenses are in `licenses/`.
