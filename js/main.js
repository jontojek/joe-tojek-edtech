/* Joe Tojek, Ph.D. — Landing Page Interactions
   GSAP ScrollTrigger animations · Hermes Agent · 2026-07-12 */

document.documentElement.classList.add('js');

(function() {
  'use strict';

  // Guard: GSAP load failure
  if (typeof gsap === 'undefined') {
    console.warn('GSAP not loaded — revealing all content');
    document.querySelectorAll('[data-reveal]').forEach(function(el) { el.style.opacity = 1; });
    document.querySelectorAll('[data-reveal-clip]').forEach(function(el) { el.style.clipPath = 'inset(0 0 0 0)'; });
    var hscroll = document.querySelector('.h-scroll');
    var htrack = document.querySelector('.h-track');
    if (hscroll) { hscroll.style.height = 'auto'; hscroll.style.overflow = 'visible'; }
    if (htrack) { htrack.style.flexDirection = 'column'; htrack.style.transform = 'none'; }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Progress bar
  gsap.to('.progress-bar', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3
    }
  });

  // Reveal animations (global, not desktop-only)
  document.querySelectorAll('[data-reveal]').forEach(function(el) {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Clip-path reveals
  document.querySelectorAll('[data-reveal-clip]').forEach(function(el) {
    gsap.fromTo(el,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0 0)',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Stat counters
  document.querySelectorAll('.stat-number').forEach(function(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    if (!isNaN(target)) {
      gsap.fromTo(el,
        { innerText: 0 },
        {
          innerText: target,
          duration: 2,
          ease: 'power2.out',
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: el.closest('.stats-section'),
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }
  });

  // Desktop-only effects
  var mmDesktop = gsap.matchMedia();
  mmDesktop.add('(min-width: 769px)', function() {

    // Hero parallax
    gsap.to('.hero-bg', {
      yPercent: 15,
      scale: 1.1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });

    // Horizontal pinned career timeline
    var hTrack = document.querySelector('.h-track');
    var hPanels = document.querySelectorAll('.h-panel');
    if (hTrack && hPanels.length > 0) {
      var totalWidth = 0;
      hPanels.forEach(function(p) { totalWidth += p.offsetWidth; });
      var gapWidth = 3 * 16; // 3rem
      var totalScroll = totalWidth + gapWidth * (hPanels.length - 1) - hTrack.closest('.h-scroll').offsetWidth;

      if (totalScroll > 0) {
        gsap.to(hTrack, {
          x: function() { return -(totalScroll + 80); },
          ease: 'none',
          scrollTrigger: {
            trigger: '.h-scroll-section',
            start: 'top top',
            end: function() { return '+=' + (totalScroll + 400); },
            pin: '.h-scroll',
            scrub: 1,
            invalidateOnRefresh: true
          }
        });
      }
    }

  }); // END matchMedia desktop-only

  console.log('Joe Tojek landing page — animations loaded ✓');
})();
