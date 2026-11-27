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

## Mobile

Open the hosted HTTPS site on your phone. Its web app manifest and icons support adding Landwirt to the home screen.

- In Android Chrome, open **More**, then choose **Install and create shortcut** or **Install app**. [Chrome Help](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid)
- On iPhone, open **Share** in Safari and choose **Add to Home Screen**. Turn on **Open as Web App** if shown, then tap **Add**. [Apple Support](https://support.apple.com/en-lb/guide/iphone/iphea86e5236/ios)

## Imagery

The muted homepage banner videos use short excerpts from four clips downloaded from Pexels. [Pexels license](https://www.pexels.com/license/)

- Aerial farm footage by Man patel. [Scenic Aerial View of Rural Fields at Sunrise](https://www.pexels.com/video/scenic-aerial-view-of-rural-fields-at-sunrise-34839709/)
- Cornfield footage by Justin Stretch. [Sunlight over Corn Field](https://www.pexels.com/video/sunlight-over-corn-field-10051002/)
- Wheat footage by Juan José D. [Wheat field](https://www.pexels.com/video/wheat-field-16649455/)
- Irrigation footage by Arsel Ozgurdal. [A sprinkler is spraying water on a field at sunset](https://www.pexels.com/video/a-sprinkler-is-spraying-water-on-a-field-at-sunset-16628741/)

The built-in image generator restored the supplied Landwirt mark for `dist/assets/landwirt-logo.png`. The prompt specified a faithful restoration of the green plant-shaped monogram, dark green leaves, and navy serif C, with blur and the gray background removed for a transparent logo.

The built-in image generator produced the photographs in `dist/assets/field.jpg` and `dist/assets/seedling.jpg`.

- Field photograph prompt. Original wide 3:2 editorial hero photograph for an agricultural fertilizer website in western India. Low drone view across green rows of young crops near Rajkot with golden sunrise at upper right and deep natural greens. Leave the left half in shadow for white text. No tractors, people, foreground buildings, text, logos, or watermarks.
- Seedling photograph prompt. Original landscape 3:2 editorial photograph of a Gujarat grower’s hands checking a small crop seedling in dark soil, with a pinch of crumbly soil and crop rows out of focus. Use soft natural light. Keep faces, text, logos, packaging, and watermarks out of frame.
- Irrigation photograph prompt for `dist/assets/irrigation.jpg`. Original 3:2 farm close-up from western India, with a drip irrigation line, water droplets on sunlit crop leaves, dark soil in the lower left, and expressive crops on the right. Use realistic documentary lighting with no text, logos, or packaging.
- Maize photograph prompt for `dist/assets/maize.jpg`. Original 3:2 editorial photograph across a western Indian maize field at shoulder height, with close leaves, tassels, and a soft green horizon in late afternoon light. Compose it to work in both a landscape and a tall crop, with no people, buildings, text, or logos.

Bundled font licenses are in `licenses/`.
