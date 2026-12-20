"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { ExperienceEntry, portfolioData } from "@/content/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import ExperienceDetailModal from "./ExperienceDetailModal";
import { InternshipVisual, OrganizationLogo } from "./OrganizationBrand";

const AUTOPLAY_INTERVAL_MS = 5500;
const MANUAL_PAUSE_COOLDOWN_MS = 7500;

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/**
 * Interactive chronological internship slider (NSUT -> C-DOT -> Race AI) featuring
 * calm auto-rotation, pause-on-hover/focus, arrows, step timeline navigation,
 * mobile swipe support, reduced-motion awareness, and a detailed experience modal.
 */
export default function ExperienceSection() {
  const { experience } = portfolioData;
  const items = experience.items;

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [selectedExperience, setSelectedExperience] =
    useState<ExperienceEntry | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const isHoveredRef = useRef(false);
  const canHoverRef = useRef(false);
  const isFocusedWithinRef = useRef(false);
  const isInViewRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const isUserPausedRef = useRef(isUserPaused);
  const modalOpenRef = useRef(false);
  const reducedMotionRef = useRef(prefersReducedMotion);
  const didSwipeRef = useRef(false);

  useEffect(() => {
    isUserPausedRef.current = isUserPaused;
  }, [isUserPaused]);

  useEffect(() => {
    modalOpenRef.current = Boolean(selectedExperience);
  }, [selectedExperience]);

  useEffect(() => {
    reducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    canHoverRef.current = mq.matches;
    const handleChange = (e: MediaQueryListEvent) => {
      canHoverRef.current = e.matches;
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const pauseTemporarily = useCallback(() => {
    cooldownUntilRef.current = performance.now() + MANUAL_PAUSE_COOLDOWN_MS;
  }, []);

  const goToIndex = useCallback(
    (idx: number) => {
      if (items.length === 0) return;
      pauseTemporarily();
      setActiveIndex(((idx % items.length) + items.length) % items.length);
    },
    [items.length, pauseTemporarily]
  );

  const stepSlide = useCallback(
    (direction: -1 | 1) => {
      if (items.length === 0) return;
      pauseTemporarily();
      setActiveIndex((prev) => (prev + direction + items.length) % items.length);
    },
    [items.length, pauseTemporarily]
  );

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      isInViewRef.current = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Automatic chronological rotation timer with clean unmount teardown.
  useEffect(() => {
    if (items.length <= 1) return;

    const timerId = window.setInterval(() => {
      const pointerHovering =
        isHoveredRef.current ||
        (canHoverRef.current && Boolean(stageRef.current?.matches(":hover")));

      const blocked =
        !isInViewRef.current ||
        pointerHovering ||
        isFocusedWithinRef.current ||
        isUserPausedRef.current ||
        modalOpenRef.current ||
        reducedMotionRef.current ||
        performance.now() < cooldownUntilRef.current;

      if (!blocked) {
        setActiveIndex((prev) => (prev + 1) % items.length);
      }
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, [items.length]);

  // Mobile touch horizontal swipe without blocking vertical scroll.
  const touchRef = useRef<{
    startX: number;
    startY: number;
    axis: "x" | "y" | null;
    lastDx: number;
  } | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    pauseTemporarily();
    didSwipeRef.current = false;
    touchRef.current = {
      startX: t.clientX,
      startY: t.clientY,
      axis: null,
      lastDx: 0,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const state = touchRef.current;
    if (!state || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - state.startX;
    const dy = t.clientY - state.startY;

    if (!state.axis && Math.hypot(dx, dy) > 10) {
      state.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (state.axis === "x") {
      state.lastDx = dx;
      didSwipeRef.current = true;
    }
  };

  const handleTouchEnd = () => {
    const state = touchRef.current;
    touchRef.current = null;
    if (!state) return;

    if (state.axis === "x" && Math.abs(state.lastDx) > 42) {
      stepSlide(state.lastDx < 0 ? 1 : -1);
    }

    window.setTimeout(() => {
      didSwipeRef.current = false;
    }, 80);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepSlide(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepSlide(1);
    }
  };

  if (items.length === 0) return null;

  const effectivelyPaused = isUserPaused || prefersReducedMotion;

  return (
    <section
      id="experience"
      aria-label="Internship Experience Showcase"
      className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-[#F4EDE3] border-y border-[#C9AA7A]/25"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        {/* Header Bar & Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-7">
          <SectionHeading
            label={experience.eyebrow}
            title={experience.heading}
            className="mb-0"
          />

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setIsUserPaused((prev) => !prev)}
                aria-pressed={isUserPaused}
                aria-label={
                  isUserPaused
                    ? "Resume internship rotation"
                    : "Pause internship rotation"
                }
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/45 text-[12px] font-semibold text-[#5E534F] hover:text-[#8A4E57] hover:border-[#A66770] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
              >
                {effectivelyPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Paused</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Auto</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous internship"
              className="h-11 w-11 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/45 text-[#241D1B] inline-flex items-center justify-center shadow-[0_10px_24px_-12px_rgba(72,48,42,0.16)] hover:bg-[#A66770] hover:text-[#FFFDF9] hover:border-[#A66770] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next internship"
              className="h-11 w-11 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/45 text-[#241D1B] inline-flex items-center justify-center shadow-[0_10px_24px_-12px_rgba(72,48,42,0.16)] hover:bg-[#A66770] hover:text-[#FFFDF9] hover:border-[#A66770] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Chronological Timeline Step Selector (NSUT -> C-DOT -> Race AI) */}
        <div
          role="tablist"
          aria-label="Chronological internship timeline"
          className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-5"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => goToIndex(idx)}
                className={`group text-left rounded-[1rem] sm:rounded-[1.15rem] px-3 py-2.5 sm:px-4 sm:py-3 border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] ${
                  isActive
                    ? "bg-[#FFFDF9] border-[#A66770]/65 shadow-[0_14px_30px_-14px_rgba(138,78,87,0.28)]"
                    : "bg-[#FFFDF9]/55 border-[#C9AA7A]/30 hover:bg-[#FFFDF9]/90 hover:border-[#C9AA7A]/60"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 mb-0.5">
                  <span
                    className={`text-[10.5px] sm:text-[11px] font-bold tracking-[0.08em] uppercase ${
                      isActive ? "text-[#8A4E57]" : "text-[#8C7F7A]"
                    }`}
                  >
                    0{idx + 1} · {item.organizationShort}
                  </span>
                  <span className="hidden sm:inline text-[11px] font-medium text-[#8C7F7A] tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p
                  className={`text-[12px] sm:text-[13.5px] font-semibold truncate ${
                    isActive ? "text-[#241D1B]" : "text-[#5E534F]"
                  }`}
                >
                  {item.role}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Slider Viewport */}
        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Internship slides"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseOver={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") isHoveredRef.current = true;
          }}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") isHoveredRef.current = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") isHoveredRef.current = false;
          }}
          onFocusCapture={() => {
            isFocusedWithinRef.current = true;
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              isFocusedWithinRef.current = false;
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          style={{ touchAction: "pan-y" }}
          className="relative overflow-hidden rounded-[2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
        >
          <div
            style={{
              transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
              transition: prefersReducedMotion
                ? "none"
                : "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="flex items-stretch will-change-transform"
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  aria-hidden={!isActive}
                  className={`w-full shrink-0 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-55"
                  }`}
                >
                  <div className="rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/40 p-5 sm:p-6 lg:p-7 editorial-shadow grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr] gap-5 lg:gap-7 items-stretch">
                    {/* Left Column: Organization, Role, Responsibilities, Tech & Explore Action */}
                    <div className="flex flex-col justify-between">
                      <div>
                        <div className="flex items-start gap-3.5 sm:gap-4 mb-4">
                          <OrganizationLogo brandKey={item.brandKey} size="md" />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F4EAEB] border border-[#DFC0C4] text-[11.5px] font-semibold text-[#8A4E57] tabular-nums">
                                {item.period}
                              </span>
                              {item.department && (
                                <span className="text-[12px] font-medium text-[#8C7F7A]">
                                  {item.department}
                                </span>
                              )}
                            </div>

                            <h3 className="text-[21px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#241D1B] leading-tight">
                              {item.role}
                            </h3>
                            <p className="text-[15px] font-semibold text-[#8A4E57] mt-0.5">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#4F4541] mb-4">
                          {item.summary}
                        </p>

                        {/* Key Projects / Work Completed Preview */}
                        <div className="mb-4">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8C7F7A] mb-2">
                            Key Projects & Work Completed
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {item.keyWorkPreview.map((work) => (
                              <span
                                key={work}
                                className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/35 text-[12px] font-medium text-[#241D1B]"
                              >
                                {work}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Technologies & Tools Used on This Internship */}
                        <div className="mb-5">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8C7F7A] mb-2">
                            Technologies & Tools
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {item.technologies.slice(0, 7).map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2.5 py-1 rounded-full bg-[#F4EDE3] text-[#5E534F] border border-[#C9AA7A]/25"
                              >
                                <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                                <span>{tech}</span>
                              </span>
                            ))}
                            {item.technologies.length > 7 && (
                              <span className="inline-flex items-center text-[11.5px] font-semibold px-2.5 py-1 rounded-full bg-[#FAF7F2] text-[#8A4E57] border border-[#C9AA7A]/30">
                                +{item.technologies.length - 7} more
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#C9AA7A]/25 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => {
                            if (!didSwipeRef.current) {
                              setSelectedExperience(item);
                            }
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full fluted-rose-surface text-[#FFFDF9] text-[13.5px] font-semibold border border-[#E2C18A]/50 shadow-[0_12px_26px_-12px_rgba(105,55,62,0.5)] hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] focus-visible:ring-offset-2"
                        >
                          <span>Explore Details</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <span className="text-[12px] text-[#8C7F7A]">
                          {idx + 1} of {items.length} · Click for full breakdown
                        </span>
                      </div>
                    </div>

                    {/* Right Column: Interactive Visual Panel (also clickable to open modal) */}
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => {
                        if (!didSwipeRef.current) {
                          setSelectedExperience(item);
                        }
                      }}
                      aria-label={`View ${item.organizationShort} internship details`}
                      className="text-left w-full h-full rounded-[1.5rem] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] transition-transform duration-300 hover:scale-[1.01]"
                    >
                      <InternshipVisual brandKey={item.brandKey} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Indicators & Hover Cue */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2" aria-label="Internship slide indicators">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Show ${item.organizationShort} internship`}
                  aria-current={isActive ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] ${
                    isActive
                      ? "w-8 bg-[#A66770]"
                      : "w-2 bg-[#C9AA7A]/55 hover:bg-[#A66770]/65"
                  }`}
                />
              );
            })}
          </div>

          <p className="text-[12px] text-[#8C7F7A]">
            Chronological journey (NSUT → C-DOT → Race AI) · Hover or interact to pause
          </p>
        </div>
      </div>

      <ExperienceDetailModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
}
