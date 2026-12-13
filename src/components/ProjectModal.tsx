"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Lock,
  Monitor,
  Smartphone,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import type { ProjectItem, ProjectLink, ProjectScreenshot } from "@/data/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const spring = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 380, damping: 32 };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close project details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#001F3F]/50 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={spring}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-xl border border-hairline bg-surface shadow-[0_24px_70px_rgba(0,31,63,0.24)] sm:rounded-xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline bg-canvas px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.metricBadge && (
                    <span className="inline-flex items-center gap-1 rounded border border-[#004B87]/25 bg-[#004B87]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#004B87] dark:border-[#6A9BD1]/35 dark:bg-[#6A9BD1]/15 dark:text-[#8EB7E3]">
                      <Sparkles className="h-3 w-3" />
                      {project.metricBadge}
                    </span>
                  )}
                  {project.statusBadge && (
                    <span className="inline-flex items-center gap-1 rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
                      {project.statusBadge}
                    </span>
                  )}
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="font-mono text-[11px] text-ink-muted"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-ink"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="space-y-6 overflow-y-auto px-6 py-6">
              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  {project.summary}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink-secondary">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* YouTube Video Demo */}
              {project.youtubeEmbedUrl && (
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Video Demo
                  </h4>
                  <div className="mt-2.5 aspect-video overflow-hidden rounded-lg border border-hairline bg-[#001F3F] shadow-xs">
                    <iframe
                      src={project.youtubeEmbedUrl}
                      title={`${project.title} demo video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                </div>
              )}

              {/* Screenshot Slots / Previews */}
              {project.screenshots && project.screenshots.length > 0 && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      Interface Previews
                    </h4>
                    {project.screenshots.some((s) => !s.src) && (
                      <span className="font-mono text-[11px] text-ink-muted">
                        Configured in src/data/projects.ts
                      </span>
                    )}
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-4">
                    {project.screenshots.map((shot) => (
                      <ScreenshotFrame
                        key={shot.id}
                        shot={shot}
                        fullWidth
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Tech Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas px-6 py-4">
              {project.links.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {project.links.map((link) => (
                    <ProjectLinkButton key={link.href} link={link} />
                  ))}
                </div>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                  <Lock className="h-3.5 w-3.5 text-accent" />
                  Private repository · Architecture walkthrough available on request
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-hairline bg-surface px-3.5 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ScreenshotFrame({
  shot,
  fullWidth,
}: {
  shot: ProjectScreenshot;
  fullWidth: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-hairline bg-canvas ${
        fullWidth ? "sm:col-span-2" : ""
      }`}
    >
      {/* Device Chrome Bar */}
      <div className="flex items-center justify-between border-b border-hairline bg-surface px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-hairline" />
          <span className="h-2 w-2 rounded-full bg-hairline" />
          <span className="h-2 w-2 rounded-full bg-hairline" />
        </div>
        <span className="flex items-center gap-1 font-mono text-[10px] text-ink-muted">
          {shot.frame === "mobile" ? (
            <Smartphone className="h-3 w-3" />
          ) : shot.frame === "desktop" ? (
            <Monitor className="h-3 w-3" />
          ) : (
            <Globe className="h-3 w-3" />
          )}
          {shot.label}
        </span>
      </div>

      {/* Image or Clean Placeholder */}
      {shot.src ? (
        <div className="w-full bg-white">
          <img
            src={shot.src}
            alt={shot.label}
            className="block h-auto w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] flex-col items-center justify-center bg-canvas px-5 py-6 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-surface text-accent shadow-xs">
            <ImageIcon className="h-5 w-5" />
          </div>
          <p className="mt-3 text-xs font-semibold text-ink">
            Screenshot placeholder
          </p>
          <p className="mt-1 max-w-[260px] text-[11px] leading-relaxed text-ink-muted">
            {shot.caption}
          </p>
          <code className="mt-2.5 rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-accent">
            {shot.suggestedPath}
          </code>
        </div>
      )}
    </div>
  );
}

function ProjectLinkButton({ link }: { link: ProjectLink }) {
  const Icon =
    link.kind === "github"
      ? GitHubIcon
      : link.kind === "store"
      ? Store
      : link.kind === "releases"
      ? Download
      : ExternalLink;

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-md bg-[#001F3F] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004B87] dark:bg-[#6A9BD1] dark:text-[#001F3F] dark:hover:bg-[#8EB7E3]"
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{link.label}</span>
    </a>
  );
}
