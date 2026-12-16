// Enhanced IntersectionObserver-driven scroll reveals with animation types
// Supports: fade-up, slide-in-left, slide-in-right, scale-up, stagger, blur-in
// No-ops for users with `prefers-reduced-motion: reduce`.

export function wireReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll<HTMLElement>('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Sections already on screen stay put; the rest hide now and fade in as they're reached.
  targets.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-visible');
  });
  document.documentElement.classList.add('reveals-on');

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          const delay = parseFloat(el.style.getPropertyValue('--delay') || '0');
          const animationType = el.dataset.reveal || 'fade-up';
          
          // Set animation class based on type
          el.classList.add(`reveal-${animationType}`);
          
          setTimeout(() => {
            el.classList.add('is-visible');
            
            // Handle staggered children
            const stagger = parseFloat(el.dataset.stagger || '0');
            if (stagger > 0) {
              const children = el.querySelectorAll(':scope > *');
              children.forEach((child, i) => {
                (child as HTMLElement).style.transitionDelay = `${i * stagger}ms`;
                child.classList.add('is-visible');
              });
            }
          }, delay);
          
          io.unobserve(el);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );

  targets.forEach((el) => io.observe(el));
}
