"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
} from "lucide-react";
import { portfolioData, ProjectEntry } from "@/content/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import ProjectCardMedia, { getProjectStatusStyle } from "./ProjectCardMedia";
import ProjectDetailModal from "./ProjectDetailModal";

const AUTOPLAY_SPEED_PX_PER_SEC = 34;
const MANUAL_PAUSE_COOLDOWN_MS = 4500;
const STEP_DURATION_MS = 460;
const MAX_VISIBLE_CARD_TECHS = 4;

interface StepAnimation {
  from: number;
  to: number;
  startTime: number;
  duration: number;
}

interface TrackMetrics {
  cycleWidth: number;
  stride: number;
}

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
 * Infinite horizontal projects showcase supporting calm autoplay, pause-on-hover/focus,
 * arrow stepping, keyboard navigation, touch swiping, reduced motion, and a detail modal.
 */
export default function ProjectsSection() {
  const { projects } = portfolioData;
  const items = projects.items;

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [isUserPaused, setIsUserPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const headerContainerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  // Live animation state kept in refs to drive 60fps CSS transforms without per-frame re-renders.
  const offsetRef = useRef(0);
  const metricsRef = useRef<TrackMetrics>({ cycleWidth: 0, stride: 360 });
  const leftGutterRef = useRef(20);
  const initializedRef = useRef(false);
  const stepAnimRef = useRef<StepAnimation | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const cooldownUntilRef = useRef(0);

  const isHoveredRef = useRef(false);
  const canHoverRef = useRef(false);
  const isFocusedWithinRef = useRef(false);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const isUserPausedRef = useRef(isUserPaused);
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  const modalOpenRef = useRef(false);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    isUserPausedRef.current = isUserPaused;
  }, [isUserPaused]);

  useEffect(() => {
    prefersReducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    modalOpenRef.current = Boolean(selectedProject);
  }, [selectedProject]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    canHoverRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      canHoverRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Repeat items cleanly if there are few projects so a single cycle always fills wide desktop screens.
  const cycleItems = useMemo(() => {
    if (items.length === 0) return [];
    const repeats = items.length < 4 ? Math.ceil(4 / items.length) : 1;
    const repeated: ProjectEntry[] = [];
    for (let r = 0; r < repeats; r++) {
      repeated.push(...items);
    }
    return repeated;
  }, [items]);

  const trackEntries = useMemo(() => {
    return [0, 1, 2, 3].flatMap((cycleIdx) =>
      cycleItems.map((project, idxInCycle) => ({
        key: `${cycleIdx}-${idxInCycle}-${project.id}`,
        project,
        isPrimary: cycleIdx === 1 && idxInCycle < items.length,
        flatIndex: cycleIdx * cycleItems.length + idxInCycle,
      }))
    );
  }, [cycleItems, items.length]);

  const wrapOffset = useCallback((rawOffset: number): number => {
    const { cycleWidth } = metricsRef.current;
    if (cycleWidth <= 0) return rawOffset;
    let next = rawOffset;
    while (next >= cycleWidth * 2.5) next -= cycleWidth;
    while (next < cycleWidth * 0.5) next += cycleWidth;
    return next;
  }, []);

  const syncActiveDot = useCallback(
    (rawOffset: number) => {
      if (items.length === 0) return;
      const { cycleWidth, stride } = metricsRef.current;
      if (cycleWidth <= 0 || stride <= 0) return;
      const focalPos = rawOffset + leftGutterRef.current + stride * 0.35;
      const wrapped = ((focalPos % cycleWidth) + cycleWidth) % cycleWidth;
      const idx = Math.floor(wrapped / stride) % items.length;
      if (idx !== activeIndexRef.current) {
        activeIndexRef.current = idx;
        setActiveIndex(idx);
      }
    },
    [items.length]
  );

  const applyTransform = useCallback(
    (nextOffset: number) => {
      offsetRef.current = nextOffset;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-nextOffset}px, 0, 0)`;
      }
      syncActiveDot(nextOffset);
    },
    [syncActiveDot]
  );

  const measureLayout = useCallback(() => {
    const firstCard = cardRefs.current[0];
    const secondCard = cardRefs.current[1];
    const cycleStartCard = cardRefs.current[cycleItems.length];

    if (!firstCard || !cycleStartCard) return;

    const cycleWidth = cycleStartCard.offsetLeft - firstCard.offsetLeft;
    const stride = secondCard
      ? secondCard.offsetLeft - firstCard.offsetLeft
      : cycleWidth / Math.max(1, cycleItems.length);

    if (cycleWidth <= 0 || stride <= 0) return;

    metricsRef.current = { cycleWidth, stride };

    const stageRect = stageRef.current?.getBoundingClientRect();
    const headerRect = headerContainerRef.current?.getBoundingClientRect();
    if (stageRect && headerRect) {
      const sidePad = window.innerWidth >= 640 ? 28 : 20;
      leftGutterRef.current = Math.max(0, headerRect.left - stageRect.left + sidePad);
    }

    if (!initializedRef.current) {
      initializedRef.current = true;
      const startOffset = wrapOffset(cycleWidth - leftGutterRef.current);
      applyTransform(startOffset);
    } else {
      applyTransform(wrapOffset(offsetRef.current));
    }
  }, [applyTransform, cycleItems.length, wrapOffset]);

  // Measure card stride / cycle width on mount and resize.
  useEffect(() => {
    measureLayout();
    const observer = new ResizeObserver(() => {
      measureLayout();
    });
    if (stageRef.current) observer.observe(stageRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [measureLayout]);

  // Unified GPU animation loop for smooth autoplay & eased step transitions.
  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      const dt = lastFrameRef.current ? Math.min(0.05, (now - lastFrameRef.current) / 1000) : 0;
      lastFrameRef.current = now;

      if (!isDraggingRef.current && metricsRef.current.cycleWidth > 0) {
        const anim = stepAnimRef.current;

        if (anim) {
          const progress =
            anim.duration <= 0 ? 1 : Math.min(1, (now - anim.startTime) / anim.duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = anim.from + (anim.to - anim.from) * eased;

          if (progress >= 1) {
            stepAnimRef.current = null;
            applyTransform(wrapOffset(anim.to));
          } else {
            applyTransform(current);
          }
        } else {
          const isPointerHovering =
            isHoveredRef.current ||
            (canHoverRef.current && Boolean(stageRef.current?.matches(":hover")));

          const shouldAutoplay =
            !isPointerHovering &&
            !isFocusedWithinRef.current &&
            !isUserPausedRef.current &&
            !prefersReducedMotionRef.current &&
            !modalOpenRef.current &&
            now >= cooldownUntilRef.current;

          if (shouldAutoplay) {
            const next = wrapOffset(offsetRef.current + AUTOPLAY_SPEED_PX_PER_SEC * dt);
            applyTransform(next);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [applyTransform, wrapOffset]);

  const stepByCards = useCallback(
    (direction: -1 | 1) => {
      const { cycleWidth, stride } = metricsRef.current;
      if (cycleWidth <= 0 || stride <= 0) return;

      cooldownUntilRef.current = performance.now() + MANUAL_PAUSE_COOLDOWN_MS;

      const baseTarget = stepAnimRef.current ? stepAnimRef.current.to : offsetRef.current;
      let from = offsetRef.current;
      let to = baseTarget + direction * stride;

      // Keep both endpoints comfortably inside the 4-cycle buffer for unlimited clicks either way.
      while (to < cycleWidth * 0.5) {
        from += cycleWidth;
        to += cycleWidth;
      }
      while (to >= cycleWidth * 2.5) {
        from -= cycleWidth;
        to -= cycleWidth;
      }

      if (from !== offsetRef.current) {
        applyTransform(from);
      }

      stepAnimRef.current = {
        from,
        to,
        startTime: performance.now(),
        duration: prefersReducedMotionRef.current ? 0 : STEP_DURATION_MS,
      };
    },
    [applyTransform]
  );

  const goToProject = useCallback(
    (targetIdx: number) => {
      const { cycleWidth, stride } = metricsRef.current;
      if (cycleWidth <= 0 || stride <= 0 || items.length === 0) return;

      cooldownUntilRef.current = performance.now() + MANUAL_PAUSE_COOLDOWN_MS;
      const clamped = ((targetIdx % items.length) + items.length) % items.length;
      const currentWrapped = wrapOffset(offsetRef.current);
      const desiredOffset = wrapOffset(cycleWidth + clamped * stride - leftGutterRef.current);

      let delta = desiredOffset - currentWrapped;
      if (delta > cycleWidth / 2) delta -= cycleWidth;
      if (delta < -cycleWidth / 2) delta += cycleWidth;

      let from = currentWrapped;
      let to = currentWrapped + delta;
      while (to < cycleWidth * 0.25) {
        from += cycleWidth;
        to += cycleWidth;
      }
      while (to > cycleWidth * 2.25) {
        from -= cycleWidth;
        to -= cycleWidth;
      }

      if (from !== offsetRef.current) {
        applyTransform(from);
      }

      stepAnimRef.current = {
        from,
        to,
        startTime: performance.now(),
        duration: prefersReducedMotionRef.current ? 0 : STEP_DURATION_MS,
      };
    },
    [applyTransform, items.length, wrapOffset]
  );

  const ensureCardVisibleOnFocus = useCallback(
    (cardEl: HTMLElement | null) => {
      if (!cardEl || !stageRef.current || metricsRef.current.cycleWidth <= 0) return;
      const stageRect = stageRef.current.getBoundingClientRect();
      const cardRect = cardEl.getBoundingClientRect();
      const margin = window.innerWidth >= 640 ? 48 : 20;

      let shift = 0;
      if (cardRect.left < stageRect.left + margin) {
        shift = cardRect.left - (stageRect.left + margin);
      } else if (cardRect.right > stageRect.right - margin) {
        shift = cardRect.right - (stageRect.right - margin);
      }

      if (Math.abs(shift) > 4) {
        cooldownUntilRef.current = performance.now() + MANUAL_PAUSE_COOLDOWN_MS;
        stepAnimRef.current = {
          from: offsetRef.current,
          to: offsetRef.current + shift,
          startTime: performance.now(),
          duration: prefersReducedMotionRef.current ? 0 : 320,
        };
      }
    },
    []
  );
  // Touch drag handling with pan-y vertical scroll preservation.
  const touchStateRef = useRef<{
    startX: number;
    startY: number;
    startOffset: number;
    axis: "x" | "y" | null;
    lastDx: number;
  } | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    stepAnimRef.current = null;
    didDragRef.current = false;
    cooldownUntilRef.current = performance.now() + MANUAL_PAUSE_COOLDOWN_MS;
    touchStateRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      startOffset: offsetRef.current,
      axis: null,
      lastDx: 0,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const state = touchStateRef.current;
    if (!state || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;

    if (!state.axis && Math.hypot(dx, dy) > 8) {
      state.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (state.axis === "x") {
        isDraggingRef.current = true;
      }
    }

    if (state.axis === "x") {
      didDragRef.current = true;
      state.lastDx = dx;
      applyTransform(wrapOffset(state.startOffset - dx));
    }
  };

  const finishTouchSwipe = () => {
    const state = touchStateRef.current;
    touchStateRef.current = null;
    if (!state) return;

    const wasHorizontal = state.axis === "x";
    isDraggingRef.current = false;
    cooldownUntilRef.current = performance.now() + MANUAL_PAUSE_COOLDOWN_MS;

    if (wasHorizontal) {
      const { cycleWidth, stride } = metricsRef.current;
      if (cycleWidth > 0 && stride > 0 && Math.abs(state.lastDx) > 36) {
        const direction: -1 | 1 = state.lastDx < 0 ? 1 : -1;
        const remainder = stride - (Math.abs(state.lastDx) % stride);
        const step = direction * Math.max(72, Math.min(stride, remainder));
        let from = offsetRef.current;
        let to = from + step;
        while (to < cycleWidth * 0.25) {
          from += cycleWidth;
          to += cycleWidth;
        }
        while (to > cycleWidth * 2.25) {
          from -= cycleWidth;
          to -= cycleWidth;
        }
        if (from !== offsetRef.current) {
          applyTransform(from);
        }
        stepAnimRef.current = {
          from,
          to,
          startTime: performance.now(),
          duration: prefersReducedMotionRef.current ? 0 : 320,
        };
      }
    }

    window.setTimeout(() => {
      didDragRef.current = false;
    }, 80);
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepByCards(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepByCards(1);
    }
  };

  const handleFocusCapture = () => {
    isFocusedWithinRef.current = true;
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      isFocusedWithinRef.current = false;
    }
  };

  if (items.length === 0) return null;

  const effectivelyPaused = isUserPaused || prefersReducedMotion;

  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20"
    >
      {/* Aligned Editorial Heading + Carousel Controls */}
      <div
        ref={headerContainerRef}
        className="mx-auto max-w-[1180px] px-5 sm:px-7"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-6 sm:mb-8">
          <SectionHeading
            label={projects.eyebrow}
            title={projects.heading}
            className="mb-0"
          />

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setIsUserPaused((prev) => !prev)}
                aria-pressed={isUserPaused}
                aria-label={isUserPaused ? "Resume auto-sliding" : "Pause auto-sliding"}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/45 text-[12px] font-semibold text-[#5E534F] hover:text-[#8A4E57] hover:border-[#A66770] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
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
              onClick={() => stepByCards(-1)}
              aria-label="Previous project"
              className="h-11 w-11 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/45 text-[#241D1B] inline-flex items-center justify-center shadow-[0_10px_24px_-12px_rgba(72,48,42,0.16)] hover:bg-[#A66770] hover:text-[#FFFDF9] hover:border-[#A66770] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepByCards(1)}
              aria-label="Next project"
              className="h-11 w-11 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/45 text-[#241D1B] inline-flex items-center justify-center shadow-[0_10px_24px_-12px_rgba(72,48,42,0.16)] hover:bg-[#A66770] hover:text-[#FFFDF9] hover:border-[#A66770] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects showcase"
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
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
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={finishTouchSwipe}
        onTouchCancel={finishTouchSwipe}
        style={{ touchAction: "pan-y" }}
        className="relative w-full overflow-hidden py-6 -my-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]/60"
      >
        {/* Subtle Editorial Edge Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 md:w-16 xl:w-24 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/70 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 md:w-16 xl:w-24 bg-gradient-to-l from-[#FAF7F2] via-[#FAF7F2]/70 to-transparent z-10"
        />

        <div
          ref={trackRef}
          className="flex items-stretch will-change-transform"
        >
          {trackEntries.map((entry) => {
            const { project, isPrimary, key, flatIndex } = entry;
            const visibleTechs = project.technologies.slice(0, MAX_VISIBLE_CARD_TECHS);
            const hiddenTechCount = project.technologies.length - visibleTechs.length;

            return (
              <article
                key={key}
                ref={(el) => {
                  cardRefs.current[flatIndex] = el;
                }}
                aria-hidden={!isPrimary}
                className="group shrink-0 w-[78vw] max-w-[308px] sm:max-w-none sm:w-[332px] lg:w-[336px] xl:w-[348px] mr-4 sm:mr-5 lg:mr-6 rounded-[1.85rem] bg-[#FFFDF9] border border-[#C9AA7A]/36 p-4 sm:p-5 editorial-shadow flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#A66770]/55 hover:shadow-[0_26px_54px_-18px_rgba(138,78,87,0.20)]"
              >
                <button
                  type="button"
                  tabIndex={isPrimary ? 0 : -1}
                  onFocus={() => ensureCardVisibleOnFocus(cardRefs.current[flatIndex])}
                  onClick={() => {
                    if (!didDragRef.current) {
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`Inspect details for ${project.title}`}
                  className="text-left w-full flex-1 flex flex-col cursor-pointer rounded-[1.25rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
                >
                  <ProjectCardMedia
                    project={project}
                    className="aspect-[16/9] w-full rounded-[1.25rem] mb-3.5"
                  />

                  <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-semibold tracking-[0.02em] ${getProjectStatusStyle(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#8C7F7A] group-hover:text-[#8A4E57] transition-colors">
                      <span>Details</span>
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="px-1 flex-1 flex flex-col">
                    <h3 className="text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] leading-snug text-[#241D1B] group-hover:text-[#8A4E57] transition-colors mb-2 line-clamp-2">
                      {project.title}
                    </h3>

                    <p className="text-[13.5px] leading-relaxed text-[#5E534F] mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {visibleTechs.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F4EDE3] text-[#5E534F] border border-[#C9AA7A]/25"
                        >
                          <TechIcon name={tech} className="h-3 w-3 shrink-0" />
                          <span>{tech}</span>
                        </span>
                      ))}
                      {hiddenTechCount > 0 && (
                        <span className="inline-flex items-center text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FAF7F2] text-[#8A4E57] border border-[#C9AA7A]/28">
                          +{hiddenTechCount} more
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                <div className="px-1 pt-3.5 mt-4 border-t border-[#C9AA7A]/25 flex flex-wrap items-center gap-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isPrimary ? 0 : -1}
                    onFocus={() => ensureCardVisibleOnFocus(cardRefs.current[flatIndex])}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#241D1B] hover:text-[#8A4E57] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] rounded-sm"
                  >
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isPrimary ? 0 : -1}
                      onFocus={() => ensureCardVisibleOnFocus(cardRefs.current[flatIndex])}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#8A4E57] hover:text-[#241D1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] rounded-sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Subtle Progress Indicator & Helper Cue */}
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7 mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2" aria-label="Slide position">
          {items.map((proj, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => goToProject(idx)}
                aria-label={`Jump to ${proj.title}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] ${
                  isActive
                    ? "w-7 bg-[#A66770]"
                    : "w-2 bg-[#C9AA7A]/45 hover:bg-[#A66770]/60"
                }`}
              />
            );
          })}
        </div>

        <p className="text-[12px] text-[#8C7F7A]">
          {items.length} selected {items.length === 1 ? "project" : "projects"}
          <span className="hidden sm:inline"> · Hover or focus to pause</span> · Click any card for details
        </p>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
