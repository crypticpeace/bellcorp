# Bellcorp International — Website

A simple multi-page marketing site for Bellcorp International (sourcing & shipping from China to India).

Built with **Vite + React + React Router + Tailwind CSS**. Brand colours come straight from the logo: violet `#5E2C91` and crimson-magenta `#E4004B`.

## Pages

- `/` — Home
- `/about` — About (mission, vision, values)
- `/services` — Services
- `/products` — Products
- `/process` — Process + FAQ
- `/contact` — Contact (quote form)

The navbar links are real client-side routes (React Router), so every page has its own URL.

## Run locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Deploy to Vercel

### Option A — GitHub (recommended)

1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com → **Add New… → Project** → import the repo.
3. Vercel auto-detects Vite. Keep the defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Done — you get a live `*.vercel.app` URL.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel          # follow the prompts (first deploy = preview)
vercel --prod   # promote to production
```

`vercel.json` already includes an SPA rewrite so deep links (e.g. refreshing `/services`) work correctly.

## Things to replace before going live

Search the code for square brackets `[ ]` and fill in real details:

- About page: founding year, team size, office cities.
- Contact page: email, phone/WhatsApp, India & China office addresses, hours.
- Wire the contact form to a real handler (e.g. Formspree, Resend, or a WhatsApp link). It currently shows a demo success state and does **not** send anything yet.
- Swap the SVG logo in `src/components/Logo.jsx` for your final logo file if you prefer.

## Project structure

```
src/
  main.jsx            # app entry + router
  App.jsx             # routes + layout
  index.css           # Tailwind directives
  components/
    Logo.jsx
    Navbar.jsx
    Footer.jsx
    PageHeader.jsx
  pages/
    Home.jsx
    About.jsx
    Services.jsx
    Products.jsx
    Process.jsx
    Contact.jsx
```
