import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import { EVENT_CONFIG, type SocialLink } from '../config/event';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

const SOCIAL_ICON_MAP: Record<SocialLink['id'], typeof Instagram> = {
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
  x: Globe,
};

export function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer
      id="contact"
      aria-label="Footer and Contact Information"
      className="relative overflow-hidden border-t border-[#E8E1DC]/12 bg-[#060606] pt-20 text-[#E8E1DC] sm:pt-24"
    >
      {/* Top crimson-to-ember horizon accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C51E27]/65 to-transparent"
      />

      {/* Quiet bottom ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-28%] left-1/2 h-[340px] w-[72vw] max-w-[900px] -translate-x-1/2 rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(142, 23, 39, 0.22) 0%, rgba(214, 91, 53, 0.06) 50%, rgba(8, 8, 8, 0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.9, ease: EASE_CINEMA }}
          className="grid grid-cols-1 gap-14 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:pb-20"
        >
          {/* Brand & Theme Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              aria-label={`${EVENT_CONFIG.brand.fullName} — Back to top`}
              className="inline-flex items-baseline whitespace-nowrap select-none"
            >
              <span className="font-sans text-[1.48rem] font-extrabold tracking-[-0.045em] text-[#C51E27]">
                {EVENT_CONFIG.brand.prefix}
              </span>
              <span className="font-sans -translate-y-[0.42em] px-[0.5px] text-[0.95rem] font-extrabold text-[#C51E27]">
                {EVENT_CONFIG.brand.mark}
              </span>
              <span className="ml-[3px] font-sans text-[1.35rem] font-light tracking-[0.07em] text-[#E8E1DC]">
                {EVENT_CONFIG.brand.suffix}
              </span>
            </a>

            <div className="mt-6 h-px w-12 bg-gradient-to-r from-[#C51E27] to-[#D65B35]" />

            <p className="mt-5 font-serif text-3xl font-light uppercase tracking-[0.06em] text-[#E8E1DC] sm:text-[2.15rem]">
              {EVENT_CONFIG.theme.title}
            </p>
            <p className="mt-1 font-serif text-lg italic text-[#E8E1DC]/68">
              {EVENT_CONFIG.theme.tagline}
            </p>

            <p className="mt-6 max-w-sm text-[13px] leading-[1.78] text-[#E8E1DC]/52">
              {EVENT_CONFIG.brand.licenseNote}. Hosted at K. K. Wagh Institute
              of Engineering Education &amp; Research, {EVENT_CONFIG.brand.location}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D65B35]/90">
              Navigate
            </h3>
            <ul className="mt-6 space-y-3">
              {EVENT_CONFIG.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className="group inline-flex items-center gap-2 text-[13px] text-[#E8E1DC]/64 transition-colors duration-300 hover:text-[#E8E1DC]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-[#C51E27] transition-all duration-300 group-hover:w-3"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#relive"
                  onClick={(e) => handleNavClick(e, 'relive')}
                  className="group inline-flex items-center gap-2 text-[13px] text-[#E8E1DC]/64 transition-colors duration-300 hover:text-[#E8E1DC]"
                >
                  <span
                    aria-hidden="true"
                    className="h-px w-0 bg-[#C51E27] transition-all duration-300 group-hover:w-3"
                  />
                  Recap Film
                </a>
              </li>
              <li>
                <a
                  href="#sponsors"
                  onClick={(e) => handleNavClick(e, 'sponsors')}
                  className="group inline-flex items-center gap-2 text-[13px] text-[#E8E1DC]/64 transition-colors duration-300 hover:text-[#E8E1DC]"
                >
                  <span
                    aria-hidden="true"
                    className="h-px w-0 bg-[#C51E27] transition-all duration-300 group-hover:w-3"
                  />
                  Sponsors
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D65B35]/90">
              Contact
            </h3>

            <ul className="mt-6 space-y-4 text-[13px] text-[#E8E1DC]/64">
              <li className="flex items-start gap-3">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C51E27]/85"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#E8E1DC]/40">
                    {EVENT_CONFIG.contact.emailLabel}
                  </p>
                  {EVENT_CONFIG.contact.emailHref ? (
                    <a
                      href={EVENT_CONFIG.contact.emailHref}
                      className="mt-0.5 block text-[#E8E1DC]/78 transition-colors hover:text-[#E8E1DC]"
                    >
                      {EVENT_CONFIG.contact.emailValue}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-[#E8E1DC]/62">
                      {EVENT_CONFIG.contact.emailValue}
                    </p>
                  )}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C51E27]/85"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#E8E1DC]/40">
                    {EVENT_CONFIG.contact.phoneLabel}
                  </p>
                  <p className="mt-0.5 text-[#E8E1DC]/62">
                    {EVENT_CONFIG.contact.phoneValue}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C51E27]/85"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#E8E1DC]/40">
                    {EVENT_CONFIG.contact.venueLabel}
                  </p>
                  <p className="mt-0.5 leading-relaxed text-[#E8E1DC]/62">
                    {EVENT_CONFIG.contact.venueValue}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Media Placeholders Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D65B35]/90">
              Follow
            </h3>

            <ul className="mt-6 space-y-2.5">
              {EVENT_CONFIG.socialLinks.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.id];
                const hasUrl = Boolean(social.url.trim());

                return (
                  <li key={social.id}>
                    {hasUrl ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between border border-[#E8E1DC]/10 bg-[#0B0909] px-3.5 py-2.5 text-[12px] text-[#E8E1DC]/72 transition-colors hover:border-[#C51E27]/55 hover:text-[#E8E1DC]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Icon className="h-3.5 w-3.5 text-[#D65B35]" strokeWidth={1.5} />
                          {social.label}
                        </span>
                        <ArrowUpRight
                          className="h-3 w-3 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                          strokeWidth={1.6}
                        />
                      </a>
                    ) : (
                      <div
                        title={social.handlePlaceholder}
                        className="flex items-center justify-between border border-[#E8E1DC]/10 bg-[#0B0909]/70 px-3.5 py-2.5 text-[12px] text-[#E8E1DC]/48"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Icon className="h-3.5 w-3.5 text-[#D65B35]/60" strokeWidth={1.5} />
                          {social.label}
                        </span>
                        <span className="text-[8.5px] uppercase tracking-[0.18em] text-[#E8E1DC]/30">
                          TBD
                        </span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>

        {/* Bottom Copyright & Back-to-Top Rail */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E8E1DC]/10 py-7 text-center sm:flex-row sm:text-left">
          <div className="space-y-1">
            <p className="text-[10.5px] tracking-[0.12em] text-[#E8E1DC]/48">
              © {EVENT_CONFIG.copyrightYear} {EVENT_CONFIG.brand.fullName}. All
              rights reserved.
            </p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#E8E1DC]/34">
              This independent TEDx event is operated under license from TED.
            </p>
          </div>

          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2.5 border border-[#E8E1DC]/15 bg-[#0C090A] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8E1DC]/68 transition-colors duration-300 hover:border-[#C51E27]/65 hover:text-[#E8E1DC] cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp
              className="h-3.5 w-3.5 text-[#D65B35] transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.7}
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
