import {
  FaWater,
  FaTools,
  FaFilter,
  FaShieldAlt,
  FaCogs,
  FaSnowflake,
  FaTemperatureLow,
  FaTshirt,
  FaVideo,
  FaTv,
  FaBlender,
  FaVolumeUp,
  FaFan,
  FaCarBattery,
  FaMicrochip,
  FaUserTie,
  FaBolt,
  FaCheckCircle,
  FaRupeeSign,
  FaPhoneAlt,
  FaHome,
  FaSmileBeam,
} from 'react-icons/fa';
import { MdMicrowave, MdWaterDrop } from 'react-icons/md';

/**
 * Service categories used for filtering tabs & dropdown grouping.
 */
export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'ro', label: 'RO & Water' },
  { id: 'major', label: 'Major Electronics' },
  { id: 'other', label: 'Other Appliances' },
];

/**
 * Complete catalog of services rendered in the Services grid and Contact form dropdown.
 */
export const SERVICES = [
  // 1. RO Machine Sales & Service
  {
    id: 'ro-sales-service',
    name: 'RO Machine Sales & Service',
    category: 'ro',
    description:
      'New RO + UV + UF + TDS Control water purifiers, complete servicing, and reliable repair for all major brands.',
    badge: 'Popular',
    icon: FaWater,
    accent: 'blue',
  },
  {
    id: 'ro-installation',
    name: 'RO Installation',
    category: 'ro',
    description:
      'Neat wall-mounting, inlet/outlet fitting, TDS calibration, and full demo by trained technicians.',
    icon: FaTools,
    accent: 'aqua',
  },
  {
    id: 'ro-filter-change',
    name: 'Filter Change',
    category: 'ro',
    description:
      'Genuine sediment, carbon, RO membrane, and UV lamp replacement to keep your drinking water crystal pure.',
    icon: FaFilter,
    accent: 'aqua',
  },
  {
    id: 'ro-amc',
    name: 'AMC (Annual Maintenance Contract)',
    category: 'ro',
    description:
      'Year-round worry-free water purifier care with scheduled checkups, filter changes, and priority breakdown support.',
    badge: 'Best Value',
    icon: FaShieldAlt,
    accent: 'blue',
  },
  {
    id: 'ro-spare-parts',
    name: 'All Type RO Spare Parts',
    category: 'ro',
    description:
      'High-grade booster pumps, SMPS adapters, solenoid valves, float valves, membranes, and storage tanks.',
    icon: FaCogs,
    accent: 'blue',
  },

  // 2. All Electronic Service (Major)
  {
    id: 'ac-service',
    name: 'AC Service',
    category: 'major',
    description:
      'Split & window AC jet cleaning, gas refilling, installation, uninstallation, and cooling fault repair.',
    badge: 'In Demand',
    icon: FaSnowflake,
    accent: 'aqua',
  },
  {
    id: 'fridge-service',
    name: 'Fridge Service',
    category: 'major',
    description:
      'Single-door, double-door & deep freezer repair: gas charging, compressor check, thermostat & cooling issues.',
    icon: FaTemperatureLow,
    accent: 'blue',
  },
  {
    id: 'washing-machine-service',
    name: 'Washing Machine Service',
    category: 'major',
    description:
      'Top-load, front-load & semi-automatic repair covering motor, drainage, spin drum, PCB, and water inlet faults.',
    icon: FaTshirt,
    accent: 'blue',
  },
  {
    id: 'cctv-service',
    name: 'CCTV Camera Installation & Service',
    category: 'major',
    description:
      'HD & IP CCTV setup for homes and shops, DVR/NVR configuration, wiring, mobile view setup & troubleshooting.',
    badge: 'Home Security',
    icon: FaVideo,
    accent: 'red',
  },

  // 3. Other Electronic Services
  {
    id: 'led-tv-repair',
    name: 'LED TV Repair',
    category: 'other',
    description:
      'Backlight, power supply, sound, HDMI port, display panel diagnostics & wall-mount installation.',
    icon: FaTv,
    accent: 'blue',
  },
  {
    id: 'microwave-repair',
    name: 'Microwave Repair',
    category: 'other',
    description:
      'Solo, grill & convection microwave heating issues, keypad, door switch, and magnetron repairs.',
    icon: MdMicrowave,
    accent: 'red',
  },
  {
    id: 'home-theatre',
    name: 'Home Theatre',
    category: 'other',
    description:
      'Speaker setup, subwoofer repair, amplifier servicing, wiring, and sound distortion fixes.',
    icon: FaVolumeUp,
    accent: 'blue',
  },
  {
    id: 'mixer-grinder',
    name: 'Mixer Grinder',
    category: 'other',
    description:
      'Jar coupler, blade sharpening, motor coil, carbon brush, and switch replacement services.',
    icon: FaBlender,
    accent: 'aqua',
  },
  {
    id: 'fan-cooler',
    name: 'Fan & Cooler',
    category: 'other',
    description:
      'Ceiling/table fan capacitor, winding & bearing work; desert cooler pump, pad, and motor repair.',
    icon: FaFan,
    accent: 'aqua',
  },
  {
    id: 'inverter-battery',
    name: 'Inverter & Battery',
    category: 'other',
    description:
      'Inverter installation, backup testing, charging fault repair, distilled water check & battery replacement.',
    icon: FaCarBattery,
    accent: 'red',
  },
  {
    id: 'water-purifier-service',
    name: 'Water Purifier Service',
    category: 'other',
    description:
      'Complete hygiene sanitization, TDS level balancing, leakage fix, and routine servicing for all purifier models.',
    icon: MdWaterDrop,
    accent: 'aqua',
  },
  {
    id: 'other-electronics',
    name: 'Other Electronics',
    category: 'other',
    description:
      'Geyser, induction cooktop, room heater, stabilizer & everyday household electronic repair solutions.',
    icon: FaMicrochip,
    accent: 'blue',
  },
];

