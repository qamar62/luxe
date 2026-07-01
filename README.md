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

## Admin dashboard (change images without code)

There is a simple password-protected admin at **`/admin`** where a non-technical
person can upload new photos for the hero, categories, products and about
section. Changes go live on the homepage within a few seconds (just refresh).

How it works: uploaded images are stored in **Vercel Blob**, and the list of
active images is saved as a small `content.json` in the same Blob store — so
there is no database to manage.

### One-time setup on Vercel

1. Deploy the project to Vercel (see above).
2. In your Vercel project, go to **Storage → Create Database → Blob**, and
   connect it to the project. Vercel automatically adds the
   `BLOB_READ_WRITE_TOKEN` environment variable.
3. Go to **Settings → Environment Variables** and add:
   - `ADMIN_PASSWORD` = a strong password of your choice.
4. **Redeploy** (Deployments → ⋯ → Redeploy) so the new variables take effect.
5. Visit `https://your-site.vercel.app/admin`, sign in with your password, and
   start uploading images.

Until a Blob store is connected, the site still works and shows the default
images — you just can't upload new ones yet.

### Using it locally

To test uploads on your own machine, pull the Blob token after connecting it:

```bash
npm i -g vercel
vercel link         # link this folder to your Vercel project
vercel env pull .env.local
```

Then add `ADMIN_PASSWORD=...` to `.env.local` and run `npm run dev`.

> In the admin you can edit each suit's **image, title, price, detail and badge**,
> and toggle **Show on website** to hide sold-out items. Hero, category and
> about images are image-only. The starting defaults live in `lib/defaults.js`.

## Tech

| | |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| Icons | lucide-react |
| Fonts | Playfair Display + Poppins (via next/font) |
