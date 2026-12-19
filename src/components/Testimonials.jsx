import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaComments } from 'react-icons/fa';
import { TESTIMONIALS } from '../data/services';

export default function Testimonials() {
  return (
    <section className="section-padding relative bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="section-eyebrow">
            <FaComments className="h-3.5 w-3.5 text-brand-aqua" aria-hidden="true" />
            Customer Reviews
          </span>
          <h2 className="section-title">
            What Our <span className="text-brand-deep">Happy Customers</span> Say
          </h2>
          <p className="section-subtitle">
            Sample customer reviews from households and shops across Chamarichek
            (placeholder testimonials).
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative flex flex-col rounded-3xl border border-slate-100 bg-gradient-to-b from-white to-brand-ice/50 p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <FaQuoteLeft
                className="h-8 w-8 text-brand-aqua/25"
                aria-hidden="true"
              />

              {/* Star Rating */}
              <div
                className="mt-4 flex items-center gap-1"
                aria-label={`Rated ${item.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <FaStar
                    key={starIdx}
                    className={`h-4 w-4 ${
                      starIdx < item.rating ? 'text-brand-highlight' : 'text-slate-200'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                &ldquo;{item.review}&rdquo;
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-deep to-brand-aqua font-display text-sm font-bold text-white shadow-sm"
                  aria-hidden="true"
                >
                  {item.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {item.service} • {item.location}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
