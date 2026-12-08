import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Scrolls to the #hash target, or to the top when a link is followed.
 * Filter changes (replace) keep their place, and Back/Forward is left to the browser.
 */
export function ScrollManager() {
  const { key, hash } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else if (type === 'PUSH') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key, hash, type]);
  return null;
}
