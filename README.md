# FlyFrequentFlyer.com

A modern, SEO-friendly travel hacking platform built with Next.js 14, React, Tailwind CSS, and Shadcn UI.

## Overview

FlyFrequentFlyer.com helps U.S. travelers find affordable flights, maximize credit card rewards, and make the most of airline miles. This MVP includes:

- **Homepage** with hero, newsletter signup, live flight deals, latest articles, and credit card highlights
- **Blog** with category filtering and full article pages (Markdown support)
- **Flight Deals** page with origin filtering, powered by the Aviasales Data API
- **Affordable Air Ticket Booking** pillar guide
- **Credit Cards** comparison table and cards
- **Tools**: Mileage Value Calculator and Transfer Points Calculator
- **Static pages**: About, Contact, Privacy Policy, Terms of Service, Affiliate Disclosure
- **SEO**: metadata, Open Graph, sitemap.xml, robots.txt, JSON-LD schema markup
- **API routes**: `/api/deals` (Aviasales + fallback) and `/api/subscribe`

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS 3.4
- Shadcn UI components (Tailwind v3 compatible)
- Radix UI primitives
- react-markdown + remark-gfm + rehype-highlight

## Environment Variables

Create `.env.local` in the project root:

```bash
AVIASALES_API_TOKEN=your_travelpayouts_token
AVIASALES_PARTNER_ID=your_travelpayouts_partner_id
```

These are used by `lib/aviasales.ts` to fetch live prices and build affiliate deep links.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

## Deployment

### VPS (Ubuntu + PM2 + Nginx)

A helper script is provided at `scripts/deploy.py`. It builds locally, uploads the pre-built `.next` output plus source, installs production dependencies on the server, and restarts the PM2 process.

```bash
VPS_PASSWORD="your-vps-password" \
AVIASALES_API_TOKEN="your-token" \
AVIASALES_PARTNER_ID="your-partner-id" \
python scripts/deploy.py
```

Requirements on the VPS:
- Node.js 20 LTS
- PM2 (`npm install -g pm2`)
- Nginx reverse proxy to port 3000
- SSL certificate (Let's Encrypt)

> Note: the Aviasales Data API may block some datacenter IPs. The deploy script builds locally first so static pages still receive fresh prices even if the VPS IP is rate-limited at runtime.

### Vercel

This project can also be deployed to Vercel. Add the environment variables in the Vercel dashboard.

## Next Steps

- Connect a headless CMS (Sanity recommended) for article/deal/card management
- Expand Aviasales route coverage and add price calendars
- Connect newsletter provider (ConvertKit/Mailchimp) via `/api/subscribe`
- Replace placeholder images with branded assets
- Add Google Analytics 4 and Search Console verification
