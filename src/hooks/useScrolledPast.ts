"use client";

import { useEffect, useState } from "react";

/**
 * Returns `true` once the element with `elementId` has scrolled completely above
 * `offsetPx` from the top of the viewport.
 */
export function useScrolledPast(elementId: string, offsetPx = 0): boolean {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const target = document.getElementById(elementId);
    if (!target) return;

    const check = () => {
      const rect = target.getBoundingClientRect();
      setPassed(rect.bottom <= offsetPx);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setPassed(!entry.isIntersecting && entry.boundingClientRect.bottom <= offsetPx);
      },
      {
        rootMargin: `-${offsetPx}px 0px 0px 0px`,
        threshold: 0,
      }
    );

    observer.observe(target);
    window.addEventListener("scroll", check, { passive: true });
    check();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", check);
    };
  }, [elementId, offsetPx]);

  return passed;
}
