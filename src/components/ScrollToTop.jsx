import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// React Router keeps the scroll position when navigating. Without this, a click on a
// footer link would open the new page scrolled all the way to the bottom.
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
