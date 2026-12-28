import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Goes to the #section in the URL, or to the top of a new page. Back and forward keep their place. */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollToTop;
