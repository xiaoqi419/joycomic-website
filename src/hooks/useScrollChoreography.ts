import { useEffect } from 'react';

/**
 * Provides JS fallbacks for `#scroll-progress` and `.reveal-on-scroll`
 * only when CSS `animation-timeline: scroll()` / `view()` are unsupported.
 */
export function useScrollChoreography() {
  useEffect(() => {
    const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (!motionAllowed) return;

    const cleanups: Array<() => void> = [];

    const bar = document.getElementById('scroll-progress');
    if (bar && !CSS.supports('animation-timeline', 'scroll()')) {
      let ticking = false;
      const updateBar = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = `scaleX(${progress.toFixed(4)})`;
        ticking = false;
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateBar);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      updateBar();
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    }

    if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
      const els = Array.from(document.querySelectorAll('.reveal-on-scroll'));
      els.forEach((el) => el.classList.add('reveal-fallback'));

      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 },
      );

      els.forEach((el) => obs.observe(el));
      cleanups.push(() => obs.disconnect());
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);
}
