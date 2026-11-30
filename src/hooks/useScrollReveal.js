import { useEffect } from 'react';

const useScrollReveal = (isActive = true) => {
  useEffect(() => {
    if (!isActive) return;

    // Intersection Observer with kinetic staggered reveals for sections & static cards
    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const timeout = setTimeout(() => {
      // Observe sections and cards that don't have self-contained anime.js staggered observers
      const revealElements = document.querySelectorAll(
        '.section-wrapper, .ai-spectrum-card, .exp-card, .footer-dark-panel'
      );
      
      revealElements.forEach((el) => {
        el.classList.add('reveal-on-scroll');
        if (el.classList.contains('ai-spectrum-card') || el.classList.contains('exp-card')) {
          const siblingIndex = Array.from(el.parentNode.children).indexOf(el);
          el.style.transitionDelay = `${siblingIndex * 0.08}s`;
        }
        observer.observe(el);
      });
    }, 60);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, [isActive]);
};

export default useScrollReveal;
