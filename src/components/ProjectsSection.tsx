"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Image as ImageIcon,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  const spring = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 380, damping: 32 };

  return (
    <section id="projects" className="pt-14 sm:pt-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="shrink-0">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent">
            02 / SELECTED PROJECTS
          </p>
          <h2 className="mt-1.5 whitespace-nowrap font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Built &amp; Shipped
          </h2>
        </div>

        {/* Category Filter Bar with Framer Motion layoutId Sliding Pill */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-hairline bg-surface p-1 shadow-[0_1px_4px_rgba(0,31,63,0.03)]"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 ${
                  isActive
                    ? "text-white dark:text-[#001F3F]"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    transition={spring}
                    className="absolute inset-0 rounded-md bg-[#001F3F] shadow-xs dark:bg-[#6A9BD1]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid */}
      <motion.div
        layout={!prefersReducedMotion}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => {
            const isFlagshipSpan =
              project.flagship &&
              (activeCategory === "All" || activeCategory === "Full-Stack & AI");

            return (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 12, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.98 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
                }
                className={isFlagshipSpan ? "md:col-span-2" : ""}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`group flex h-full w-full flex-col justify-between rounded-lg border border-hairline bg-surface p-5 text-left shadow-[0_2px_12px_rgba(0,31,63,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#004B87]/50 hover:shadow-[0_10px_26px_rgba(0,31,63,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-6 dark:hover:border-[#6A9BD1]/55 dark:hover:shadow-[0_10px_28px_rgba(0,0,0,0.35)] ${
                    isFlagshipSpan ? "lg:grid lg:grid-cols-12 lg:gap-6" : ""
                  }`}
                >
                  {/* Card Text Column */}
                  <div
                    className={`flex h-full flex-col justify-between ${
                      isFlagshipSpan ? "lg:col-span-7" : ""
                    }`}
                  >
                    <div>
                      {/* Top Badges Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.metricBadge && (
                            <span className="inline-flex items-center gap-1 rounded border border-[#004B87]/25 bg-[#004B87]/8 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#004B87] dark:border-[#6A9BD1]/35 dark:bg-[#6A9BD1]/15 dark:text-[#8EB7E3]">
                              <Sparkles className="h-3 w-3" />
                              {project.metricBadge}
                            </span>
                          )}
                          {project.statusBadge && (
                            <span className="inline-flex items-center gap-1 rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
                              {project.statusBadge}
                            </span>
                          )}
                          {project.youtubeEmbedUrl && (
                            <span className="inline-flex items-center gap-1 rounded border border-[#6A9BD1]/40 bg-[#F0F4F8] px-2 py-0.5 font-mono text-[11px] font-medium text-[#002D55] dark:border-[#6A9BD1]/30 dark:bg-[#002D55] dark:text-[#B9CDE2]">
                              <PlayCircle className="h-3 w-3 text-accent" />
                              Demo
                            </span>
                          )}
                        </div>

                        <span className="flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-canvas text-ink-muted transition-colors group-hover:border-accent/50 group-hover:text-accent">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink group-hover:text-accent">
                        {project.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {project.tagline}
                      </p>

                      {isFlagshipSpan && (
                        <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          {project.highlights.slice(0, 2).map((h, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Tech Pills */}
                    <div className="mt-5 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, isFlagshipSpan ? 7 : 5).map((t) => (
                          <span
                            key={t}
                            className="rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > (isFlagshipSpan ? 7 : 5) && (
                          <span className="rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                            +{project.tech.length - (isFlagshipSpan ? 7 : 5)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Flagship Right Preview Frame (DayArc Screenshot Placeholder) */}
                  {isFlagshipSpan && project.screenshots && project.screenshots[0] && (
                    <div className="mt-5 lg:col-span-5 lg:mt-0">
                      <div className="overflow-hidden rounded-lg border border-hairline bg-canvas">
                        <div className="flex items-center justify-between border-b border-hairline bg-surface px-3 py-2">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-hairline" />
                            <span className="h-2 w-2 rounded-full bg-hairline" />
                            <span className="h-2 w-2 rounded-full bg-hairline" />
                          </div>
                          <span className="font-mono text-[10px] text-ink-muted">
                            dayarc
                          </span>
                        </div>
                        {project.screenshots[0].src ? (
                          <div className="aspect-[16/10] w-full bg-white">
                            <img
                              src={project.screenshots[0].src}
                              alt={project.screenshots[0].label}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                        ) : (
                          <div className="flex aspect-[16/10] flex-col items-center justify-center bg-canvas px-5 py-6 text-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-surface text-accent shadow-xs">
                              <ImageIcon className="h-5 w-5" />
                            </div>
                            <p className="mt-3 text-xs font-semibold text-ink">
                              3 Screenshot Slots Ready
                            </p>
                            <p className="mt-1 text-[11px] text-ink-muted">
                              Drop UI captures into{" "}
                              <span className="font-mono text-accent">
                                public/images/projects/
                              </span>
                            </p>
                            <span className="mt-3 inline-flex items-center gap-1 rounded border border-[#004B87]/20 bg-surface px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                              Click to inspect case study
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </button>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
