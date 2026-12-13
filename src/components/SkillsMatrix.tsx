"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Layout, Sparkles } from "lucide-react";
import { SKILL_GROUPS } from "@/data/profile";

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Layout,
  backend: Database,
  "applied-ai": Sparkles,
  "ml-platforms": Cpu,
};

export function SkillsMatrix() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="pt-14 sm:pt-16">
      <div className="mb-7 flex flex-col gap-2 xl:flex-row xl:items-end xl:justify-between xl:gap-6">
        <div className="shrink-0">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent">
            03 / TECHNICAL SKILLS
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Core Stack &amp; Capabilities
          </h2>
        </div>
        <p className="text-sm text-ink-muted">
          Production web architecture paired with practical applied AI tooling.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = GROUP_ICONS[group.id] ?? Layout;
          const isAI = group.id === "applied-ai";

          return (
            <motion.div
              key={group.id}
              initial={
                prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : {
                      duration: 0.38,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="rounded-lg border border-hairline bg-surface p-5 shadow-[0_2px_12px_rgba(0,31,63,0.03)] sm:p-6"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${
                    isAI
                      ? "border-[#004B87]/25 bg-[#004B87]/10 text-[#004B87] dark:border-[#6A9BD1]/35 dark:bg-[#6A9BD1]/15 dark:text-[#6A9BD1]"
                      : "border-hairline bg-canvas text-ink-secondary"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded border px-2.5 py-1 font-mono text-xs transition-colors ${
                      isAI
                        ? "border-[#004B87]/20 bg-[#F0F4F8] text-[#002D55] dark:border-[#6A9BD1]/30 dark:bg-[#002D55] dark:text-[#F0F4F8]"
                        : "border-hairline bg-canvas text-ink-secondary"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
