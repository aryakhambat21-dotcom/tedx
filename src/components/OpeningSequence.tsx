import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EVENT_CONFIG } from '../config/event';

const STORAGE_KEY = 'tedxkkwieer-intro-played';
const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;
const SEQUENCE_HOLD_MS = 2350;

function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    if (window.sessionStorage.getItem(STORAGE_KEY) === '1') {
      return false;
    }
  } catch {
    // Proceed gracefully if storage or matchMedia is restricted
  }

  return true;
}

function markIntroPlayed(): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

interface OpeningSequenceProps {
  onComplete?: () => void;
}

export function OpeningSequence({ onComplete }: OpeningSequenceProps) {
  const [visible, setVisible] = useState<boolean>(() => shouldPlayIntro());
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    markIntroPlayed();
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  // Auto-advance after the 2.35s reveal (exits over 0.65s = ~3.0s total)
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(dismiss, SEQUENCE_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [visible, dismiss]);

  // Lock page scrolling only while the opening sequence is active
  useEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  // Allow skipping with Escape key
  useEffect(() => {
    if (!visible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visible, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-sequence"
          role="dialog"
          aria-modal="true"
          aria-label={`${EVENT_CONFIG.brand.fullName} — ${EVENT_CONFIG.theme.title}`}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.65, ease: EASE_CINEMA },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#080808]"
        >
          {/* Ambient deep burgundy & ember radial glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: [0, 0.9, 0.72], scale: [0.85, 1, 1.06] }}
            transition={{ duration: 2.3, times: [0, 0.55, 1], ease: EASE_CINEMA }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 52% 44% at 50% 50%, rgba(142, 23, 39, 0.34) 0%, rgba(197, 30, 39, 0.14) 36%, rgba(214, 91, 53, 0.05) 58%, rgba(8, 8, 8, 0) 78%)',
            }}
          />

          {/* Matte darkroom film grain texture */}
          <div
            aria-hidden="true"
            className="film-grain pointer-events-none absolute inset-0 opacity-[0.038] mix-blend-overlay"
          />

          {/* Translucent Glass-Like Abstract Structure */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.88, rotate: -6 }}
            animate={{ opacity: [0, 0.85, 0.68], scale: [0.88, 1, 1.03], rotate: [-6, 0, 2] }}
            transition={{
              duration: 1.85,
              delay: 0.28,
              times: [0, 0.62, 1],
              ease: EASE_CINEMA,
            }}
            className="pointer-events-none absolute flex items-center justify-center"
          >
            {/* Soft frosted glass core diamond */}
            <div
              className="relative h-[min(56vw,380px)] w-[min(56vw,380px)] rotate-45 rounded-[28px] border border-[#E8E1DC]/14 backdrop-blur-[10px]"
              style={{
                background:
                  'linear-gradient(135deg, rgba(232,225,220,0.06) 0%, rgba(142,23,39,0.09) 42%, rgba(214,91,53,0.05) 70%, rgba(8,8,8,0.12) 100%)',
                boxShadow:
                  'inset 0 1px 0 rgba(232,225,220,0.16), inset 0 -1px 0 rgba(197,30,39,0.22), 0 0 90px -24px rgba(197,30,39,0.38)',
              }}
            >
              {/* Inner refracted plane */}
              <div
                className="absolute inset-6 rounded-[20px] border border-[#C51E27]/22"
                style={{
                  background:
                    'linear-gradient(315deg, rgba(214,91,53,0.08) 0%, rgba(8,8,8,0) 58%, rgba(232,225,220,0.05) 100%)',
                }}
              />
              {/* Specular edge glint */}
              <motion.div
                initial={{ opacity: 0, x: '-70%' }}
                animate={{ opacity: [0, 0.55, 0], x: ['-70%', '10%', '90%'] }}
                transition={{ duration: 1.5, delay: 0.45, ease: EASE_CINEMA }}
                className="absolute inset-y-0 w-1/2 -skew-x-12"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(232,225,220,0) 0%, rgba(232,225,220,0.16) 50%, rgba(214,91,53,0) 100%)',
                }}
              />
            </div>

            {/* Fine concentric optical aperture SVG rings */}
            <svg
              viewBox="0 0 560 560"
              className="absolute h-[min(86vw,580px)] w-[min(86vw,580px)] opacity-45"
              fill="none"
            >
              <circle
                cx="280"
                cy="280"
                r="242"
                stroke="#E8E1DC"
                strokeWidth="0.6"
                strokeOpacity="0.22"
              />
              <circle
                cx="280"
                cy="280"
                r="198"
                stroke="#C51E27"
                strokeWidth="0.7"
                strokeDasharray="3 10"
                strokeOpacity="0.45"
              />
              <line
                x1="280"
                y1="14"
                x2="280"
                y2="38"
                stroke="#D65B35"
                strokeWidth="0.8"
                strokeOpacity="0.65"
              />
              <line
                x1="280"
                y1="522"
                x2="280"
                y2="546"
                stroke="#D65B35"
                strokeWidth="0.8"
                strokeOpacity="0.65"
              />
            </svg>
          </motion.div>

          {/* Thin Crimson Light Beam */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: [0, 1, 1],
              opacity: [0, 1, 0.25],
            }}
            transition={{
              duration: 1.45,
              times: [0, 0.42, 1],
              ease: EASE_CINEMA,
            }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
          >
            {/* Razor core beam */}
            <div
              className="mx-auto h-px w-full max-w-[1400px]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(197,30,39,0) 0%, rgba(142,23,39,0.55) 18%, rgba(197,30,39,0.95) 45%, rgba(214,91,53,1) 50%, rgba(197,30,39,0.95) 55%, rgba(142,23,39,0.55) 82%, rgba(197,30,39,0) 100%)',
              }}
            />
            {/* Soft horizontal halo around beam */}
            <div
              className="mx-auto -mt-3 h-6 w-[78%] blur-md"
              style={{
                background:
                  'linear-gradient(90deg, rgba(197,30,39,0) 0%, rgba(197,30,39,0.45) 42%, rgba(214,91,53,0.55) 50%, rgba(197,30,39,0.45) 58%, rgba(197,30,39,0) 100%)',
              }}
            />
          </motion.div>

          {/* Foreground Masked Typography Reveal */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Subtle brand eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72, ease: EASE_CINEMA }}
              className="mb-4 font-sans text-[9.5px] font-medium uppercase tracking-[0.38em] text-[#D65B35]/85 sm:text-[10.5px]"
            >
              {EVENT_CONFIG.brand.fullName}
            </motion.p>

            {/* THE UNSEEN — Masked vertical wipe + tracking settle */}
            <div className="overflow-hidden py-1">
              <motion.p
                initial={{ y: '112%', opacity: 0, letterSpacing: '0.16em' }}
                animate={{ y: '0%', opacity: 1, letterSpacing: '0.09em' }}
                transition={{ duration: 0.95, delay: 0.78, ease: EASE_CINEMA }}
                className="font-serif text-[clamp(3rem,10.5vw,8rem)] font-light uppercase leading-[0.95] text-[#E8E1DC] drop-shadow-[0_12px_36px_rgba(8,8,8,0.95)]"
              >
                <span className="block sm:inline">THE </span>
                <span className="font-normal">UNSEEN</span>
              </motion.p>
            </div>

            {/* Subtle expanding crimson divider */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 1.18, ease: EASE_CINEMA }}
              className="my-5 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#C51E27] to-transparent sm:my-6 sm:w-32"
            />

            {/* Tagline fade-in */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.32, ease: EASE_CINEMA }}
              className="font-serif text-[clamp(1.15rem,2.4vw,1.8rem)] font-light italic tracking-[0.04em] text-[#E8E1DC]/82"
            >
              {EVENT_CONFIG.theme.tagline}
            </motion.p>
          </div>

          {/* Bottom thin progress hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-[#E8E1DC]/8"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: SEQUENCE_HOLD_MS / 1000, ease: 'linear' }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#8E1727] via-[#C51E27] to-[#D65B35]"
            />
          </div>

          {/* Accessible Skip Button */}
          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            aria-label="Skip opening animation"
            className="absolute bottom-6 right-6 z-20 cursor-pointer border border-[#E8E1DC]/20 bg-[#080808]/60 px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#E8E1DC]/72 backdrop-blur-sm transition-colors duration-300 hover:border-[#C51E27]/75 hover:text-[#E8E1DC] sm:bottom-8 sm:right-10"
          >
            Skip Intro
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
