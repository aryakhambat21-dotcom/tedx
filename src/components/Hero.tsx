import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import unseenObject from '../assets/unseen-object.jpg';
import { EVENT_CONFIG } from '../config/event';
import { AtmosphericCanvas } from './AtmosphericCanvas';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Scroll-linked subtle depth parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const sculptureScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const sculptureScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const copyScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);

  // Smooth mouse-driven depth parallax (GPU-only transform)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 45, damping: 20, mass: 0.9 });
  const smoothY = useSpring(rawY, { stiffness: 45, damping: 20, mass: 0.9 });

  const sculptureTiltX = useTransform(smoothY, [-1, 1], [3.5, -3.5]);
  const sculptureTiltY = useTransform(smoothX, [-1, 1], [-4, 4]);
  const sculptureShiftX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const sculptureShiftY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const glowShiftX = useTransform(smoothX, [-1, 1], [14, -14]);
  const glowShiftY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleExplore = () => {
    const nextAnchor = document.getElementById('about');
    if (nextAnchor) {
      nextAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`${EVENT_CONFIG.brand.fullName} — ${EVENT_CONFIG.theme.title}`}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#080808]"
    >
      {/* Layer 1: Volumetric Burgundy, Crimson & Muted Orange Atmospheric Glows */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowShiftX, y: glowShiftY }}
        className="pointer-events-none absolute inset-0"
      >
        {/* Core deep burgundy halo behind the dimensional sculpture */}
        <div
          className="animate-pulse-breath absolute left-1/2 top-1/2 h-[72vw] max-h-[820px] w-[72vw] max-w-[820px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(142, 23, 39, 0.38) 0%, rgba(197, 30, 39, 0.16) 42%, rgba(8, 8, 8, 0) 72%)',
          }}
        />
        {/* Off-axis muted orange refraction accent */}
        <div
          className="animate-ember-drift absolute left-[56%] top-[46%] h-[42vw] max-h-[500px] w-[42vw] max-w-[500px] rounded-full blur-[100px]"
          style={{
            background:
              'radial-gradient(circle, rgba(214, 91, 53, 0.22) 0%, rgba(142, 23, 39, 0.08) 48%, rgba(8, 8, 8, 0) 74%)',
          }}
        />
        {/* Lower horizon faint ember reflection */}
        <div
          className="absolute bottom-[-18%] left-1/2 h-[320px] w-[85vw] max-w-[1100px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(142, 23, 39, 0.24) 0%, rgba(8, 8, 8, 0) 70%)',
          }}
        />
      </motion.div>

      {/* Layer 2: Central Dimensional Sculpture Emerging from Darkness */}
      <motion.div
        aria-hidden="true"
        style={{
          y: sculptureScrollY,
          scale: sculptureScale,
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center mix-blend-lighten"
      >
        <motion.div
          style={{
            x: sculptureShiftX,
            y: sculptureShiftY,
            rotateX: sculptureTiltX,
            rotateY: sculptureTiltY,
            transformPerspective: 1100,
          }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: EASE_CINEMA }}
          className="relative flex w-[138vw] max-w-[1260px] items-center justify-center sm:w-[110vw] lg:w-[88vw]"
        >
          {/* Obsidian glass sculpture with soft elliptical edge melt */}
          <div className="sculpture-mask relative w-full overflow-hidden">
            <img
              src={unseenObject}
              alt=""
              draggable={false}
              className="block h-auto w-full select-none object-contain opacity-95 contrast-[1.1] brightness-[1.14] saturate-[1.2]"
            />

            {/* Subtle internal crimson light bloom centered in the aperture */}
            <div
              className="pointer-events-none absolute inset-0 mix-blend-screen"
              style={{
                background:
                  'radial-gradient(ellipse 28% 24% at 50% 51%, rgba(197, 30, 39, 0.34) 0%, rgba(214, 91, 53, 0.16) 46%, rgba(8, 8, 8, 0) 78%)',
              }}
            />

            {/* Whisper-quiet sweeping glass reflection sheen */}
            <div
              className="animate-sheen-sweep pointer-events-none absolute inset-y-[-20%] w-[28%] mix-blend-screen"
              style={{
                background:
                  'linear-gradient(90deg, rgba(232,225,220,0) 0%, rgba(232,225,220,0.11) 45%, rgba(214,91,53,0.16) 55%, rgba(232,225,220,0) 100%)',
              }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Layer 2.5: Ultra-Fine Optical Aperture Rings (Depth Framing) */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: ringRotate }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.1, delay: 0.15, ease: EASE_CINEMA }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 800 800"
          className="h-[min(86vw,740px)] w-[min(86vw,740px)] opacity-[0.16]"
          fill="none"
        >
          <circle
            cx="400"
            cy="400"
            r="348"
            stroke="#E8E1DC"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
          <circle
            cx="400"
            cy="400"
            r="294"
            stroke="#C51E27"
            strokeWidth="0.6"
            strokeDasharray="2 10"
            strokeOpacity="0.65"
          />
          <line
            x1="400"
            y1="26"
            x2="400"
            y2="52"
            stroke="#D65B35"
            strokeWidth="0.8"
            strokeOpacity="0.7"
          />
          <line
            x1="400"
            y1="748"
            x2="400"
            y2="774"
            stroke="#D65B35"
            strokeWidth="0.8"
            strokeOpacity="0.7"
          />
        </svg>
      </motion.div>

      {/* Layer 3: Lightweight Floating Dust & Ember Particles */}
      <AtmosphericCanvas />

      {/* Layer 4: Edge Vignette & Matte Darkroom Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 68% at 50% 50%, rgba(8,8,8,0.08) 0%, rgba(8,8,8,0.48) 68%, rgba(8,8,8,0.92) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-[0.032] mix-blend-overlay"
      />

      {/* Layer 5: Foreground Editorial Storytelling & CTA */}
      <motion.div
        style={{ y: copyScrollY, opacity: copyOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-col items-center px-6 pt-16 text-center sm:px-10 sm:pt-20"
      >
        {/* Eyebrow with flanking hairlines */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_CINEMA }}
          className="mb-6 flex items-center gap-4 sm:mb-8 sm:gap-6"
        >
          <span
            aria-hidden="true"
            className="hidden h-px w-10 bg-gradient-to-r from-transparent to-[#C51E27]/80 sm:block sm:w-14"
          />
          <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.34em] text-[#E8E1DC]/72 sm:text-[10.5px]">
            {EVENT_CONFIG.theme.eyebrow}
          </p>
          <span
            aria-hidden="true"
            className="hidden h-px w-10 bg-gradient-to-l from-transparent to-[#C51E27]/80 sm:block sm:w-14"
          />
        </motion.div>

        {/* Monumental Theme Headline with Mask Reveal */}
        <div className="overflow-hidden py-1">
          <motion.h1
            initial={{ y: '108%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 1.15, delay: 0.34, ease: EASE_CINEMA }}
            className="font-serif text-[clamp(3.35rem,11.6vw,9.4rem)] font-light uppercase leading-[0.94] tracking-[0.075em] text-[#E8E1DC] drop-shadow-[0_14px_42px_rgba(8,8,8,0.88)]"
          >
            <span className="block sm:inline">THE </span>
            <span className="font-normal">UNSEEN</span>
          </motion.h1>
        </div>

        {/* Fine animated crimson-to-ember divider line */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.05, delay: 0.72, ease: EASE_CINEMA }}
          className="my-6 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#C51E27] to-transparent sm:my-7 sm:w-36"
        />

        {/* Editorial Italic Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.82, ease: EASE_CINEMA }}
          className="font-serif text-[clamp(1.28rem,2.6vw,2.05rem)] font-light italic tracking-[0.035em] text-[#E8E1DC]/84 drop-shadow-[0_4px_24px_rgba(8,8,8,0.9)]"
        >
          {EVENT_CONFIG.theme.tagline}
        </motion.p>

        {/* Prominent Explore CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.04, ease: EASE_CINEMA }}
          className="mt-10 sm:mt-12"
        >
          <button
            type="button"
            onClick={handleExplore}
            className="group relative inline-flex items-center gap-4 overflow-hidden border border-[#E8E1DC]/24 bg-[#080808]/45 px-9 py-4 backdrop-blur-sm transition-all duration-500 ease-out hover:border-[#C51E27]/85 hover:bg-[#8E1727]/28 hover:shadow-[0_0_48px_-12px_rgba(197,30,39,0.55)] cursor-pointer"
          >
            {/* Subtle corner hover wash */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#D65B35]/14 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative z-10 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8E1DC]">
              Explore
            </span>
            <span className="relative z-10 flex h-5 w-5 items-center justify-center text-[#D65B35] transition-transform duration-300 group-hover:translate-y-1 group-hover:text-[#E8E1DC]">
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Quiet Editorial Metadata Rail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, delay: 1.28, ease: EASE_CINEMA }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-5 pb-6 sm:px-8 sm:pb-8 lg:px-12"
      >
        <p className="hidden text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#E8E1DC]/42 md:block">
          {EVENT_CONFIG.brand.licenseNote}
        </p>

        {/* Center vertical scroll thread */}
        <div
          aria-hidden="true"
          className="mx-auto flex flex-col items-center gap-2 md:mx-0"
        >
          <span className="relative h-11 w-px overflow-hidden bg-[#E8E1DC]/14">
            <span className="animate-scroll-thread absolute inset-x-0 top-0 h-full bg-gradient-to-b from-transparent via-[#D65B35] to-[#C51E27]" />
          </span>
        </div>

        <p className="hidden text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#E8E1DC]/42 md:block">
          {EVENT_CONFIG.brand.location}
        </p>
      </motion.div>
    </section>
  );
}
