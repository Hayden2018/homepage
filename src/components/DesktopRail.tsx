"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { NAV_SECTIONS, PROFILE } from "@/data/profile";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ThemeToggle } from "./ThemeToggle";

interface DesktopRailProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export function DesktopRail({ activeId, onSelect }: DesktopRailProps) {
  const prefersReducedMotion = useReducedMotion();
  const showAvatar = useScrolledPast("hero-portrait", 0);

  return (
    <aside
      aria-label="Section navigation"
      className="hidden md:flex md:w-60 shrink-0 flex-col justify-between sticky top-0 self-start pt-10 pr-5"
    >
      <div>
        {/* Clean Typographic Identity Header + Scroll-Past Mini Portrait */}
        <button
          type="button"
          onClick={() => onSelect("about")}
          className="ml-1 group flex items-center text-left focus:outline-none"
        >
          <AnimatePresence initial={false}>
            {showAvatar && (
              <motion.div
                key="desktop-rail-avatar"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0, width: 36, marginRight: 10 }
                    : { opacity: 0, scale: 0.72, width: 0, marginRight: 0 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, width: 36, marginRight: 10 }
                    : { opacity: 1, scale: 1, width: 36, marginRight: 10 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, width: 0, marginRight: 0 }
                    : { opacity: 0, scale: 0.72, width: 0, marginRight: 0 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : { type: "spring", stiffness: 420, damping: 30 }
                }
                className="h-9 shrink-0 overflow-hidden rounded-md bg-[#171717] shadow-xs ring-1 ring-hairline"
              >
                <picture>
                  <source srcSet={PROFILE.portraitWebp} type="image/webp" />
                  <img
                    src={PROFILE.portraitJpg}
                    alt=""
                    width={72}
                    height={72}
                    className="h-9 w-9 object-cover"
                  />
                </picture>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <p className="font-display text-lg font-bold leading-tight tracking-tight text-ink transition-colors group-hover:text-accent">
              {PROFILE.name}
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] leading-none text-ink-muted">
              <MapPin className="h-3 w-3 text-accent" />
              {PROFILE.location}
            </p>
          </div>
        </button>

        {/* Vertical Scroll-Spy Rail (Upgraded Legacy Slider) */}
        <nav className="relative mt-8 pl-5">
          {/* Continuous Vertical Hairline Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[6px] top-3 w-0.5 rounded-full bg-hairline"
          />

          <ul className="space-y-1">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="desktop-rail-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      aria-hidden="true"
                      className="absolute -left-[16px] top-1/2 h-6 w-[6px] -translate-y-1/2 rounded-sm bg-[#004B87] shadow-[0_2px_8px_rgba(0,75,135,0.28)] dark:bg-[#6A9BD1]"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => onSelect(section.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`group flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                      isActive
                        ? "bg-surface font-semibold text-ink shadow-[0_1px_3px_rgba(0,31,63,0.06)] ring-1 ring-hairline"
                        : "font-medium text-ink-secondary hover:bg-subtle/70 hover:text-ink"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] transition-colors ${
                        isActive
                          ? "text-accent"
                          : "text-ink-muted group-hover:text-ink-secondary"
                      }`}
                    >
                      {section.index}
                    </span>
                    <span>{section.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom Utility Row — Anchored cleanly near bottom of viewport */}
      <div className="space-y-3 border-t border-hairline pt-5 mt-7">
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Hayden"
            title={PROFILE.email}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <div className="ml-auto">
            <ThemeToggle compact />
          </div>
        </div>
        <p className="font-mono text-[11px] text-ink-muted">hayden.life</p>
      </div>
    </aside>
  );
}
