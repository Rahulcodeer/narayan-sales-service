import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';

export default function FloatingButtons() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I need RO or electronic repair service.`
  );

  return (
    <>
      {/* Mobile-only Floating Call Button (bottom-left) */}
      <a
        href={BUSINESS_INFO.telLink}
        aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.phone}`}
        className="fixed bottom-5 left-5 z-40 flex h-14 items-center gap-2 rounded-full bg-brand-accent px-5 text-sm font-bold text-white shadow-xl shadow-brand-accent/35 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 md:hidden"
      >
        <FaPhoneAlt className="h-4 w-4" aria-hidden="true" />
        <span>Call Now</span>
      </a>

      {/* Floating WhatsApp Button with Pulse Ring (bottom-right) */}
      <div className="fixed bottom-5 right-5 z-40">
        <span
          className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          aria-hidden="true"
        />
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${BUSINESS_INFO.name} on WhatsApp`}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-emerald-600/40 transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:h-16 sm:w-16"
        >
          <FaWhatsapp className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
