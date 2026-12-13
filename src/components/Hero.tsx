"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Check, Copy, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { copyToClipboard } from "@/lib/clipboard";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface HeroProps {
  onViewProjects: () => void;
}

export function Hero({ onViewProjects }: HeroProps) {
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

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="about" className="relative">
      <div className="rounded-xl border border-hairline bg-surface p-6 shadow-[0_4px_20px_rgba(0,31,63,0.04)] sm:p-8 lg:p-10 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Editorial Copy */}
          <div className="order-2 lg:order-1 lg:col-span-8">
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="font-mono text-xs font-semibold tracking-wider text-accent">
                00 / OVERVIEW
              </span>
              <span className="text-hairline">·</span>
              <span className="inline-flex items-center gap-1.5 rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
                <MapPin className="h-3 w-3 text-accent" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-2 font-display text-lg font-semibold text-accent sm:text-xl"
            >
              {PROFILE.headline}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-ink-secondary sm:text-base"
            >
              {PROFILE.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Primary Action Row — View Projects placed at the end */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#001F3F] px-3.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#004B87] active:scale-[0.98] sm:h-10 sm:text-[13px] dark:bg-[#6A9BD1] dark:text-[#001F3F] dark:hover:bg-[#8EB7E3]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.75, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-4 w-4 text-[#6A9BD1] dark:text-[#001F3F]" />
                      <span>Copied!</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent sm:text-[13px]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent sm:text-[13px]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3.5 text-xs font-semibold text-ink transition-colors hover:border-accent/50 hover:bg-subtle/80 sm:text-[13px]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 text-accent" />
              </button>
            </motion.div>
          </div>

          {/* Right Clean Portrait — No white frame */}
          <motion.div
            variants={itemVariants}
            className="order-1 flex justify-center lg:order-2 lg:col-span-4 lg:justify-end"
          >
            <div
              id="hero-portrait"
              className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-lg bg-[#171717] shadow-[0_8px_24px_rgba(0,31,63,0.12)] sm:max-w-[260px] lg:max-w-[280px] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
            >
              <picture>
                <source srcSet={PROFILE.portraitWebp} type="image/webp" />
                <img
                  src={PROFILE.portraitJpg}
                  alt="Portrait of Hayden Chiu"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
