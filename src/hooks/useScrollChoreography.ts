import { useEffect } from 'react';

/**
 * Manages the top scroll progress bar fallback and one-shot staggered
 * scroll reveal choreography for `.reveal-on-scroll` elements.
 */
export function useScrollChoreography() {
  useEffect(() => {
    const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (!motionAllowed) return;

    const cleanups: Array<() => void> = [];
    const root = document.documentElement;

    const bar = document.getElementById('scroll-progress');
    if (bar && !CSS.supports('animation-timeline', 'scroll()')) {
      let ticking = false;
      const updateBar = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = `scaleX(${progress.toFixed(4)})`;
        ticking = false;
      };
      const onBarScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateBar);
        }
      };
      window.addEventListener('scroll', onBarScroll, { passive: true });
      updateBar();
      cleanups.push(() => window.removeEventListener('scroll', onBarScroll));
    }

    root.classList.add('js-scroll-reveal');
    const els = Array.from(document.querySelectorAll('.reveal-on-scroll'));

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -6% 0px' },
    );

    const sweepVisible = () => {
      const triggerY = window.innerHeight * 0.94;
      for (const el of els) {
        if (el.classList.contains('is-visible')) continue;
        if (el.getBoundingClientRect().top < triggerY) {
          el.classList.add('is-visible');
          obs.unobserve(el);
        }
      }
    };

    els.forEach((el) => obs.observe(el));
    sweepVisible();

    let rafPending = false;
    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          sweepVisible();
          rafPending = false;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', onScroll);
    window.addEventListener('resize', onScroll, { passive: true });

    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onScroll);
      window.removeEventListener('resize', onScroll);
      obs.disconnect();
      root.classList.remove('js-scroll-reveal');
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);
}
