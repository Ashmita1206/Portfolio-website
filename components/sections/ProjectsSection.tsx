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
  Code2,
  Globe,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  GitHubRepoItem,
  ProjectCategory,
  ProjectStatus,
} from "@/content/github-catalog";
import { portfolioData } from "@/content/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import ProjectCardMedia, { getProjectStatusStyle } from "./ProjectCardMedia";
import ProjectDetailModal from "./ProjectDetailModal";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "AI / ML",
  "Web Development",
  "Backend",
  "Data Science",
  "Generative AI / LLMs",
  "Developer Tools",
  "Other",
];

const STATUSES: ("All" | ProjectStatus)[] = [
  "All",
  "Completed",
  "In Progress",
  "Experimental",
  "Archived",
];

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
  bufferLeftPx: number;
  cycleWidth: number;
  totalWidth: number;
  stageWidth: number;
  stride: number;
}

interface ProjectsSectionProps {
  initialRepos: GitHubRepoItem[];
  source: "live-github" | "verified-snapshot";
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

function formatMonthYear(iso: string) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

/**
 * Unified GitHub projects section with live search, multi-category & repository filters
 * above an adaptive horizontal auto-sliding carousel and accessible detail modal.
 */
export default function ProjectsSection({
  initialRepos,
  source,
}: ProjectsSectionProps) {
  const { projects } = portfolioData;

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Filter & Search States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProjectStatus>("All");
  const [onlyOriginal, setOnlyOriginal] = useState(false);
  const [onlyDeployed, setOnlyDeployed] = useState(false);

  // Carousel & Modal States
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [canScroll, setCanScroll] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepoItem | null>(null);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialRepos.filter((repo) => {
      if (selectedCategory !== "All" && !repo.categories.includes(selectedCategory)) {
        return false;
      }
      if (selectedStatus !== "All" && repo.status !== selectedStatus) {
        return false;
      }
      if (onlyOriginal && repo.fork) return false;
      if (onlyDeployed && !repo.demoUrl) return false;

      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        (repo.displayTitle ?? "").toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q) ||
        repo.technologies.some((t) => t.toLowerCase().includes(q)) ||
        repo.categories.some((c) => c.toLowerCase().includes(q)) ||
        repo.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [
    initialRepos,
    searchQuery,
    selectedCategory,
    selectedStatus,
    onlyOriginal,
    onlyDeployed,
  ]);

  const isFiltering =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "All" ||
    selectedStatus !== "All" ||
    onlyOriginal ||
    onlyDeployed;

  const isLoopMode = filteredRepos.length >= 3;

  // Build adaptive track: NO duplication for 1-2 items; minimal prefix/suffix edge buffers for 3+ items.
  const { trackEntries, prefixCount } = useMemo(() => {
    const n = filteredRepos.length;
    if (n === 0) {
      return {
        trackEntries: [] as {
          key: string;
          repo: GitHubRepoItem;
          isPrimary: boolean;
          flatIndex: number;
        }[],
        prefixCount: 0,
      };
    }

    if (n < 3) {
      return {
        trackEntries: filteredRepos.map((repo, idx) => ({
          key: `single-${repo.name}`,
          repo,
          isPrimary: true,
          flatIndex: idx,
        })),
        prefixCount: 0,
      };
    }

    const prefixLen = 4;
    const suffixLen = n <= 5 ? 6 : 5;
    const prefixRepos: GitHubRepoItem[] = [];
    for (let i = prefixLen; i > 0; i--) {
      prefixRepos.push(filteredRepos[(n - (i % n)) % n]);
    }
    const suffixRepos: GitHubRepoItem[] = [];
    for (let i = 0; i < suffixLen; i++) {
      suffixRepos.push(filteredRepos[i % n]);
    }

    const combined = [
      ...prefixRepos.map((repo, idx) => ({
        key: `prefix-${idx}-${repo.name}`,
        repo,
        isPrimary: false,
      })),
      ...filteredRepos.map((repo) => ({
        key: `primary-${repo.name}`,
        repo,
        isPrimary: true,
      })),
      ...suffixRepos.map((repo, idx) => ({
        key: `suffix-${idx}-${repo.name}`,
        repo,
        isPrimary: false,
      })),
    ].map((entry, flatIndex) => ({ ...entry, flatIndex }));

    return { trackEntries: combined, prefixCount: prefixLen };
  }, [filteredRepos]);

  const datasetSignature = useMemo(
    () =>
      `${selectedCategory}|${selectedStatus}|${onlyOriginal}|${onlyDeployed}|${searchQuery.trim()}|${filteredRepos.length}`,
    [
      selectedCategory,
      selectedStatus,
      onlyOriginal,
      onlyDeployed,
      searchQuery,
      filteredRepos.length,
    ]
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const headerContainerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const offsetRef = useRef(0);
  const metricsRef = useRef<TrackMetrics>({
    bufferLeftPx: 0,
    cycleWidth: 0,
    totalWidth: 0,
    stageWidth: 0,
    stride: 360,
  });
  const leftGutterRef = useRef(20);
  const activeSignatureRef = useRef("");
  const stepAnimRef = useRef<StepAnimation | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const cooldownUntilRef = useRef(0);

  const isHoveredRef = useRef(false);
  const canHoverRef = useRef(false);
  const isFocusedWithinRef = useRef(false);
  const isInViewRef = useRef(false);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const isUserPausedRef = useRef(isUserPaused);
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  const modalOpenRef = useRef(false);
  const isLoopModeRef = useRef(isLoopMode);
  const canScrollRef = useRef(canScroll);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    isUserPausedRef.current = isUserPaused;
  }, [isUserPaused]);

