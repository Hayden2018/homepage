"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-spy hook driving both the desktop sticky rail pill and mobile menu sheet.
 * Combines IntersectionObserver with a bottom-of-page fallback so the final section
 * ("contact") activates cleanly even on tall viewports.
 */
export function useActiveSection(sectionIds: string[], defaultId = sectionIds[0] ?? "about") {
  const [activeId, setActiveId] = useState<string>(defaultId);
  const manualLockUntil = useRef<number>(0);

  const selectSection = (id: string) => {
    setActiveId(id);
    manualLockUntil.current = Date.now() + 750;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const computeActive = () => {
      if (Date.now() < manualLockUntil.current) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Near the very top -> first section
      if (scrollY < 80) {
        setActiveId(sectionIds[0]);
        return;
      }

      // Near the very bottom -> last section (Contact)
      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Trigger line ~28% down the viewport
      const triggerY = scrollY + viewportHeight * 0.28;
      let current = sectionIds[0];

      for (const el of elements) {
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= triggerY) {
          current = el.id;
        }
      }

      setActiveId(current);
    };

    const observer = new IntersectionObserver(
      () => {
        computeActive();
      },
      {
        rootMargin: "-15% 0px -55% 0px",
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeActive);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    computeActive();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return { activeId, selectSection };
}
