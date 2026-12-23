(function () {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const homepageHero = document.querySelector('.editorial-hero');
  if (window.gsap) {
    if (homepageHero) {
      const timeline = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.from('.editorial-hero-media', { opacity: 0, scale: 1.045, duration: 1.2 })
        .from('.hero-edition', { opacity: 0, y: 14, duration: .45 }, '-=.72')
        .from('.editorial-hero h1 > span', { opacity: 0, y: 48, duration: .75, stagger: .11 }, '-=.48')
        .from('.editorial-hero-description, .editorial-hero-actions', { opacity: 0, y: 18, duration: .5, stagger: .1 }, '-=.38')
        .from('.hero-layered-photo', { opacity: 0, x: 30, duration: .65 }, '-=.55')
        .from('.hero-branch-rail > *', { opacity: 0, y: 10, duration: .35, stagger: .05 }, '-=.35');
    }
  }
  if (window.AOS) window.AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 45, disable: reduced });
}());
