import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router keeps the old scroll position when you change pages,
// so jump back to the top every time the address changes
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
