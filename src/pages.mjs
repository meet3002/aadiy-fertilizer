import { brandName, businessAddress, categories, categoryUrl, contactUrl, crops, email, productUrl } from './catalog.mjs';

const home = ['Home', 'होम', 'હોમ'];
const about = ['About Us', 'हमारे बारे में', 'અમારા વિશે'];
const services = ['Services', 'सेवाएँ', 'સેવાઓ'];
const products = ['Products', 'उत्पाद', 'ઉત્પાદનો'];
const contact = ['Contact', 'संपर्क', 'સંપર્ક'];
const enquiry = ['Make an enquiry', 'पूछताछ करें', 'પૂછપરછ કરો'];
const allProducts = ['Explore products', 'उत्पाद देखें', 'ઉત્પાદનો જુઓ'];
const catalogLabel = ['Catalog preview', 'उत्पाद सूची का पूर्वावलोकन', 'ઉત્પાદન સૂચિનું પૂર્વાવલોકન'];
const location = ['Paddhari, Gujarat, India', 'पडधरी, गुजरात, भारत', 'પડધરી, ગુજરાત, ભારત'];
const fieldImage = 'assets/field.jpg';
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
          ${navItem('products', 'products.html', products)}
          <details class="product-menu">
            <summary ${aria(['Product categories', 'उत्पाद श्रेणियाँ', 'ઉત્પાદન શ્રેણીઓ'])}></summary>
            <div class="product-dropdown">${categories.map((category) => link(base + categoryUrl(category), category.name)).join('')}</div>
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

export function layout({ title, description, active, body, base = './', preload = false }) {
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
  ${preload ? `<link rel="preload" as="image" href="${base}${fieldImage}">` : ''}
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
    photo: fieldImage,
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
    photo: irrigationImage,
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
        <img class="hero-image" src="${slide.photo}" alt="" ${index ? 'loading="lazy"' : 'fetchpriority="high"'}>
        <div class="hero-shade"></div>
        <div class="wrap hero-content">
          ${kicker(slide.label)}
          <${titleTag}>${translated(slide.first)} <em>${translated(slide.second)}</em></${titleTag}>
          <p class="hero-copy">${translated(slide.copy)}</p>
          <div class="hero-links">
            ${link('./products.html', allProducts, 'button lime')}
            ${link('./contact.html', contact, 'button ghost')}
          </div>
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
  const leading = categories.find(({ id }) => id === 'water-soluble');
  const items = highlight ? [leading, ...categories.filter((category) => category !== leading)] : categories;
  return `<div class="category-grid${highlight ? ' category-grid-featured' : ''}">
    ${items.map((category) => {
      const lead = highlight && category === leading;
      const wide = highlight && category.id === 'biofertilizer';
      return `<a class="category-card theme-${category.theme}${lead ? ' category-lead' : ''}${wide ? ' category-wide' : ''}" href="${base}${categoryUrl(category)}">${lead ? `\n        ${photo(base + irrigationImage, '', 'category-image')}` : ''}
        <span class="category-icon">${icon(category.icon)}</span>
        <h3>${translated(category.name)}</h3><p>${translated(category.description)}</p>
      </a>`;
    }).join('')}
  </div>`;
}

