import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Replicates the original hash-router scrolling:
 * a URL with a fragment (/courses#msc) scrolls to that element, otherwise the page starts at the top.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // wait a frame so the new page is in the DOM
      const id = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
