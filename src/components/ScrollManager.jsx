import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to a #section when the URL has one, otherwise to the top of the page.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default ScrollManager;
