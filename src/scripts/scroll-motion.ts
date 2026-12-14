// Animate visible content groups independently instead of hiding whole long sections.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const refinedPage = !!document.querySelector('.home-redesign, .contact-page, .industries-page, .industry-editorial, .services-page');
const candidates = [...document.querySelectorAll<HTMLElement>(
 '.reveal, [data-home-reveal], [data-profile-reveal], main section > .container-shell > *, main section.container-shell > *, main section > :not(.container-shell), main section article, .company-gallery, .direct-contact, .contact-map, footer > .container-shell, .contact-start > *, .contact-page .field, .contact-page .privacy-check, .contact-page .form-note, .contact-page #contact-form > .ed-button, .home-footer__row, .home-footer__summary, .home-footer__company'
)].filter(element => !element.matches('[data-hero-motion], [data-client-marquee], script, style, .video-section h2, .video-section__lead') &&
 !element.closest('[data-hero-part], [data-client-marquee], dialog, .contact-form-panel, .industry-wall, [data-service-carousel], [data-motion-static]') &&
 !element.querySelector('[data-hero-part]'));
// Prefer the more specific content block when candidates contain each other.
const targets = candidates.filter(element => !candidates.some(other => other !== element && element.contains(other)));
if (refinedPage) {
 targets.forEach(element => {
  const siblings = element.parentElement ? [...element.parentElement.children] : [];
  element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element) * 45, 135)}ms`);
 });
}
let observer: IntersectionObserver | undefined;
let generation = 0;
function setup() {
 const currentGeneration = ++generation;
 observer?.disconnect();
 targets.forEach(element => element.classList.remove('scroll-pending'));
 if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
 observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
   const element = entry.target as HTMLElement;
   // Reset only once fully offscreen; focused form controls always stay visible.
   if (element.contains(document.activeElement)) {
    element.classList.remove('scroll-pending');
    return;
   }
   if (refinedPage && !entry.isIntersecting) {
    element.style.setProperty('--reveal-offset', entry.boundingClientRect.bottom < 0 ? '-22px' : '22px');
   }
   entry.target.classList.toggle('scroll-pending', !entry.isIntersecting);
   if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
 }, { threshold: 0, rootMargin: refinedPage ? '0px' : '0px 0px -20px 0px' });
 targets.forEach(element => element.classList.add('scroll-target', 'scroll-pending'));
 // Give the starting state a frame so refresh also has a restrained entrance.
 requestAnimationFrame(() => requestAnimationFrame(() => {
  if (currentGeneration !== generation || reducedMotion.matches) return;
  targets.forEach(element => observer!.observe(element));
 }));
}
const counted = new WeakSet<HTMLElement>();
function countUp(element: HTMLElement) {
  if (counted.has(element)) return;
  const label = element.dataset.countUp || '';
  const number = Number(label);
  const value = element.querySelector('span');
  if (!value || !Number.isFinite(number)) return;
  counted.add(element);
  const start = performance.now();
  function frame(now: number) {
    const progress = reducedMotion.matches ? 1 : Math.min((now - start) / 1200, 1);
    value!.textContent = String(Math.round(number * (1 - Math.pow(1 - progress, 3))));
    if (progress < 1) requestAnimationFrame(frame);
    else value!.textContent = label;
  }
  requestAnimationFrame(frame);
}
if ('IntersectionObserver' in window) {
  const counters = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !reducedMotion.matches) {
        countUp(entry.target as HTMLElement);
        counters.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll<HTMLElement>('[data-count-up]').forEach(element => counters.observe(element));
}
setup();
reducedMotion.addEventListener('change', setup);
if (refinedPage) addEventListener('focusin', event => {
 if (!(event.target instanceof Element)) return;
 event.target.closest('.scroll-target')?.classList.remove('scroll-pending');
});
window.addEventListener('pageshow', event => { if (event.persisted) setup(); });
