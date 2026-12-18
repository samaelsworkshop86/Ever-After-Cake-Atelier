import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { FramedCakeImage } from '../components/FramedCakeImage';
import {
  GALLERY_CATEGORIES,
  WEDDING_CAKES,
  type GalleryCategory,
} from '../data/cakes';
import type { AppRoute } from '../utils/router';

interface GalleryPageProps {
  initialCategory?: string | null;
  onNavigate: (route: AppRoute, query?: Record<string, string>) => void;
}

const SLIDE_INTERVAL_MS = 4000;
const GLIDE_DURATION_MS = 780;
const PEEK_OPACITY = 0.38;
const PEEK_SCALE = 0.95;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function GalleryPage({ initialCategory, onNavigate }: GalleryPageProps) {
  const validInitialCategory = useMemo<GalleryCategory>(() => {
    if (!initialCategory) return 'All';
    const match = GALLERY_CATEGORIES.find(
      (cat) => cat.toLowerCase() === initialCategory.toLowerCase()
    );
    return match || 'All';
  }, [initialCategory]);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>(validInitialCategory);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion);
  const [isHovered, setIsHovered] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isDraggingMouse, setIsDraggingMouse] = useState(false);
  const [isSnappingDisabled, setIsSnappingDisabled] = useState(false);
  const [trackFadeHidden, setTrackFadeHidden] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const [intervalProgress, setIntervalProgress] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIndexRef = useRef(0);
  const cycleStartRef = useRef<number>(Date.now());
  const animFrameRef = useRef<number | null>(null);
  const isProgrammaticRef = useRef(false);
  const lastProgrammaticEndRef = useRef<number>(0);
  const scrollSettleTimerRef = useRef<number | null>(null);
  const wrapTimeoutRefs = useRef<number[]>([]);

  // Mouse drag refs
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    hasDragged: false,
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      const reduced = media.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setIsPlaying(false);
        setIntervalProgress(0);
      }
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return WEDDING_CAKES;
    return WEDDING_CAKES.filter((item) => item.categories.includes(activeCategory));
  }, [activeCategory]);

  const safeIndex = activeIndex < filteredItems.length ? activeIndex : 0;
  activeIndexRef.current = safeIndex;

  const activeItem = filteredItems[safeIndex] || WEDDING_CAKES[0];
  const nextIndex = filteredItems.length > 0 ? (safeIndex + 1) % filteredItems.length : 0;
  const upcomingIndex = filteredItems.length > 0 ? (safeIndex + 2) % filteredItems.length : 0;
  const prevIndex =
    filteredItems.length > 0
      ? (safeIndex - 1 + filteredItems.length) % filteredItems.length
      : 0;

  const clearWrapTimeouts = useCallback(() => {
    wrapTimeoutRefs.current.forEach((id) => window.clearTimeout(id));
    wrapTimeoutRefs.current = [];
  }, []);

  const cancelGlide = useCallback(() => {
    if (animFrameRef.current !== null) {
      window.cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    isProgrammaticRef.current = false;
    setIsSnappingDisabled(false);
  }, []);

  const getCardCenterScrollLeft = useCallback((index: number): number => {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return 0;
    const target = card.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    return Math.max(0, Math.min(maxScroll, target));
  }, []);

  // Real-time visual fade + scale based on distance from track center
  const updateCardVisuals = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = cardRefs.current;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    const firstCard = cards[0];
    const secondCard = cards[1];
    const stepSize =
      firstCard && secondCard
        ? Math.abs(secondCard.offsetLeft - firstCard.offsetLeft)
        : (firstCard?.offsetWidth || 260) + 16;

    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    for (let i = 0; i < filteredItems.length; i++) {
      const card = cards[i];
      if (!card) continue;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distancePx = Math.abs(cardCenter - trackCenter);

      if (distancePx < minDistance) {
        minDistance = distancePx;
        closestIdx = i;
      }

      const norm = Math.min(1, distancePx / Math.max(1, stepSize));
      const opacity = 1 - norm * (1 - PEEK_OPACITY);
      const scale = 1 - norm * (1 - PEEK_SCALE);

      card.style.opacity = opacity.toFixed(3);
      card.style.transform = `scale(${scale.toFixed(4)})`;
    }

    if (!isProgrammaticRef.current && closestIdx !== activeIndexRef.current) {
      activeIndexRef.current = closestIdx;
      setActiveIndex(closestIdx);
    }
  }, [filteredItems.length]);

  const jumpToCardInstant = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      cancelGlide();
      lastProgrammaticEndRef.current = performance.now();
      track.scrollLeft = getCardCenterScrollLeft(index);
      activeIndexRef.current = index;
      setActiveIndex(index);
      updateCardVisuals();
    },
    [cancelGlide, getCardCenterScrollLeft, updateCardVisuals]
  );

  const glideToCard = useCallback(
    (targetIdx: number, isWrap = false) => {
      const track = trackRef.current;
      if (!track || filteredItems.length === 0) return;

      clearWrapTimeouts();
      cancelGlide();

      if (prefersReducedMotion) {
        jumpToCardInstant(targetIdx);
        return;
      }

      if (isWrap && filteredItems.length > 1) {
        isProgrammaticRef.current = true;
        setTrackFadeHidden(true);
        const t1 = window.setTimeout(() => {
          if (!trackRef.current) return;
          trackRef.current.scrollLeft = getCardCenterScrollLeft(targetIdx);
          activeIndexRef.current = targetIdx;
          setActiveIndex(targetIdx);
          updateCardVisuals();
          setTrackFadeHidden(false);
          const t2 = window.setTimeout(() => {
            lastProgrammaticEndRef.current = performance.now();
            isProgrammaticRef.current = false;
          }, 360);
          wrapTimeoutRefs.current.push(t2);
        }, 280);
        wrapTimeoutRefs.current.push(t1);
        return;
      }

      const startLeft = track.scrollLeft;
      const targetLeft = getCardCenterScrollLeft(targetIdx);
      const delta = targetLeft - startLeft;

      activeIndexRef.current = targetIdx;
      setActiveIndex(targetIdx);

      if (Math.abs(delta) < 1) {
        lastProgrammaticEndRef.current = performance.now();
        track.scrollLeft = targetLeft;
        updateCardVisuals();
        return;
      }

      isProgrammaticRef.current = true;
      setIsSnappingDisabled(true);
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / GLIDE_DURATION_MS);
        const eased = easeInOutCubic(progress);

        if (trackRef.current) {
          trackRef.current.scrollLeft = startLeft + delta * eased;
          updateCardVisuals();
        }

        if (progress < 1) {
          animFrameRef.current = window.requestAnimationFrame(step);
        } else {
          animFrameRef.current = null;
          lastProgrammaticEndRef.current = performance.now();
          isProgrammaticRef.current = false;
          setIsSnappingDisabled(false);
          updateCardVisuals();
        }
      };

      animFrameRef.current = window.requestAnimationFrame(step);
    },
    [
      cancelGlide,
      clearWrapTimeouts,
      filteredItems.length,
      getCardCenterScrollLeft,
      jumpToCardInstant,
      prefersReducedMotion,
      updateCardVisuals,
    ]
  );

  // Sync initial category route param & rebuild carousel from first card
  useEffect(() => {
    setActiveCategory(validInitialCategory);
    setActiveIndex(0);
    setIntervalProgress(0);
    if (!prefersReducedMotion) {
      setIsPlaying(true);
    }
    setCycleKey((k) => k + 1);
  }, [validInitialCategory, prefersReducedMotion]);

  // Reposition & recompute visuals when category changes or window resizes
  useEffect(() => {
    cardRefs.current.length = filteredItems.length;
    const raf = window.requestAnimationFrame(() => {
      jumpToCardInstant(0);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeCategory, filteredItems.length, jumpToCardInstant]);

  useEffect(() => {
    const handleResize = () => {
      if (!trackRef.current || isProgrammaticRef.current) return;
      trackRef.current.scrollLeft = getCardCenterScrollLeft(activeIndexRef.current);
      updateCardVisuals();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [getCardCenterScrollLeft, updateCardVisuals]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      cancelGlide();
      clearWrapTimeouts();
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
    };
  }, [cancelGlide, clearWrapTimeouts]);

  // Preload active, previous, next, and upcoming peeking images
  useEffect(() => {
    const indices = [safeIndex, nextIndex, upcomingIndex, prevIndex, 0];
    indices.forEach((idx) => {
      const item = filteredItems[idx];
      if (!item) return;
      const img = new window.Image();
      img.src = item.src;
    });
  }, [filteredItems, safeIndex, nextIndex, upcomingIndex, prevIndex]);

  // 4-second auto-slide timer with pause on interaction/hover & reduced-motion guard
  const shouldAutoAdvance =
    isPlaying &&
    !prefersReducedMotion &&
    !isHovered &&
    !isInteracting &&
    filteredItems.length > 1;

  useEffect(() => {
    if (!shouldAutoAdvance) {
      return;
    }

    cycleStartRef.current = Date.now();
    setIntervalProgress(0);

    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - cycleStartRef.current;
      setIntervalProgress(Math.min(1, elapsed / SLIDE_INTERVAL_MS));
    }, 40);

    const slideTimer = window.setTimeout(() => {
      const current = activeIndexRef.current;
      const next = (current + 1) % filteredItems.length;
      const isWrap = current === filteredItems.length - 1;
      glideToCard(next, isWrap);
      setCycleKey((k) => k + 1);
    }, SLIDE_INTERVAL_MS);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(slideTimer);
    };
  }, [shouldAutoAdvance, filteredItems.length, activeCategory, cycleKey, glideToCard]);

  const handleSelectCategory = (category: GalleryCategory) => {
    clearWrapTimeouts();
    cancelGlide();
    setTrackFadeHidden(false);
    setActiveCategory(category);
    setActiveIndex(0);
    setIntervalProgress(0);
    if (!prefersReducedMotion) {
      setIsPlaying(true);
    }
    setCycleKey((k) => k + 1);
  };

  const handlePrev = useCallback(() => {
    if (filteredItems.length <= 1) return;
    const current = activeIndexRef.current;
    const target = (current - 1 + filteredItems.length) % filteredItems.length;
    const isWrap = current === 0;
    glideToCard(target, isWrap);
    setIntervalProgress(0);
    setCycleKey((k) => k + 1);
  }, [filteredItems.length, glideToCard]);

  const handleNext = useCallback(() => {
    if (filteredItems.length <= 1) return;
    const current = activeIndexRef.current;
    const target = (current + 1) % filteredItems.length;
    const isWrap = current === filteredItems.length - 1;
    glideToCard(target, isWrap);
    setIntervalProgress(0);
    setCycleKey((k) => k + 1);
  }, [filteredItems.length, glideToCard]);

  const handleTogglePlay = () => {
    if (prefersReducedMotion) return;
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIntervalProgress(0);
      setIsPlaying(true);
      setCycleKey((k) => k + 1);
    }
  };

  // Native scroll / touch swipe sync
  const handleTrackScroll = () => {
    updateCardVisuals();
    if (isProgrammaticRef.current) return;
    if (performance.now() - lastProgrammaticEndRef.current < 140) return;

    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current);
    }
    scrollSettleTimerRef.current = window.setTimeout(() => {
      if (!dragStateRef.current.active) {
        setIsInteracting(false);
        setIntervalProgress(0);
        setCycleKey((k) => k + 1);
      }
    }, 160);
  };

  const handleTouchStart = () => {
    cancelGlide();
    clearWrapTimeouts();
    setTrackFadeHidden(false);
    setIsInteracting(true);
    setIntervalProgress(0);
  };

  const handleTouchEnd = () => {
    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current);
    }
    scrollSettleTimerRef.current = window.setTimeout(() => {
      setIsInteracting(false);
      setIntervalProgress(0);
      setCycleKey((k) => k + 1);
    }, 180);
  };

  // Desktop mouse drag-to-scroll with clean snap on release
  const handleMousePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return;
    cancelGlide();
    clearWrapTimeouts();
    setTrackFadeHidden(false);

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: trackRef.current.scrollLeft,
      hasDragged: false,
    };

    setIsDraggingMouse(true);
    setIsSnappingDisabled(true);
    setIsInteracting(true);
    setIntervalProgress(0);

    const handleWindowMove = (moveEvent: PointerEvent) => {
      if (!dragStateRef.current.active || !trackRef.current) return;
      const dx = moveEvent.clientX - dragStateRef.current.startX;
      if (Math.abs(dx) > 4) {
        dragStateRef.current.hasDragged = true;
      }
      trackRef.current.scrollLeft = dragStateRef.current.startScrollLeft - dx;
      updateCardVisuals();
    };

    const handleWindowUp = () => {
      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowUp);
      window.removeEventListener('pointercancel', handleWindowUp);

      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      setIsDraggingMouse(false);

      // Snap cleanly to the nearest card
      const targetIdx = activeIndexRef.current;
      glideToCard(targetIdx, false);
      setIsInteracting(false);
      setIntervalProgress(0);
      setCycleKey((k) => k + 1);

      window.setTimeout(() => {
        dragStateRef.current.hasDragged = false;
      }, 60);
    };

    window.addEventListener('pointermove', handleWindowMove);
    window.addEventListener('pointerup', handleWindowUp);
    window.addEventListener('pointercancel', handleWindowUp);
  };

  const handleCardClick = (idx: number) => {
    if (dragStateRef.current.hasDragged) return;
    if (idx === safeIndex) return;
    glideToCard(idx, false);
    setIntervalProgress(0);
    setCycleKey((k) => k + 1);
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const statusLabel = prefersReducedMotion
    ? 'Manual browse (reduced motion)'
    : !isPlaying
      ? 'Paused'
      : isHovered || isInteracting
        ? 'Paused on interaction'
        : 'Auto-sliding every 4s';

  return (
    <div className="page-fade-enter bg-[#FAF7F0] pb-16 sm:pb-20 overflow-x-hidden">
      {/* Gallery Header & Category Filter Bar */}
      <section className="overflow-x-hidden border-b border-[#E8D7B9] bg-white py-3 sm:py-9 md:py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-12">
          <div className="flex flex-col gap-1 sm:gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="hidden sm:block text-xs font-semibold uppercase tracking-[0.2em] text-[#964E59]">
                Curated Carousel · 36 Atelier Photographs
              </p>
              <h1 className="sm:mt-2 font-serif text-[1.65rem] sm:text-5xl font-medium leading-tight text-[#282525] truncate sm:whitespace-normal sm:text-balance">
                The Wedding Cake Gallery
              </h1>
            </div>
            <p className="hidden sm:block max-w-md text-base text-[#6F5F51]">
              Swipe, drag, or let each couture silhouette glide smoothly across the atelier stage
              every four seconds.
            </p>
          </div>

          {/* Category Filters: single horizontally scrollable row on phones, wrapped on sm+ */}
          <div
            role="tablist"
            aria-label="Filter gallery by cake style"
            className="mt-2 sm:mt-6 flex flex-nowrap overflow-x-auto sm:flex-wrap sm:overflow-visible gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? WEDDING_CAKES.length
                  : WEDDING_CAKES.filter((c) => c.categories.includes(category)).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(category)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 sm:gap-2 rounded-full border px-3.5 sm:px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                    isSelected
                      ? 'border-[#282525] bg-[#282525] text-white'
                      : 'border-[#E8D7B9] bg-[#FAF7F0] text-[#282525] hover:border-[#B76E79]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isSelected ? 'text-[#E8D7B9]' : 'text-[#6F5F51]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* La Liste-Style Horizontal Peek Carousel Stage (No Grid, No Lightbox) */}
      <section
        aria-label="Featured gallery carousel"
        className="mx-auto max-w-[1180px] px-3 pt-3 sm:px-6 sm:pt-8 md:px-12 md:pt-10"
      >
        <div className="rounded-2xl border border-[#E8D7B9] bg-white py-3 sm:p-7 lg:p-10 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 gap-3.5 sm:gap-7 lg:grid-cols-12 lg:items-center">
            {/* Horizontal Swipe/Drag Peek Carousel Track */}
            <div
              className="lg:col-span-7 relative focus:outline-none"
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label={`${activeCategory} wedding cake carousel`}
              onKeyDown={handleCarouselKeyDown}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setIsHovered(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setIsHovered(false);
                  setCycleKey((k) => k + 1);
                }
              }}
            >
              {/* Soft edge gradients emphasizing the peeking next/previous card edges */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-4 sm:w-8 bg-gradient-to-r from-white/90 via-white/35 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-20 w-5 sm:w-10 bg-gradient-to-l from-white/95 via-white/40 to-transparent"
              />

              <div
                ref={trackRef}
                onScroll={handleTrackScroll}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchEnd}
                onPointerDown={handleMousePointerDown}
                className={`flex items-center overflow-x-auto gap-3.5 sm:gap-5 py-1 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-opacity duration-300 ${
                  isSnappingDisabled ? 'snap-none' : 'snap-x snap-mandatory'
                } ${isDraggingMouse ? 'cursor-grabbing' : 'cursor-grab'} ${
                  trackFadeHidden ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {/* Start spacer so Card 0 sits centered while Card 1 visibly peeks on the right */}
                <div
                  aria-hidden="true"
                  className="shrink-0 w-[calc(50%-116px-14px)] sm:w-[calc(50%-155px-20px)] lg:w-[calc(50%-170px-20px)]"
                />

                {filteredItems.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  const shouldEagerLoad =
                    isActive ||
                    idx === nextIndex ||
                    idx === upcomingIndex ||
                    idx === prevIndex ||
                    idx === 0;

                  return (
                    <div
                      key={item.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${idx + 1} of ${filteredItems.length}: ${item.title}`}
                      onClick={() => handleCardClick(idx)}
                      style={{
                        opacity: isActive ? 1 : PEEK_OPACITY,
                        transform: `scale(${isActive ? 1 : PEEK_SCALE})`,
                      }}
                      className={`snap-center shrink-0 w-[232px] sm:w-[310px] lg:w-[340px] rounded-2xl border p-2 sm:p-3 transition-[border-color,box-shadow] duration-300 ${
                        isActive
                          ? 'border-[#B76E79]/75 bg-[#FAF7F0] shadow-[0_12px_30px_-14px_rgba(40,37,37,0.28)]'
                          : 'border-[#E8D7B9] bg-[#FAF7F0]/80 shadow-sm cursor-pointer'
                      }`}
                    >
                      <FramedCakeImage
                        src={item.src}
                        alt={item.alt}
                        eager={shouldEagerLoad}
                        fallbackTitle={item.title}
                        frameClassName="aspect-[3/4] w-full rounded-xl"
                      />
                    </div>
                  );
                })}

                {/* End spacer so the last card centers cleanly with the previous card peeking on the left */}
                <div
                  aria-hidden="true"
                  className="shrink-0 w-[calc(50%-116px-14px)] sm:w-[calc(50%-155px-20px)] lg:w-[calc(50%-170px-20px)]"
                />
              </div>
            </div>

            {/* Synchronized Caption, Counter, Progress Bar & Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-3 sm:space-y-6 px-3.5 sm:px-0">
              <div key={activeItem.id} className="page-fade-enter">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#964E59]">
                    <span>{activeItem.categories.join(' · ')}</span>
                  </div>
                  <span
                    aria-live="polite"
                    className="text-sm font-semibold tabular-nums text-[#964E59]"
                  >
                    {String(safeIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredItems.length).padStart(2, '0')}
                  </span>
                </div>

                <h2 className="mt-1 sm:mt-2.5 font-serif text-[1.45rem] sm:text-4xl font-medium leading-tight text-[#282525] text-balance">
                  {activeItem.title}
                </h2>

                <p className="mt-1 sm:mt-3.5 text-[15px] sm:text-[17px] leading-[1.5] sm:leading-[1.7] text-[#282525]/90 line-clamp-2 sm:line-clamp-none">
                  {activeItem.caption}
                </p>
              </div>

              {/* Slim 4-Second Interval Progress Bar & Playback Controls */}
              <div className="rounded-xl border border-[#E8D7B9] bg-[#FAF7F0] p-3 sm:p-5 space-y-2.5 sm:space-y-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-[#282525]">
                    {activeCategory} Collection
                  </span>
                  <span className="text-xs font-medium text-[#6F5F51]">{statusLabel}</span>
                </div>

                {/* Slim Interval Progress Bar */}
                <div
                  role="progressbar"
                  aria-valuenow={Math.round(intervalProgress * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="4-second slide interval progress"
                  className="h-1 w-full overflow-hidden rounded-full bg-[#E8D7B9]"
                >
                  <div
                    className="h-full w-full origin-left bg-[#B76E79]"
                    style={{ transform: `scaleX(${intervalProgress})` }}
                  />
                </div>

                {/* Manual Previous / Pause-Resume / Next Controls (all >= 44px tap targets) */}
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pt-0.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous cake design"
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[#E8D7B9] bg-white px-3.5 sm:px-4 py-2 text-sm font-medium text-[#282525] transition-colors hover:border-[#B76E79] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next cake design"
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[#E8D7B9] bg-white px-3.5 sm:px-4 py-2 text-sm font-medium text-[#282525] transition-colors hover:border-[#B76E79] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    disabled={prefersReducedMotion}
                    aria-pressed={!isPlaying}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 sm:px-5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                      prefersReducedMotion
                        ? 'cursor-not-allowed border-[#E8D7B9] bg-white/60 text-[#6F5F51]'
                        : 'border-[#B76E79] bg-white text-[#282525] hover:bg-[#E8D7B9]/25'
                    }`}
                  >
                    {isPlaying && !prefersReducedMotion ? (
                      <>
                        <Pause className="h-4 w-4 text-[#964E59]" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 text-[#964E59]" aria-hidden="true" />
                        <span>Resume</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      '/order',
                      activeItem.recommendedThemeId
                        ? { theme: activeItem.recommendedThemeId }
                        : undefined
                    )
                  }
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#282525] px-6 sm:px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3d3838]"
                >
                  Configure Similar Style
                </button>
                <span className="text-sm text-[#6F5F51]">
                  Design {activeItem.id} of 36 in Atelier Archive
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
