import { useCallback, useEffect, useState } from 'react';

interface IntroOverlayProps {
  onComplete: () => void;
}

const SUBTITLE_CHARS = 'CAKE ATELIER'.split('');

// Timing (~6.55s total):
// 0.00s - 4.00s: "Ever After" cursive rose-gold stroke draw (4.0s)
// 2.80s - 3.90s: thin rose-gold flourish sweep (1.1s)
// 3.35s - 4.15s: charcoal fill eases in (0.8s)
// 2.85s - 4.08s: "CAKE ATELIER" types in letter by letter (90ms step)
// 4.15s - 5.15s: hold finished title fully visible (1.0s)
// 5.15s - 6.55s: slow fade-out of entire overlay (1.4s)
const FADE_START_MS = 5150;
const FADE_DURATION_MS = 1400;

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [fadingOut, setFadingOut] = useState(false);
  const [skipping, setSkipping] = useState(false);

  const triggerDismiss = useCallback(
    (fast = false) => {
      if (fast) setSkipping(true);
      setFadingOut(true);
      window.setTimeout(
        () => {
          onComplete();
        },
        fast ? 240 : FADE_DURATION_MS
      );
    },
    [onComplete]
  );

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, FADE_START_MS);

    const removeTimer = window.setTimeout(() => {
      onComplete();
    }, FADE_START_MS + FADE_DURATION_MS);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        triggerDismiss(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete, triggerDismiss]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Ever After Cake Atelier — tap anywhere to enter"
      onClick={() => triggerDismiss(true)}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF7F0] px-6 text-center transition-opacity ease-out cursor-pointer select-none ${
        fadingOut
          ? skipping
            ? 'opacity-0 pointer-events-none duration-200'
            : 'opacity-0 pointer-events-none duration-[1400ms]'
          : 'opacity-100 pointer-events-auto duration-300'
      }`}
    >
      <div className="flex w-full max-w-[340px] sm:max-w-[460px] flex-col items-center">
        <svg
          role="img"
          aria-label="Ever After"
          viewBox="0 0 420 118"
          className="block h-auto w-full"
        >
          <text
            x="210"
            y="74"
            fontSize="82"
            textAnchor="middle"
            className="intro-svg-script"
          >
            Ever After
          </text>
          <path
            d="M 48 102 C 140 96, 280 108, 372 101"
            pathLength={100}
            className="intro-svg-flourish"
          />
        </svg>

        <p
          aria-label="CAKE ATELIER"
          className="mt-2 font-serif text-sm sm:text-base font-semibold uppercase tracking-[0.38em] text-[#964E59]"
        >
          {SUBTITLE_CHARS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              style={{ animationDelay: `${2850 + idx * 90}ms` }}
              className="intro-letter-char inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
      </div>

      <p className="absolute bottom-8 text-xs font-medium uppercase tracking-[0.2em] text-[#6F5F51]">
        Tap anywhere to skip
      </p>
    </div>
  );
}
