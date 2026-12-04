# InsuranceGuide — International Insurance Education & Display Advertising Publication

InsuranceGuide is a production-ready, statically exported Next.js (App Router) editorial publication designed to educate international readers on insurance policies, terminology, premiums, and exclusions, while monetizing traffic responsibly through display advertising networks such as Google AdSense.

> **Important:** This is an educational publication, not an insurance company, brokerage, or lead-generation funnel.

---

## Project Folder Structure

```text
insurance-guide/
├── public/
│   └── images/                     # Local editorial photography assets
├── src/
│   ├── app/
│   │   ├── about/page.tsx          # About Us
│   │   ├── advertising-disclosure/ # Advertising Disclosure
│   │   ├── categories/[slug]/      # 6 dedicated Category landing pages
│   │   ├── contact/page.tsx        # Editorial & advertising contact info
│   │   ├── cookie-policy/page.tsx  # Cookie Policy + preferences trigger
│   │   ├── editorial-policy/       # Editorial standards & corrections
│   │   ├── guides/
│   │   │   ├── [slug]/page.tsx     # Reusable Article template (21 articles)
│   │   │   └── page.tsx            # Searchable & filterable Guides archive
│   │   ├── privacy-policy/page.tsx # GDPR & US state privacy policy template
│   │   ├── terms-and-conditions/   # Terms of use & disclaimers
│   │   ├── globals.css             # Editorial palette & typography tokens
│   │   ├── layout.tsx              # Root layout, fonts, consent & JSON-LD
│   │   ├── not-found.tsx           # 404 page
│   │   ├── page.tsx                # Homepage
│   │   ├── robots.ts               # Generated /robots.txt
│   │   └── sitemap.ts              # Generated /sitemap.xml
│   ├── components/
│   │   ├── AdSlot.tsx              # CLS-safe responsive AdSense container
│   │   ├── ArticleCard.tsx         # Editorial article card
│   │   ├── Breadcrumbs.tsx         # Breadcrumb nav + BreadcrumbList JSON-LD
│   │   ├── CategoryIcon.tsx        # Category icons
│   │   ├── ConsentAwareScripts.tsx # Consent-gated GA4, GTM & AdSense loader
│   │   ├── CookieConsentBanner.tsx # GDPR / US privacy banner & modal
│   │   ├── CookieConsentContext.tsx# Consent state provider
│   │   ├── CookieSettingsButton.tsx# Footer & policy modal trigger
│   │   ├── Footer.tsx              # Global footer with legal links
│   │   ├── GuidesExplorer.tsx      # Client search + category/market filter
│   │   ├── Header.tsx              # Responsive header + dropdown + search
│   │   ├── HeroSearchForm.tsx      # Homepage hero search bar
│   │   ├── JsonLd.tsx              # Structured data script helper
│   │   └── LegalPageLayout.tsx     # Shared legal/institutional layout
│   ├── config/
│   │   ├── ads.ts                  # Centralized AdSense publisher & slot IDs
│   │   ├── analytics.ts            # GA4, GTM & Search Console config
│   │   └── site.ts                 # Brand name, emails, markets, navigation
│   ├── data/
│   │   ├── articles/               # Structured TypeScript content files (21 articles)
│   │   │   ├── business.ts
│   │   │   ├── car.ts
│   │   │   ├── health.ts
│   │   │   ├── home.ts
│   │   │   ├── index.ts
│   │   │   ├── life.ts
│   │   │   └── travel.ts
│   │   └── categories.ts           # 6 category landing page definitions
│   └── types/
│       └── content.ts              # Content & SEO TypeScript interfaces
├── .env.example
├── next.config.ts                  # Static export (`output: 'export'`)
└── package.json
```

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and customize values if needed:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build the static production output (`out/`):
   ```bash
   npm run build
   ```

---

## Adding Google AdSense Credentials

1. Open `src/config/ads.ts`.
2. Replace `publisherId` (or set `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` in your hosting environment) with your approved `ca-pub-...` ID.
3. Replace the placeholder `slotId` values under `adsConfig.slots` with your real AdSense ad unit IDs:
   - `homeHeroBanner`
   - `homeMidContent`
   - `categoryBanner`
   - `articleTop`
   - `articleInContent`
   - `articleSidebar`
   - `articleBottom`
   - `mobileStickyOrInline`
4. Set `enabled: true` in `src/config/ads.ts`.
5. Note that `ConsentAwareScripts.tsx` will only load the AdSense script after a visitor has consented to **Advertising Cookies**.

---

## Adding Analytics & Search Console

Set the following environment variables (or update `src/config/analytics.ts`):
- `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
- `NEXT_PUBLIC_GTM_CONTAINER_ID`
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`

---

## Deploying to Cloudflare Pages or Vercel

### Option A: Cloudflare Pages (Recommended for Static Export)
1. Push your repository to GitHub or GitLab.
2. In Cloudflare Pages, create a new project and connect your repository.
3. Configure build settings:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Add your environment variables (`NEXT_PUBLIC_SITE_URL`, etc.) in **Settings > Environment variables**.
5. Deploy.

### Option B: Vercel
1. Import the repository in the Vercel dashboard.
2. Vercel auto-detects Next.js. Keep the default build command (`npm run build`). Because `next.config.ts` sets `output: "export"`, Vercel serves the static `out/` output cleanly on its Edge Network.
3. Add your environment variables in **Project Settings > Environment Variables**.

---

## Connecting a Custom Domain

1. **Cloudflare Pages:** Go to **Custom domains > Set up a custom domain**, enter your domain (e.g., `www.yourdomain.com`), and let Cloudflare configure the CNAME/DNS records automatically.
2. **Vercel:** Go to **Project Settings > Domains**, add your apex and `www` domains, and update your DNS `A` / `CNAME` records as instructed.
3. Update `NEXT_PUBLIC_SITE_URL` to your `https://` custom domain and rebuild so `sitemap.xml`, `robots.txt`, and canonical URLs match your live domain.
