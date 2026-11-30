import { brandName, businessAddress, categories, categoryUrl, contactUrl, crops, cropUrl, email, fertilizerCategories, productImages, productUrl, whatsappNumber } from './catalog.mjs';
import { aboutContent } from './about.mjs';
import { cropGuides, cropProductNotes, formulationReferences } from './crop-guides.mjs';

const home = ['Home', 'होम', 'હોમ'];
const about = ['About Us', 'हमारे बारे में', 'અમારા વિશે'];
const services = ['Services', 'सेवाएँ', 'સેવાઓ'];
const products = ['Products', 'उत्पाद', 'ઉત્પાદનો'];
const contact = ['Contact', 'संपर्क', 'સંપર્ક'];
const enquiry = ['Make an enquiry', 'पूछताछ करें', 'પૂછપરછ કરો'];
const allProducts = ['Explore products', 'उत्पाद देखें', 'ઉત્પાદનો જુઓ'];
const catalogLabel = ['Catalog preview', 'उत्पाद सूची का पूर्वावलोकन', 'ઉત્પાદન સૂચિનું પૂર્વાવલોકન'];
const location = ['Paddhari, Gujarat, India', 'पडधरी, गुजरात, भारत', 'પડધરી, ગુજરાત, ભારત'];
const seedlingImage = 'assets/seedling.jpg';
const irrigationImage = 'assets/irrigation.jpg';
const maizeImage = 'assets/maize.jpg';
const logoImage = 'assets/landwirt-logo.png';
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(brandName + ', ' + businessAddress);

export function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function translated([en, hi, gu]) {
  return `<span data-hi="${escape(hi)}" data-gu="${escape(gu)}">${escape(en)}</span>`;
}

const icon = (name) => `<span class="icon" aria-hidden="true">${name}</span>`;
const kicker = (labels) => `<p class="kicker">${translated(labels)}</p>`;
const link = (href, labels, className = '') => `<a href="${escape(href)}"${className ? ` class="${className}"` : ''}>${translated(labels)}</a>`;
const photo = (src, alt, className = '') => `<img class="${className}" src="${src}" alt="${alt}" loading="lazy" decoding="async">`;
const aria = (text) => `aria-label="${escape(text[0])}" data-aria-hi="${escape(text[1])}" data-aria-gu="${escape(text[2])}"`;

function brand(base) {
  return `<a class="brand" href="${base}index.html" aria-label="${brandName}">
    <img class="brand-logo" src="${base}${logoImage}" width="52" height="52" alt="">
    <span class="brand-text"><strong>Landwirt</strong><small>Crop Science</small></span>
  </a>`;
}

function header(base, active) {
  const navItem = (page, href, copy) =>
    `<a href="${base}${href}"${active === page ? ' aria-current="page"' : ''}>${translated(copy)}</a>`;
  return `<a class="skip" href="#main">${translated(['Skip to content', 'सामग्री पर जाएँ', 'સામગ્રી પર જાઓ'])}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${brand(base)}
      <button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false" ${aria(['Toggle menu', 'मेनू खोलें या बंद करें', 'મેનુ ખોલો અથવા બંધ કરો'])}>${icon('menu')}</button>
      <nav class="main-nav" id="main-nav" aria-label="Main navigation">
        ${navItem('home', 'index.html', home)}
        ${navItem('about', 'about-us.html', about)}
        ${navItem('services', 'services-details.html', services)}
        <div class="nav-products">
          <details class="product-menu${active === 'products' ? ' is-current' : ''}">
            <summary>${translated(products)}</summary>
            <div class="product-dropdown">
              ${link(base + 'products.html', ['All products', 'सभी उत्पाद', 'બધા ઉત્પાદનો'])}
              ${categories.map((category) => link(base + categoryUrl(category), category.name)).join('')}
            </div>
          </details>
        </div>
        ${navItem('contact', 'contact.html', contact)}
        ${link(base + 'contact.html', enquiry, 'button primary mobile-enquiry')}
      </nav>
      <div class="header-actions">
        <div class="language" hidden>
          <button type="button" class="language-trigger" aria-controls="language-options" aria-expanded="false">
            ${icon('globe')}<span class="sr-only">${translated(['Language', 'भाषा', 'ભાષા'])}</span>
            <span class="language-current" lang="en">English</span>
          </button>
          <div class="language-options" id="language-options" hidden></div>
          <select id="language" hidden>
            <option value="en" lang="en">English</option>
            <option value="hi" lang="hi">हिन्दी</option>
            <option value="gu" lang="gu">ગુજરાતી</option>
          </select>
        </div>
        <button class="theme-toggle" type="button" aria-pressed="false" ${aria(['Dark mode', 'डार्क मोड', 'ડાર્ક મોડ'])} hidden>
          <span class="theme-moon" aria-hidden="true">&#9790;</span>
          <span class="theme-sun" aria-hidden="true">&#9728;&#65038;</span>
        </button>
        ${link(base + 'contact.html', enquiry, 'button primary header-enquiry')}
      </div>
    </div>
  </header>`;
}

