# Kestrel Dental Studio: landing page demo

A one-page website for **Kestrel Dental Studio, a fictional dental clinic**. It is a portfolio piece that shows how I build a small-business landing page. The clinic, its people, its address and its phone number are made up, and the booking form sends nothing anywhere.

> Demo project by Mirzoyoqub R. Not a real clinic.

## What is on the page

- **Header:** wordmark, anchor navigation, "Book a visit" button. Sticky, with a mobile menu (Escape closes it and returns focus).
- **Hero:** headline, short intro, two calls to action (book, call) and three trust points. Next to it, a **"Next openings" board**: a few sample times for the coming days. Picking a time fills in the booking form and scrolls to it.
- **Services and prices:** a real `<table>` with price and visit length. Each row has a "Book" button that preselects the service in the form.
- **Your first visit:** four numbered steps.
- **The team:** names and roles shown with drawn monograms. There are no photos and no generated faces.
- **Insurance and payment:** insurance, payment methods, 0% plans, cancellations and emergencies.
- **FAQ:** an accessible accordion (WAI-ARIA pattern; Up, Down, Home and End move between questions).
- **Book a visit:** a form with name, phone, email, service, preferred day and time, and a note. It validates in the browser with clear inline errors and ends on a success state: "Request received. We'll call you to confirm." **No data is sent or stored.**
- **Visit the studio:** address, phone, email, opening hours (today is marked, with an "open now" line) and a drawn SVG map. There is no map embed and no external request.
- **Footer:** links and the demo notice.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) with `output: "export"`, so the build is a plain static site
- React 19 and TypeScript
- Tailwind CSS 4
- [lucide-react](https://lucide.dev) for icons
- Fonts: Newsreader and Hanken Grotesk via `next/font/google`. They are downloaded at build time and served from the site itself, so visitors' browsers never call Google.

There are no images apart from inline SVG, the SVG favicon (`app/icon.svg`) and the Open Graph card (`app/opengraph-image.png`).

## Where things live

```
lib/clinic.ts        All business facts: services, prices, hours, team, FAQ, policies
lib/schedule.ts      Opening-hours maths and the sample openings for the hero board
lib/booking.ts       Booking form fields and validation rules
components/          One file per section, plus the booking state provider
app/layout.tsx       Fonts, title, description, Open Graph tags
app/globals.css      Design tokens (colours, fonts) and form styles
```

To change a price, a name or the opening hours, edit `lib/clinic.ts`. The page, the form's service list, the hours table and the board all read from it.

## Run it locally

You need Node.js 20 or newer (built and tested with Node 24 and npm 11).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

This writes the finished site to `out/` (`out/index.html` plus assets). Upload that folder to any static host, such as GitHub Pages, Netlify, Cloudflare Pages or an S3 bucket.

To preview the build locally, serve the folder with any static server, for example:

```bash
npx serve out
# or
python -m http.server 8080 --directory out
```

### Open Graph URL

Social previews need absolute URLs. Set `SITE_URL` to the address where the site will live before you build:

```bash
SITE_URL=https://your-domain.example npm run build
```

On Windows PowerShell: `$env:SITE_URL="https://your-domain.example"; npm run build`.

Without it, the tags point to `http://localhost:3000`.

## Checks

```bash
npm run lint
```

## Notes on the design

- Palette taken from the kestrel itself: slate blue-grey, enamel white, a chestnut accent and a buff highlight.
- Motion is limited to one entrance sequence in the hero, plus feedback when you open a question or send the form. It is switched off when the visitor's system asks for reduced motion.
- Every input has a label, errors are linked with `aria-describedby`, focus is always visible, and colour contrast meets WCAG AA.
