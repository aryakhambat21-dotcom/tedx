import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { EVENT_CONFIG, type Speaker } from '../config/event';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

function SpeakerCard({ speaker, index }: { speaker: Speaker; index: number }) {
  const hasPhoto = Boolean(speaker.photoUrl.trim());
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.85,
        delay: Math.min(index * 0.07, 0.35),
        ease: EASE_CINEMA,
      }}
      className="group relative flex h-full w-full flex-col overflow-hidden border border-[#E8E1DC]/12 bg-[#0B0909] transition-colors duration-500 hover:border-[#C51E27]/55"
    >
      {/* Soft top red illumination reveal on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px origin-left scale-x-0 bg-gradient-to-r from-[#8E1727] via-[#C51E27] to-[#D65B35] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      {/* Portrait Frame (4:5 Editorial Ratio) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#E8E1DC]/10 bg-[#080808]">
        {hasPhoto ? (
          <>
            <img
              src={speaker.photoUrl}
              alt={speaker.name}
              loading="lazy"
              className="h-full w-full object-cover object-top grayscale contrast-[1.06] brightness-[0.92] transition-all duration-700 ease-out group-hover:scale-[1.045] group-hover:grayscale-0 group-hover:brightness-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/12 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-65"
            />
          </>
        ) : (
          /* Clearly Labelled Replaceable Portrait Placeholder */
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            {/* Subtle crimson atmospheric silhouette lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(ellipse 72% 64% at 50% 42%, rgba(142, 23, 39, 0.24) 0%, rgba(197, 30, 39, 0.08) 44%, rgba(8, 8, 8, 0) 74%)',
              }}
            />

            {/* Delicate architectural framing lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-5 border border-[#E8E1DC]/8 transition-colors duration-500 group-hover:border-[#C51E27]/28"
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#E8E1DC]/14 bg-[#0D0A0B]/80 transition-all duration-500 group-hover:border-[#C51E27]/55 group-hover:shadow-[0_0_40px_-10px_rgba(197,30,39,0.55)]">
                <span className="font-serif text-3xl font-light tracking-[0.08em] text-[#E8E1DC]/78 transition-colors duration-500 group-hover:text-[#E8E1DC]">
                  {speaker.initials}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-2 text-[#E8E1DC]/40">
                <User className="h-3 w-3 text-[#D65B35]/75" strokeWidth={1.6} />
                <span className="font-sans text-[9.5px] font-medium uppercase tracking-[0.26em]">
                  Portrait Placeholder
                </span>
              </div>
              <p className="mt-1.5 text-[10px] tracking-[0.06em] text-[#E8E1DC]/30">
                Replaceable speaker photo
              </p>
            </div>
          </div>
        )}

        {/* Ambient red rim wash on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 50% 100%, rgba(197, 30, 39, 0.22) 0%, rgba(8, 8, 8, 0) 62%)',
          }}
        />

        {/* Editorial index number badge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 z-10 border border-[#E8E1DC]/12 bg-[#080808]/65 px-2.5 py-1 font-sans text-[9.5px] font-medium tracking-[0.22em] text-[#E8E1DC]/70 backdrop-blur-sm"
        >
          {indexLabel}
        </span>
      </div>

      {/* Editorial Speaker Details */}
      <div className="relative flex flex-1 flex-col p-6 sm:p-7">
        {/* Soft lower ambient illumination on card hover */}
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
            {speaker.profession}
          </p>

          <h3 className="mt-2.5 font-serif text-[1.68rem] font-normal leading-[1.15] tracking-[0.02em] text-[#E8E1DC] transition-colors duration-300 group-hover:text-white">
            {speaker.name}
          </h3>

          {speaker.talkTitle && (
            <p className="mt-2 font-serif text-[0.98rem] italic leading-snug text-[#E8E1DC]/62">
              “{speaker.talkTitle}”
            </p>
          )}

          <div className="my-4 h-px w-8 bg-[#C51E27]/50 transition-all duration-500 group-hover:w-14 group-hover:bg-[#D65B35]" />

          <p className="text-[13px] leading-[1.7] text-[#E8E1DC]/66">
            {speaker.bio}
          </p>

          {speaker.isBioPlaceholder && (
            <div className="mt-auto pt-5">
              <span className="inline-flex w-fit items-center gap-1.5 border border-[#E8E1DC]/12 bg-[#E8E1DC]/[0.03] px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#E8E1DC]/45">
                Bio Placeholder
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Speakers() {
  return (
    <section
      id="speakers"
      aria-labelledby="speakers-heading"
      className="relative overflow-hidden bg-[#080808] py-28 sm:py-32 lg:py-40"
    >
      {/* Subtle layered side glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-15%] top-[18%] h-[520px] w-[520px] rounded-full bg-[#8E1727]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] right-[-10%] h-[420px] w-[420px] rounded-full bg-[#D65B35]/8 blur-[130px]"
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
                Voices &amp; Perspectives
              </p>
            </div>
            <h2
              id="speakers-heading"
              className="font-serif text-[clamp(2.8rem,6.2vw,5.25rem)] font-light uppercase leading-[0.96] tracking-[0.06em] text-[#E8E1DC]"
            >
              Speakers
            </h2>
          </div>

          <p className="max-w-md text-sm leading-[1.78] text-[#E8E1DC]/62 sm:text-[14.5px]">
            Roster drawn from the official TEDxKKWIEER reference lineup.
            Portraits and pending biographies are marked as replaceable
            placeholders until confirmed media is supplied.
          </p>
        </motion.div>

        {/* Responsive Balanced Portrait Card Grid (equal row heights, centers final row cleanly) */}
        <div className="flex flex-wrap justify-center gap-6 xl:gap-8">
          {EVENT_CONFIG.speakers.map((speaker, index) => (
            <div
              key={speaker.id}
              className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.05rem)] xl:w-[calc(33.333%-1.34rem)]"
            >
              <SpeakerCard speaker={speaker} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
