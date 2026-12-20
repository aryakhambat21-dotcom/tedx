import { motion } from 'framer-motion';
import { ArrowUpRight, ImagePlus } from 'lucide-react';
import {
  EVENT_CONFIG,
  type SponsorCategory,
  type SponsorSlot,
} from '../config/event';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

function SponsorLogoTile({
  slot,
  tierId,
  index,
}: {
  slot: SponsorSlot;
  tierId: SponsorCategory['id'];
  index: number;
}) {
  const hasLogo = Boolean(slot.logoUrl.trim());
  const hasLink = Boolean(slot.websiteUrl.trim());

  const heightClass =
    tierId === 'main'
      ? 'aspect-[16/9] min-h-[156px] sm:min-h-[176px]'
      : tierId === 'associate'
      ? 'aspect-[16/9] min-h-[128px] sm:min-h-[138px]'
      : 'aspect-[4/3] min-h-[176px] sm:min-h-[200px]';

  const cardInner = (
    <div
      className={`group relative flex h-full w-full flex-col items-center justify-center overflow-hidden border border-[#E8E1DC]/12 bg-[#0B0909]/92 px-6 py-7 text-center transition-all duration-500 ease-out hover:border-[#C51E27]/55 hover:bg-[#100B0C] ${heightClass}`}
    >
      {/* Translucent glass shimmer sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-[#E8E1DC]/[0.06] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360%]"
      />

      {/* Soft lower burgundy glow reveal on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 100%, rgba(197, 30, 39, 0.18) 0%, rgba(8, 8, 8, 0) 68%)',
        }}
      />

      {/* Corner hairline accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-[#E8E1DC]/15 transition-colors duration-500 group-hover:border-[#D65B35]/75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-[#E8E1DC]/15 transition-colors duration-500 group-hover:border-[#C51E27]/75"
      />

      {hasLogo ? (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3">
          <div className="flex max-h-[64%] max-w-[82%] items-center justify-center rounded-sm bg-white px-4 py-2.5 shadow-sm transition-transform duration-500 group-hover:scale-[1.04]">
            <img
              src={slot.logoUrl}
              alt={slot.label}
              loading="lazy"
              className="max-h-14 w-auto max-w-full object-contain"
            />
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-serif text-sm uppercase tracking-[0.14em] text-[#E8E1DC]/88 transition-colors duration-300 group-hover:text-[#E8E1DC]">
              {slot.label}
            </span>
            {slot.role && (
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#D65B35]/85">
                {slot.role}
              </span>
            )}
          </div>
          {hasLink && (
            <ArrowUpRight
              aria-hidden="true"
              className="absolute right-0 top-0 h-3.5 w-3.5 text-[#E8E1DC]/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D65B35]"
              strokeWidth={1.6}
            />
          )}
        </div>
      ) : slot.isPlaceholder ? (
        /* Clearly Labelled Replaceable Logo Placeholder */
        <div className="relative z-10 flex flex-col items-center">
          <ImagePlus
            aria-hidden="true"
            className="h-4 w-4 text-[#D65B35]/70 transition-colors duration-300 group-hover:text-[#C51E27]"
            strokeWidth={1.4}
          />
          <span
            className={`mt-3 font-serif font-normal tracking-[0.04em] text-[#E8E1DC]/72 transition-colors duration-300 group-hover:text-[#E8E1DC] ${
              tierId === 'main' ? 'text-xl sm:text-[1.35rem]' : 'text-lg'
            }`}
          >
            {slot.label}
          </span>
          <span className="mt-1 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-[#E8E1DC]/36">
            Logo Placeholder
          </span>
        </div>
      ) : (
        /* Confirmed Sponsor Typographic Wordmark (awaiting official logo file) */
        <div className="relative z-10 flex flex-col items-center justify-center">
          <div
            className={`mb-3 flex h-12 w-12 items-center justify-center rounded-lg border border-dashed transition-colors duration-300 ${
              tierId === 'main'
                ? 'border-[#D65B35]/70 text-[#D65B35] group-hover:border-[#C51E27]'
                : 'border-[#C9A227]/65 text-[#C9A227] group-hover:border-[#E8C547]'
            }`}
          >
            <span className="font-serif text-xl font-light tracking-wider">
              {slot.label.charAt(0)}
            </span>
          </div>
          <span
            className={`font-serif font-normal uppercase tracking-[0.14em] text-[#E8E1DC]/90 transition-colors duration-300 group-hover:text-white ${
              tierId === 'main'
                ? 'text-2xl sm:text-[1.8rem]'
                : 'text-xl sm:text-[1.5rem]'
            }`}
          >
            {slot.label}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.72,
        delay: Math.min(index * 0.06, 0.28),
        ease: EASE_CINEMA,
      }}
      className="h-full w-full"
    >
      {hasLink ? (
        <a
          href={slot.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${slot.label}`}
          className="block h-full w-full focus-visible:outline-[#D65B35]"
        >
          {cardInner}
        </a>
      ) : (
        cardInner
      )}
    </motion.div>
  );
}

export function Sponsors() {
  const categories = EVENT_CONFIG.sponsorCategories;

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="relative overflow-hidden border-t border-[#E8E1DC]/10 bg-[#080808] py-28 sm:py-32 lg:py-40"
    >
      {/* Subtle layered side glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[24%] h-[480px] w-[480px] rounded-full bg-[#8E1727]/12 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[-8%] h-[420px] w-[420px] rounded-full bg-[#D65B35]/8 blur-[135px]"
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
                Collaborations &amp; Support
              </p>
            </div>
            <h2
              id="sponsors-heading"
              className="font-serif text-[clamp(2.8rem,6.2vw,5.25rem)] font-light uppercase leading-[0.96] tracking-[0.06em] text-[#E8E1DC]"
            >
              Sponsors
            </h2>
          </div>

          <p className="max-w-md text-sm leading-[1.78] text-[#E8E1DC]/62 sm:text-[14.5px]">
            Organizations and partners supporting TEDxKKWIEER: THE UNSEEN.
          </p>
        </motion.div>

        {/* Three Clearly Separated Categories */}
        <div className="space-y-20 lg:space-y-24">
          {categories.map((category, catIdx) => {
            const tileWidthClass =
              category.id === 'main'
                ? 'w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]'
                : category.id === 'associate'
                ? 'w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]'
                : 'w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]';

            return (
              <div key={category.id} className="relative">
                {/* Category Header */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, ease: EASE_CINEMA }}
                  className="mb-9 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-sans text-[10px] font-medium tracking-[0.24em] text-[#D65B35]/85">
                      0{catIdx + 1}
                    </span>
                    <h3 className="font-serif text-[clamp(1.7rem,3vw,2.35rem)] font-normal tracking-[0.03em] text-[#E8E1DC]">
                      {category.title}
                    </h3>
                  </div>

                  <p className="text-[12px] tracking-[0.04em] text-[#E8E1DC]/50">
                    {category.subtitle}
                  </p>
                </motion.div>

                {/* Subtle hairline separator */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, ease: EASE_CINEMA }}
                  className="mb-8 h-px w-full origin-left bg-gradient-to-r from-[#C51E27]/45 via-[#E8E1DC]/12 to-transparent"
                />

                {/* Balanced Centered Logo Grid */}
                <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
                  {category.slots.map((slot, index) => (
                    <div key={slot.id} className={tileWidthClass}>
                      <SponsorLogoTile
                        slot={slot}
                        tierId={category.id}
                        index={index}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
