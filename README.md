# Luxe By Rahmah

A modern, animated landing page for **Luxe By Rahmah** — premium Pakistani stitched suits for women.

Built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **lucide-react** icons. Blush & gold luxury theme.

## Features

- Animated hero with floating product card and gradient blobs
- Scrolling brand marquee
- Shop-by-category grid (hover zoom + reveal)
- Featured "Signature Collection" product grid — each card opens a pre-filled WhatsApp order message
- Brand story / "Our Story" section with feature highlights
- Dark CTA band with WhatsApp + email buttons
- Floating WhatsApp button (with greeting bubble) → `wa.me/923089495944`
- Fully responsive + mobile menu

## Contact details (edit in `lib/site.js`)

- WhatsApp: `+92 308 9495944`
- Email: `lukesbyrehmah@gmail.com`

To change the phone number, email, or messages, edit the single file **`lib/site.js`**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel (easiest)

### Option A — via GitHub (recommended)
1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com → **Add New → Project**.
3. Import the repo. Vercel auto-detects Next.js — no settings needed.
4. Click **Deploy**. Your site goes live in ~1 minute.

### Option B — via Vercel CLI (no GitHub)
```bash
npm i -g vercel
vercel        # follow prompts, accept defaults
vercel --prod # promote to production
```

## Replace the images

Product/category images currently use Unsplash placeholders. Swap the image
URLs in `components/Collection.jsx`, `components/Categories.jsx`,
`components/Hero.jsx`, and `components/About.jsx` with your own product photos
(host them or place them in a `/public` folder and reference as `/photo.jpg`).

## Tech

| | |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| Icons | lucide-react |
| Fonts | Playfair Display + Poppins (via next/font) |