/**
 * RO Special section highlights.
 */
export const RO_TECHNOLOGIES = [
  {
    code: 'RO',
    title: 'Reverse Osmosis',
    desc: 'Removes dissolved salts, heavy metals, rust & harmful impurities down to microscopic level.',
  },
  {
    code: 'UV',
    title: 'Ultraviolet Care',
    desc: 'Deactivates bacteria, viruses & microorganisms without adding any chemicals.',
  },
  {
    code: 'UF',
    title: 'Ultra Filtration',
    desc: 'Hollow-fiber membrane filtration delivers crystal-clear water even at low pressure.',
  },
  {
    code: 'TDS',
    title: 'TDS Controller',
    desc: 'Balances essential natural minerals so your drinking water stays tasty and healthy.',
  },
];

export const RO_OFFERINGS = [
  'New RO Machine Sales & Honest Buying Advice',
  'Clean & Leak-Free RO Installation',
  'Periodic Filter & Membrane Change',
  'Affordable Annual Maintenance Contract (AMC)',
  'All Type Genuine RO Spare Parts Available',
  'Free TDS Water Quality Check During Visit',
];

/**
 * Why Choose Us — 4 core trust points.
 */
export const WHY_CHOOSE_US = [
  {
    id: 'expert',
    title: 'Expert Technician',
    description:
      'Skilled and experienced technicians trained to diagnose and fix RO purifiers and home electronics accurately.',
    icon: FaUserTie,
    color: 'from-brand-deep to-blue-600',
  },
  {
    id: 'fast',
    title: 'Fast Service',
    description:
      'Quick response and same-day doorstep visits in Chamarichek so your daily comfort is never interrupted.',
    icon: FaBolt,
    color: 'from-brand-aqua to-sky-400',
  },
  {
    id: 'genuine',
    title: 'Genuine Parts',
    description:
      'We use authentic, durable filters, membranes, and electronic spare parts backed by reliable workmanship.',
    icon: FaCheckCircle,
    color: 'from-emerald-600 to-teal-500',
  },
  {
    id: 'affordable',
    title: 'Affordable Price',
    description:
      'Transparent, honest local pricing with clear estimates before work begins — no hidden surprises.',
    icon: FaRupeeSign,
    color: 'from-amber-500 to-brand-highlight',
  },
];

/**
 * How It Works — 3 simple steps.
 */
export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Call / WhatsApp',
    description:
      'Reach out on 7479996641 or send your service request via WhatsApp in just one tap.',
    icon: FaPhoneAlt,
  },
  {
    step: '02',
    title: 'Technician Visits',
    description:
      'Our expert technician arrives at your doorstep in Chamarichek with proper tools & genuine parts.',
    icon: FaHome,
  },
  {
    step: '03',
    title: 'Problem Solved',
    description:
      'Quick, clean repair or installation with thorough testing — pure water & comfort restored!',
    icon: FaSmileBeam,
  },
];

/**
 * Testimonials — 3 sample local customer reviews (placeholder text).
 */
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    location: 'Chamarichek',
    service: 'RO Filter Change & AMC',
    rating: 5,
    review:
      'Very fast and honest service! The technician checked our water TDS level, replaced the genuine filters neatly, and explained everything clearly. Highly recommended for RO service.',
  },
  {
    id: 2,
    name: 'Sunita Devi',
    location: 'Near Omega Mission School',
    service: 'AC & Fridge Service',
    rating: 5,
    review:
      'Our AC stopped cooling right in the peak of summer. Narayan Sales and Service visited the same day and fixed it at a very reasonable price. Polite staff and clean work.',
  },
  {
    id: 3,
    name: 'Amit Verma',
    location: 'Behind Devi Mandir',
    service: 'CCTV Installation',
    rating: 5,
    review:
      'Got CCTV cameras installed for my shop and home. Neat wiring, clear night vision, and mobile viewing set up properly. One-stop reliable shop for all electronics in our area.',
  },
];
