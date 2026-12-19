import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { MdWaterDrop } from 'react-icons/md';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';

const HIGHLIGHT_SERVICES = [
  'RO Machine Sales & Service',
  'RO Filter Change & AMC',
  'AC Service & Gas Refill',
  'Fridge & Washing Machine',
  'CCTV Camera Installation',
  'LED TV & Other Electronics',
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-custom py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-aqua to-brand-deep text-white shadow-md">
                <MdWaterDrop className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-white">
                {BUSINESS_INFO.name}
              </span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {BUSINESS_INFO.taglines[0]} <br />
              {BUSINESS_INFO.taglines[1]} <br />
              {BUSINESS_INFO.taglines[2]}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.telLink}
                aria-label="Call Narayan Sales and Service"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent text-white transition-transform hover:scale-105"
              >
                <FaPhoneAlt className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.name}, I need assistance.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Narayan Sales and Service on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A34A] text-white transition-transform hover:scale-105"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {BUSINESS_INFO.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-brand-highlight"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Services */}
          <div>
            <h3 className="font-display text-base font-bold text-white">Our Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {HIGHLIGHT_SERVICES.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-brand-aqua"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-base font-bold text-white">Contact Info</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <FaPhoneAlt
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-highlight"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.telLink}
                  className="font-medium text-white hover:text-brand-highlight transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt
                  className="mt-1 h-4 w-4 shrink-0 text-brand-aqua"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaClock
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-highlight"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.workingHoursShort}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>
            © {currentYear} <strong className="text-slate-200">{BUSINESS_INFO.name}</strong>.
            All rights reserved.
          </p>
          <p>
            Trusted RO &amp; Electronic Repair in{' '}
            <span className="text-brand-aqua">{BUSINESS_INFO.cityArea}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
