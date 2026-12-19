import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaImages, FaTimes, FaExpandAlt } from 'react-icons/fa';
import heroRoImg from '../assets/hero-ro.jpg';
import roSpecialImg from '../assets/ro-special.jpg';
import galleryAcImg from '../assets/gallery-ac.jpg';
import galleryAppliancesImg from '../assets/gallery-appliances.jpg';
import galleryCctvImg from '../assets/gallery-cctv.jpg';

const GALLERY_ITEMS = [
  {
    id: 'ro-install',
    src: heroRoImg,
    title: 'RO Water Purifier Installation',
    category: 'RO & Water Care',
    alt: 'Wall-mounted modern RO water purifier with pure drinking water glass',
  },
  {
    id: 'ro-filters',
    src: roSpecialImg,
    title: 'Multi-Stage Filter & Membrane Care',
    category: 'RO / UV / UF / TDS',
    alt: 'Translucent blue RO, UV and UF filter cartridges with clean pouring water',
  },
  {
    id: 'ac-service',
    src: galleryAcImg,
    title: 'Split AC Cleaning & Repair',
    category: 'AC Service',
    alt: 'Technician in blue uniform servicing a white split AC indoor unit',
  },
  {
    id: 'home-appliances',
    src: galleryAppliancesImg,
    title: 'Fridge & Washing Machine Care',
    category: 'Major Appliances',
    alt: 'Double-door refrigerator and front-load washing machine in clean home utility area',
  },
  {
    id: 'cctv-install',
    src: galleryCctvImg,
    title: 'CCTV Security Camera Setup',
    category: 'CCTV & Security',
    alt: 'White CCTV dome and bullet cameras mounted on exterior residential wall',
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id="gallery"
      className="section-padding relative bg-gradient-to-b from-brand-ice to-white"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="section-eyebrow">
            <FaImages className="h-3.5 w-3.5 text-brand-aqua" aria-hidden="true" />
            Our Work Gallery
          </span>
          <h2 className="section-title">
            Quality Care Across <span className="text-brand-deep">Every Home</span>
          </h2>
          <p className="section-subtitle">
            Clean installations, genuine spare parts, and neat workmanship for RO systems,
            ACs, refrigerators, washing machines, and CCTV cameras.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => setSelected(item)}
              aria-label={`View larger photo: ${item.title}`}
              className={`group relative overflow-hidden rounded-3xl bg-white text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  idx === 0 ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-deep opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <FaExpandAlt className="h-3.5 w-3.5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-block rounded-full bg-brand-highlight/95 px-2.5 py-0.5 text-[11px] font-bold text-slate-900">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug sm:text-xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close gallery preview"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-lg transition-colors hover:bg-brand-accent hover:text-white"
              >
                <FaTimes className="h-4 w-4" aria-hidden="true" />
              </button>
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-h-[75vh] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-6 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-aqua">
                    {selected.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {selected.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
