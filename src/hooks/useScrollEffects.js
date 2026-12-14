import { useEffect, useLayoutEffect } from 'react';

const STAGGER_MS = 90;
const MAX_STAGGER = 6;
const CLEANUP_MS = 900; // a little longer than the .rv transition

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Pick the reveal style for an element: photos zoom in, the two halves of a 2-column layout slide in from each side. */
function variantFor(el, index, siblings) {
  const onlyMedia = el.children.length === 1 && el.firstElementChild.tagName === 'IMG';
  if (el.tagName === 'IMG' || el.classList.contains('imgbox') || onlyMedia) return 'zoom';
  if (siblings === 2) return index === 0 ? 'left' : 'right';
  return 'up';
}

/**
 * Tag the content of every <section> in <main> for reveal-on-scroll: each block in the section's container,
 * or each item of a grid / column layout so cards appear one after another. Sections marked data-hero and
 * sections that already place their own .rv classes (the home page) are left alone.
 */
function tagContent(main, seen) {
  const found = [];
  const tag = (el, variant) => {
    if (seen.has(el)) return;
    seen.add(el);
    el.classList.add('rv');
    if (variant !== 'up') el.dataset.rv = variant;
    found.push(el);
  };

  main.querySelectorAll('section').forEach((section) => {
    if (section.hasAttribute('data-hero') || section.closest('[data-hero]')) return;
    // home sections author their own .rv; still pick those up for observing
    const authored = section.querySelectorAll('.rv');
    if (authored.length) {
      authored.forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          found.push(el);
        }
      });
      return;
    }
    const container = section.firstElementChild;
    if (!container) return;
    const blocks = container.children.length ? [...container.children] : [container];
    blocks.forEach((block) => {
      if (block.tagName === 'SECTION') return; // nested sections are handled on their own
      const cls = typeof block.className === 'string' ? block.className : '';
      const isLayout = /(^|\s)(grid|columns-\d|space-y-\d)/.test(cls) && block.children.length > 1;
      if (isLayout) {
        const items = [...block.children];
        items.forEach((item, i) => tag(item, variantFor(item, i, items.length)));
      } else {
        tag(block, variantFor(block, 0, 1));
      }
    });
  });
  return found;
}

/**
 * Scroll effects for every page: reveal-on-scroll with staggered cards, banner parallax, and the top progress bar.
 * Re-runs on route change (`key`) and picks up content that appears later (event filters, expanded panels).
 */
export function useScrollEffects(key) {
  // Layout effect so elements already in view are hidden before the first paint (no flash) and then animate in.
  useLayoutEffect(() => {
    const main = document.querySelector('main');
    if (!main) return undefined;
    const seen = new WeakSet();

    if (reducedMotion() || !('IntersectionObserver' in window)) {
      tagContent(main, seen).forEach((el) => el.classList.add('in'));
      return undefined;
    }

    const timers = new Set();
    const finish = (el) => {
      // Once revealed, strip the reveal styling so the element behaves exactly as authored (hover effects etc.)
      const t = setTimeout(
        () => {
          el.classList.remove('rv', 'in');
          el.removeAttribute('data-rv');
          el.style.transitionDelay = '';
          timers.delete(t);
        },
        CLEANUP_MS + parseFloat(el.style.transitionDelay || '0'),
      );
      timers.add(t);
    };

    const io = new IntersectionObserver(
      (entries) => {
        // Elements entering together are staggered in document order
        entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
          .forEach((el, i) => {
            el.style.transitionDelay = `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`;
            el.classList.add('in');
            io.unobserve(el);
            finish(el);
          });
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    );

    const scan = () => tagContent(main, seen).forEach((el) => io.observe(el));
    scan();

    let frame = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mo.observe(main, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [key]);

  // Banner parallax + progress bar, both driven by one rAF-throttled scroll listener
  useEffect(() => {
    const bar = document.querySelector('.scroll-progress');
    const motion = !reducedMotion();
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (motion) {
        document.querySelectorAll('[data-parallax]').forEach((el) => {
          el.style.translate = `0 ${Math.round(y * 0.35)}px`;
        });
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [key]);
}
