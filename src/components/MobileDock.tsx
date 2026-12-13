"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Camera,
  Check,
  Copy,
  FolderKanban,
  Mail,
  MapPin,
  Menu,
  User,
  X,
} from "lucide-react";
import { NAV_SECTIONS, PROFILE } from "@/data/profile";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import { copyToClipboard } from "@/lib/clipboard";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ThemeToggle } from "./ThemeToggle";

interface MobileDockProps {
  activeId: string;
  onSelect: (id: string) => void;
}

const HEADER_HEIGHT = 56;

export function MobileDock({ activeId, onSelect }: MobileDockProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const showHeaderAvatar = useScrolledPast("hero-portrait", HEADER_HEIGHT);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sheetOpen]);

  const handleNavigate = (id: string) => {
    setSheetOpen(false);
    onSelect(id);
  };

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PROFILE.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } else {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const dockHighlight =
    activeId === "about" || activeId === "experience"
      ? "about"
      : activeId === "projects" || activeId === "skills"
      ? "projects"
      : activeId === "beyond-code"
      ? "hobby"
      : "contact";

  const spring = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 380, damping: 32 };

  return (
    <>
      {/* Sticky Mobile Top Brand Strip (direct child of min-h-screen container so sticky works full-page) */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/90 backdrop-blur-md md:hidden">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-6">
          <button
            type="button"
            onClick={() => handleNavigate("about")}
            className="flex items-center text-left focus:outline-none"
          >
            <AnimatePresence initial={false}>
              {showHeaderAvatar && (
                <motion.div
                  key="header-mini-avatar"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0, width: 32, marginRight: 10 }
                      : { opacity: 0, scale: 0.72, width: 0, marginRight: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1, width: 32, marginRight: 10 }
                      : { opacity: 1, scale: 1, width: 32, marginRight: 10 }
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
                  className="h-8 shrink-0 overflow-hidden rounded-md bg-[#171717] shadow-xs ring-1 ring-hairline"
                >
                  <picture>
                    <source srcSet={PROFILE.portraitWebp} type="image/webp" />
                    <img
                      src={PROFILE.portraitJpg}
                      alt=""
                      width={64}
                      height={64}
                      className="h-8 w-8 object-cover"
                    />
                  </picture>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <p className="font-display text-sm font-bold leading-none text-ink">
                {PROFILE.name}
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[11px] leading-none text-ink-muted">
                <MapPin className="h-3 w-3 text-accent" />
                {PROFILE.location}
              </p>
            </div>
          </button>

          <ThemeToggle compact />
        </div>
      </header>

      {/* Dimmed Backdrop + Spring Floating Menu Sheet */}
      <div className="md:hidden">
        <AnimatePresence>
          {sheetOpen && (
            <>
              <motion.button
                type="button"
                aria-label="Close navigation menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
                onClick={() => setSheetOpen(false)}
                className="fixed inset-0 z-40 bg-[#001F3F]/35 backdrop-blur-xs"
              />

              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Page sections"
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.96 }
                }
                animate={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
                }
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }
                }
                transition={spring}
                style={{
                  bottom: "calc(max(0.75rem, env(safe-area-inset-bottom)) + 72px)",
                }}
                className="fixed inset-x-4 z-50 mx-auto max-w-sm rounded-xl border border-hairline bg-surface/95 p-4 shadow-2xl backdrop-blur-xl"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    Jump to section
                  </span>
                  <button
                    type="button"
                    onClick={() => setSheetOpen(false)}
                    aria-label="Close menu"
                    className="flex h-7 w-7 items-center justify-center rounded-md text-ink-muted hover:bg-subtle hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Signature Legacy Vertical Rail Slider inside Floating Sheet */}
                <div className="relative pl-5">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2.5 left-1.5 top-2.5 w-0.5 rounded-full bg-hairline"
                  />
                  <ul className="space-y-1">
                    {NAV_SECTIONS.map((section) => {
                      const isActive = activeId === section.id;
                      return (
                        <li key={section.id} className="relative">
                          {isActive && (
                            <motion.span
                              layoutId="mobile-sheet-pill"
                              transition={spring}
                              aria-hidden="true"
                              className="absolute -left-4 top-1/2 h-6 w-1.5 -translate-y-1/2 rounded-sm bg-[#004B87] shadow-xs dark:bg-[#6A9BD1]"
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => handleNavigate(section.id)}
                            aria-current={isActive ? "location" : undefined}
                            className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                              isActive
                                ? "bg-canvas font-semibold text-ink dark:bg-subtle"
                                : "font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
                            }`}
                          >
                            <span
                              className={`font-mono text-[11px] ${
                                isActive ? "text-accent" : "text-ink-muted"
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
                </div>

                {/* Quick Links Footer inside Sheet */}
                <div className="mt-4 flex items-center gap-2 border-t border-hairline pt-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#001F3F] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004B87] dark:bg-[#6A9BD1] dark:text-[#001F3F]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? "Email copied" : "Copy Email"}</span>
                  </button>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary hover:text-accent"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary hover:text-accent"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Thumb-First Frosted Floating Bottom Dock (5 balanced tabs) */}
        <nav
          aria-label="Mobile quick navigation"
          style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          className="fixed inset-x-4 z-50 mx-auto max-w-md rounded-xl border border-hairline bg-surface/92 px-1.5 py-1.5 shadow-lg backdrop-blur-xl"
        >
          <div className="grid grid-cols-5 items-center gap-0.5">
            <DockItem
              icon={<User className="h-4 w-4" />}
              label="About"
              active={!sheetOpen && dockHighlight === "about"}
              onClick={() => handleNavigate("about")}
              spring={spring}
            />
            <DockItem
              icon={<FolderKanban className="h-4 w-4" />}
              label="Projects"
              active={!sheetOpen && dockHighlight === "projects"}
              onClick={() => handleNavigate("projects")}
              spring={spring}
            />
            <button
              type="button"
              onClick={() => setSheetOpen((prev) => !prev)}
              aria-expanded={sheetOpen}
              aria-label={sheetOpen ? "Close section menu" : "Open section menu"}
              className={`relative flex flex-col items-center justify-center rounded-lg py-1.5 transition-colors ${
                sheetOpen ? "text-accent" : "text-ink hover:text-accent"
              }`}
            >
              {sheetOpen ? (
                <X className="h-4 w-4" strokeWidth={2.4} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2.4} />
              )}
              <span className="mt-0.5 text-[10px] font-bold tracking-tight">
                {sheetOpen ? "Close" : "Menu"}
              </span>
              {sheetOpen && (
                <motion.span
                  layoutId="mobile-dock-indicator"
                  transition={spring}
                  aria-hidden="true"
                  className="absolute bottom-0.5 h-0.5 w-7 rounded-sm bg-[#004B87] dark:bg-[#6A9BD1]"
                />
              )}
            </button>
            <DockItem
              icon={<Camera className="h-4 w-4" />}
              label="Hobby"
              active={!sheetOpen && dockHighlight === "hobby"}
              onClick={() => handleNavigate("beyond-code")}
              spring={spring}
            />
            <DockItem
              icon={<Mail className="h-4 w-4" />}
              label="Contact"
              active={!sheetOpen && dockHighlight === "contact"}
              onClick={() => handleNavigate("contact")}
              spring={spring}
            />
          </div>
        </nav>
      </div>
    </>
  );
}

interface DockItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  spring: { duration: number } | { type: "spring"; stiffness: number; damping: number };
}

function DockItem({ icon, label, active, onClick, spring }: DockItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center rounded-lg py-1.5 transition-colors ${
        active ? "text-accent" : "text-ink-secondary hover:text-ink"
      }`}
    >
      {icon}
      <span className={`mt-0.5 text-[10px] ${active ? "font-semibold" : "font-medium"}`}>
        {label}
      </span>
      {active && (
        <motion.span
          layoutId="mobile-dock-indicator"
          transition={spring}
          aria-hidden="true"
          className="absolute bottom-0.5 h-0.5 w-7 rounded-sm bg-[#004B87] dark:bg-[#6A9BD1]"
        />
      )}
    </button>
  );
}
