import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import aboutUnseen from '../assets/about-unseen.jpg';
import { EVENT_CONFIG } from '../config/event';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

const THEME_PILLARS = [
  {
    index: '01',
    title: 'Curiosity',
    text: 'Asking the quiet second question long after the surface appears settled.',
  },
  {
    index: '02',
    title: 'Hidden Possibilities',
    text: 'Noticing patterns, potential, and quiet signals concealed inside ordinary moments.',
  },
  {
    index: '03',
    title: 'Unexplored Perspectives',
    text: 'Stepping just outside familiar vantage points to let unseen truths emerge.',
  },
  {
    index: '04',
    title: 'Challenging Convention',
    text: 'Questioning inherited assumptions to make space for ideas worth spreading.',
  },
] as const;

export function AboutTheme() {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Subtle scroll-linked parallax on the layered glass sculpture
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const frameY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-theme-heading"
      className="relative overflow-hidden bg-[#080808] py-28 sm:py-36 lg:py-44"
    >
      {/* Subtle atmospheric light pool behind the artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8%] top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(142, 23, 39, 0.22) 0%, rgba(197, 30, 39, 0.08) 45%, rgba(8, 8, 8, 0) 74%)',
        }}
      />

      {/* Quiet top separator hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8E1DC]/12 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Left Column: Layered Mysterious Glass Veils Artwork */}
          <motion.div
            initial={{ opacity: 0, y: 28, clipPath: 'inset(6% 0% 0% 0%)' }}
            whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 1.15, ease: EASE_CINEMA }}
            className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:mx-0 lg:max-w-none"
          >
            {/* Offset architectural hairline frame */}
            <motion.div
              aria-hidden="true"
              style={{ y: frameY }}
              className="pointer-events-none absolute -right-4 -top-4 bottom-6 left-6 border border-[#C51E27]/26 sm:-right-6 sm:-top-6"
            />

            <div className="relative overflow-hidden border border-[#E8E1DC]/12 bg-[#080808] shadow-[0_32px_90px_-28px_rgba(0,0,0,0.95)]">
              <motion.div style={{ y: imageY }} className="scale-[1.1]">
                <img
                  src={aboutUnseen}
                  alt="Suspended translucent dark glass planes illuminated by a beam of deep crimson light"
                  loading="lazy"
                  className="block aspect-[3/4] w-full object-cover object-center contrast-[1.06] brightness-[1.04]"
                />
              </motion.div>

              {/* Edge shadow melt */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,8,8,0.28) 0%, rgba(8,8,8,0) 22%, rgba(8,8,8,0) 76%, rgba(8,8,8,0.82) 100%)',
                }}
              />

              {/* Caption rail embedded quietly at the lower edge */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-5">
                <span className="font-sans text-[9.5px] uppercase tracking-[0.26em] text-[#E8E1DC]/58">
                  Study I · Refraction
                </span>
                <span className="font-serif text-sm italic text-[#D65B35]/85">
                  {EVENT_CONFIG.theme.tagline}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: EASE_CINEMA }}
            >
              <div className="mb-5 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="h-px w-10 bg-gradient-to-r from-[#C51E27] to-[#D65B35]"
                />
                <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.34em] text-[#D65B35]/90">
                  About the Theme
                </p>
              </div>

              <h2
                id="about-theme-heading"
                className="font-serif text-[clamp(3rem,6.8vw,5.75rem)] font-light uppercase leading-[0.94] tracking-[0.06em] text-[#E8E1DC]"
              >
                {EVENT_CONFIG.theme.title}
              </h2>

              <p className="mt-4 font-serif text-[clamp(1.25rem,2.1vw,1.65rem)] font-light italic tracking-[0.02em] text-[#E8E1DC]/72">
                {EVENT_CONFIG.theme.tagline}
              </p>
            </motion.div>

            {/* Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE_CINEMA }}
              className="mt-9 space-y-6 border-l border-[#C51E27]/40 pl-6 sm:pl-8"
            >
              <p className="max-w-[62ch] text-[15px] leading-[1.85] text-[#E8E1DC]/76 sm:text-[16px]">
                Most of what shapes our world happens just outside immediate
                view. Quiet intentions, overlooked questions, and unspoken
                possibilities sit beneath the surface—waiting not for louder
                answers, but for sharper curiosity.
              </p>

              <p className="max-w-[62ch] text-[15px] leading-[1.85] text-[#E8E1DC]/66 sm:text-[15.5px]">
                <span className="font-serif text-[1.12em] italic text-[#E8E1DC]">
                  THE UNSEEN
                </span>{' '}
                invites thinkers, creators, and listeners to pause before
                judging what appears obvious. When we challenge conventional
                thinking and step toward unexplored perspectives, new layers of
                meaning reveal themselves—turning hidden possibilities into
                ideas that quietly shift how we see everything ahead.
              </p>
            </motion.div>

            {/* Four Refined Editorial Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.18, ease: EASE_CINEMA }}
              className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#E8E1DC]/12 pt-10 sm:grid-cols-2"
            >
              {THEME_PILLARS.map((pillar) => (
                <div key={pillar.index} className="group">
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-[10px] font-medium tracking-[0.22em] text-[#D65B35]/85">
                      {pillar.index}
                    </span>
                    <h3 className="font-serif text-[1.35rem] font-normal tracking-[0.02em] text-[#E8E1DC] transition-colors duration-300 group-hover:text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-[13.5px] leading-[1.7] text-[#E8E1DC]/58">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
