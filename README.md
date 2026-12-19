# Narayan Sales and Service — Website

Modern, fully responsive single-page business website built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, and **React Icons** for **Narayan Sales and Service**, a local RO water purifier and electronic appliance repair business in Chamarichek.

## Project Structure

```
narayan-sales-and-service/
├── public/
│   ├── favicon.svg              # Water-drop brand favicon
│   └── og-image.jpg             # Open Graph preview image
├── src/
│   ├── assets/                  # Optimized local images (hero, RO, gallery)
│   ├── config/
│   │   └── business.js          # Single config file for phone, WhatsApp, address, hours, map
│   ├── data/
│   │   └── services.js          # Services catalog, RO tech, trust points, steps, reviews
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── ROSpecial.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Gallery.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── FloatingButtons.jsx
│   │   └── WaveDivider.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html                   # SEO meta tags, Open Graph, JSON-LD LocalBusiness schema
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Quick Customization

Edit **`src/config/business.js`** to update:
- Business name & taglines
- Phone number (`7479996641`) & WhatsApp link (`917479996641`)
- Shop address & landmark
- Working hours (currently placeholder)
- Google Maps embed URL

Edit **`src/data/services.js`** to add/edit services, categories, RO details, or customer testimonials (currently placeholder reviews).

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

The production-ready static files are generated inside the `dist/` folder.

## Deployment Guide

### Option 1: Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Vercel auto-detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

### Option 2: Netlify
1. Push this folder to GitHub (or drag & drop the built `dist/` folder at [app.netlify.com/drop](https://app.netlify.com/drop)).
2. If deploying via Git:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
3. Click **Deploy site**.
