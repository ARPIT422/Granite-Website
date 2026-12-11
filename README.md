# MM Enterprises – Granite Website (Next.js)

Next.js 14 (App Router) + React 18.

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Structure
- `app/` – routes: `/`, `/about`, `/infrastructure`, `/infrastructure/[unit]`, `/projects`, `/range`, `/contact`, `api/contact`, `api/newsletter`
- `app/layout.jsx`, `app/template.jsx` – shell and page-enter animation
- `components/ui.jsx` – Reveal, Tilt, Slider, Coverflow, Ring, Faq... (client components)
- `components/Shell.jsx` – header, footer, loader, scroll progress
- `lib/data.js` – all site content; `lib/store.js` – saves form submissions to `data/*.jsonl`
- `public/` – logo and icons

Form saving uses the filesystem, so it needs a Node host (VPS/Docker/`next start`). On Vercel/serverless, replace `lib/store.js` with a database or email service.
