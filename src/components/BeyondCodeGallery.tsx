"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Grid3X3,
  Music,
  X,
} from "lucide-react";
import { HOBBIES, type HobbyItem } from "@/data/profile";
import { INITIAL_GALLERY_COUNT, PHOTOS, type PhotoItem } from "@/data/photos";

const MOBILE_INITIAL_COUNT = 7;

function HobbyIcon({ icon }: { icon: HobbyItem["icon"] }) {
  if (icon === "music") return <Music className="h-4 w-4" />;
  if (icon === "grid") return <Grid3X3 className="h-4 w-4" />;
  return <Camera className="h-4 w-4" />;
}

interface IndexedPhoto {
  photo: PhotoItem;
  index: number;
}

function distributeRoundRobin(items: IndexedPhoto[], colCount: number): IndexedPhoto[][] {
  const cols: IndexedPhoto[][] = Array.from({ length: colCount }, () => []);
  items.forEach((item, i) => {
    cols[i % colCount].push(item);
  });
  return cols;
}

export function BeyondCodeGallery() {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const allIndexed: IndexedPhoto[] = PHOTOS.map((photo, index) => ({
    photo,
    index,
  }));

  // Mobile & Tablet (< lg): Two exact flush sub-blocks (3 + 4 = 7 default frames) + 8 expanded landscapes
  // Sub-block A: [Victoria Harbour 3:2 + Shrike 3:2] | [Stuttgart Colonnade flex-fit] -> 0px seam!
  // Sub-block B: [Colosseum 2:3 + Santorini 3:2]     | [Vatican 3:2 + Balconies 2:3]  -> 0px seam, full Balconies!
  const mobileTopLeft: IndexedPhoto[] = [allIndexed[0], allIndexed[2]];
  const mobileTopRight: IndexedPhoto = allIndexed[1];
  const mobileMidLeft: IndexedPhoto[] = [allIndexed[3], allIndexed[6]];
  const mobileMidRight: IndexedPhoto[] = [allIndexed[4], allIndexed[5]];
  const mobileExtras = allIndexed.slice(MOBILE_INITIAL_COUNT); // 8 landscapes (indices 7..14)

  // Desktop (lg+): 6 balanced 3-col masonry (3 landscapes + 3 portraits) + 2 wide landscapes = 8 default
  const masonrySix = allIndexed.slice(0, 6);
  const featurePair = allIndexed.slice(6, INITIAL_GALLERY_COUNT);
  const extraRowThree = allIndexed.slice(INITIAL_GALLERY_COUNT, INITIAL_GALLERY_COUNT + 3);
  const extraPairOne = allIndexed.slice(INITIAL_GALLERY_COUNT + 3, INITIAL_GALLERY_COUNT + 5);
  const extraPairTwo = allIndexed.slice(INITIAL_GALLERY_COUNT + 5);

  const cols3 = distributeRoundRobin(masonrySix, 3);
  const desktopHiddenCount = PHOTOS.length - INITIAL_GALLERY_COUNT;
  const mobileHiddenCount = PHOTOS.length - MOBILE_INITIAL_COUNT;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + PHOTOS.length) % PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const activePhoto: PhotoItem | null =
    activeIndex !== null ? PHOTOS[activeIndex] : null;

  const spring = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 380, damping: 32 };

  return (
    <section id="beyond-code" className="pt-14 sm:pt-16">
      <div className="mb-7 flex flex-col gap-2 xl:flex-row xl:items-end xl:justify-between xl:gap-6">
        <div className="shrink-0">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent">
            04 / BEYOND CODE
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Interests &amp; Photography
          </h2>
        </div>
        <p className="text-sm text-ink-muted">
          Classical piano, Weiqi, and wildlife, architecture &amp; travel photography.
        </p>
      </div>

      {/* Compact 3-Card Personal Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {HOBBIES.map((hobby, idx) => (
          <motion.div
            key={hobby.id}
            initial={
              prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : {
                    duration: 0.36,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="rounded-lg border border-hairline bg-surface p-5 shadow-[0_2px_10px_rgba(0,31,63,0.03)]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-canvas text-accent">
                <HobbyIcon icon={hobby.icon} />
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                {hobby.subtitle}
              </span>
            </div>
            <h3 className="mt-3.5 font-display text-base font-bold text-ink">
              {hobby.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {hobby.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Photography Gallery — 7 default on 2-col (< lg), 8 default on 3-col (lg+), expandable to 15 */}
      <div className="mt-6 rounded-xl border border-hairline bg-surface p-4 shadow-[0_4px_18px_rgba(0,31,63,0.03)] sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
          <div className="flex items-center gap-2">
            <Camera className="h-4 w-4 text-accent" />
            <h3 className="font-display text-base font-bold text-ink">
              Selected Frames
            </h3>
          </div>
          <span className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
            {expanded ? (
              `All ${PHOTOS.length} frames`
            ) : (
              <>
                <span className="lg:hidden">
                  Showing {MOBILE_INITIAL_COUNT} of {PHOTOS.length}
                </span>
                <span className="hidden lg:inline">
                  Showing {INITIAL_GALLERY_COUNT} of {PHOTOS.length}
                </span>
              </>
            )}
          </span>
        </div>

        {/* Mobile & Tablet (< lg): Pixel-Exact 2-Column Gallery (7 default -> 15 expanded) */}
        <div className="space-y-2.5 sm:space-y-3.5 lg:hidden">
          {/* Sub-block A (3 frames): Shrike bottom locks dead-level with Stuttgart Colonnade */}
          <div className="grid grid-cols-2 items-stretch gap-2.5 sm:gap-3.5">
            <div className="flex flex-col gap-2.5 sm:gap-3.5">
              {mobileTopLeft.map(({ photo, index }) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  onOpen={() => setActiveIndex(index)}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                />
              ))}
            </div>
            <div className="flex flex-col">
              <PhotoCard
                photo={mobileTopRight.photo}
                index={mobileTopRight.index}
                fillRemaining
                onOpen={() => setActiveIndex(mobileTopRight.index)}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            </div>
          </div>

          {/* Sub-block B (4 frames): exact 2:3 + 3:2 identity on both columns (Balconies full height) */}
          <div className="grid grid-cols-2 items-stretch gap-2.5 sm:gap-3.5">
            <div className="flex flex-col gap-2.5 sm:gap-3.5">
              {mobileMidLeft.map(({ photo, index }) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  aspectOverride={index === 6 ? "aspect-[3/2]" : undefined}
                  onOpen={() => setActiveIndex(index)}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                />
              ))}
            </div>
            <div className="flex flex-col gap-2.5 sm:gap-3.5">
              {mobileMidRight.map(({ photo, index }) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  onOpen={() => setActiveIndex(index)}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                />
              ))}
            </div>
          </div>

          {/* Expanded 8 landscapes in crisp 2-column rows */}
          {expanded && (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {mobileExtras.map(({ photo, index }) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  isExtra
                  aspectOverride="aspect-[3/2]"
                  onOpen={() => setActiveIndex(index)}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Desktop (lg+): Balanced 3-Column Masonry (6) + 2-Up Feature Row (2) + Expanded 3+2+2 */}
        <div className="hidden space-y-3.5 lg:block">
          <div className="grid grid-cols-3 items-stretch gap-3.5">
            {cols3.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-3.5">
                {col.map(({ photo, index }) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    index={index}
                    onOpen={() => setActiveIndex(index)}
                    prefersReducedMotion={Boolean(prefersReducedMotion)}
                  />
                ))}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {featurePair.map(({ photo, index }) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                index={index}
                aspectOverride="aspect-[3/2]"
                onOpen={() => setActiveIndex(index)}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            ))}
          </div>

          {expanded && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-3 gap-3.5">
                {extraRowThree.map(({ photo, index }) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    index={index}
                    isExtra
                    aspectOverride="aspect-[3/2]"
                    onOpen={() => setActiveIndex(index)}
                    prefersReducedMotion={Boolean(prefersReducedMotion)}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {extraPairOne.map(({ photo, index }) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    index={index}
                    isExtra
                    aspectOverride="aspect-[3/2]"
                    onOpen={() => setActiveIndex(index)}
                    prefersReducedMotion={Boolean(prefersReducedMotion)}
                  />
                ))}
              </div>

              {extraPairTwo.length > 0 && (
                <div className="grid grid-cols-2 gap-3.5">
                  {extraPairTwo.map(({ photo, index }) => (
                    <PhotoCard
                      key={photo.id}
                      photo={photo}
                      index={index}
                      isExtra
                      aspectOverride="aspect-[3/2]"
                      onOpen={() => setActiveIndex(index)}
                      prefersReducedMotion={Boolean(prefersReducedMotion)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Expand / Collapse Toggle */}
        <div className="mt-5 flex justify-center border-t border-hairline/70 pt-5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-hairline bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-accent/50 hover:bg-subtle/80 hover:text-accent sm:text-[13px]"
          >
            {expanded ? (
              <>
                <ChevronUp className="h-4 w-4 text-accent" />
                <span>Show fewer frames</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 text-accent" />
                <span className="lg:hidden">
                  Show all {PHOTOS.length} frames (+{mobileHiddenCount} more)
                </span>
                <span className="hidden lg:inline">
                  Show all {PHOTOS.length} frames (+{desktopHiddenCount} more)
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Fullscreen Spring Lightbox (browses all 15 frames) */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${activePhoto.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 45) {
                if (delta > 0) showPrev();
                else showNext();
              }
            }}
          >
            {/* Dimmed Backdrop */}
            <motion.button
              type="button"
              aria-label="Dismiss lightbox backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-[#001F3F]/85 backdrop-blur-sm"
            />

            {/* Lightbox Frame */}
            <motion.div
              key={activePhoto.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 8 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97 }
              }
              transition={spring}
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-xl border border-hairline bg-surface shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-hairline bg-canvas px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="shrink-0 font-mono text-xs font-semibold text-accent">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(PHOTOS.length).padStart(2, "0")}
                  </span>
                  <span className="text-hairline">·</span>
                  <span className="truncate font-display text-sm font-bold text-ink">
                    {activePhoto.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary hover:border-accent/50 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Photo Canvas */}
              <div className="relative flex items-center justify-center bg-[#0A1320] p-3 sm:p-5">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  className="max-h-[72vh] w-auto max-w-full rounded object-contain shadow-lg"
                />

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-hairline bg-surface/92 text-ink shadow-md backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-hairline bg-surface/92 text-ink shadow-md backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Metadata Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-canvas px-4 py-3 text-xs text-ink-muted sm:px-5">
                <span className="font-mono">
                  {activePhoto.cameraNote} · {activePhoto.location}
                </span>
                <span className="hidden font-mono text-[11px] sm:inline">
                  ← / → keys · Esc to close
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface PhotoCardProps {
  photo: PhotoItem;
  index: number;
  aspectOverride?: string;
  fillRemaining?: boolean;
  isExtra?: boolean;
  onOpen: () => void;
  prefersReducedMotion: boolean;
}

function PhotoCard({
  photo,
  index,
  aspectOverride,
  fillRemaining = false,
  isExtra = false,
  onOpen,
  prefersReducedMotion,
}: PhotoCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={
        prefersReducedMotion || !isExtra
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 12 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.01 }
          : {
              duration: 0.3,
              delay: isExtra ? (index % 3) * 0.04 : 0,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className={`group relative block w-full overflow-hidden rounded-lg border border-hairline bg-canvas text-left shadow-xs transition-all hover:border-accent/55 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        fillRemaining ? "flex-1 min-h-0" : ""
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-subtle ${
          fillRemaining ? "h-full" : aspectOverride ?? photo.aspectClass
        }`}
      >
        <img
          src={photo.src}
          alt={`${photo.title} — ${photo.location}`}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
            fillRemaining ? "absolute inset-0" : ""
          }`}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#001F3F]/85 via-[#001F3F]/30 to-transparent px-3 pb-2.5 pt-7 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:px-3.5 sm:pb-3 sm:pt-8">
          <p className="text-xs font-semibold leading-tight">{photo.title}</p>
          <p className="mt-0.5 font-mono text-[10px] text-[#F0F4F8]/85">
            {photo.location}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
