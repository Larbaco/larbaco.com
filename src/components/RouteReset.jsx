import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// A new page starts at the top, and the mobile menu closes, also with the Back button.
export default function RouteReset({ onChange }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    onChange();
  }, [pathname, onChange]);

  return null;
}