function cropLinks(base) {
  return `<div class="crop-grid">${crops.map(([id, ...name]) => link(`${base}services-details.html#${id}`, name, 'crop-link')).join('')}</div>`;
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
    preload: true,
    body: `${carousel()}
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
          <div class="story-content">
            ${kicker(about)}
            <h2>${translated(['Crop nutrition in Paddhari', 'पडधरी में फसल पोषण', 'પડધરીમાં પાક પોષણ'])}</h2>
            <p>${translated(['Landwirt Crop Science is based in Paddhari, Gujarat. Use the catalog to explore fertilizer types and enquire about availability.', 'लैंडविर्ट क्रॉप साइंस पडधरी, गुजरात में स्थित है। उर्वरकों के प्रकार देखें और उपलब्धता के बारे में पूछें।', 'લેન્ડવિર્ટ ક્રોપ સાયન્સ પડધરી, ગુજરાતમાં સ્થિત છે. ખાતરના પ્રકારો જુઓ અને ઉપલબ્ધતા વિશે પૂછપરછ કરો.'])}</p>
            ${link('./about-us.html', about, 'button outline')}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="wrap crop-overview">
          <div class="crop-overview-content">
            ${kicker(services)}
            <h2>${translated(['Start with your crop', 'अपनी फसल से शुरू करें', 'તમારા પાકથી શરૂઆત કરો'])}</h2>
            <p>${translated(['Tell us what you grow so we can help you find product information.', 'आप क्या उगाते हैं, हमें बताएँ ताकि हम उत्पाद की जानकारी ढूँढने में मदद कर सकें।', 'તમે શું ઉગાડો છો તે જણાવો જેથી અમે ઉત્પાદનની માહિતી શોધવામાં મદદ કરી શકીએ.'])}</p>
            ${cropLinks('./')}
          </div>
          ${photo(maizeImage, 'Rows of green maize plants in a field', 'crop-overview-image')}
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

function productCard(base, family, product, search = false) {
  return `<a class="product-card theme-${family.theme}" href="${base + productUrl(family, product)}"${search ? ` data-search-item="${escape([product.name, product.grade, ...family.name].join(' '))}" data-family="${family.id}" hidden` : ''}>
    <span class="product-art" aria-hidden="true"><span class="product-glyph">${product.grade ? escape(product.grade) : icon(family.icon)}</span></span>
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
    title: 'Catalog Preview',
    description: 'Browse sample fertilizer listings or contact Landwirt Crop Science about availability.',
    active: 'products',
    body: `${pageIntro('./', catalogLabel, ['Browse sample listings by category, product name or grade. Contact us for current availability.', 'श्रेणी, उत्पाद नाम या ग्रेड से नमूना उत्पाद खोजें। वर्तमान उपलब्धता के लिए संपर्क करें।', 'શ્રેણી, ઉત્પાદન નામ કે ગ્રેડથી નમૂનાનાં ઉત્પાદનો શોધો. હાલની ઉપલબ્ધતા માટે સંપર્ક કરો.'])}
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
        <div class="product-art detail-art theme-${family.theme}" aria-hidden="true"><span class="product-glyph">${product.grade ? escape(product.grade) : icon(family.icon)}</span></div>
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
  return layout({
    title: 'About Us',
    description: 'Learn about Landwirt Crop Science, a crop inputs supplier based in Paddhari, Gujarat.',
    active: 'about',
    body: `${pageIntro('./', about, ['A crop inputs supplier based in Paddhari, Gujarat.', 'पडधरी, गुजरात में स्थित कृषि सामग्री आपूर्तिकर्ता।', 'પડધરી, ગુજરાત સ્થિત ખેતીની સામગ્રીના સપ્લાયર.'])}
      <section class="section"><div class="wrap story-grid">
        ${photo(seedlingImage, 'Hands checking a young crop plant', 'story-image')}
        <div class="story-content"><h2>${translated(['Explore the catalog', 'उत्पाद सूची देखें', 'ઉત્પાદન સૂચિ જુઓ'])}</h2>
        <p>${translated(['Our catalog covers soil application fertilizers, water-soluble grades, liquid and suspension fertilizers, EDTA, mixed micronutrients, sulphur products, plant growth regulators and biofertilizers.', 'हमारी सूची में मृदा अनुप्रयोग उर्वरक, जल में घुलनशील ग्रेड, तरल और सस्पेंशन उर्वरक, ईडीटीए, मिश्रित सूक्ष्म पोषक तत्व, सल्फर उत्पाद, पौध वृद्धि नियामक और जैव उर्वरक शामिल हैं।', 'અમારી સૂચિમાં જમીનમાં આપવાના ખાતર, પાણીમાં દ્રાવ્ય ગ્રેડ, પ્રવાહી અને સસ્પેન્શન ખાતર, ઈડીટીએ, મિશ્ર સૂક્ષ્મ પોષક તત્ત્વો, સલ્ફર ઉત્પાદનો, છોડ વૃદ્ધિ નિયામકો અને જૈવિક ખાતર છે.'])}</p>
        ${link('./products.html', allProducts, 'button outline')}</div>
      </div></section>${cta('./')}`,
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
          <span class="category-icon">${icon('spa')}</span><h3>${translated(name)}</h3>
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
          <p>${translated(['This form opens a draft in your email app for you to send.', 'यह फ़ॉर्म भेजने के लिए आपके ईमेल ऐप में एक ड्राफ़्ट खोलता है।', 'આ ફોર્મ મોકલવા માટે તમારી ઇમેઇલ ઍપમાં ડ્રાફ્ટ ખોલે છે.'])}</p>
          <form id="enquiry-form" action="mailto:${email}" method="post" enctype="text/plain" data-recipient="${email}" data-subject="${brandName} enquiry">
            <div class="form-row">
              <label for="name">${translated(['Full name', 'पूरा नाम', 'પૂરું નામ'])}<input id="name" name="name" autocomplete="name" maxlength="120" required></label>
              <label for="phone">${translated(['Mobile number', 'मोबाइल नंबर', 'મોબાઇલ નંબર'])}<input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="45" required></label>
            </div>
            <label for="email">${translated(['Email address', 'ईमेल पता', 'ઇમેઇલ સરનામું'])}<input id="email" name="email" type="email" autocomplete="email" maxlength="160" required></label>
            <label for="message">${translated(['Message', 'संदेश', 'સંદેશ'])}<textarea id="message" name="message" rows="5" maxlength="1500" required></textarea></label>
            <button type="submit" class="button primary">${translated(['Open email draft', 'ईमेल ड्राफ़्ट खोलें', 'ઇમેઇલ ડ્રાફ્ટ ખોલો'])}</button>
            <p class="form-status" role="status" hidden>${translated(['Your enquiry is ready in the email draft. Send it from your email app.', 'आपकी पूछताछ ईमेल ड्राफ़्ट में तैयार है। इसे अपने ईमेल ऐप से भेजें।', 'તમારી પૂછપરછ ઇમેઇલ ડ્રાફ્ટમાં તૈયાર છે. તેને તમારી ઇમેઇલ ઍપમાંથી મોકલો.'])}</p>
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
