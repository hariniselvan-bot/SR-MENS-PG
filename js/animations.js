(function () {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const homepageHero = document.querySelector('.editorial-hero');
  if (window.gsap) {
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    if (homepageHero) {
      const timeline = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.from('.editorial-hero-media', { opacity: 0, scale: 1.045, duration: 1.2 })
        .from('.hero-edition', { opacity: 0, y: 14, duration: .45 }, '-=.72')
        .from('.editorial-hero h1 > span', { opacity: 0, y: 48, duration: .75, stagger: .11 }, '-=.48')
        .from('.editorial-hero-description, .editorial-hero-actions', { opacity: 0, y: 18, duration: .5, stagger: .1 }, '-=.38')
        .from('.hero-layered-photo', { opacity: 0, x: 30, duration: .65 }, '-=.55')
        .from('.hero-branch-rail > *', { opacity: 0, y: 10, duration: .35, stagger: .05 }, '-=.35');
      if (window.ScrollTrigger) {
        window.gsap.to('.editorial-hero-media img', { yPercent: 7, scale: 1.035, ease: 'none', scrollTrigger: { trigger: homepageHero, start: 'top top', end: 'bottom top', scrub: .55 } });
        window.gsap.to('.hero-layered-photo', { y: -46, ease: 'none', scrollTrigger: { trigger: homepageHero, start: 'top top', end: 'bottom top', scrub: .65 } });
      }
    }
    if (window.ScrollTrigger) {
      document.querySelectorAll('.welcome-image-main img, .living-main-photo > img').forEach((image) => {
        window.gsap.fromTo(image, { yPercent: -3, scale: 1.045 }, { yPercent: 3, scale: 1.045, ease: 'none', scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: .7 } });
      });
      document.querySelectorAll('.page-hero .hero-media img').forEach((image) => {
        window.gsap.fromTo(image, { yPercent: -3, scale: 1.04 }, { yPercent: 4, scale: 1.04, ease: 'none', scrollTrigger: { trigger: image.closest('.page-hero'), start: 'top top', end: 'bottom top', scrub: .65 } });
      });
    }
  }
  if (window.AOS) window.AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 45, disable: reduced });
  if (window.Lenis) {
    const lenis = new window.Lenis({ duration: .7, smoothWheel: true, wheelMultiplier: 1.1 });
    if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
    if (window.gsap) {
      window.gsap.ticker.add((time) => lenis.raf(time * 1000)); window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    }
  }
}());
