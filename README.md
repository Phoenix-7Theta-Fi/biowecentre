# BIOWE Centre - NABL Accredited Laboratory Website

Premium landing page for BIOWE Centre, Vijayawada (ISO/IEC 17025:2017).

## Structure
- `index.html` - Vite entry point
- `src/App.tsx` - Main React component (all sections)
- `src/main.tsx` - React mount
- `src/index.css` - Tailwind directives
- `assets/` - 4 lab images (webp)
- `package.json` - dependencies

## Quick Start
1. Install Node.js 18+
2. Run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

## Build for Production
```
npm run build
npm run preview
```

## Deploy
Upload `dist/` folder to any static host (Netlify, Vercel, Hostinger).

## Features
- Sticky header, mobile menu
- Hero with NABL badge, stats
- About, Approach (5 steps), Services (Water, Milk, Rice, Feed), Accreditation, Industries, Contact form
- Tailwind CSS, Lucide icons, Fraunces + Instrument Sans fonts
- Images optimized for lab trust

## Customization
- Replace phone/email in top bar and contact section in `src/App.tsx`
- Update address: search "Plot No." in App.tsx
- Replace images in `assets/` - keep same filenames

© 2026 BIOWE Centre
