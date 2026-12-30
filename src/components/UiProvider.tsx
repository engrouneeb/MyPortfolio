"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type TransitionPhase = "idle" | "in" | "hold" | "out";

type UiContextValue = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  isMobile: boolean;
  navigate: (href: string) => void;
  phase: TransitionPhase;
  order: number[];
};

const UiContext = createContext<UiContextValue | null>(null);

const TILES = 25;

function shuffledOrder(): number[] {
  const arr = Array.from({ length: TILES }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function UiProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(true);
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [order, setOrder] = useState<number[]>(() => Array.from({ length: TILES }, (_, i) => i));
  const pendingHref = useRef<string | null>(null);
  const lastPath = useRef(pathname);

  // Responsive: side menu is open on desktop, closed on small screens.
  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 1011;
      setIsMobile(mobile);
      setMenuOpen(!mobile);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const normalized = href.endsWith("/") || href.includes("#") ? href : `${href}/`;
      if (normalized === pathname || phase !== "idle") {
        if (normalized === pathname) window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      pendingHref.current = normalized;
      setOrder(shuffledOrder());
      setPhase("in");
      // tiles take ~25 * 30ms + 200ms to fill, then switch route
      window.setTimeout(() => {
        setPhase("hold");
        router.push(normalized);
      }, 950);
    },
    [pathname, phase, router]
  );

  // When the new page has rendered, reveal it.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    window.scrollTo({ top: 0 });
    const t1 = window.setTimeout(() => setPhase("out"), 450);
    const t2 = window.setTimeout(() => setPhase("idle"), 1400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  const value = useMemo<UiContextValue>(
    () => ({
      menuOpen,
      setMenuOpen,
      toggleMenu: () => setMenuOpen((o) => !o),
      isMobile,
      navigate,
      phase,
      order,
    }),
    [menuOpen, isMobile, navigate, phase, order]
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiContextValue {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error("useUi must be used inside UiProvider");
  return ctx;
}
