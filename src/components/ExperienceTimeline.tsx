"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/profile";

export function ExperienceTimeline() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="pt-14 sm:pt-16">
      <div className="mb-7 flex flex-col gap-2 xl:flex-row xl:items-end xl:justify-between xl:gap-6">
        <div className="shrink-0">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent">
            01 / EXPERIENCE &amp; EDUCATION
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Career Timeline
          </h2>
        </div>
        <p className="text-sm text-ink-muted">
          Enterprise purchasing, e-commerce platforms, and applied AI systems.
        </p>
      </div>

      <div className="relative pl-7 sm:pl-8">
        {/* Continuous Vertical Timeline Rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 top-8 w-0.5 bg-gradient-to-b from-[#004B87]/55 via-hairline to-hairline/40 sm:left-3.5 dark:from-[#6A9BD1]/60"
        />

        <div className="space-y-4">
          {EXPERIENCE_ITEMS.map((item, index) => {
            const isEducation = item.kind === "education";
            return (
              <motion.article
                key={item.id}
                initial={
                  prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : {
                        duration: 0.4,
                        delay: index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                className="relative rounded-lg border border-hairline bg-surface p-5 shadow-[0_2px_12px_rgba(0,31,63,0.03)] transition-colors hover:border-[#6A9BD1]/70 sm:p-6 dark:hover:border-[#6A9BD1]/50"
              >
                {/* Node Dot on Timeline */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-surface sm:-left-7 ${
                    item.current
                      ? "border-[#004B87] dark:border-[#6A9BD1]"
                      : isEducation
                      ? "border-[#6A9BD1]"
                      : "border-hairline"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.current
                        ? "bg-[#004B87] dark:bg-[#6A9BD1]"
                        : isEducation
                        ? "bg-[#6A9BD1]"
                        : "bg-ink-muted/70"
                    }`}
                  />
                </span>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[11px] font-medium ${
                          item.current
                            ? "bg-[#004B87]/10 text-[#004B87] dark:bg-[#6A9BD1]/15 dark:text-[#6A9BD1]"
                            : isEducation
                            ? "bg-[#6A9BD1]/15 text-[#002D55] dark:bg-[#6A9BD1]/15 dark:text-[#B9CDE2]"
                            : "bg-subtle text-ink-secondary"
                        }`}
                      >
                        {isEducation ? (
                          <GraduationCap className="h-3 w-3" />
                        ) : (
                          <Briefcase className="h-3 w-3" />
                        )}
                        {item.organization}
                      </span>
                      {item.current && (
                        <span className="font-mono text-[11px] font-semibold text-accent">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-ink">
                      {item.role}
                    </h3>
                  </div>

                  <p className="shrink-0 font-mono text-xs font-medium text-ink-muted sm:text-right">
                    {item.period}
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-secondary">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#004B87]/75 dark:bg-[#6A9BD1]/80"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
