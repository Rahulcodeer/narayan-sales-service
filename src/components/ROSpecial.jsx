import { motion } from 'framer-motion';
import { FaCheckCircle, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { MdWaterDrop } from 'react-icons/md';
import { RO_TECHNOLOGIES, RO_OFFERINGS } from '../data/services';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import roSpecialImg from '../assets/ro-special.jpg';
import WaveDivider from './WaveDivider';

export default function ROSpecial() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-deep via-[#1D4ED8] to-sky-600 text-white">
      <WaveDivider fill="#FFFFFF" flip className="relative z-10 -mt-1" />

      {/* Background pattern */}
      <div
        className="pointer-events-none absolute inset-0 water-pattern-light opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-brand-aqua/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10 py-14 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white/25 bg-white/10 shadow-2xl">
              <img
                src={roSpecialImg}
                alt="RO, UV, UF water purifier cartridges and pure crystal clear drinking water"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Highlight Stat Badge */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5">
              <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-md ring-1 ring-white/20">
                <p className="font-display text-2xl font-extrabold text-brand-highlight">
                  4-Stage+
                </p>
                <p className="text-xs font-medium text-sky-100">
                  RO • UV • UF • TDS Care
                </p>
              </div>
              <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-md ring-1 ring-white/20">
                <p className="font-display text-2xl font-extrabold text-white">
                  All Brands
                </p>
                <p className="text-xs font-medium text-sky-100">
                  Genuine Spare Parts &amp; AMC
                </p>
              </div>
            </div>
          </motion.div>

          {/* Details Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-highlight backdrop-blur-sm ring-1 ring-white/25">
              <MdWaterDrop className="h-4 w-4" aria-hidden="true" />
              RO Specialist in {BUSINESS_INFO.cityArea}
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Pure Water... Healthy Life...
              <span className="block text-brand-highlight mt-1">
                Complete RO Sales, Service &amp; AMC
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sky-100">
              Clean, safe drinking water keeps your family healthy every single day. Whether
              you need a brand-new RO purifier, timely filter replacement, leak repair, or an
              affordable Annual Maintenance Contract, we deliver honest, doorstep RO care.
            </p>

            {/* 4 Tech Pills: RO / UV / UF / TDS */}
            <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {RO_TECHNOLOGIES.map((tech) => (
                <div
                  key={tech.code}
                  className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm ring-1 ring-white/20 transition-colors hover:bg-white/15"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-highlight font-display text-sm font-extrabold text-slate-900 shadow-sm">
                      {tech.code}
                    </span>
                    <h3 className="font-display text-base font-bold text-white">
                      {tech.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-sky-100/95 sm:text-sm">
                    {tech.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Checklist */}
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {RO_OFFERINGS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white">
                  <FaCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-highlight"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.name}, I need details about RO Machine / Filter Change / AMC.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-highlight px-6 py-3 text-sm font-bold text-slate-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-yellow-300"
              >
                <FaWhatsapp className="h-5 w-5 text-[#15803D]" aria-hidden="true" />
                <span>Book RO Service / AMC</span>
              </a>

              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/35 backdrop-blur-sm transition-all hover:bg-white hover:text-brand-deep"
              >
                <FaPhoneAlt className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <WaveDivider fill="#F0F9FF" className="relative z-10 -mb-1" />
    </section>
  );
}
