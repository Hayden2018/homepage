"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { copyToClipboard } from "@/lib/clipboard";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PROFILE.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } else {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="pt-8">
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.01 }
            : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
        }
        className="rounded-xl border border-hairline bg-surface p-6 shadow-[0_4px_20px_rgba(0,31,63,0.04)] sm:p-8 lg:p-10"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent">
            05 / CONTACT
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Let&apos;s build something practical together.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Based in Hong Kong and open to Senior Full-Stack &amp; Applied AI
            Software Engineer opportunities. Feel free to reach out directly by
            email or connect on LinkedIn and GitHub.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#001F3F] px-4 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#004B87] active:scale-[0.98] dark:bg-[#6A9BD1] dark:text-[#001F3F] dark:hover:bg-[#8EB7E3]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.75, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check className="h-4 w-4 text-[#6A9BD1] dark:text-[#001F3F]" />
                    <span>Copied {PROFILE.email}</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy className="h-4 w-4" />
                    <span>{PROFILE.email}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline bg-canvas px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline bg-surface px-3.5 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline bg-surface px-3.5 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
