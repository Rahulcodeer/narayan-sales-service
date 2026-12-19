import { motion } from 'framer-motion';
import { FaAward } from 'react-icons/fa';
import { WHY_CHOOSE_US } from '../data/services';

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding relative bg-brand-ice">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="section-eyebrow">
            <FaAward className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
            Why Choose Us
          </span>
          <h2 className="section-title">
            Trusted Local Service You Can{' '}
            <span className="text-brand-deep">Count On</span>
          </h2>
          <p className="section-subtitle">
            Every repair and installation is backed by honesty, quality spare parts, and a
            promise to put your family&apos;s comfort first.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-3xl border border-white bg-white p-7 text-center shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
