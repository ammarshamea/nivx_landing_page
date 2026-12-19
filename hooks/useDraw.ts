"use client";

import { useEffect, useRef } from "react";

/**
 * Marks a block so its ledger rules (.rule) draw themselves the first time it
 * scrolls into view. Without JavaScript the rules are simply visible.
 */
export function useDraw<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.classList.add("will-draw");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      el.classList.remove("will-draw", "in-view");
    };
  }, []);

  return ref;
}
