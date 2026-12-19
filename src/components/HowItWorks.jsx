import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { MdWaterDrop } from 'react-icons/md';
import { HOW_IT_WORKS_STEPS } from '../data/services';

export default function HowItWorks() {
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
            <MdWaterDrop className="h-3.5 w-3.5 text-brand-aqua" aria-hidden="true" />
            How It Works
          </span>
          <h2 className="section-title">
            Easy <span className="text-brand-deep">3-Step</span> Doorstep Service
          </h2>
          <p className="section-subtitle">
            Getting your RO purifier or home appliance repaired is quick, simple, and
            hassle-free.
          </p>
        </motion.div>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          {/* Connecting line on desktop */}
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-0.5 bg-gradient-to-r from-brand-aqua via-brand-deep to-brand-aqua opacity-30 md:block"
            aria-hidden="true"
          />

          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-ice to-brand-sky text-brand-deep shadow-soft ring-4 ring-white">
                  <Icon className="h-9 w-9" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent font-display text-xs font-bold text-white shadow-md">
                    {item.step}
                  </span>
                </div>

                {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                  <FaArrowRight
                    className="mt-4 h-4 w-4 rotate-90 text-brand-aqua/60 md:hidden"
                    aria-hidden="true"
                  />
                )}

                <h3 className="mt-6 font-display text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-slate-600">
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
