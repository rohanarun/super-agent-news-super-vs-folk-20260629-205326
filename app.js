/* ==========================
   Super Landing — Motion
   Guarded GSAP + ScrollTrigger
   ========================== */

(function () {
  if (typeof window === 'undefined') return;

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.config({ ignoreMobileResize: true });

  function initAnimations() {
    gsap.utils.toArray('.chapter').forEach(function (section) {
      gsap.fromTo(
        section,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          }
        }
      );
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(initAnimations);
  } else {
    window.addEventListener('load', initAnimations);
  }
})();