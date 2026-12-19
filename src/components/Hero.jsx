import { motion } from 'framer-motion';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaShieldAlt,
  FaCheckCircle,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { MdWaterDrop } from 'react-icons/md';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import heroRoImg from '../assets/hero-ro.jpg';
import WaveDivider from './WaveDivider';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-brand-ice via-white to-brand-sky/70 pt-10 md:pt-16"
    >
      {/* Decorative blurred blobs */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-aqua/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-brand-deep/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 water-pattern opacity-40"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10 pb-12 md:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-brand-deep shadow-sm ring-1 ring-brand-aqua/30 sm:text-sm">
              <MdWaterDrop className="h-4 w-4 text-brand-aqua" aria-hidden="true" />
              <span>{BUSINESS_INFO.taglines[0]}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              <span className="text-brand-deep">Narayan</span> Sales{' '}
              <span className="block sm:inline">and Service</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
              Your trusted local expert for{' '}
              <strong className="font-semibold text-slate-800">
                RO water purifier sales, installation, filter change &amp; AMC
              </strong>
              , plus fast doorstep repair for{' '}
              <strong className="font-semibold text-slate-800">
                AC, Fridge, Washing Machine, CCTV, LED TV
              </strong>{' '}
              and all home electronics.
            </p>

            {/* Secondary Taglines Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-brand-deep/80 sm:text-sm lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-brand-highlight" aria-hidden="true" />
                {BUSINESS_INFO.taglines[1]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-brand-aqua" aria-hidden="true" />
                {BUSINESS_INFO.taglines[2]}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-accent/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-accent-hover hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
              >
                <FaPhoneAlt className="h-4 w-4" aria-hidden="true" />
                <span>Call Now: {BUSINESS_INFO.phone}</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.name}, I would like to book an RO or electronic repair service.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#22C55E] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Location & Quick Trust Line */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-600 lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <FaMapMarkerAlt className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                <span>{BUSINESS_INFO.cityArea}, near Omega Mission School</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaCheckCircle className="h-4 w-4 text-brand-aqua" aria-hidden="true" />
                <span>Genuine Parts &amp; Fast Visit</span>
              </span>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none"
          >
            {/* Accent ring backdrop */}
            <div
              className="absolute inset-4 rounded-[2.25rem] bg-gradient-to-tr from-brand-deep to-brand-aqua opacity-15 blur-xl"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl shadow-brand-deep/15">
              <img
                src={heroRoImg}
                alt="Modern wall-mounted RO water purifier with crystal clear drinking water provided by Narayan Sales and Service"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                decoding="async"
              />
              {/* Soft bottom gradient overlay for depth */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-deep/25 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Floating Badge 1: Pure Water Guarantee */}
            <div className="animate-float absolute -left-2 bottom-5 flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2.5 shadow-card backdrop-blur-sm ring-1 ring-slate-100 sm:-left-6 sm:bottom-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky text-brand-deep">
                <FaShieldAlt className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-xs font-bold text-slate-900 sm:text-sm">
                  RO • UV • UF • TDS
                </p>
                <p className="text-[11px] text-slate-500">100% Pure Water Care</p>
              </div>
            </div>

            {/* Floating Badge 2: Fast Local Service */}
            <div className="animate-float-delayed absolute -right-2 top-5 flex items-center gap-2 rounded-2xl bg-brand-deep px-4 py-2.5 text-white shadow-xl sm:-right-4 sm:top-8">
              <span className="flex h-2.5 w-2.5 rounded-full bg-brand-highlight" aria-hidden="true" />
              <div className="leading-tight">
                <p className="font-display text-xs font-bold sm:text-sm">Same-Day Visit</p>
                <p className="text-[11px] text-sky-100">Chamarichek &amp; Nearby</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Wave Transition into Services */}
      <WaveDivider fill="#FFFFFF" />
    </section>
  );
}
