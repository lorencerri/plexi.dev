import { useEffect } from "react";

export function useScrollParallax() {
  useEffect(() => {
    const root = document.documentElement;
    let ticking = false;

    const apply = () => {
      root.style.setProperty("--scroll-y", String(window.scrollY));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(apply);
        ticking = true;
      }
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}