  useEffect(() => {
    prefersReducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    modalOpenRef.current = Boolean(selectedRepo);
  }, [selectedRepo]);

  useEffect(() => {
    isLoopModeRef.current = isLoopMode;
  }, [isLoopMode]);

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
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [filteredRepos.length]);

  const wrapLoopOffset = useCallback((rawOffset: number): number => {
    const { bufferLeftPx, cycleWidth } = metricsRef.current;
    if (!isLoopModeRef.current || cycleWidth <= 0) return rawOffset;

    const minOffset = bufferLeftPx - leftGutterRef.current;
    const maxOffset = minOffset + cycleWidth;
    let next = rawOffset;
    while (next >= maxOffset) next -= cycleWidth;
    while (next < minOffset) next += cycleWidth;
    return next;
  }, []);

  const clampBoundedOffset = useCallback((rawOffset: number): number => {
    const { totalWidth, stageWidth } = metricsRef.current;
    const minOffset = -leftGutterRef.current;
    const maxOffset = Math.max(minOffset, totalWidth - stageWidth + leftGutterRef.current);
    return Math.min(maxOffset, Math.max(minOffset, rawOffset));
  }, []);

  const normalizeOffset = useCallback(
    (rawOffset: number): number =>
      isLoopModeRef.current ? wrapLoopOffset(rawOffset) : clampBoundedOffset(rawOffset),
    [clampBoundedOffset, wrapLoopOffset]
  );

  const syncActiveIndicator = useCallback(
    (rawOffset: number) => {
      const n = filteredRepos.length;
      if (n === 0) return;

      const { bufferLeftPx, cycleWidth, stride } = metricsRef.current;
      if (stride <= 0) return;

      let idx = 0;
      if (isLoopModeRef.current && cycleWidth > 0) {
        const rel = rawOffset + leftGutterRef.current - bufferLeftPx + stride * 0.35;
        const wrapped = ((rel % cycleWidth) + cycleWidth) % cycleWidth;
        idx = Math.floor(wrapped / stride) % n;
      } else {
        const rel = rawOffset + leftGutterRef.current + stride * 0.35;
        idx = Math.max(0, Math.min(n - 1, Math.floor(rel / stride)));
      }

      if (idx !== activeIndexRef.current) {
        activeIndexRef.current = idx;
        setActiveIndex(idx);
      }
    },
    [filteredRepos.length]
  );

  const applyTransform = useCallback(
    (nextOffset: number) => {
      offsetRef.current = nextOffset;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-nextOffset}px, 0, 0)`;
      }
      syncActiveIndicator(nextOffset);
    },
    [syncActiveIndicator]
  );

  const measureLayout = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const headerRect = headerContainerRef.current?.getBoundingClientRect();
    if (headerRect) {
      const sidePad = window.innerWidth >= 640 ? 28 : 20;
      leftGutterRef.current = Math.max(0, headerRect.left - stageRect.left + sidePad);
    }

    const n = filteredRepos.length;
    if (n === 0) {
      metricsRef.current = {
        bufferLeftPx: 0,
        cycleWidth: 0,
        totalWidth: 0,
        stageWidth: stageRect.width,
        stride: 360,
      };
      canScrollRef.current = false;
      setCanScroll(false);
      applyTransform(0);
      return;
    }

    const firstCard = cardRefs.current[0];
    const secondCard = cardRefs.current[1];
    if (!firstCard) return;

    const stride = secondCard
      ? secondCard.offsetLeft - firstCard.offsetLeft
      : firstCard.offsetWidth + (window.innerWidth >= 1024 ? 24 : 20);

    let bufferLeftPx = 0;
    let cycleWidth = n * stride;

    if (n >= 3) {
      const primaryStartCard = cardRefs.current[prefixCount];
      const suffixStartCard = cardRefs.current[prefixCount + n];
      if (primaryStartCard && suffixStartCard) {
        bufferLeftPx = primaryStartCard.offsetLeft - firstCard.offsetLeft;
        cycleWidth = suffixStartCard.offsetLeft - primaryStartCard.offsetLeft;
      }
    }

    const lastPrimaryCard = cardRefs.current[prefixCount + n - 1];
    const naturalSetWidth = lastPrimaryCard
      ? lastPrimaryCard.offsetLeft +
        lastPrimaryCard.offsetWidth -
        (cardRefs.current[prefixCount]?.offsetLeft ?? 0)
      : cycleWidth;

    const usableViewportWidth = Math.max(0, stageRect.width - leftGutterRef.current * 1.1);
    const needsScroll = n >= 3 || naturalSetWidth > usableViewportWidth + 16;

    metricsRef.current = {
      bufferLeftPx,
      cycleWidth,
      totalWidth: naturalSetWidth,
      stageWidth: stageRect.width,
      stride,
    };

    canScrollRef.current = needsScroll;
    setCanScroll(needsScroll);

    if (activeSignatureRef.current !== datasetSignature) {
      activeSignatureRef.current = datasetSignature;
      stepAnimRef.current = null;
      const resetTarget = n >= 3 ? bufferLeftPx - leftGutterRef.current : -leftGutterRef.current;
      applyTransform(resetTarget);
    } else {
      applyTransform(normalizeOffset(offsetRef.current));
    }
  }, [applyTransform, datasetSignature, filteredRepos.length, normalizeOffset, prefixCount]);

  // Measure DOM dimensions on dataset changes & viewport resizing.
  useEffect(() => {
    const rafMeasure = window.requestAnimationFrame(() => {
      measureLayout();
    });

    const observer = new ResizeObserver(() => {
      measureLayout();
    });
    if (stageRef.current) observer.observe(stageRef.current);
    if (trackRef.current) observer.observe(trackRef.current);

    return () => {
      window.cancelAnimationFrame(rafMeasure);
      observer.disconnect();
    };
  }, [measureLayout]);

  // Continuous GPU transform loop (60fps without React re-renders).
  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      const dt = lastFrameRef.current ? Math.min(0.05, (now - lastFrameRef.current) / 1000) : 0;
      lastFrameRef.current = now;

      if (
        !isDraggingRef.current &&
        canScrollRef.current &&
        metricsRef.current.stride > 0
      ) {
        const anim = stepAnimRef.current;

        if (anim) {
          const progress =
            anim.duration <= 0 ? 1 : Math.min(1, (now - anim.startTime) / anim.duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = anim.from + (anim.to - anim.from) * eased;

          if (progress >= 1) {
            stepAnimRef.current = null;
            applyTransform(normalizeOffset(anim.to));
          } else {
            applyTransform(current);
          }
        } else if (isLoopModeRef.current && metricsRef.current.cycleWidth > 0) {
          const pointerHovering =
            isHoveredRef.current ||
            (canHoverRef.current && Boolean(stageRef.current?.matches(":hover")));

          const shouldAutoplay =
            isInViewRef.current &&
            !pointerHovering &&
            !isFocusedWithinRef.current &&
            !isUserPausedRef.current &&
            !prefersReducedMotionRef.current &&
            !modalOpenRef.current &&
            now >= cooldownUntilRef.current;

          if (shouldAutoplay) {
            const next = wrapLoopOffset(offsetRef.current + AUTOPLAY_SPEED_PX_PER_SEC * dt);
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
  }, [applyTransform, normalizeOffset, wrapLoopOffset]);

  const stepByCards = useCallback(
    (direction: -1 | 1) => {
      const { bufferLeftPx, cycleWidth, stride } = metricsRef.current;
      if (!canScrollRef.current || stride <= 0) return;

      cooldownUntilRef.current = performance.now() + MANUAL_PAUSE_COOLDOWN_MS;
      const baseTarget = stepAnimRef.current ? stepAnimRef.current.to : offsetRef.current;

      if (!isLoopModeRef.current) {
        const clampedTo = clampBoundedOffset(baseTarget + direction * stride);
        stepAnimRef.current = {
          from: offsetRef.current,
          to: clampedTo,
          startTime: performance.now(),
          duration: prefersReducedMotionRef.current ? 0 : STEP_DURATION_MS,
        };
        return;
      }

      let from = offsetRef.current;
      let to = baseTarget + direction * stride;

      // Keep movement cleanly inside the prefix+primary+suffix window without hitting seam edges.
      const safeMin = Math.max(0, bufferLeftPx - stride * 2.5);
      const safeMax = bufferLeftPx + cycleWidth + stride * 1.5;

      while (to < safeMin && cycleWidth > 0) {
        from += cycleWidth;
        to += cycleWidth;
      }
      while (to > safeMax && cycleWidth > 0) {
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
    [applyTransform, clampBoundedOffset]
  );

  const ensureCardVisibleOnFocus = useCallback((cardEl: HTMLElement | null) => {
    if (!cardEl || !stageRef.current || !canScrollRef.current) return;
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
  }, []);

  // Touch drag handling with pan-y vertical scroll preservation.
  const touchStateRef = useRef<{
    startX: number;
    startY: number;
    startOffset: number;
    axis: "x" | "y" | null;
    lastDx: number;
  } | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canScrollRef.current || e.touches.length !== 1) return;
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
    if (!state || !canScrollRef.current || e.touches.length !== 1) return;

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
      applyTransform(normalizeOffset(state.startOffset - dx));
    }
  };

  const finishTouchSwipe = () => {
    const state = touchStateRef.current;
    touchStateRef.current = null;
    if (!state) return;

    const wasHorizontal = state.axis === "x";
    isDraggingRef.current = false;
    cooldownUntilRef.current = performance.now() + MANUAL_PAUSE_COOLDOWN_MS;

    if (wasHorizontal && canScrollRef.current) {
      const { stride } = metricsRef.current;
      if (stride > 0 && Math.abs(state.lastDx) > 36) {
        const direction: -1 | 1 = state.lastDx < 0 ? 1 : -1;
        const remainder = stride - (Math.abs(state.lastDx) % stride);
        const step = direction * Math.max(72, Math.min(stride, remainder));
        const target = isLoopModeRef.current
          ? offsetRef.current + step
          : clampBoundedOffset(offsetRef.current + step);

        stepAnimRef.current = {
          from: offsetRef.current,
          to: target,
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
    if (!canScrollRef.current) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepByCards(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepByCards(1);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedStatus("All");
    setOnlyOriginal(false);
    setOnlyDeployed(false);
    setActiveIndex(0);
  };

  const deployedCount = useMemo(
    () => initialRepos.filter((r) => Boolean(r.demoUrl)).length,
    [initialRepos]
  );

  const effectivelyPaused = isUserPaused || prefersReducedMotion;

  return (
    <section
      id="projects"
      aria-label="Projects and GitHub Showcase"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      {/* 1. Projects Heading + 2. Short Intro + 3. Search + 4. Category Filters + 5. Additional Filters */}
      <div
        ref={headerContainerRef}
        className="mx-auto max-w-[1180px] px-5 sm:px-7"
      >
        <SectionHeading
          label={projects.eyebrow}
          title={projects.heading}
          className="mb-3"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <p className="max-w-[66ch] text-[15px] sm:text-[15.5px] leading-relaxed text-[#5E534F]">
            {projects.intro} ({initialRepos.length} repositories synced ·{" "}
            {deployedCount} verified live deployments).
          </p>

          <span className="text-[11.5px] font-medium px-3 py-1 rounded-full bg-[#F4EDE3] border border-[#C9AA7A]/35 text-[#8C7F7A]">
            {source === "live-github"
              ? "Synced via GitHub API"
              : "Verified GitHub snapshot"}
          </span>
        </div>

        {/* Search Bar + Category & Repository Filters */}
        <div className="rounded-[1.75rem] bg-[#FFFDF9] border border-[#C9AA7A]/35 p-4 sm:p-5 editorial-shadow mb-6 space-y-4">
          {/* 3. Search Input */}
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8C7F7A]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="Search repositories by name, description, technology, or tag..."
              aria-label="Search GitHub repositories"
              className="w-full h-11 pl-10 pr-10 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/40 text-[14px] text-[#241D1B] placeholder:text-[#8C7F7A] focus:outline-none focus:border-[#A66770] transition-colors"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveIndex(0);
                }}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full inline-flex items-center justify-center text-[#8C7F7A] hover:text-[#241D1B] hover:bg-[#F4EDE3] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* 4. Category Filters (Multi-category matching) */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveIndex(0);
                  }}
                  aria-pressed={active}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] ${
                    active
                      ? "bg-[#A66770] text-[#FFFDF9] shadow-[0_8px_18px_-10px_rgba(138,78,87,0.75)]"
                      : "bg-[#FAF7F2] border border-[#C9AA7A]/35 text-[#5E534F] hover:text-[#241D1B] hover:border-[#A66770]/50"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* 5. Additional Repository Filters + Carousel Navigation Bar */}
          <div className="pt-3 border-t border-[#C9AA7A]/22 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <label className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/35 text-[12.5px] font-medium text-[#241D1B] cursor-pointer select-none hover:border-[#A66770]/55 transition-colors">
                <input
                  type="checkbox"
                  checked={onlyOriginal}
                  onChange={(e) => {
                    setOnlyOriginal(e.target.checked);
                    setActiveIndex(0);
                  }}
                  className="accent-[#A66770] h-3.5 w-3.5 rounded"
                />
                <span>Original Only</span>
              </label>

              <label className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/35 text-[12.5px] font-medium text-[#241D1B] cursor-pointer select-none hover:border-[#A66770]/55 transition-colors">
                <input
                  type="checkbox"
                  checked={onlyDeployed}
                  onChange={(e) => {
                    setOnlyDeployed(e.target.checked);
                    setActiveIndex(0);
                  }}
                  className="accent-[#A66770] h-3.5 w-3.5 rounded"
                />
                <span>Deployed Live</span>
              </label>

              <select
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value as "All" | ProjectStatus);
                  setActiveIndex(0);
                }}
                aria-label="Filter projects by status"
                className="h-9 px-3.5 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/40 text-[12.5px] font-medium text-[#241D1B] focus:outline-none focus:border-[#A66770] cursor-pointer"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status === "All" ? "All Statuses" : status}
                  </option>
                ))}
              </select>

              {isFiltering && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-semibold text-[#8A4E57] hover:bg-[#F4EAEB] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Carousel Controls cleanly placed outside cards (hidden when unneeded) */}
            {filteredRepos.length > 0 && canScroll && (
              <div className="flex items-center gap-2 ml-auto">
                {isLoopMode && !prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={() => setIsUserPaused((prev) => !prev)}
                    aria-pressed={isUserPaused}
                    aria-label={
                      isUserPaused ? "Resume auto-sliding" : "Pause auto-sliding"
                    }
                    className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/45 text-[12px] font-semibold text-[#5E534F] hover:text-[#8A4E57] hover:border-[#A66770] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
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
                  className="h-10 w-10 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/45 text-[#241D1B] inline-flex items-center justify-center hover:bg-[#A66770] hover:text-[#FFFDF9] hover:border-[#A66770] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
                >
                  <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => stepByCards(1)}
                  aria-label="Next project"
                  className="h-10 w-10 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/45 text-[#241D1B] inline-flex items-center justify-center hover:bg-[#A66770] hover:text-[#FFFDF9] hover:border-[#A66770] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
                >
                  <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 6. Horizontal Project Carousel or Clean Empty State */}
      {filteredRepos.length === 0 ? (
        <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
          <div className="rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/35 p-10 text-center editorial-shadow">
            <p className="text-[16px] font-semibold text-[#241D1B] mb-2">
              No repositories match your current search or filter combination.
            </p>
            <p className="text-[13.5px] text-[#5E534F] mb-5">
              Try broadening your search keyword or clearing active filters.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-full bg-[#A66770] text-[#FFFDF9] text-[13.5px] font-semibold hover:bg-[#8A4E57] transition-colors cursor-pointer"
            >
              Show all {initialRepos.length} repositories
            </button>
          </div>
        </div>
      ) : (
        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="GitHub repositories showcase"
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
          onTouchEnd={finishTouchSwipe}
          onTouchCancel={finishTouchSwipe}
          style={{ touchAction: "pan-y" }}
          className="relative w-full overflow-hidden py-6 -my-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]/60"
        >
          {/* Edge Fade Masks shown when carousel overflows viewport */}
          {canScroll && isLoopMode && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 md:w-16 xl:w-24 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/75 to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 md:w-16 xl:w-24 bg-gradient-to-l from-[#FAF7F2] via-[#FAF7F2]/75 to-transparent z-10"
              />
            </>
          )}

          <div
            ref={trackRef}
            className="flex items-stretch will-change-transform"
          >
            {trackEntries.map((entry) => {
              const { repo, isPrimary, key, flatIndex } = entry;
              const visibleTechs = repo.technologies.slice(0, MAX_VISIBLE_CARD_TECHS);
              const hiddenTechCount = repo.technologies.length - visibleTechs.length;
              const titleText = repo.displayTitle || repo.name;
              const updatedLabel = formatMonthYear(repo.updatedAt);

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
                    onFocus={() =>
                      ensureCardVisibleOnFocus(cardRefs.current[flatIndex])
                    }
                    onClick={() => {
                      if (!didDragRef.current) {
                        setSelectedRepo(repo);
                      }
                    }}
                    aria-label={`Inspect details for ${titleText}`}
                    className="text-left w-full flex-1 flex flex-col cursor-pointer rounded-[1.25rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
                  >
                    <ProjectCardMedia
                      repo={repo}
                      className="aspect-[16/9] w-full rounded-[1.25rem] mb-3.5"
                    />

                    {/* Status + Deployment / Origin Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-semibold tracking-[0.02em] ${getProjectStatusStyle(
                          repo.status
                        )}`}
                      >
                        {repo.status}
                      </span>

                      <div className="inline-flex items-center gap-2 text-[11px]">
                        {repo.demoUrl ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#2F6841]">
                            <Globe className="h-3 w-3" aria-hidden="true" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-medium text-[#8C7F7A]">
                            <Code2 className="h-3 w-3" aria-hidden="true" />
                            Source
                          </span>
                        )}
                        <span className="text-[#C9AA7A]">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#8C7F7A] group-hover:text-[#8A4E57] transition-colors">
                          <span>Details</span>
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    <div className="px-1 flex-1 flex flex-col">
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="text-[17.5px] sm:text-[18.5px] font-bold tracking-[-0.02em] leading-snug text-[#241D1B] group-hover:text-[#8A4E57] transition-colors line-clamp-2">
                          {titleText}
                        </h3>
                        {repo.fork && (
                          <span className="text-[10.5px] font-medium text-[#8C7F7A] shrink-0">
                            Fork
                          </span>
                        )}
                      </div>

                      <p className="text-[13.5px] leading-relaxed text-[#5E534F] mb-3.5 line-clamp-3">
                        {repo.description}
                      </p>

                      {/* Verified Tech Stack Pills */}
                      <div className="mt-auto flex flex-wrap items-center gap-1.5">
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

                  {/* Repository Footer: Links + Stars/Date */}
                  <div className="px-1 pt-3.5 mt-3.5 border-t border-[#C9AA7A]/25 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-4">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isPrimary ? 0 : -1}
                        onFocus={() =>
                          ensureCardVisibleOnFocus(cardRefs.current[flatIndex])
                        }
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#241D1B] hover:text-[#8A4E57] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] rounded-sm"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      {repo.demoUrl && (
                        <a
                          href={repo.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isPrimary ? 0 : -1}
                          onFocus={() =>
                            ensureCardVisibleOnFocus(cardRefs.current[flatIndex])
                          }
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#8A4E57] hover:text-[#241D1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770] rounded-sm"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <div className="inline-flex items-center gap-2 text-[11px] text-[#8C7F7A]">
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-0.5">
                          <Star className="h-3 w-3 text-[#C9AA7A]" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      )}
                      {updatedLabel && <span>{updatedLabel}</span>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* 7. Bottom Count & Slide Indicators */}
      {filteredRepos.length > 0 && (
        <div className="mx-auto max-w-[1180px] px-5 sm:px-7 mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-[12.5px] font-semibold text-[#5E534F]">
              Showing {filteredRepos.length} of {initialRepos.length} repositories
            </span>

            {canScroll && (
              <span className="text-[12px] font-medium px-2.5 py-0.5 rounded-full bg-[#F4EDE3] border border-[#C9AA7A]/30 text-[#8A4E57] tabular-nums">
                {activeIndex + 1} / {filteredRepos.length}
              </span>
            )}
          </div>

          <p className="text-[12px] text-[#8C7F7A]">
            {isLoopMode && canScroll ? (
              <>
                <span className="hidden sm:inline">Hover or focus to pause · </span>
                Click any card for project details
              </>
            ) : (
              "Click any card for project details"
            )}
          </p>
        </div>
      )}

      <ProjectDetailModal
        repo={selectedRepo}
        onClose={() => setSelectedRepo(null)}
      />
    </section>
  );
}
