import { motion } from 'framer-motion';
import {
  AudioWaveform,
  Camera,
  Feather,
  Flame,
  Mic2,
  Music2,
} from 'lucide-react';
import { EVENT_CONFIG, type Performance } from '../config/event';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

const ICON_MAP: Record<Performance['icon'], typeof Flame> = {
  invocation: Flame,
  fusion: Music2,
  acoustic: Mic2,
  beats: AudioWaveform,
  classical: Feather,
};

function PerformanceCard({
  performance,
  index,
}: {
  performance: Performance;
  index: number;
}) {
  const Icon = ICON_MAP[performance.icon];
  const hasPhoto = Boolean(performance.photoUrl.trim());
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.85,
        delay: Math.min(index * 0.08, 0.32),
        ease: EASE_CINEMA,
      }}
      className="group relative flex h-full w-full flex-col overflow-hidden border border-[#E8E1DC]/12 bg-[#0B0909] transition-colors duration-500 hover:border-[#C51E27]/55"
    >
      {/* Top animated crimson-to-ember accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px origin-left scale-x-0 bg-gradient-to-r from-[#8E1727] via-[#C51E27] to-[#D65B35] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      {/* Performance Visual Frame (16:10 Stage Ratio) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8E1DC]/10 bg-[#080808]">
        {hasPhoto ? (
          <>
            <img
              src={performance.photoUrl}
              alt={`${performance.name} — ${performance.category}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/18 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-60"
            />
          </>
        ) : (
          /* Clearly Labelled Replaceable Stage Photo Placeholder */
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(ellipse 75% 68% at 50% 45%, rgba(142, 23, 39, 0.24) 0%, rgba(214, 91, 53, 0.08) 46%, rgba(8, 8, 8, 0) 76%)',
              }}
            />

            {/* Architectural inner framing border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-[#E8E1DC]/8 transition-colors duration-500 group-hover:border-[#C51E27]/28"
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8E1DC]/15 bg-[#0D0A0B]/80 text-[#E8E1DC]/78 transition-all duration-500 group-hover:border-[#C51E27]/60 group-hover:text-[#D65B35] group-hover:shadow-[0_0_36px_-10px_rgba(197,30,39,0.55)]">
                <Icon className="h-5 w-5" strokeWidth={1.35} />
              </div>

              <div className="mt-4 flex items-center gap-2 text-[#E8E1DC]/42">
                <Camera className="h-3 w-3 text-[#D65B35]/75" strokeWidth={1.6} />
                <span className="font-sans text-[9.5px] font-medium uppercase tracking-[0.26em]">
                  Photo Placeholder
                </span>
              </div>
              <p className="mt-1 text-[10px] tracking-[0.06em] text-[#E8E1DC]/30">
                Replaceable performance image
              </p>
            </div>
          </div>
        )}

        {/* Ambient red lower rim wash on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 50% 100%, rgba(197, 30, 39, 0.24) 0%, rgba(8, 8, 8, 0) 64%)',
          }}
        />

        {/* Index badge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 z-10 border border-[#E8E1DC]/12 bg-[#080808]/68 px-2.5 py-1 font-sans text-[9.5px] font-medium tracking-[0.22em] text-[#E8E1DC]/70 backdrop-blur-sm"
        >
          {indexLabel}
        </span>
      </div>

      {/* Editorial Performance Details */}
      <div className="relative flex flex-1 flex-col p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'linear-gradient(180deg, rgba(142,23,39,0.06) 0%, rgba(8,8,8,0) 60%)',
          }}
        />

        <div className="relative z-10 flex flex-1 flex-col">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#D65B35]/88 leading-relaxed">
            {performance.category}
          </p>

          <h3 className="mt-2.5 font-serif text-[1.72rem] font-normal leading-[1.15] tracking-[0.02em] text-[#E8E1DC] transition-colors duration-300 group-hover:text-white">
            {performance.name}
          </h3>

          <div className="my-4 h-px w-8 bg-[#C51E27]/50 transition-all duration-500 group-hover:w-14 group-hover:bg-[#D65B35]" />

          <p className="text-[13.5px] leading-[1.75] text-[#E8E1DC]/66">
            {performance.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function Performances() {
  return (
    <section
      id="performances"
      aria-labelledby="performances-heading"
      className="relative overflow-hidden border-t border-[#E8E1DC]/10 bg-[#080808] py-28 sm:py-32 lg:py-40"
    >
      {/* Subtle atmospheric side glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[16%] h-[540px] w-[540px] rounded-full bg-[#8E1727]/14 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[10%] left-[-10%] h-[420px] w-[420px] rounded-full bg-[#D65B35]/8 blur-[135px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EASE_CINEMA }}
          className="mb-16 flex flex-col justify-between gap-8 border-b border-[#E8E1DC]/10 pb-10 lg:mb-20 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-r from-[#C51E27] to-[#D65B35]"
              />
              <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.32em] text-[#D65B35]/90">
                Artistry &amp; Interludes
              </p>
            </div>
            <h2
              id="performances-heading"
              className="font-serif text-[clamp(2.8rem,6.2vw,5.25rem)] font-light uppercase leading-[0.96] tracking-[0.06em] text-[#E8E1DC]"
            >
              Performances
            </h2>
          </div>

          <p className="max-w-md text-sm leading-[1.78] text-[#E8E1DC]/62 sm:text-[14.5px]">
            Music, rhythm, and movement woven between talks—moments designed to
            hold the room in stillness and resonance.
          </p>
        </motion.div>

        {/* Balanced 5-card grid (equal row heights, 3 top + 2 centered bottom on desktop) */}
        <div className="flex flex-wrap justify-center gap-6 xl:gap-8">
          {EVENT_CONFIG.performances.map((performance, index) => (
            <div
              key={performance.id}
              className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.05rem)] xl:w-[calc(33.333%-1.34rem)]"
            >
              <PerformanceCard performance={performance} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
