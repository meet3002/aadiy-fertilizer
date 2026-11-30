document.documentElement.classList.add('has-js');

const language = document.querySelector('#language');
const languagePicker = language.closest('.language');
const languageTrigger = languagePicker.querySelector('.language-trigger');
const languageCurrent = languagePicker.querySelector('.language-current');
const languageOptions = languagePicker.querySelector('.language-options');
const languageButtons = Array.from(language.options, (option) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.value = option.value;
  button.lang = option.lang;
  button.textContent = option.textContent;
  languageOptions.append(button);
  return button;
});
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
  languageCurrent.textContent = language.selectedOptions[0].textContent;
  languageCurrent.lang = locale;
  for (const button of languageButtons) button.setAttribute('aria-pressed', String(button.value === locale));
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
setLanguage(preferredLanguage === 'hi' || preferredLanguage === 'gu' ? preferredLanguage : 'en');
languagePicker.hidden = false;

language.addEventListener('change', () => {
  setLanguage(language.value);
  try { localStorage.setItem('landwirt-language', language.value); } catch {}
});

function setLanguageMenu(open) {
  languageOptions.hidden = !open;
  languageTrigger.setAttribute('aria-expanded', String(open));
}

languageTrigger.addEventListener('click', (event) => {
  if (event.pointerType !== 'mouse' || languageOptions.hidden) setLanguageMenu(languageOptions.hidden);
});
languageOptions.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  language.value = button.value;
  language.dispatchEvent(new Event('change'));
  setLanguageMenu(false);
  languageTrigger.focus();
});
languagePicker.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || languageOptions.hidden) return;
  event.stopPropagation();
  setLanguageMenu(false);
  languageTrigger.focus();
});
languagePicker.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !languagePicker.contains(event.relatedTarget)) setLanguageMenu(false);
});
document.addEventListener('click', (event) => {
  if (!languagePicker.contains(event.target)) setLanguageMenu(false);
});

const nav = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const productMenu = document.querySelector('.product-menu');

function openOnHover(element, setOpen) {
  element.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') setOpen(true);
  });
  element.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && !element.querySelector(':focus-visible')) setOpen(false);
  });
}

openOnHover(languagePicker, setLanguageMenu);
openOnHover(productMenu, (open) => { productMenu.open = open; });
productMenu.querySelector('summary').addEventListener('click', (event) => {
  if (event.pointerType === 'mouse' && productMenu.open) event.preventDefault();
});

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
  const videos = slides.map((slide) => slide.querySelector('[data-hero-video]'));
  const motionButton = carousel.querySelector('[data-video-toggle]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playbackChoice;
  let inView = true;
  let rotation;

  const allowsMotion = () => playbackChoice ?? (!reducedMotion.matches && !navigator.connection?.saveData);

  function syncVideo() {
    const video = videos[current];
    if (!video) return;
    if (!allowsMotion() || document.hidden || !inView) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) {
      video.src = video.canPlayType('video/mp4; codecs="avc1.4D401F"') ? video.dataset.heroVideo : video.dataset.heroWebm;
    }
    video.play().catch(() => {});
  }

  for (const video of videos.filter(Boolean)) {
    video.addEventListener('playing', () => video.classList.add('has-frame'));
    video.addEventListener('error', () => {
      video.classList.remove('has-frame');
      if (video.getAttribute('src') === video.dataset.heroVideo && video.canPlayType('video/webm; codecs="vp9"')) {
        video.src = video.dataset.heroWebm;
        if (video === videos[current]) syncVideo();
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const playbackObserver = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.12;
      syncVideo();
      startRotation();
    }, { threshold: 0.12 });
    playbackObserver.observe(carousel);
  }

  function showSlide(index) {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;
    videos[current]?.pause();
    slides[current].classList.remove('is-current');
    dots[current].setAttribute('aria-pressed', 'false');
    slides[next].classList.add('is-current');
    dots[next].setAttribute('aria-pressed', 'true');
    current = next;
    syncVideo();
  }

  function stopRotation() {
    window.clearInterval(rotation);
    rotation = undefined;
    carousel.classList.remove('is-rotating');
  }

  function startRotation() {
    stopRotation();
    if (!allowsMotion() || !inView || document.hidden || carousel.querySelector(':focus-visible')) return;
    carousel.classList.add('is-rotating');
    rotation = window.setInterval(() => showSlide(current + 1), 12000);
  }

  function syncMotion() {
    const enabled = allowsMotion();
    motionButton.querySelector('[data-video-play]').hidden = enabled;
    motionButton.querySelector('[data-video-pause]').hidden = !enabled;
    motionButton.hidden = false;
    syncVideo();
    startRotation();
  }

  carousel.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-video-toggle')) {
      playbackChoice = !allowsMotion();
      syncMotion();
      return;
    }
    if (button.hasAttribute('data-slide-to')) showSlide(Number(button.dataset.slideTo));
    startRotation();
  });

  carousel.addEventListener('keydown', (event) => {
    if (!event.target.closest('[data-slide-to]')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showSlide(current + (event.key === 'ArrowLeft' ? -1 : 1));
    dots[current].focus();
    startRotation();
  });

  carousel.addEventListener('focusin', (event) => {
    if (event.target.matches(':focus-visible')) stopRotation();
  });
  carousel.addEventListener('focusout', () => window.requestAnimationFrame(startRotation));
  document.addEventListener('visibilitychange', syncMotion);
  reducedMotion.addEventListener('change', syncMotion);
  syncMotion();
}

const revealItems = document.querySelectorAll('[data-reveal], .section-about .story-image, .crop-overview-image');
if (revealItems.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.18 });
  for (const item of revealItems) observer.observe(item);
}

const featureSteps = [...document.querySelectorAll('[data-feature-step]')];
if (featureSteps.length) {
  const featurePhotos = [...document.querySelectorAll('[data-feature-photo]')];
  let activeFeature = 0;
  let featureFrame;

  function updateFeature() {
    featureFrame = undefined;
    const midpoint = window.innerHeight * 0.48;
    const firstBelow = featureSteps.findIndex((step) => step.getBoundingClientRect().bottom >= midpoint);
    const index = firstBelow < 0 ? featureSteps.length - 1 : firstBelow;
    if (index === activeFeature) return;
    activeFeature = index;
    featureSteps.forEach((item, currentIndex) => item.classList.toggle('is-current', index === currentIndex));
    featurePhotos.forEach((item, currentIndex) => item.classList.toggle('is-current', index === currentIndex));
  }

  function scheduleFeatureUpdate() {
    if (featureFrame === undefined) featureFrame = window.requestAnimationFrame(updateFeature);
  }

  window.addEventListener('scroll', scheduleFeatureUpdate, { passive: true });
  window.addEventListener('resize', scheduleFeatureUpdate);
  updateFeature();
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

const productEnquiry = document.querySelector('[data-product-enquiry]');
if (productEnquiry) {
  const crop = new URLSearchParams(window.location.search).get('crop')?.trim().slice(0, 100);
  if (crop) {
    const contact = new URL(productEnquiry.href);
    contact.searchParams.set('crop', crop);
    contact.hash = 'enquiry-form';
    productEnquiry.href = contact.href;
  }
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
