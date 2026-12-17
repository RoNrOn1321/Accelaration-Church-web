# Acceleration Church Website

Modern, mobile-first Next.js (App Router) + TypeScript + Tailwind CSS website for **Acceleration Church** (Brgy. Mabua, Tandag City, Surigao del Sur, Philippines), optimized for free static/edge deployment on **Vercel**.

## Quick Start

```bash
npm install
cp .env.example .env.local
# Add your free Web3Forms access key for jamsamonte8@gmail.com in .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

## Configuring Web3Forms (`NEXT_PUBLIC_WEB3FORMS_KEY`)

Both the **Contact / Plan Your Visit Form** and the **Prayer Request Form** (with the *"Keep confidential / Pastors only"* option) submit directly to [Web3Forms](https://web3forms.com) on the free tier:

1. Go to [https://web3forms.com](https://web3forms.com) and enter `jamsamonte8@gmail.com` to receive your free Access Key.
2. Add `NEXT_PUBLIC_WEB3FORMS_KEY=<your_access_key>` to `.env.local` locally and under **Project Settings → Environment Variables** in Vercel.

## Updating Content, Photos & Optional Sections

All website copy, service schedules, Google Maps links, photos, and optional section toggles live in a single file:

- `config/church.ts` (synchronized with `acceleration_church_info.md`)

### Adding Photos
Place church, worship, cell group, or pastor photos under `public/images/` and set their path in `config/church.ts` (for example `heroPhotoUrl: "/images/hero.jpg"` or `photoUrl: "/images/pastor.jpg"`). The branded placeholder cards automatically switch to optimized `next/image` components.

### Enabling Optional Sections
In `config/church.ts`, flip any feature flag to `true` once content is ready:

```ts
features: {
  showYouTube: false,        // Enable after setting mediaAndSocial.youtubeUrl
  showUpcomingEvents: false, // Enable after adding items to upcomingEvents
  showGiving: false,         // Enable after reviewing giving.inPersonNote / channels
  showPhone: false,          // Enable after setting contact.phone
}
```

## Deploying Free on Vercel

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Hobby / Free plan).
3. Add `NEXT_PUBLIC_WEB3FORMS_KEY` in Environment Variables and click **Deploy**.
