import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';

interface TicketsNoticeProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Restrained editorial dialog displayed when Get Tickets is clicked
 * while EVENT_CONFIG.ticketsUrl is not yet assigned.
 */
export function TicketsNotice({ open, onClose }: TicketsNoticeProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tickets-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/82 px-5 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border border-[#E8E1DC]/14 bg-[#0D0A0B] p-8 sm:p-10 shadow-[0_32px_96px_-24px_rgba(0,0,0,0.9)]"
          >
            {/* Subtle top hairline accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C51E27]/80 to-transparent"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E1DC]/12 text-[#E8E1DC]/70 transition-colors hover:border-[#C51E27]/60 hover:text-[#E8E1DC] cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#D65B35]/90">
              Box Office
            </p>

            <h2
              id="tickets-dialog-title"
              className="mt-3 font-serif text-3xl font-normal tracking-[0.04em] text-[#E8E1DC] sm:text-4xl"
            >
              {EVENT_CONFIG.theme.title}
            </h2>

            <p className="mt-1 font-serif text-lg italic text-[#E8E1DC]/70">
              {EVENT_CONFIG.theme.tagline}
            </p>

            <div className="my-6 h-px w-full bg-[#E8E1DC]/10" />

            <p className="text-sm leading-relaxed text-[#E8E1DC]/72">
              Passes for{' '}
              <span className="font-medium text-[#E8E1DC]">
                {EVENT_CONFIG.brand.fullName}
              </span>{' '}
              will be released soon. Registration opens here once ticketing is
              live.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-8 w-full border border-[#C51E27]/65 bg-[#8E1727]/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8E1DC] transition-colors duration-300 hover:border-[#C51E27] hover:bg-[#C51E27]/80 cursor-pointer"
            >
              Return to Stage
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
