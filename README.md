# InsuranceGuide — Lightweight Single-Page HTML Publication

A fast, zero-dependency, single-page HTML5 website (`index.html`) designed for **Cloudflare Pages** deployment and display advertising monetization.

## Project Structure

```text
insurance-guide/
├── index.html      # Complete single-page HTML5 website (inline CSS + minimal JS)
├── images/         # Optimized local editorial photography
├── robots.txt      # Search crawler rules
├── sitemap.xml     # XML sitemap
└── README.md
```

## Deploying to Cloudflare Pages

1. Connect your GitHub repository (`officialhydro/Insurance-Website`) in **Cloudflare Pages**.
2. Set:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (root)
3. Deploy — Cloudflare Pages serves `index.html` and `images/` directly from its edge network with zero build step.

## Adding Your Advertising Codes

Search `index.html` for `data-ad-slot` to find all reserved, CLS-safe ad containers:
- `top-leaderboard-728x90` / `top-mobile-320x50`
- `mid-banner-468x60`
- `native-sponsored`
- `in-content-300x250`
- `sidebar-skyscraper-160x600` & `sidebar-unit-160x300`
- `bottom-leaderboard-728x90` / `bottom-mobile-320x50`
