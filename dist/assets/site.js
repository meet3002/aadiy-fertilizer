document.documentElement.classList.add('has-js');

const language = document.querySelector('#language');
const translatedText = [...document.querySelectorAll('[data-hi][data-gu]')].map((element) => ({
  element,
  en: element.textContent,
}));
const translatedLabels = [...document.querySelectorAll('[data-aria-hi][data-aria-gu]')].map((element) => ({
  element,
  en: element.getAttribute('aria-label'),
}));

function setLanguage(locale) {
  document.documentElement.lang = locale;
  language.value = locale;
  for (const { element, en } of translatedText) {
    element.textContent = locale === 'en' ? en : element.dataset[locale];
  }
  for (const { element, en } of translatedLabels) {
    const translation = locale === 'hi' ? element.dataset.ariaHi : element.dataset.ariaGu;
    element.setAttribute('aria-label', locale === 'en' ? en : translation);
  }
}

let preferredLanguage;
try { preferredLanguage = localStorage.getItem('landwirt-language'); } catch {}
if (preferredLanguage === 'hi' || preferredLanguage === 'gu') setLanguage(preferredLanguage);

language.addEventListener('change', () => {
  setLanguage(language.value);
  try { localStorage.setItem('landwirt-language', language.value); } catch {}
});

const nav = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const productMenu = document.querySelector('.product-menu');

function setMobileMenu(open) {
  nav.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.querySelector('.icon').textContent = open ? 'close' : 'menu';
}

menuToggle.addEventListener('click', () => {
  setMobileMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('click', (event) => {
  if (productMenu.open && !productMenu.contains(event.target)) productMenu.open = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (productMenu.open) {
    productMenu.open = false;
    productMenu.querySelector('summary').focus();
  } else if (nav.classList.contains('is-open')) {
    setMobileMenu(false);
    menuToggle.focus();
  }
});

const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const slides = [...carousel.querySelectorAll('[data-slide]')];
  const dots = [...carousel.querySelectorAll('[data-slide-to]')];
  let current = 0;

  function showSlide(index) {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;
    slides[current].hidden = true;
    slides[current].classList.remove('is-entering');
    dots[current].setAttribute('aria-pressed', 'false');
    slides[next].classList.add('is-entering');
    slides[next].hidden = false;
    dots[next].setAttribute('aria-pressed', 'true');
    current = next;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rotation;

  function stopRotation() {
    window.clearInterval(rotation);
    rotation = undefined;
  }

  function startRotation() {
    stopRotation();
    if (reducedMotion.matches || document.hidden || carousel.matches(':hover') || carousel.contains(document.activeElement)) return;
    rotation = window.setInterval(() => showSlide(current + 1), 5000);
  }

  carousel.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-slide-to')) showSlide(Number(button.dataset.slideTo));
    if (button.hasAttribute('data-slide-change')) showSlide(current + Number(button.dataset.slideChange));
    startRotation();
  });

  carousel.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showSlide(current + (event.key === 'ArrowLeft' ? -1 : 1));
    startRotation();
  });

  carousel.addEventListener('mouseenter', stopRotation);
  carousel.addEventListener('mouseleave', startRotation);
  carousel.addEventListener('focusin', stopRotation);
  carousel.addEventListener('focusout', startRotation);
  document.addEventListener('visibilitychange', startRotation);
  reducedMotion.addEventListener('change', startRotation);
  startRotation();
}

const storyPhotos = document.querySelectorAll('.section-about .story-image, .crop-overview-image');
if (storyPhotos.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.25 });
  for (const photo of storyPhotos) observer.observe(photo);
}

const inventory = document.querySelector('[data-inventory]');
if (inventory) {
  const input = inventory.querySelector('[data-search]');
  const categoryFilter = inventory.querySelector('[data-category-filter]');
  const browse = inventory.querySelector('[data-browse]');
  const results = inventory.querySelector('[data-results]');
  const noResults = inventory.querySelector('[data-no-results]');
  const status = inventory.querySelector('[data-search-status]');
  const normalize = (text) => text.normalize('NFKC').toLowerCase().replaceAll('.', '')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  const entries = [...inventory.querySelectorAll('[data-search-item]')].map((element) => ({
    element,
    searchable: normalize(element.dataset.searchItem),
  }));
  const statusText = {
    en: (count) => `${count} ${count === 1 ? 'product found' : 'products found'}`,
    hi: (count) => `${count} उत्पाद मिले`,
    gu: (count) => `${count} ઉત્પાદનો મળ્યાં`,
  };

  function search() {
    const query = normalize(input.value);
    const family = categoryFilter.value;
    const active = Boolean(query || family);
    browse.hidden = active;
    results.hidden = !active;
    status.textContent = '';
    if (!active) return;

    const terms = query ? query.split(' ') : [];
    let count = 0;
    for (const { element, searchable } of entries) {
      const match = (!family || family === element.dataset.family) && terms.every((term) => searchable.includes(term));
      element.hidden = !match;
      if (match) count += 1;
    }
    noResults.hidden = count > 0;
    status.textContent = statusText[document.documentElement.lang](count);
  }

  input.addEventListener('input', search);
  categoryFilter.addEventListener('change', search);
  language.addEventListener('change', search);
  window.addEventListener('pageshow', search);
}

const form = document.querySelector('#enquiry-form');
if (form) {
  const message = form.elements.message;
  const params = new URLSearchParams(window.location.search);
  const product = params.get('product')?.trim().slice(0, 100);
  const crop = params.get('crop')?.trim().slice(0, 100);
  const context = [product && `Product: ${product}`, crop && `Crop: ${crop}`].filter(Boolean);
  if (context.length && !message.value) message.value = context.join('\n') + '\n\n';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const subject = product ? `${form.dataset.subject} - ${product.replace(/[\r\n]+/g, ' ')}` : form.dataset.subject;
    const body = [
      subject,
      '',
      `Name: ${fields.get('name')}`,
      `Phone: ${fields.get('phone')}`,
      `Email: ${fields.get('email')}`,
      '',
      fields.get('message'),
    ].join('\n');
    const whatsapp = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(body)}`;
    form.querySelector('[role="status"]').hidden = false;
    window.location.href = whatsapp;
  });
}
