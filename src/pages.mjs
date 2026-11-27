import { brandName, businessAddress, categories, categoryUrl, contactUrl, crops, email, productImages, productUrl, whatsappNumber } from './catalog.mjs';
import { aboutContent } from './about.mjs';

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
  <div class="utility">
    <div class="wrap utility-inner">
      <a href="mailto:${email}">${icon('mail')}<span>${email}</span></a>
      <div class="utility-end">
        <span class="location">${icon('location_on')}${translated(location)}</span>
        <label class="language">${icon('globe')}
          <span class="sr-only">${translated(['Language', 'भाषा', 'ભાષા'])}</span>
          <select id="language">
            <option value="en" lang="en">English</option>
            <option value="hi" lang="hi">हिन्दी</option>
            <option value="gu" lang="gu">ગુજરાતી</option>
          </select>
        </label>
        <button class="theme-toggle" type="button" aria-pressed="false" ${aria(['Dark mode', 'डार्क मोड', 'ડાર્ક મોડ'])} hidden>
          <span class="theme-moon" aria-hidden="true">&#9790;</span>
          <span class="theme-sun" aria-hidden="true">&#9728;&#65038;</span>
        </button>
      </div>
    </div>
  </div>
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
      ${link(base + 'contact.html', enquiry, 'button primary header-enquiry')}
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
        <p>${icon('location_on')}${escape(businessAddress)}</p>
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
  <meta name="theme-color" content="#12392a">
  <link rel="manifest" href="${base}app.webmanifest" crossorigin="use-credentials">
  <link rel="apple-touch-icon" href="${base}assets/app-icon-180.png" sizes="180x180">
  <link rel="icon" href="${base}${logoImage}" type="image/png" sizes="192x192">
  <script src="${base}assets/theme.js"></script>
  <link rel="stylesheet" href="${base}assets/styles.css">
  ${preloadImage ? `<link rel="preload" as="image" href="${base}${preloadImage}">` : ''}
  <script src="${base}assets/site.js" defer></script>
</head>
<body>
  ${header(base, active)}
  <main id="main" tabindex="-1">${body}</main>
  ${footer(base)}