function footer(base) {
  return `<footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-intro">${brand(base)}
        <p>${translated(['Fertilizers and crop nutrition products for growers and distributors.', 'किसानों और वितरकों के लिए उर्वरक और फसल पोषण उत्पाद।', 'ખેડૂતો અને વિતરકો માટે ખાતર અને પાક પોષણ ઉત્પાદનો.'])}</p>
      </div>
      <div><h2>${translated(['Explore', 'देखें', 'જુઓ'])}</h2>
        ${link(base + 'about-us.html', about)}
        ${link(base + 'services-details.html', services)}
        ${link(base + 'products.html', products)}
        ${link(base + 'contact.html', contact)}
      </div>
      <div class="footer-categories"><h2>${translated(catalogLabel)}</h2>
        ${categories.slice(0, 4).map((category) => link(base + categoryUrl(category), category.name)).join('')}
      </div>
      <div class="footer-contact"><h2>${translated(['Get in touch', 'संपर्क करें', 'સંપર્ક કરો'])}</h2>
        <a href="mailto:${email}">${icon('mail')}${email}</a>
        <a href="${escape(mapsUrl)}" target="_blank" rel="noopener noreferrer">${icon('location_on')}<span>${escape(businessAddress)}</span></a>
      </div>
    </div>
    <div class="wrap footer-bottom"><span>© 2026 ${brandName}</span><span>${translated(location)}</span></div>
  </footer>`;
}

export function layout({ title, description, active, body, base = './', preloadImage }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escape(title)} | ${brandName}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#fdfefb">
  <link rel="manifest" href="${base}app.webmanifest" crossorigin="use-credentials">
  <link rel="apple-touch-icon" href="${base}assets/app-icon-180.png" sizes="180x180">
  <link rel="icon" href="${base}${logoImage}" type="image/png" sizes="192x192">
  <script src="${base}assets/theme.js"></script>
  <link rel="stylesheet" href="${base}assets/styles.css">
  ${preloadImage ? `<link rel="preload" as="image" href="${base}${preloadImage}">` : ''}
  <script src="${base}assets/site.js" defer></script>
</head>
<body>
  <div class="page-loader" aria-hidden="true" hidden>
    <div class="page-loader-mark"><img src="${base}${logoImage}" width="192" height="192" alt=""></div>
  </div>
  ${header(base, active)}
  <main id="main" tabindex="-1">${body}</main>
  ${footer(base)}
