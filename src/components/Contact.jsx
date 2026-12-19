import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaExternalLinkAlt,
  FaCheckCircle,
} from 'react-icons/fa';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import { SERVICES } from '../data/services';

const INITIAL_FORM = {
  name: '',
  phone: '',
  service: SERVICES[0].name,
  address: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!digitsOnly) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (digitsOnly.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.service) {
      newErrors.service = 'Please select a service.';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Please enter your address or landmark.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const composedMessage = [
      `Hello *${BUSINESS_INFO.name}*,`,
      `I would like to request a service:`,
      '',
      `*Name:* ${formData.name.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      `*Service:* ${formData.service}`,
      `*Address:* ${formData.address.trim()}`,
      formData.message.trim() ? `*Message:* ${formData.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(composedMessage);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      className="section-padding relative bg-gradient-to-b from-brand-ice/80 to-brand-sky/50"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="section-eyebrow">
            <FaWhatsapp className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
            Book a Service
          </span>
          <h2 className="section-title">
            Contact <span className="text-brand-deep">Narayan Sales &amp; Service</span>
          </h2>
          <p className="section-subtitle">
            Fill in the inquiry form and send it straight to our WhatsApp for a fast callback
            and doorstep visit in {BUSINESS_INFO.cityArea}.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-white bg-white p-6 shadow-soft sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Send Service Inquiry
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Submitting opens WhatsApp with your details pre-filled for instant booking.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-5 flex items-center gap-2.5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 ring-1 ring-emerald-200"
              >
                <FaCheckCircle className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  WhatsApp opened with your inquiry details! If it didn&apos;t open, tap the
                  green WhatsApp button or call {BUSINESS_INFO.phone}.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Full Name <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-brand-accent bg-red-50/40 focus:ring-brand-accent/30'
                        : 'border-slate-200 bg-slate-50/60 focus:border-brand-aqua focus:bg-white focus:ring-brand-aqua/25'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-brand-accent">{errors.name}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Phone Number <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    aria-invalid={Boolean(errors.phone)}
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-brand-accent bg-red-50/40 focus:ring-brand-accent/30'
                        : 'border-slate-200 bg-slate-50/60 focus:border-brand-aqua focus:bg-white focus:ring-brand-aqua/25'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-brand-accent">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Service Dropdown */}
              <div>
                <label
                  htmlFor="inquiry-service"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Select Service <span className="text-brand-accent">*</span>
                </label>
                <select
                  id="inquiry-service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-brand-aqua focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-aqua/25"
                >
                  {SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.name}>
                      {srv.name}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs font-medium text-brand-accent">{errors.service}</p>
                )}
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="inquiry-address"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Address / Landmark <span className="text-brand-accent">*</span>
                </label>
                <input
                  id="inquiry-address"
                  name="address"
                  type="text"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House no., street, nearby landmark"
                  aria-invalid={Boolean(errors.address)}
                  className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                    errors.address
                      ? 'border-brand-accent bg-red-50/40 focus:ring-brand-accent/30'
                      : 'border-slate-200 bg-slate-50/60 focus:border-brand-aqua focus:bg-white focus:ring-brand-aqua/25'
                  }`}
                />
                {errors.address && (
                  <p className="mt-1 text-xs font-medium text-brand-accent">{errors.address}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Message / Problem Details{' '}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Briefly describe the issue or preferred visit time..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-aqua focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-aqua/25"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#16A34A] to-[#22C55E] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                <span>Send Inquiry on WhatsApp</span>
                <FaPaperPlane className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Details Card */}
            <div className="rounded-3xl bg-gradient-to-br from-brand-deep to-sky-700 p-6 text-white shadow-soft sm:p-7">
              <h3 className="font-display text-xl font-bold">Direct Contact Details</h3>
              <p className="mt-1 text-sm text-sky-100">{BUSINESS_INFO.emergencyNote}</p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-brand-highlight">
                    <FaPhoneAlt className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={BUSINESS_INFO.telLink}
                      className="mt-0.5 block font-display text-lg font-bold text-white hover:text-brand-highlight transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-brand-highlight">
                    <FaMapMarkerAlt className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                      Shop Address
                    </p>
                    <p className="mt-0.5 leading-relaxed text-white">
                      {BUSINESS_INFO.address}
                    </p>
                    <a
                      href={BUSINESS_INFO.mapDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-highlight hover:underline"
                    >
                      Open in Google Maps
                      <FaExternalLinkAlt className="h-2.5 w-2.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-brand-highlight">
                    <FaClock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                      Working Hours (Placeholder)
                    </p>
                    <div className="mt-0.5 space-y-0.5 text-white">
                      {BUSINESS_INFO.workingHours.map((slot) => (
                        <p key={slot.day}>
                          <span className="font-medium">{slot.day}:</span> {slot.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Embedded Google Map */}
            <div className="flex-1 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-soft min-h-[250px]">
              <iframe
                title={`Google Map location for ${BUSINESS_INFO.name} in ${BUSINESS_INFO.cityArea}`}
                src={BUSINESS_INFO.mapEmbedUrl}
                className="h-full min-h-[250px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
