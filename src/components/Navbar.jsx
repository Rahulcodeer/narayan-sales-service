import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';
import { MdWaterDrop } from 'react-icons/md';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-soft backdrop-blur-md border-b border-brand-sky'
          : 'bg-white/90 backdrop-blur-sm border-b border-slate-100'
      }`}
    >
      <nav
        className="container-custom flex h-[74px] items-center justify-between gap-4"
        aria-label="Primary Navigation"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          aria-label={`${BUSINESS_INFO.name} - Go to Home`}
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-aqua to-brand-deep text-white shadow-md shadow-brand-aqua/30 transition-transform duration-300 group-hover:scale-105">
            <MdWaterDrop className="h-6 w-6" aria-hidden="true" />
            <span
              className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand-highlight"
              aria-hidden="true"
            />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold text-slate-900 sm:text-lg">
              Narayan <span className="text-brand-deep">Sales &amp; Service</span>
            </span>
            <span className="text-[11px] font-medium text-brand-aqua tracking-wide">
              RO &amp; Electronic Experts
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {BUSINESS_INFO.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-ice hover:text-brand-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Call CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={BUSINESS_INFO.telLink}
            aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.phone}`}
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-accent/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-accent-hover hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
          >
            <FaPhoneAlt className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-brand-ice hover:text-brand-deep lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
        >
          {isOpen ? (
            <FaTimes className="h-5 w-5" aria-hidden="true" />
          ) : (
            <FaBars className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-brand-sky bg-white shadow-lg lg:hidden"
          >
            <div className="container-custom space-y-1 py-4">
              {BUSINESS_INFO.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-brand-ice hover:text-brand-deep"
                >
                  {link.label}
                </a>
              ))}

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 mt-3">
                <a
                  href={BUSINESS_INFO.telLink}
                  onClick={handleNavClick}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-accent px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-accent-hover"
                >
                  <FaPhoneAlt className="h-3.5 w-3.5" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_INFO.name}, I need RO or electronic repair service.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