</body>
</html>
`;
}

const bannerScenes = [
  {
    media: 'assets/hero-crops',
    label: ['Maize', 'मक्का', 'મકાઈ'],
  },
  {
    media: 'assets/hero-fields',
    label: ['Farmland', 'खेत', 'ખેતરો'],
  },
  {
    media: 'assets/hero-wheat',
    label: ['Wheat', 'गेहूँ', 'ઘઉં'],
  },
  {
    media: 'assets/hero-irrigation',
    label: ['Irrigation', 'सिंचाई', 'સિંચાઈ'],
  },
];

function carousel() {
  const controls = bannerScenes.map((scene, index) => `<button class="hero-dot" type="button" data-slide-to="${index}" aria-pressed="${index === 0}">${translated(scene.label)}<span class="hero-track" aria-hidden="true"></span></button>`).join('');
  return `<section class="hero" data-carousel aria-labelledby="hero-title">
    <div class="hero-media" aria-hidden="true">
      ${bannerScenes.map(({ media }, index) => `<div class="hero-scene${index === 0 ? ' is-current' : ''}" data-slide>
        <img class="hero-image" src="${media}.jpg" alt="" fetchpriority="${index === 0 ? 'high' : 'low'}">
        <video class="hero-video" data-hero-video="${media}.mp4" data-hero-webm="${media}.webm" muted loop playsinline preload="none"></video>
      </div>`).join('')}
    </div>
    <div class="wrap hero-shell">
      <div class="hero-content">
        ${kicker(['Crop protection & nutrition', 'फसल सुरक्षा और पोषण', 'પાક સંરક્ષણ અને પોષણ'])}
        <h1 id="hero-title">${translated(['Crop science,', 'फसल विज्ञान,', 'પાક વિજ્ઞાન,'])} <em>${translated(['rooted in the field.', 'जिसकी जड़ें खेतों में हैं।', 'જેનાં મૂળ ખેતરમાં છે.'])}</em></h1>
        <p class="hero-copy">${translated(['Browse crop protection and nutrition products, or ask our Paddhari team about your crop.', 'फसल सुरक्षा और पोषण के उत्पाद देखें, या अपनी फसल के बारे में हमारी पडधरी टीम से पूछें।', 'પાક સંરક્ષણ અને પોષણનાં ઉત્પાદનો જુઓ અથવા તમારા પાક વિશે અમારી પડધરી ટીમને પૂછો.'])}</p>
        <div class="hero-links">
          ${link('./products.html', allProducts, 'button lime')}
          ${link('./contact.html', ['Enquire', 'पूछें', 'પૂછપરછ કરો'], 'button ghost')}
        </div>
      </div>
      <div class="hero-controls">
        <div class="hero-dots" role="group" ${aria(['Banner scenes', 'बैनर के दृश्य', 'બેનરનાં દૃશ્યો'])}>${controls}</div>
        <button class="hero-video-toggle" type="button" data-video-toggle hidden>
          <span data-video-play><span aria-hidden="true">▶</span> ${translated(['Play banner', 'बैनर चलाएँ', 'બેનર ચલાવો'])}</span>
          <span data-video-pause hidden><span aria-hidden="true">Ⅱ</span> ${translated(['Pause banner', 'बैनर रोकें', 'બેનર રોકો'])}</span>
        </button>
      </div>
    </div>
  </section>`;
}

function homeQuickLinks() {
  const entryPoints = ['bio-insecticides', 'fungicides', 'plant-growth-inputs'].map((id) => {
    const family = categories.find((category) => category.id === id);
    return { href: './' + categoryUrl(family), iconName: family.icon, label: family.name };
  });
  entryPoints.push({ href: '#crop-selector', iconName: 'agriculture', label: ['Browse by crop', 'फसल के अनुसार देखें', 'પાક મુજબ જુઓ'] });
  return `<nav class="quick-nav" ${aria(['Find products and crops', 'उत्पाद और फसलें खोजें', 'ઉત્પાદનો અને પાક શોધો'])}>
    <div class="wrap quick-nav-grid">${entryPoints.map(({ href, iconName, label }) => `<a href="${href}"><span class="quick-nav-icon">${icon(iconName)}</span>${translated(label)}</a>`).join('')}</div>
  </nav>`;
}

function categoryCards(base, showcase = false) {
  return `<div class="category-grid${showcase ? ' category-grid-showcase' : ''}">
    ${categories.map((category) => {
      const pack = showcase && category.id === 'agricultural-insecticide'
        ? category.products.find((product) => product.id === 'pridwirt-insecticide')
        : category.products[0];
      const hasPhoto = Boolean(pack && productImages[pack.name]);
      const thumbnail = hasPhoto
        ? photo(`${base}assets/products/${category.id}-${pack.id}.jpg`, '', 'category-product-image')
        : `<span class="category-icon">${icon(category.icon)}</span>`;
      return `<a class="category-card theme-${category.theme}${hasPhoto ? ' has-category-photo' : ''}" href="${base}${categoryUrl(category)}"${showcase ? ' data-reveal="product"' : ''}>
        ${showcase ? `<span class="category-media">${thumbnail}</span>` : thumbnail}
        <span class="category-copy"><h3>${translated(category.name)}</h3>${showcase ? '' : `<p>${translated(category.description)}</p>`}</span>
      </a>`;
    }).join('')}
  </div>`;
}

const offeringsOrder = [
  'water-soluble', 'liquid-suspension', 'sulphur-based', 'plant-growth-regulators',
  'edta', 'mixed-micronutrients', 'soil-application', 'biofertilizer',
];

function homeOfferings() {
  const availability = ['Ask about availability', 'उपलब्धता के बारे में पूछें', 'ઉપલબ્ધતા વિશે પૂછો'];
  return `<section class="section offerings-section" id="what-we-serve" aria-labelledby="offerings-title">
    <div class="wrap">
      <div class="offerings-heading" data-reveal>
        ${kicker(['Products and services', 'उत्पाद और सेवाएँ', 'ઉત્પાદનો અને સેવાઓ'])}
        <h2 id="offerings-title">${translated(['What We Serve', 'हम क्या प्रदान करते हैं', 'અમે શું પૂરું પાડીએ છીએ'])}</h2>
      </div>
      <div class="offerings-grid">
        ${offeringsOrder.map((id) => {
          const { name, description } = fertilizerCategories.find((category) => category.id === id);
          return `<a class="offering-card" href="./${escape(contactUrl(name[0]))}" data-reveal>
            <img class="offering-photo" src="./assets/offerings/${id}.jpg" width="256" height="256" alt="" loading="lazy" decoding="async">
            <h3>${translated(name)}</h3>
            <p>${translated(description)}</p>
            <span class="offering-action">${translated(availability)}</span>
          </a>`;
        }).join('')}
      </div>
    </div>
  </section>`;
}

function cropArtwork(base, id) {
  return `<img class="crop-illustration" src="${base}assets/crops/${id}.png" alt="" width="192" height="192" loading="lazy" decoding="async">`;
}

function cropLinks(base) {
  return `<div class="crop-grid">${crops.map(([id, ...name]) => `<a href="${base}${cropUrl(id)}" class="crop-link">${cropArtwork(base, id)}${translated(name)}</a>`).join('')}</div>`;
}

const features = [
  {
    image: irrigationImage, icon: 'search', href: './products.html', action: allProducts,
    caption: ['Irrigated crop rows', 'सिंचित फसल की कतारें', 'સિંચાઈવાળી પાકની હરોળો'],
    title: ['Find a product or grade', 'उत्पाद या ग्रेड खोजें', 'ઉત્પાદન અથવા ગ્રેડ શોધો'],
    copy: ['Search by product name or narrow the catalog by category. Open a product to see the available pack sizes and listed details.',
      'नाम से उत्पाद खोजें या श्रेणी चुनें। पैक आकार और उपलब्ध विवरण देखने के लिए उत्पाद खोलें।',
      'નામથી ઉત્પાદન શોધો અથવા શ્રેણી પસંદ કરો. પેક સાઇઝ અને ઉપલબ્ધ વિગતો માટે ઉત્પાદન ખોલો.'],
  },
  {
    image: 'assets/cotton-field.jpg', icon: 'agriculture', href: './services-details.html', action: ['Browse crops', 'फसलें देखें', 'પાકો જુઓ'],
    caption: ['Cotton bolls in the field', 'खेत में कपास के पौधे', 'ખેતરમાં કપાસનાં જીંડવાં'],
    title: ['Enquire by crop', 'फसल के अनुसार पूछताछ करें', 'પાક મુજબ પૂછપરછ કરો'],
    copy: ['Pick your crop to read its guide and see Landwirt products to discuss with our team.',
      'अपनी फसल चुनकर उसकी जानकारी और लैंडविर्ट के उत्पाद विकल्प देखें।',
      'તમારો પાક પસંદ કરીને તેની માહિતી અને લેન્ડવિર્ટના ઉત્પાદન વિકલ્પો જુઓ.'],
  },
  {
    image: 'assets/crop-enquiry.jpg', icon: 'forum', href: './contact.html', action: enquiry,
    caption: ['A grower using a phone in the field', 'खेत में फ़ोन इस्तेमाल करते किसान', 'ખેતરમાં ફોન વાપરતા ખેડૂત'],
    title: ['Ask about packs and availability', 'पैक और उपलब्धता के बारे में पूछें', 'પેક અને ઉપલબ્ધતા વિશે પૂછો'],
    copy: ['Send the Paddhari team a WhatsApp enquiry about a particular product, grade or pack size.',
      'किसी उत्पाद, ग्रेड या पैक आकार के बारे में पडधरी की टीम को WhatsApp पर पूछताछ भेजें।',
      'કોઈ ચોક્કસ ઉત્પાદન, ગ્રેડ અથવા પેક સાઇઝ વિશે પડધરીની ટીમને WhatsApp પર પૂછપરછ મોકલો.'],
  },
];

function featureOverview() {
  return `<section class="section feature-section" aria-labelledby="feature-title">
    <div class="wrap">
      <div class="section-heading feature-heading">
        <h2 id="feature-title">${translated(['From browsing to enquiry', 'उत्पाद देखने से पूछताछ तक', 'ઉત્પાદન જોવાથી પૂછપરછ સુધી'])}</h2>
        <p>${translated(['Look up crop inputs, compare listed details, and ask the Landwirt team about what you need.', 'कृषि उत्पाद देखें, जानकारी की तुलना करें और लैंडविर्ट टीम से अपनी ज़रूरत के बारे में पूछें।', 'ખેતીનાં ઉત્પાદનો જુઓ, વિગતો સરખાવો અને તમારી જરૂરિયાત વિશે લેન્ડવિર્ટ ટીમને પૂછો.'])}</p>
      </div>
      <div class="feature-layout">
        <div class="feature-stage" aria-hidden="true">
          ${features.map(({ image, caption }, index) => `<figure class="feature-stage-view${index === 0 ? ' is-current' : ''}" data-feature-photo="${index}">
            ${photo(image, '', 'feature-stage-image')}
            <figcaption>${translated(caption)}</figcaption>
          </figure>`).join('')}
        </div>
        <div class="feature-list">
          ${features.map((feature, index) => `<article class="feature-card${index === 0 ? ' is-current' : ''}" data-feature-step="${index}" data-reveal>
            ${photo(feature.image, '', 'feature-card-image')}
            <div class="feature-card-copy">
              <span class="feature-icon">${icon(feature.icon)}</span>
              <h3>${translated(feature.title)}</h3>
              <p>${translated(feature.copy)}</p>
              ${link(feature.href, feature.action, 'button outline')}
            </div>
          </article>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function cta(base) {
  return `<section class="section-cta"><div class="wrap cta-inner">
    <div><h2>${translated(['Have a product in mind?', 'किसी उत्पाद की तलाश है?', 'કોઈ ઉત્પાદન શોધી રહ્યા છો?'])}</h2>
    <p>${translated(['Ask about a fertilizer grade, pack size or availability.', 'उर्वरक ग्रेड, पैक आकार या उपलब्धता के बारे में पूछें।', 'ખાતરના ગ્રેડ, પેક સાઇઝ અથવા ઉપલબ્ધતા વિશે પૂછો.'])}</p></div>
    ${link(base + 'contact.html', enquiry, 'button lime')}
  </div></section>`;
}

export function homePage() {
  return layout({
    title: 'Fertilizers & Crop Nutrition',
    description: 'Explore the fertilizer catalog preview and contact Landwirt Crop Science in Paddhari, Gujarat.',
    active: 'home',
    preloadImage: bannerScenes[0].media + '.jpg',
    body: `${carousel()}
      ${homeQuickLinks()}
      <section class="section section-categories" id="product-categories" aria-labelledby="product-categories-title">
        <div class="wrap">
          <div class="section-heading" data-reveal>
            <div>${kicker(catalogLabel)}<h2 id="product-categories-title">${translated(['Crop protection & nutrition', 'फसल सुरक्षा और पोषण', 'પાક સંરક્ષણ અને પોષણ'])}</h2></div>
            ${link('./products.html', allProducts, 'button outline')}
          </div>
          ${categoryCards('./', true)}
        </div>
      </section>
      ${homeOfferings()}
      ${featureOverview()}
      <section class="section crop-section" id="crop-selector" aria-labelledby="crop-selector-title">
        ${photo(maizeImage, '', 'crop-overview-image')}
        <div class="wrap crop-overview">
          <div class="crop-overview-content" data-reveal>
            ${kicker(services)}
            <h2 id="crop-selector-title">${translated(['Start with your crop', 'अपनी फसल से शुरू करें', 'તમારા પાકથી શરૂઆત કરો'])}</h2>
            <p>${translated(['Tell us what you grow so we can help you find product information.', 'आप क्या उगाते हैं, हमें बताएँ ताकि हम उत्पाद की जानकारी ढूँढने में मदद कर सकें।', 'તમે શું ઉગાડો છો તે જણાવો જેથી અમે ઉત્પાદનની માહિતી શોધવામાં મદદ કરી શકીએ.'])}</p>
          </div>
          <div class="crop-picker">${cropLinks('./')}</div>
        </div>
      </section>
      <section class="section section-about">
        <div class="wrap story-grid">
          ${photo(seedlingImage, 'A grower inspecting a seedling in field soil', 'story-image')}
          <div class="story-content" data-reveal>
            ${kicker(about)}
            <h2>${translated(['Crop nutrition in Paddhari', 'पडधरी में फसल पोषण', 'પડધરીમાં પાક પોષણ'])}</h2>
            <p>${translated(['Landwirt Crop Science is based in Paddhari, Gujarat. Use the catalog to explore fertilizer types and enquire about availability.', 'लैंडविर्ट क्रॉप साइंस पडधरी, गुजरात में स्थित है। उर्वरकों के प्रकार देखें और उपलब्धता के बारे में पूछें।', 'લેન્ડવિર્ટ ક્રોપ સાયન્સ પડધરી, ગુજરાતમાં સ્થિત છે. ખાતરના પ્રકારો જુઓ અને ઉપલબ્ધતા વિશે પૂછપરછ કરો.'])}</p>
            ${link('./about-us.html', about, 'button outline')}
          </div>
        </div>
      </section>
      ${cta('./')}`,
  });
}

function pageIntro(base, title, copy, trail = [], label) {
  return `<section class="page-intro"><div class="wrap">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      ${link(base + 'index.html', home)}
      ${trail.map(([href, name]) => `<span aria-hidden="true">/</span>${link(base + href, name)}`).join('')}
      <span aria-hidden="true">/</span><span aria-current="page">${translated(title)}</span>
    </nav>
    ${label ? kicker(label) : ''}
    <h1>${translated(title)}</h1>
    ${copy ? `<p class="intro-copy">${translated(copy)}</p>` : ''}
  </div></section>`;
}

function productArt(base, family, product, detail = false) {
  const image = productImages[product.name]
    ? `${base}assets/products/${family.id}-${product.id}.jpg`
    : '';
  return `<${detail ? 'div' : 'span'} class="product-art${detail ? ' detail-art' : ''}${image ? ' has-photo' : ''}" ${detail ? '' : 'aria-hidden="true"'}>
    ${image ? `<img class="product-photo" src="${image}" alt="${detail ? escape(product.name) : ''}" ${detail ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">` : `<span class="product-glyph">${product.grade ? escape(product.grade) : icon(family.icon)}</span>`}
  </${detail ? 'div' : 'span'}>`;
}

function productCard(base, family, product, search = false) {
  const href = base + productUrl(family, product);
  return `<a class="product-card theme-${family.theme}" href="${escape(href)}"${search ? ` data-search-item="${escape([product.name, product.grade, ...family.name].join(' '))}" data-family="${family.id}" hidden` : ''}>
    ${productArt(base, family, product)}
    <span class="product-card-copy"><span class="product-family">${translated(family.name)}</span><strong>${escape(product.name)}</strong></span>
  </a>`;
}

export function catalogPage() {
  const search = ['Search by name, grade or category', 'नाम, ग्रेड या श्रेणी से खोजें', 'નામ, ગ્રેડ અથવા શ્રેણીથી શોધો'];
  const categoryOptions = [{ id: '', name: ['All categories', 'सभी श्रेणियाँ', 'બધી શ્રેણીઓ'] }, ...categories]
    .map(({ id, name: [en, hi, gu] }) => `<option value="${id}" data-hi="${escape(hi)}" data-gu="${escape(gu)}">${escape(en)}</option>`)
    .join('');
  return layout({
    title: 'Product Catalog',
    description: 'Browse Landwirt Crop Science fertilizer and crop protection products, or contact us about availability.',
    active: 'products',
    body: `${pageIntro('./', ['Product catalog', 'उत्पाद सूची', 'ઉત્પાદન સૂચિ'], ['Browse fertilizer and crop protection products by category, product name or grade. Contact us for current availability.', 'श्रेणी, उत्पाद नाम या ग्रेड से उर्वरक और फसल सुरक्षा उत्पाद खोजें। वर्तमान उपलब्धता के लिए संपर्क करें।', 'શ્રેણી, ઉત્પાદન નામ કે ગ્રેડથી ખાતર અને પાક સુરક્ષા ઉત્પાદનો શોધો. હાલની ઉપલબ્ધતા માટે સંપર્ક કરો.'])}
      <section class="section inventory" data-inventory><div class="wrap">
        <div class="catalog-controls">
          <div>
            <label for="catalog-search">${translated(search)}</label>
            <div class="search-control">${icon('search')}<input id="catalog-search" type="search" maxlength="100" autocomplete="off" data-search></div>
          </div>
          <div>
            <label for="catalog-category">${translated(['Category', 'श्रेणी', 'શ્રેણી'])}</label>
            <div class="catalog-select"><select id="catalog-category" data-category-filter>${categoryOptions}</select></div>
          </div>
        </div>
        <div data-browse><h2 class="catalog-subtitle">${translated(['Browse categories', 'श्रेणियाँ देखें', 'શ્રેણીઓ જુઓ'])}</h2>${categoryCards('./')}</div>
        <div data-results hidden>
          <div class="results-heading">
            <h2 class="catalog-subtitle">${translated(['Matching products', 'मेल खाते उत्पाद', 'મેળ ખાતાં ઉત્પાદનો'])}</h2>
            <p data-search-status role="status"></p>
          </div>
          <p data-no-results hidden>${translated(['Try a different product name, grade or category.', 'दूसरा उत्पाद नाम, ग्रेड या श्रेणी आज़माएँ।', 'બીજું ઉત્પાદન નામ, ગ્રેડ અથવા શ્રેણી અજમાવો.'])}</p>
          <div class="product-grid">${categories.flatMap((family) => family.products.map((product) => productCard('./', family, product, true))).join('')}</div>
        </div>
      </div></section>${cta('./')}`,
  });
}

export function categoryPage(family) {
  const base = '../';
  return layout({
    title: family.name[0],
    description: family.description[0],
    active: 'products',
    base,
    body: `${pageIntro(base, family.name, family.description, [['products.html', catalogLabel]])}
      <section class="section"><div class="wrap">
        <div class="section-heading"><div><h2>${translated(['Products in this range', 'इस श्रेणी के उत्पाद', 'આ શ્રેણીનાં ઉત્પાદનો'])}</h2></div>
        ${link(base + 'products.html', ['All categories', 'सभी श्रेणियाँ', 'બધી શ્રેણીઓ'], 'button outline')}</div>
        <div class="product-grid">${family.products.map((product) => productCard(base, family, product)).join('')}</div>
      </div></section>${cta(base)}`,
  });
}

export function productPage(family, product) {
  const base = '../../';
  const specs = Object.entries(product.specs);
  const related = family.products.filter((entry) => entry.id !== product.id).slice(0, 4);
  return layout({
    title: product.name,
    description: `${product.name} in the ${family.name[0]} catalog preview. Contact Landwirt Crop Science about availability.`,
    active: 'products',
    base,
    body: `${pageIntro(base, [product.name, product.name, product.name], null, [['products.html', catalogLabel], [categoryUrl(family), family.name]])}
      <section class="section"><div class="wrap detail-grid">
        ${productArt(base, family, product, true)}
        <div>
          ${kicker(family.name)}
          <h2>${translated(['Product information', 'उत्पाद की जानकारी', 'ઉત્પાદનની માહિતી'])}</h2>
          ${specs.length ? `<dl class="specs">${specs.map(([nutrient, value]) => `<div><dt>${escape(nutrient)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>` : ''}
          <p>${translated(['Contact us for the current product label, application guidance, pack sizes and availability.', 'वर्तमान उत्पाद लेबल, उपयोग की जानकारी, पैक आकार और उपलब्धता के लिए हमें संपर्क करें।', 'હાલનું ઉત્પાદન લેબલ, વપરાશ માર્ગદર્શન, પેક સાઇઝ અને ઉપલબ્ધતા માટે અમારો સંપર્ક કરો.'])}</p>
          <a class="button primary" href="${escape(base + contactUrl(product.name))}" data-product-enquiry>${translated(['Enquire about this product', 'इस उत्पाद के बारे में पूछें', 'આ ઉત્પાદન વિશે પૂછો'])}</a>
        </div>
      </div></section>
      ${related.length ? `<section class="section related"><div class="wrap"><h2 class="catalog-subtitle">${translated(['Related products', 'संबंधित उत्पाद', 'સંબંધિત ઉત્પાદનો'])}</h2>
      <div class="product-grid">${related.map((entry) => productCard(base, family, entry)).join('')}</div></div></section>` : ''}
      ${cta(base)}`,
  });
}

export function aboutPage() {
  const { title, company, opening, introduction, vision, mission, values, commitment } = aboutContent;
  return layout({
    title: 'About Us',
    description: 'Learn about Landwirt Crop Science, our crop protection and crop nutrition work, and our vision, mission, and values.',
    active: 'about',
    body: `${pageIntro('./', title, location)}
      <section class="section"><div class="wrap story-grid about-profile">
        <div class="about-profile-copy">
          <p><strong>${translated(company)}</strong> ${translated(opening)}</p>
          ${introduction.map((paragraph) => `<p>${translated(paragraph)}</p>`).join('')}
          ${link('./products.html', allProducts, 'button outline')}
        </div>
        ${photo(seedlingImage, 'Hands checking a young crop plant', 'story-image')}
      </div></section>
      <section class="section about-direction"><div class="wrap about-direction-grid">
        <article class="about-panel">
          <h2>${translated(vision.title)}</h2>
          <p>${translated(vision.copy)}</p>
        </article>
        <article class="about-panel">
          <h2>${translated(mission.title)}</h2>
          <ul class="about-mission-list">${mission.items.map((item) => `<li>${translated(item)}</li>`).join('')}</ul>
        </article>
      </div></section>
      <section class="section" aria-labelledby="about-values"><div class="wrap">
        <h2 id="about-values">${translated(values.title)}</h2>
        <ul class="about-values-grid" role="list">${values.items.map(([label, copy]) => `<li class="about-panel"><strong>${translated(label)}</strong> ${translated(copy)}</li>`).join('')}</ul>
      </div></section>
      <section class="section about-commitment" aria-labelledby="about-commitment"><div class="wrap">
        <h2 id="about-commitment">${translated(commitment.title)}</h2>
        <p>${translated(commitment.copy)}</p>
        <p class="about-tagline"><strong>${translated(commitment.tagline)}</strong></p>
      </div></section>
      ${cta('./')}`,
  });
}

export function servicesPage() {
  return layout({
    title: 'Services',
    description: 'Find crop nutrition product information and ask about availability for your crop.',
    active: 'services',
    body: `${pageIntro('./', services, ['Ask us about product selection, specifications and availability for the crop you grow.', 'अपनी फसल के लिए उत्पाद चयन, विनिर्देश और उपलब्धता के बारे में पूछें।', 'તમારા પાક માટે ઉત્પાદનની પસંદગી, વિગતો અને ઉપલબ્ધતા વિશે પૂછો.'])}
      <section class="section"><div class="wrap">
        <div class="section-heading"><div><h2>${translated(['Enquire by crop', 'फसल के अनुसार पूछताछ करें', 'પાક મુજબ પૂછપરછ કરો'])}</h2></div>
        <p>${translated(['Choose a crop to see its guide and product options.', 'फसल की जानकारी और उत्पाद विकल्प देखने के लिए फसल चुनें।', 'પાકની માહિતી અને ઉત્પાદન વિકલ્પો જોવા પાક પસંદ કરો.'])}</p></div>
        <div class="service-grid">${crops.map(([id, ...name]) => `<a class="service-card" id="${id}" href="./${cropUrl(id)}">
          ${cropArtwork('./', id)}<h3>${translated(name)}</h3>
        </a>`).join('')}</div>
      </div></section>${cta('./')}`,
  });
}

const cropCatalog = new Map(categories.flatMap((family) => family.products.map((product) => [product.id, { family, product }])));

export function cropPage([id, ...name]) {
  const base = '../';
  const guide = cropGuides[id];
  const askAboutProduct = ['Enquire about this product', 'इस उत्पाद के बारे में पूछें', 'આ ઉત્પાદન વિશે પૂછો'];
  return layout({
    title: `${name[0]} Crop Guide`,
    description: guide.overview[0],
    active: 'services',
    base,
    body: `<section class="crop-guide-intro" aria-labelledby="crop-guide-title">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          ${link(base + 'index.html', home)}
          <span aria-hidden="true">/</span>${link(base + 'services-details.html', services)}
          <span aria-hidden="true">/</span><span aria-current="page">${translated(name)}</span>
        </nav>
        <div class="crop-guide-overview">
          <div class="crop-guide-intro-copy">
            ${kicker(['Crop guide', 'फसल की जानकारी', 'પાકની માહિતી'])}
            <h1 id="crop-guide-title">${translated(name)}</h1>
            <p class="crop-guide-summary">${translated(guide.overview)}</p>
            ${link(base + contactUrl(null, name[0]) + '#enquiry-form', ['Make a crop enquiry', 'फसल के बारे में पूछें', 'પાક વિશે પૂછો'], 'button primary')}
          </div>
          <div class="crop-guide-artwork" aria-hidden="true">${cropArtwork(base, id)}</div>
        </div>
      </div>
    </section>
    <section class="section crop-guide"><div class="wrap">
        <div class="section-heading crop-guide-heading">
          <h2>${translated(['Landwirt product options', 'लैंडविर्ट के उत्पाद विकल्प', 'લેન્ડવિર્ટ ઉત્પાદન વિકલ્પો'])}</h2>
          <p>${translated(['Ask Landwirt which option fits your crop stage and field conditions. Check the current product label before use.', 'अपनी फसल की अवस्था और खेत की स्थिति के लिए सही विकल्प लैंडविर्ट से पूछें। उपयोग से पहले वर्तमान उत्पाद लेबल देखें।', 'પાકની અવસ્થા અને ખેતરની સ્થિતિ માટે યોગ્ય વિકલ્પ લેન્ડવિર્ટને પૂછો. ઉપયોગ પહેલાં હાલનું ઉત્પાદન લેબલ જુઓ.'])}</p>
        </div>
        <div class="crop-guide-products">
          ${guide.products.map((productId) => {
            const { family, product } = cropCatalog.get(productId);
            const reference = formulationReferences[productId];
            const details = base + productUrl(family, product) + '?crop=' + encodeURIComponent(name[0]);
            return `<article class="crop-guide-product theme-${family.theme}" data-reveal>
              ${productArt(base, family, product)}
              <div class="crop-guide-product-info">
                <span class="product-family">${translated(family.name)}</span>
                <h3><a class="crop-guide-product-link" href="${escape(details)}">${escape(product.name)}</a></h3>
                <p>${translated(cropProductNotes[productId])}</p>
                <div class="crop-guide-actions">
                  ${link(base + contactUrl(product.name, name[0]) + '#enquiry-form', askAboutProduct, 'button primary')}${reference ? `\n                  ${link(reference, ['Formulation reference', 'फॉर्मूलेशन संदर्भ', 'ફોર્મ્યુલેશન સંદર્ભ'], 'crop-guide-reference')}` : ''}
                </div>
              </div>
            </article>`;
          }).join('')}
        </div>
      </div></section>`,
  });
}

export function contactPage() {
  const address = (label, value) => `<div>${icon('location_on')}<div><dt>${translated(label)}</dt><dd><a href="${escape(mapsUrl)}" target="_blank" rel="noopener noreferrer">${escape(value)}</a></dd></div></div>`;
  return layout({
    title: 'Contact',
    description: 'Contact Landwirt Crop Science in Paddhari. Prepare a product, grade, or distributor enquiry.',
    active: 'contact',
    body: `${pageIntro('./', contact, ['Reach our Paddhari team for product and distribution enquiries.', 'उत्पाद और वितरण संबंधी पूछताछ के लिए हमारी पडधरी टीम से संपर्क करें।', 'ઉત્પાદન અને વિતરણ અંગેની પૂછપરછ માટે અમારી પડધરી ટીમનો સંપર્ક કરો.'])}
      <section class="section"><div class="wrap contact-grid">
        <div>
          <h2>${translated(['Send an enquiry', 'पूछताछ भेजें', 'પૂછપરછ મોકલો'])}</h2>
          <p>${translated(['This form opens WhatsApp with your message ready to send.', 'यह फ़ॉर्म आपके संदेश के साथ भेजने के लिए WhatsApp खोलता है।', 'આ ફોર્મ તમારો સંદેશ મોકલવા તૈયાર સાથે WhatsApp ખોલે છે.'])}</p>
          <form id="enquiry-form" action="https://wa.me/${whatsappNumber}" method="get" data-whatsapp="${whatsappNumber}" data-subject="${brandName} enquiry">
            <div class="form-row">
              <label for="name">${translated(['Full name', 'पूरा नाम', 'પૂરું નામ'])}<input id="name" name="name" autocomplete="name" maxlength="120" required></label>
              <label for="phone">${translated(['Mobile number', 'मोबाइल नंबर', 'મોબાઇલ નંબર'])}<input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="45" required></label>
            </div>
            <label for="email">${translated(['Email address', 'ईमेल पता', 'ઇમેઇલ સરનામું'])}<input id="email" name="email" type="email" autocomplete="email" maxlength="160" required></label>
            <label for="message">${translated(['Message', 'संदेश', 'સંદેશ'])}<textarea id="message" name="message" rows="5" maxlength="1500" required></textarea></label>
            <button type="submit" class="button primary">${translated(['Send on WhatsApp', 'WhatsApp पर भेजें', 'WhatsApp પર મોકલો'])}</button>
            <p class="form-status" role="status" hidden>${translated(['Your enquiry is ready in WhatsApp. Tap Send there to complete your enquiry.', 'आपकी पूछताछ WhatsApp में तैयार है। पूछताछ पूरी करने के लिए वहाँ भेजें टैप करें।', 'તમારી પૂછપરછ WhatsApp માં તૈયાર છે. પૂછપરછ પૂર્ણ કરવા માટે ત્યાં મોકલો ટૅપ કરો.'])}</p>
          </form>
        </div>
        <aside class="contact-info"><h2>${translated(['Contact information', 'संपर्क जानकारी', 'સંપર્ક માહિતી'])}</h2>
          <dl>
            <div>${icon('mail')}<div><dt>${translated(['Email', 'ईमेल', 'ઇમેઇલ'])}</dt><dd><a href="mailto:${email}">${email}</a></dd></div></div>
            ${address(['Business address', 'व्यावसायिक पता', 'વ્યવસાયનું સરનામું'], businessAddress)}
          </dl>
        </aside>
      </div></section>`,
  });
}
