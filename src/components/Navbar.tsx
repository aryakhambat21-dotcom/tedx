import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';

interface NavbarProps {
  onTicketClick: () => void;
}

export function Navbar({ onTicketClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      // Update active indicator gracefully if target sections exist
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;

      if (nearBottom && document.getElementById('contact')) {
        setActiveId('contact');
        return;
      }

      let current = 'home';
      for (const item of EVENT_CONFIG.navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      setMobileOpen(false);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (href === '#home') {
      e.preventDefault();
      setMobileOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Section not yet created in this stage — keep navigation graceful
      e.preventDefault();
      setMobileOpen(false);
    }
  };

  const hasExternalTickets = Boolean(EVENT_CONFIG.ticketsUrl.trim());

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-out ${
          scrolled || mobileOpen
            ? 'border-b border-[#E8E1DC]/10 bg-[#080808]/82 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#080808]/75 via-[#080808]/25 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[78px] lg:px-12">
          {/* TEDxKKWIEER Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home', 'home')}
            aria-label={`${EVENT_CONFIG.brand.fullName} — Home`}
            className="group relative z-50 flex items-baseline whitespace-nowrap select-none"
          >
            <span className="font-sans text-[1.18rem] font-extrabold tracking-[-0.045em] text-[#C51E27] transition-colors duration-300 group-hover:text-[#D65B35] sm:text-[1.28rem]">
              {EVENT_CONFIG.brand.prefix}
            </span>
            <span className="font-sans -translate-y-[0.42em] px-[0.5px] text-[0.78rem] font-extrabold text-[#C51E27] transition-colors duration-300 group-hover:text-[#D65B35] sm:text-[0.84rem]">
              {EVENT_CONFIG.brand.mark}
            </span>
            <span className="ml-[3px] font-sans text-[1.08rem] font-light tracking-[0.07em] text-[#E8E1DC] sm:text-[1.16rem]">
              {EVENT_CONFIG.brand.suffix}
            </span>
          </a>

          {/* Primary Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {EVENT_CONFIG.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className={`group relative py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#E8E1DC]'
                      : 'text-[#E8E1DC]/62 hover:text-[#E8E1DC]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-[#C51E27] to-[#D65B35] transition-transform duration-300 ease-out ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            {hasExternalTickets ? (
              <a
                href={EVENT_CONFIG.ticketsUrl}
                target={EVENT_CONFIG.ticketsOpenNewTab ? '_blank' : undefined}
                rel={
                  EVENT_CONFIG.ticketsOpenNewTab
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="group relative hidden items-center gap-2 overflow-hidden border border-[#C51E27]/75 bg-[#8E1727]/22 px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#E8E1DC] transition-all duration-300 hover:border-[#D65B35]/85 hover:bg-[#C51E27]/85 sm:inline-flex"
              >
                <span className="relative z-10">{EVENT_CONFIG.ticketsLabel}</span>
                <ArrowUpRight
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
            ) : (
              <button
                type="button"
                onClick={onTicketClick}
                className="group relative hidden items-center gap-2 overflow-hidden border border-[#C51E27]/75 bg-[#8E1727]/22 px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#E8E1DC] transition-all duration-300 hover:border-[#D65B35]/85 hover:bg-[#C51E27]/85 sm:inline-flex cursor-pointer"
              >
                <span className="relative z-10">{EVENT_CONFIG.ticketsLabel}</span>
                <ArrowUpRight
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </button>
            )}

            {/* Minimalist Two-Line Hamburger Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-[#E8E1DC]/15 bg-[#080808]/40 text-[#E8E1DC] transition-colors hover:border-[#C51E27]/60 lg:hidden cursor-pointer"
            >
              <span
                className={`block h-px w-[18px] bg-[#E8E1DC] transition-all duration-300 ${
                  mobileOpen ? 'translate-y-[3px] rotate-45 bg-[#C51E27]' : ''
                }`}
              />
              <span
                className={`block h-px w-[18px] bg-[#E8E1DC] transition-all duration-300 ${
                  mobileOpen ? '-translate-y-[3px] -rotate-45 bg-[#C51E27]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Atmospheric Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#080808]/97 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            {/* Subtle background atmospheric glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-20%] top-[20%] h-[340px] w-[340px] rounded-full bg-[#8E1727]/18 blur-[110px]"
            />

            <nav className="relative flex flex-col">
              {EVENT_CONFIG.navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.04 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className="group flex items-baseline justify-between border-b border-[#E8E1DC]/10 py-4"
                >
                  <span className="font-serif text-[2rem] font-light tracking-[0.04em] text-[#E8E1DC]/90 transition-colors group-hover:text-[#E8E1DC]">
                    {item.label}
                  </span>
                  <span className="font-sans text-[10px] tracking-[0.22em] text-[#D65B35]/70 transition-colors group-hover:text-[#C51E27]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35, delay: 0.25 }}
              className="relative flex flex-col gap-5"
            >
              {hasExternalTickets ? (
                <a
                  href={EVENT_CONFIG.ticketsUrl}
                  target={EVENT_CONFIG.ticketsOpenNewTab ? '_blank' : undefined}
                  rel={
                    EVENT_CONFIG.ticketsOpenNewTab
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 border border-[#C51E27] bg-[#8E1727]/35 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8E1DC]"
                >
                  <span>{EVENT_CONFIG.ticketsLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onTicketClick();
                  }}
                  className="flex w-full items-center justify-center gap-2 border border-[#C51E27] bg-[#8E1727]/35 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8E1DC] cursor-pointer"
                >
                  <span>{EVENT_CONFIG.ticketsLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </button>
              )}

              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#E8E1DC]/45">
                <span>{EVENT_CONFIG.brand.licenseNote}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
