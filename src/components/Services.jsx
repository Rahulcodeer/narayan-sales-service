import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { MdWaterDrop } from 'react-icons/md';
import { SERVICES, SERVICE_CATEGORIES } from '../data/services';
import { buildWhatsAppUrl } from '../config/business';

const ACCENT_STYLES = {
  blue: {
    iconBg: 'bg-brand-deep/10 text-brand-deep group-hover:bg-brand-deep group-hover:text-white',
    ring: 'hover:border-brand-deep/30',
  },
  aqua: {
    iconBg: 'bg-brand-aqua/15 text-sky-700 group-hover:bg-brand-aqua group-hover:text-white',
    ring: 'hover:border-brand-aqua/40',
  },
  red: {
    iconBg: 'bg-brand-accent/10 text-brand-accent group-hover:bg-brand-accent group-hover:text-white',
    ring: 'hover:border-brand-accent/30',
  },
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="section-padding relative bg-white">
      <div className="container-custom">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="section-eyebrow">
            <MdWaterDrop className="h-3.5 w-3.5 text-brand-aqua" aria-hidden="true" />
            Our Services
          </span>
          <h2 className="section-title">
            Complete <span className="text-brand-deep">RO &amp; Electronic</span> Solutions
          </h2>
          <p className="section-subtitle">
            From pure drinking water purifiers to everyday home appliances — book any
            service directly on WhatsApp in a single tap.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter services by category"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua ${
                  isActive
                    ? 'bg-brand-deep text-white shadow-md shadow-brand-deep/25'
                    : 'bg-brand-ice text-slate-700 hover:bg-brand-sky hover:text-brand-deep'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredServices.map((service, index) => {
            const Icon = service.icon;
            const style = ACCENT_STYLES[service.accent] || ACCENT_STYLES.blue;
            const waMessage = `Hello, I need ${service.name}`;

            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.25) }}
                className={`group relative flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover ${style.ring}`}
              >
                {service.badge && (
                  <span className="absolute right-4 top-4 rounded-full bg-brand-highlight/90 px-2.5 py-0.5 text-[11px] font-bold text-slate-900 shadow-sm">
                    {service.badge}
                  </span>
                )}

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 ${style.iconBg}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-slate-900 group-hover:text-brand-deep transition-colors">
                  {service.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Book ${service.name} on WhatsApp`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-ice px-4 py-2.5 text-sm font-semibold text-brand-deep ring-1 ring-brand-aqua/25 transition-all duration-200 hover:bg-[#16A34A] hover:text-white hover:ring-[#16A34A]"
                >
                  <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </a>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
