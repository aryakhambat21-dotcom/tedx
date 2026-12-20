import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import {
  EVENT_CONFIG,
  type TimelineCategory,
  type TimelineItem,
} from '../config/event';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

const CATEGORY_META: Record<
  TimelineCategory,
  { label: string; badgeClass: string; dotClass: string }
> = {
  ceremony: {
    label: 'Ceremony',
    badgeClass: 'text-[#E8E1DC]/72 border-[#E8E1DC]/18',
    dotClass: 'bg-[#E8E1DC]',
  },
  talk: {
    label: 'TED Talk',
    badgeClass: 'text-[#C51E27] border-[#C51E27]/45',
    dotClass: 'bg-[#C51E27]',
  },
  performance: {
    label: 'Performance',
    badgeClass: 'text-[#D65B35] border-[#D65B35]/45',
    dotClass: 'bg-[#D65B35]',
  },
};

export function Timeline() {
  const items = EVENT_CONFIG.timeline;
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeItem: TimelineItem = items[activeIndex];
  const progressRatio =
    items.length > 1 ? activeIndex / (items.length - 1) : 0;

  const selectNode = (index: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    setActiveIndex(clamped);

    const nodeEl = nodeRefs.current[clamped];
    if (nodeEl && trackRef.current) {
      nodeEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const scrollTrack = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 340,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="relative overflow-hidden border-t border-[#E8E1DC]/10 bg-[#080808] py-28 sm:py-32 lg:py-40"
    >
      {/* Subtle center atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[78vw] max-w-[980px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(142, 23, 39, 0.16) 0%, rgba(214, 91, 53, 0.05) 45%, rgba(8, 8, 8, 0) 74%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
        {/* Section Header + Legend + Desktop Scroll Controls */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EASE_CINEMA }}
          className="mb-14 flex flex-col justify-between gap-8 border-b border-[#E8E1DC]/10 pb-10 lg:mb-16 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-r from-[#C51E27] to-[#D65B35]"
              />
              <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.32em] text-[#D65B35]/90">
                Chronological Flow
              </p>
            </div>
            <h2
              id="timeline-heading"
              className="font-serif text-[clamp(2.65rem,5.8vw,4.9rem)] font-light uppercase leading-[0.98] tracking-[0.055em] text-[#E8E1DC]"
            >
              The Journey of Ideas
            </h2>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-end">
            {/* Subtle category legend */}
            <div className="flex flex-wrap items-center gap-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8E1DC]/62">
              {(['talk', 'performance', 'ceremony'] as TimelineCategory[]).map(
                (cat) => (
                  <span key={cat} className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${CATEGORY_META[cat].dotClass}`}
                    />
                    {CATEGORY_META[cat].label}
                  </span>
                )
              )}
            </div>

            {/* Desktop horizontal scroll controls */}
            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll timeline left"
                className="flex h-10 w-10 items-center justify-center border border-[#E8E1DC]/15 bg-[#0C090A] text-[#E8E1DC]/72 transition-colors hover:border-[#C51E27]/70 hover:text-[#E8E1DC] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll timeline right"
                className="flex h-10 w-10 items-center justify-center border border-[#E8E1DC]/15 bg-[#0C090A] text-[#E8E1DC]/72 transition-colors hover:border-[#C51E27]/70 hover:text-[#E8E1DC] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* DESKTOP: Horizontal Alternating Timeline */}
        <div className="relative hidden lg:block">
          {/* Left / Right fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-14 bg-gradient-to-r from-[#080808] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-14 bg-gradient-to-l from-[#080808] to-transparent"
          />

          <div
            ref={trackRef}
            className="overflow-x-auto pb-6 pt-4 [scrollbar-color:rgba(142,23,39,0.55)_transparent] [scrollbar-width:thin]"
          >
            <div className="relative mx-auto flex min-w-max items-stretch px-14">
              {/* Base horizontal timeline spine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-14 right-14 top-1/2 h-px -translate-y-1/2 bg-[#E8E1DC]/14"
              />

              {/* Animated illuminated progress line up to selected marker */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.65, ease: EASE_CINEMA }}
                className="pointer-events-none absolute left-14 right-14 top-1/2 h-[2px] origin-left -translate-y-1/2 bg-gradient-to-r from-[#8E1727] via-[#C51E27] to-[#D65B35] shadow-[0_0_16px_rgba(197,30,39,0.65)]"
              />

              {items.map((item, index) => {
                const isAbove = index % 2 === 0;
                const isActive = index === activeIndex;
                const isReached = index <= activeIndex;
                const meta = CATEGORY_META[item.category];
                const stepNum = String(index + 1).padStart(2, '0');

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: isAbove ? -18 : 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.65,
                      delay: Math.min(index * 0.04, 0.3),
                      ease: EASE_CINEMA,
                    }}
                    className="relative flex w-[238px] shrink-0 flex-col items-center px-3"
                  >
                    {/* Upper Slot (Card if even, empty spacer if odd) */}
                    <div className="flex h-[188px] w-full flex-col justify-end pb-7">
                      {isAbove && (
                        <button
                          type="button"
                          onClick={() => selectNode(index)}
                          className={`group w-full border p-5 text-left transition-all duration-400 cursor-pointer ${
                            isActive
                              ? 'border-[#C51E27]/75 bg-[#120B0C] shadow-[0_14px_40px_-18px_rgba(197,30,39,0.55)]'
                              : 'border-[#E8E1DC]/12 bg-[#0B0909]/92 hover:border-[#D65B35]/50 hover:bg-[#100B0C]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-sans text-[9.5px] font-medium tracking-[0.22em] text-[#E8E1DC]/45">
                              {stepNum}
                            </span>
                            <span
                              className={`border px-2 py-0.5 font-sans text-[8.5px] font-medium uppercase tracking-[0.18em] ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                          </div>

                          <h3 className="mt-3 font-serif text-[1.28rem] font-normal leading-tight tracking-[0.015em] text-[#E8E1DC]">
                            {item.title}
                          </h3>

                          {item.subtitle && (
                            <p className="mt-1 text-[11px] leading-snug text-[#E8E1DC]/55">
                              {item.subtitle}
                            </p>
                          )}

                          <div className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D65B35]/85">
                            <Clock className="h-3 w-3" strokeWidth={1.6} />
                            <span>{item.time}</span>
                          </div>
                        </button>
                      )}
                    </div>

                    {/* Vertical Connecting Stem */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-1/2 w-px -translate-x-1/2 transition-colors duration-400 ${
                        isAbove
                          ? 'bottom-1/2 h-[30px]'
                          : 'top-1/2 h-[30px]'
                      } ${
                        isActive
                          ? 'bg-gradient-to-b from-[#D65B35] to-[#C51E27]'
                          : isReached
                          ? 'bg-[#C51E27]/65'
                          : 'bg-[#E8E1DC]/18'
                      }`}
                    />

                    {/* Central Interactive Crimson / Orange Marker */}
                    <button
                      ref={(el) => {
                        nodeRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={() => selectNode(index)}
                      aria-label={`Select ${item.title}`}
                      aria-current={isActive ? 'step' : undefined}
                      className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#080808] cursor-pointer"
                    >
                      {/* Outer glow ring */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full border transition-all duration-400 ${
                          isActive
                            ? 'scale-110 border-[#D65B35] shadow-[0_0_22px_rgba(214,91,53,0.65),0_0_12px_rgba(197,30,39,0.8)]'
                            : isReached
                            ? 'border-[#C51E27]/75 shadow-[0_0_14px_rgba(197,30,39,0.45)]'
                            : 'border-[#E8E1DC]/25 hover:border-[#C51E27]/65'
                        }`}
                      />
                      {/* Inner core dot */}
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 rounded-full transition-all duration-400 ${
                          isActive
                            ? 'scale-125 bg-[#D65B35]'
                            : isReached
                            ? 'bg-[#C51E27]'
                            : 'bg-[#E8E1DC]/45'
                        }`}
                      />
                    </button>

                    {/* Lower Slot (Card if odd, empty spacer if even) */}
                    <div className="flex h-[188px] w-full flex-col justify-start pt-7">
                      {!isAbove && (
                        <button
                          type="button"
                          onClick={() => selectNode(index)}
                          className={`group w-full border p-5 text-left transition-all duration-400 cursor-pointer ${
                            isActive
                              ? 'border-[#C51E27]/75 bg-[#120B0C] shadow-[0_14px_40px_-18px_rgba(197,30,39,0.55)]'
                              : 'border-[#E8E1DC]/12 bg-[#0B0909]/92 hover:border-[#D65B35]/50 hover:bg-[#100B0C]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-sans text-[9.5px] font-medium tracking-[0.22em] text-[#E8E1DC]/45">
                              {stepNum}
                            </span>
                            <span
                              className={`border px-2 py-0.5 font-sans text-[8.5px] font-medium uppercase tracking-[0.18em] ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                          </div>

                          <h3 className="mt-3 font-serif text-[1.28rem] font-normal leading-tight tracking-[0.015em] text-[#E8E1DC]">
                            {item.title}
                          </h3>

                          {item.subtitle && (
                            <p className="mt-1 text-[11px] leading-snug text-[#E8E1DC]/55">
                              {item.subtitle}
                            </p>
                          )}

                          <div className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D65B35]/85">
                            <Clock className="h-3 w-3" strokeWidth={1.6} />
                            <span>{item.time}</span>
                          </div>
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Interactive Selected Milestone Detail Rail */}
          <div className="mt-8 border border-[#E8E1DC]/12 bg-[#0C090A]/80 px-8 py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EASE_CINEMA }}
                className="flex items-center justify-between gap-8"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-serif text-3xl font-light text-[#C51E27]">
                    {String(activeIndex + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="flex items-center gap-3">
                      <h4 className="font-serif text-2xl font-normal tracking-[0.02em] text-[#E8E1DC]">
                        {activeItem.title}
                      </h4>
                      <span
                        className={`border px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.2em] ${CATEGORY_META[activeItem.category].badgeClass}`}
                      >
                        {CATEGORY_META[activeItem.category].label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#E8E1DC]/62">
                      {activeItem.note}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-5">
                  <div className="text-right">
                    <p className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-[#D65B35]/85">
                      {activeItem.isTimePlaceholder
                        ? 'Editable Slot'
                        : 'Scheduled Time'}
                    </p>
                    <p className="mt-0.5 font-serif text-xl italic text-[#E8E1DC]/82">
                      {activeItem.time}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => selectNode(activeIndex - 1)}
                      disabled={activeIndex === 0}
                      aria-label="Previous timeline item"
                      className="flex h-9 w-9 items-center justify-center border border-[#E8E1DC]/14 text-[#E8E1DC]/70 transition-colors hover:border-[#C51E27]/65 hover:text-[#E8E1DC] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectNode(activeIndex + 1)}
                      disabled={activeIndex === items.length - 1}
                      aria-label="Next timeline item"
                      className="flex h-9 w-9 items-center justify-center border border-[#E8E1DC]/14 text-[#E8E1DC]/70 transition-colors hover:border-[#C51E27]/65 hover:text-[#E8E1DC] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* MOBILE / TABLET: Clean Vertical Timeline */}
        <div className="relative pl-8 lg:hidden">
          {/* Vertical glowing spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-[#C51E27] via-[#8E1727]/65 to-[#E8E1DC]/15"
          />

          <div className="space-y-5">
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              const meta = CATEGORY_META[item.category];
              const stepNum = String(index + 1).padStart(2, '0');

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.55, ease: EASE_CINEMA }}
                  className="relative"
                >
                  {/* Vertical Marker */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Highlight ${item.title}`}
                    className={`absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border bg-[#080808] transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'border-[#D65B35] shadow-[0_0_16px_rgba(214,91,53,0.75)]'
                        : 'border-[#C51E27]/65'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? 'bg-[#D65B35]' : 'bg-[#C51E27]'
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`w-full border p-5 text-left transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? 'border-[#C51E27]/70 bg-[#120B0C]'
                        : 'border-[#E8E1DC]/12 bg-[#0B0909]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[9.5px] font-medium tracking-[0.22em] text-[#E8E1DC]/45">
                          {stepNum}
                        </span>
                        <span
                          className={`border px-2 py-0.5 text-[8.5px] font-medium uppercase tracking-[0.18em] ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D65B35]/88">
                        <Clock className="h-3 w-3" strokeWidth={1.6} />
                        {item.time}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-[1.4rem] font-normal leading-tight text-[#E8E1DC]">
                      {item.title}
                    </h3>

                    {item.subtitle && (
                      <p className="mt-0.5 text-[11.5px] text-[#E8E1DC]/55">
                        {item.subtitle}
                      </p>
                    )}

                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#E8E1DC]/62">
                      {item.note}
                    </p>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Subtle schedule note */}
        <p className="mt-8 text-center font-sans text-[10px] uppercase tracking-[0.22em] text-[#E8E1DC]/38 lg:text-left">
          All timings are editable placeholders pending final schedule confirmation.
        </p>
      </div>
    </section>
  );
}
