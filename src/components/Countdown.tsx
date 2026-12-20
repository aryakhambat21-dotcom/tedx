import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '../config/event';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

function calculateRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = Math.max(0, targetMs - nowMs);

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, completed: false };
}

function padUnit(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0');
}

export function Countdown() {
  const { label, targetIso, displayDate, completeHeading, completeSubtext } =
    EVENT_CONFIG.countdown;

  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(targetIso)
  );

  useEffect(() => {
    const update = () => {
      const next = calculateRemaining(targetIso);
      setRemaining(next);
      return next.completed;
    };

    if (update()) return;

    const timerId = window.setInterval(() => {
      if (update()) {
        window.clearInterval(timerId);
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetIso]);

  const units = [
    { key: 'days', label: 'Days', value: padUnit(remaining.days) },
    { key: 'hours', label: 'Hours', value: padUnit(remaining.hours) },
    { key: 'minutes', label: 'Minutes', value: padUnit(remaining.minutes) },
    { key: 'seconds', label: 'Seconds', value: padUnit(remaining.seconds) },
  ];

  return (
    <section
      id="countdown"
      aria-label="Event Countdown"
      className="relative overflow-hidden border-y border-[#E8E1DC]/10 bg-[#080808] py-24 sm:py-28 lg:py-32"
    >
      {/* Restrained atmospheric depth band behind numerals */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 50% 50%, rgba(142, 23, 39, 0.16) 0%, rgba(8, 8, 8, 0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C51E27]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#8E1727]/45 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: EASE_CINEMA }}
          className="text-center"
        >
          <div className="mb-4 inline-flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-[#C51E27]/80 sm:w-12"
            />
            <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.34em] text-[#D65B35]/90">
              {label}
            </p>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-[#C51E27]/80 sm:w-12"
            />
          </div>

          <p className="font-serif text-base italic tracking-[0.04em] text-[#E8E1DC]/55 sm:text-lg">
            {displayDate}
          </p>
        </motion.div>

        {/* Responsive 4-unit Editorial Countdown Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, delay: 0.1, ease: EASE_CINEMA }}
          role="timer"
          aria-live="off"
          aria-atomic="true"
          className="mx-auto mt-12 grid max-w-[1040px] grid-cols-2 border border-[#E8E1DC]/12 bg-[#0C090A]/75 backdrop-blur-sm md:grid-cols-4"
        >
          {units.map((unit, index) => (
            <div
              key={unit.key}
              className={`group relative flex flex-col items-center justify-center px-6 py-9 sm:py-12 ${
                index % 2 === 1 ? 'border-l border-[#E8E1DC]/10' : ''
              } ${
                index >= 2
                  ? 'border-t border-[#E8E1DC]/10 md:border-t-0'
                  : ''
              } ${index > 0 ? 'md:border-l md:border-[#E8E1DC]/10' : ''}`}
            >
              {/* Subtle top tick accent on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#C51E27] to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />

              <span
                className="font-serif text-[clamp(3rem,6.5vw,5.4rem)] font-light leading-none tracking-[0.04em] text-[#E8E1DC] transition-colors duration-300 group-hover:text-[#E8E1DC]"
                style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
              >
                {unit.value}
              </span>

              <span className="mt-4 h-px w-6 bg-[#C51E27]/65 transition-all duration-300 group-hover:w-10 group-hover:bg-[#D65B35]" />

              <span className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#E8E1DC]/58">
                {unit.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Zero-state announcement */}
        {remaining.completed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_CINEMA }}
            className="mt-10 text-center"
          >
            <p className="font-serif text-2xl font-normal tracking-[0.04em] text-[#E8E1DC]">
              {completeHeading}
            </p>
            <p className="mt-2 text-sm tracking-[0.04em] text-[#E8E1DC]/62">
              {completeSubtext}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