</body>
</html>
`;
}

const slides = [
  {
    photo: 'assets/hero-fields.jpg',
    video: 'assets/hero-fields.mp4',
    first: ['Better nutrition.', 'बेहतर पोषण।', 'વધુ સારું પોષણ.'],
    second: ['Stronger harvests.', 'बेहतर उपज।', 'વધુ સારી ઉપજ.'],
    copy: ['From soil application to water-soluble blends, explore fertilizers for every stage of crop growth.',
      'मिट्टी में देने वाले उर्वरकों से लेकर जल में घुलनशील मिश्रणों तक, फसल की हर अवस्था के लिए उत्पाद देखें।',
      'જમીનમાં આપવાના ખાતરથી લઈને પાણીમાં દ્રાવ્ય મિશ્રણો સુધી, પાક વૃદ્ધિના દરેક તબક્કા માટે ખાતરો જુઓ.'],
    label: ['Fertilizers & crop nutrition', 'उर्वरक और फसल पोषण', 'ખાતર અને પાક પોષણ'],
  },
  {
    photo: seedlingImage,
    first: ['Healthy soil.', 'स्वस्थ मिट्टी।', 'સ્વસ્થ જમીન.'],
    second: ['Strong roots.', 'मजबूत जड़ें।', 'મજબૂત મૂળ.'],
    copy: ['Find soil application products, micronutrients and biofertilizers for your crop nutrition plan.',
      'अपनी फसल पोषण योजना के लिए मृदा अनुप्रयोग उत्पाद, सूक्ष्म पोषक तत्व और जैव उर्वरक देखें।',
      'તમારી પાક પોષણ યોજના માટે જમીનમાં આપવાના ખાતર, સૂક્ષ્મ પોષક તત્ત્વો અને જૈવિક ખાતર જુઓ.'],
    label: ['Soil & root nutrition', 'मिट्टी और जड़ का पोषण', 'જમીન અને મૂળનું પોષણ'],
  },
  {
    photo: 'assets/hero-crops.jpg',
    video: 'assets/hero-crops.mp4',
    first: ['Find the right', 'सही उर्वरक', 'યોગ્ય ખાતર'],
    second: ['fertilizer grade.', 'ग्रेड खोजें।', 'ગ્રેડ શોધો.'],
    copy: ['Browse the product catalog or send us an enquiry about a particular grade, pack size or crop.',
      'उत्पाद सूची देखें या किसी ग्रेड, पैक आकार या फसल के बारे में पूछें।',
      'ઉત્પાદન સૂચિ જુઓ અથવા કોઈ ચોક્કસ ગ્રેડ, પેક સાઇઝ કે પાક વિશે પૂછો.'],
    label: ['Product selection', 'उत्पाद चयन', 'ઉત્પાદનની પસંદગી'],
  },
];

function carousel() {
  const controls = slides.map((slide, index) => `<button class="hero-dot" type="button" data-slide-to="${index}" ${aria(slide.label)} aria-pressed="${index === 0}"><span class="hero-dot-label">${translated(slide.label)}</span></button>`).join('');
  return `<section class="hero" data-carousel ${aria(['Highlights', 'मुख्य जानकारी', 'મુખ્ય માહિતી'])} aria-roledescription="carousel">
    ${slides.map((slide, index) => {
      const titleTag = index === 0 ? 'h1' : 'h2';
      return `<article class="hero-slide hero-slide-${index}" data-slide${index ? ' hidden' : ''}>
        <div class="hero-content">
          ${kicker(slide.label)}
          <${titleTag}>${translated(slide.first)} <em>${translated(slide.second)}</em></${titleTag}>
          <p class="hero-copy">${translated(slide.copy)}</p>
          <div class="hero-links">
            ${link('./products.html', allProducts, 'button lime')}
            ${link('./contact.html', contact, 'button ghost')}
          </div>
        </div>
        <div class="hero-media">
          <img class="hero-image" src="${slide.photo}" alt="" ${index ? 'loading="lazy"' : 'fetchpriority="high"'}>${slide.video ? `\n          <video class="hero-video" data-hero-video="${slide.video}" data-hero-webm="${slide.video.replace(/\.mp4$/, '.webm')}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ''}
          <button class="hero-video-toggle" type="button" data-video-toggle hidden>
            <span data-video-play><span aria-hidden="true">▶</span> ${translated(['Play banner', 'बैनर चलाएँ', 'બેનર ચલાવો'])}</span>
            <span data-video-pause hidden><span aria-hidden="true">Ⅱ</span> ${translated(['Pause banner', 'बैनर रोकें', 'બેનર રોકો'])}</span>
          </button>
        </div>
      </article>`;
    }).join('')}
    <div class="wrap hero-controls">
      <div class="hero-dots">${controls}</div>
      <div class="hero-directions">
        <button type="button" data-slide-change="-1" ${aria(['Previous slide', 'पिछली स्लाइड', 'પાછલી સ્લાઇડ'])}>${icon('chevron_left')}</button>
        <button type="button" data-slide-change="1" ${aria(['Next slide', 'अगली स्लाइड', 'આગલી સ્લાઇડ'])}>${icon('chevron_right')}</button>
      </div>
    </div>
  </section>`;
}

function categoryCards(base, highlight = false) {
  const featured = categories.slice(0, 8);
  const leading = featured.find(({ id }) => id === 'bio-insecticides');
  const items = highlight ? [leading, ...featured.filter((category) => category !== leading)] : categories;
  return `<div class="category-grid${highlight ? ' category-grid-featured' : ''}">
    ${items.map((category) => {
      const lead = highlight && category === leading;
      const wide = highlight && category.id === 'specialty-inputs';
      const firstProduct = category.products[0];
      const hasPhoto = Boolean(firstProduct && productImages[firstProduct.name]);
      return `<a class="category-card theme-${category.theme}${lead ? ' category-lead' : ''}${wide ? ' category-wide' : ''}${hasPhoto ? ' has-category-photo' : ''}" href="${base}${categoryUrl(category)}"${highlight ? ' data-reveal' : ''}>${lead ? `\n        ${photo(base + irrigationImage, '', 'category-image')}` : hasPhoto ? `\n        ${photo(`${base}assets/products/${category.id}-${firstProduct.id}.jpg`, '', 'category-product-image')}` : ''}
        ${hasPhoto ? '' : `<span class="category-icon">${icon(category.icon)}</span>`}
        <span class="category-copy"><h3>${translated(category.name)}</h3><p>${translated(category.description)}</p></span>
      </a>`;
    }).join('')} 
  </div>`;
}

function cropArtwork(id) {
  const leaf = '<path d="M46 58C33 47 31 35 34 24c14 2 23 12 23 25M47 58c13-11 15-23 12-34-14 2-23 12-23 25" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  const drawings = {
    groundnut: '<path d="M27 51c-7 7-3 19 8 20 6 1 8 8 17 5 11-4 13-17 5-23-7-6-12-10-12-17" fill="#e7bd72" stroke="currentColor" stroke-width="3"/><path d="M35 55l4 15M45 52l4 15" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
    til: `${leaf}<path d="M57 24l7-12M64 34l11-8M63 42l13-2" stroke="currentColor" stroke-width="3"/><ellipse cx="63" cy="11" rx="4" ry="2.5" fill="#d7bd74"/><ellipse cx="76" cy="24" rx="4" ry="2.5" fill="#d7bd74"/><ellipse cx="77" cy="40" rx="4" ry="2.5" fill="#d7bd74"/>`,
    castor: `${leaf}<path d="M25 65c8-16 28-16 39 0-8-4-13-2-18 8-5-10-11-12-21-8Z" fill="#b2c96d" stroke="currentColor" stroke-width="3"/><circle cx="35" cy="58" r="3" fill="currentColor"/><circle cx="54" cy="58" r="3" fill="currentColor"/>`,
    bajra: `${leaf}<path d="M58 72V25" stroke="currentColor" stroke-width="4"/><g fill="#cfb35c" stroke="currentColor" stroke-width="2"><ellipse cx="52" cy="27" rx="4" ry="7"/><ellipse cx="64" cy="27" rx="4" ry="7"/><ellipse cx="52" cy="39" rx="4" ry="7"/><ellipse cx="64" cy="39" rx="4" ry="7"/></g>`,
    cotton: '<path d="M48 72V45M47 55l-15-9M49 55l14-10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><g fill="#fff" stroke="currentColor" stroke-width="3"><circle cx="35" cy="38" r="13"/><circle cx="48" cy="31" r="14"/><circle cx="61" cy="39" r="13"/></g><path d="M34 50l7 8 6-7 6 8 9-9" fill="none" stroke="#789d4f" stroke-width="3"/>',
    mag: `${leaf}<path d="M25 57c5-10 31-12 43 0-10 18-32 20-43 0Z" fill="#9dbd58" stroke="currentColor" stroke-width="3"/><g fill="#d8dd8e"><circle cx="35" cy="58" r="5"/><circle cx="47" cy="58" r="5"/><circle cx="59" cy="58" r="5"/></g>`,
    udad: `${leaf}<path d="M24 61c17-13 34-12 45 1-17 16-33 14-45-1Z" fill="#544a3e" stroke="currentColor" stroke-width="3"/><g fill="#2e2923"><circle cx="34" cy="60" r="4"/><circle cx="45" cy="59" r="4"/><circle cx="57" cy="60" r="4"/></g>`,
    chodi: `${leaf}<path d="M24 63c14-19 37-22 48-4-12 17-34 17-48 4Z" fill="#a9c66b" stroke="currentColor" stroke-width="3"/><path d="M30 63c12 4 25 3 37-4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="42" cy="62" r="3" fill="#e7d997"/>`,
    tuver: `${leaf}<path d="M28 61c11-17 28-20 43-8-8 19-28 23-43 8Z" fill="#b6d177" stroke="currentColor" stroke-width="3"/><g fill="#e2bd54"><circle cx="38" cy="57" r="4"/><circle cx="49" cy="57" r="4"/><circle cx="60" cy="56" r="4"/></g>`,
    wheat: '<path d="M44 74c7-22 10-39 8-58" fill="none" stroke="currentColor" stroke-width="4"/><g fill="#d8bd54" stroke="currentColor" stroke-width="2.5"><ellipse cx="47" cy="19" rx="5" ry="9" transform="rotate(-20 47 19)"/><ellipse cx="57" cy="27" rx="5" ry="9" transform="rotate(35 57 27)"/><ellipse cx="43" cy="34" rx="5" ry="9" transform="rotate(-25 43 34)"/><ellipse cx="55" cy="42" rx="5" ry="9" transform="rotate(38 55 42)"/><ellipse cx="39" cy="49" rx="5" ry="9" transform="rotate(-28 39 49)"/></g>',
    chana: `${leaf}<g fill="#d7b45d" stroke="currentColor" stroke-width="3"><circle cx="37" cy="59" r="12"/><circle cx="52" cy="52" r="12"/><circle cx="60" cy="66" r="11"/></g><path d="M33 55l8 8M48 48l8 8M56 62l7 8" stroke="currentColor" stroke-width="2"/>`,
    geera: `${leaf}<path d="M48 53l2 20M40 60l10-7 9 8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><g fill="#b98f43"><ellipse cx="38" cy="61" rx="3" ry="7" transform="rotate(-45 38 61)"/><ellipse cx="50" cy="60" rx="3" ry="7"/><ellipse cx="61" cy="61" rx="3" ry="7" transform="rotate(45 61 61)"/><ellipse cx="43" cy="70" rx="3" ry="7" transform="rotate(-60 43 70)"/></g>`,
    garlic: `${leaf}<path d="M48 31c-2 11-14 13-19 27-6 18 10 24 20 13 11 12 26 5 20-13-5-14-17-16-21-27Z" fill="#f5edda" stroke="currentColor" stroke-width="3"/><path d="M48 34v36M37 51c2 8 6 12 11 15M60 51c-2 8-6 12-11 15" fill="none" stroke="currentColor" stroke-width="2.5"/>`,
    onion: `${leaf}<path d="M48 30c1 13-18 17-20 31-2 13 9 18 20 18s22-5 20-18c-2-14-19-18-20-31Z" fill="#d8aa78" stroke="currentColor" stroke-width="3"/><path d="M48 34c-8 10-14 23-12 35M48 34c8 10 14 23 12 35" fill="none" stroke="#a56b46" stroke-width="2.5"/>`,
    'summer-groundnut': '<circle cx="18" cy="20" r="9" fill="#e7c35b" stroke="currentColor" stroke-width="3"/><path d="M28 55c-8 6-5 18 5 20 7 1 9 7 18 3 11-5 12-18 3-24-7-5-10-8-10-16" fill="#e7bd72" stroke="currentColor" stroke-width="3"/><path d="M36 59l4 11M45 56l4 12" stroke="currentColor" stroke-width="2.5"/>',
  };
  return `<span class="crop-illustration" aria-hidden="true"><svg viewBox="0 0 96 96" role="img"><circle cx="48" cy="48" r="43" fill="#edf4df"/>${drawings[id] ?? leaf}</svg></span>`;
}

function cropLinks(base) {
  return `<div class="crop-grid">${crops.map(([id, ...name]) => `<a href="${base}services-details.html#${id}" class="crop-link">${cropArtwork(id)}${translated(name)}</a>`).join('')}</div>`;
}

const features = [
  {
    image: irrigationImage, icon: 'search', href: './products.html', action: allProducts,
    title: ['Find a product or grade', 'उत्पाद या ग्रेड खोजें', 'ઉત્પાદન અથવા ગ્રેડ શોધો'],
    copy: ['Search by product name or narrow the catalog by category. Open a product to see the available pack sizes and listed details.',
      'नाम से उत्पाद खोजें या श्रेणी चुनें। पैक आकार और उपलब्ध विवरण देखने के लिए उत्पाद खोलें।',
      'નામથી ઉત્પાદન શોધો અથવા શ્રેણી પસંદ કરો. પેક સાઇઝ અને ઉપલબ્ધ વિગતો માટે ઉત્પાદન ખોલો.'],
  },
  {
    image: maizeImage, icon: 'agriculture', href: './services-details.html', action: ['Browse crops', 'फसलें देखें', 'પાકો જુઓ'],
    title: ['Enquire by crop', 'फसल के अनुसार पूछताछ करें', 'પાક મુજબ પૂછપરછ કરો'],
    copy: ['Pick the crop you grow to include it in your enquiry and give the Landwirt team a starting point.',
      'अपनी फसल चुनें ताकि उसका नाम पूछताछ में जुड़ जाए और लैंडविर्ट टीम आपकी मदद कर सके।',
      'તમે ઉગાડો છો તે પાક પસંદ કરો જેથી તેનું નામ પૂછપરછમાં ઉમેરાય અને લેન્ડવિર્ટ ટીમ મદદ કરી શકે.'],
  },
  {
    image: seedlingImage, icon: 'forum', href: './contact.html', action: enquiry,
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
          ${features.map(({ image }, index) => `<img class="feature-stage-image${index === 0 ? ' is-current' : ''}" data-feature-photo="${index}" src="${image}" alt="" loading="lazy" decoding="async">`).join('')}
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
    preloadImage: slides[0].photo,
    body: `${carousel()}
      ${featureOverview()}
      <section class="section section-categories" id="product-categories">
        <div class="wrap">
          <div class="section-heading">
            <div>${kicker(catalogLabel)}<h2>${translated(['Explore our fertilizer range', 'हमारे उर्वरक उत्पाद देखें', 'અમારા ખાતર ઉત્પાદનો જુઓ'])}</h2></div>
            <p>${translated(['Browse sample listings across eight fertilizer categories.', 'आठ उर्वरक श्रेणियों में नमूना उत्पाद देखें।', 'આઠ ખાતર શ્રેણીઓમાં નમૂનાનાં ઉત્પાદનો જુઓ.'])}</p>
          </div>
          ${categoryCards('./', true)}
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
  return `<a class="product-card theme-${family.theme}" href="${base + productUrl(family, product)}"${search ? ` data-search-item="${escape([product.name, product.grade, ...family.name].join(' '))}" data-family="${family.id}" hidden` : ''}>
    ${productArt(base, family, product)}
    <span class="product-card-copy"><span class="product-family">${translated(family.name)}</span><strong>${escape(product.name)}</strong>
      <span class="product-view">${translated(['View product', 'उत्पाद देखें', 'ઉત્પાદન જુઓ'])}</span></span>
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
          ${link(base + contactUrl(product.name), ['Enquire about this product', 'इस उत्पाद के बारे में पूछें', 'આ ઉત્પાદન વિશે પૂછો'], 'button primary')}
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
        <p>${translated(['Choose a crop to include it in your enquiry.', 'पूछताछ में शामिल करने के लिए फसल चुनें।', 'પૂછપરછમાં સામેલ કરવા માટે પાક પસંદ કરો.'])}</p></div>
        <div class="service-grid">${crops.map(([id, ...name]) => `<article class="service-card" id="${id}">
          ${cropArtwork(id)}<h3>${translated(name)}</h3>
          ${link('./' + contactUrl(null, name[0]), enquiry, 'button outline')}
        </article>`).join('')}</div>
      </div></section>${cta('./')}`,
  });
}

export function contactPage() {
  const address = (label, value) => `<div>${icon('location_on')}<div><dt>${translated(label)}</dt><dd><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(value)}" target="_blank" rel="noopener noreferrer">${escape(value)}</a></dd></div></div>`;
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
