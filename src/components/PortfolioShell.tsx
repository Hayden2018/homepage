"use client";

import { useMemo } from "react";
import { MotionConfig } from "framer-motion";
import { NAV_SECTIONS } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { DesktopRail } from "./DesktopRail";
import { MobileDock } from "./MobileDock";
import { Hero } from "./Hero";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsMatrix } from "./SkillsMatrix";
import { BeyondCodeGallery } from "./BeyondCodeGallery";
import { ContactFooter } from "./ContactFooter";

export function PortfolioShell() {
  const sectionIds = useMemo(() => NAV_SECTIONS.map((s) => s.id), []);
  const { activeId, selectSection } = useActiveSection(sectionIds, "about");

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        {/* Mobile Top Strip + Thumb-First Floating Bottom Dock & Spring Sheet */}
        <MobileDock activeId={activeId} onSelect={selectSection} />

        {/* Main Centered Architectural Container */}
        <div className="mx-auto flex max-w-7xl gap-8 px-5 pt-6 pb-28 sm:px-6 md:pt-0 md:pb-10 lg:gap-12 lg:px-8">
          {/* Desktop Sticky Left Scroll-Spy Rail (Full viewport height) */}
          <DesktopRail activeId={activeId} onSelect={selectSection} />

          {/* Main Single-Page Editorial Flow */}
          <main className="min-w-0 flex-1 md:pt-10">
            <Hero onViewProjects={() => selectSection("projects")} />
            <ExperienceTimeline />
            <ProjectsSection />
            <SkillsMatrix />
            <BeyondCodeGallery />
            <ContactFooter />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
