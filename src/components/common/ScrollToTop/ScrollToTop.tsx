import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Starts each new page at the top. Back/forward and #hash links keep their own position. */
export default function ScrollToTop() {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== 'POP' && !hash) {
      window.scrollTo(0, 0);
    }
  }, [key, hash, navigationType]);

  return null;
}
