"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface LenisContextValue {
  scrollToTarget: (target: string | number | HTMLElement, offset?: number) => void;
}

const LenisContext = createContext<LenisContextValue>({
  scrollToTarget: () => {},
});

export function useLenisNavigation() {
  return useContext(LenisContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  const scrollToTarget = useCallback(
    (target: string | number | HTMLElement, offset = -84) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          duration: 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
        return;
      }

      if (typeof target === "string") {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: "smooth" });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Intercept same-page anchor links for smooth Lenis section transitions
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const isPureHash = href.startsWith("#") && href.length > 1;
      const isRootHash =
        href.startsWith("/#") && window.location.pathname === "/";

      if (!isPureHash && !isRootHash) return;

      const hash = isPureHash ? href : href.slice(1);
      const destination = document.querySelector(hash);
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination as HTMLElement, {
        offset: -84,
        duration: 1.2,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis.off("scroll", handleScroll);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Smoothly reset or scroll to hash when navigating between screens
  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = window.location.hash;

    if (hash) {
      const target = document.querySelector(hash) as HTMLElement | null;
      if (target) {
        requestAnimationFrame(() => {
          if (lenis) {
            lenis.scrollTo(target, {
              offset: -84,
              duration: 1.15,
              easing: (t) => 1 - Math.pow(1 - t, 4),
            });
          } else {
            target.scrollIntoView({ behavior: "smooth" });
          }
        });
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return (
    <LenisContext.Provider value={{ scrollToTarget }}>
      <div key={pathname} className="sf-screen-transition">
        {children}
      </div>
    </LenisContext.Provider>
  );
}
