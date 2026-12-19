/**
 * Single source of truth for all Narayan Sales and Service business details.
 * Update phone, WhatsApp, address, hours, map URL, or taglines here —
 * every component across the site reads from this config automatically.
 */
export const BUSINESS_INFO = {
  name: 'Narayan Sales and Service',
  shortName: 'Narayan Service',
  taglines: [
    'Pure Water... Healthy Life...',
    'Your Comfort... Our Service...',
    'Clean Water... Better Health...',
  ],
  phone: '7479996641',
  phoneDisplay: '+91 74799 96641',
  telLink: 'tel:7479996641',
  whatsappNumber: '917479996641',
  whatsappBaseUrl: 'https://wa.me/917479996641',
  email: 'narayansalesandservice@example.com', // Placeholder — replace with real email if available
  address: 'Chamarichek, near Omega Mission School, behind Devi Mandir',
  landmark: 'Near Omega Mission School, behind Devi Mandir',
  cityArea: 'Chamarichek',
  workingHours: [
    { day: 'Monday – Saturday', time: '8:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '9:00 AM – 6:00 PM' },
  ],
  workingHoursShort: 'Mon – Sun: 8:00 AM – 8:00 PM (Placeholder)',
  emergencyNote: 'Same-day doorstep visit across Chamarichek & nearby areas',
  // Google Maps embed URL centered on Chamarichek (replace with exact pin embed if desired)
  mapEmbedUrl:
    'https://www.google.com/maps?q=Chamarichek%20near%20Omega%20Mission%20School%20Devi%20Mandir&output=embed',
  mapDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Chamarichek+near+Omega+Mission+School+behind+Devi+Mandir',
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],
};

/**
 * Helper to generate a prefilled WhatsApp chat URL.
 * @param {string} message - Plain text message to prefill.
 * @returns {string} Full wa.me URL with encoded text.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encoded}`;
}
