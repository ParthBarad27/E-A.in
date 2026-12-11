# Esperanza & Aashayein 2K26

Static, frontend-only Next.js website for browsing fest events and public information. It does not provide sign-in, user accounts, registration submissions, payment processing, certificate services, or server-side data storage. The production build is exported as static HTML, CSS, JavaScript, and image files; it requires no Node.js runtime, Docker, backend, or database to host.

## Run locally

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. From the workspace root, run `npm run check:deploy` to lint the app and generate the production export.

Deploy the contents of `frontend/out/` to a static hosting service, such as GitHub Pages, Netlify, Cloudflare Pages, or an object-storage website. Configure the provider to serve `index.html` for the root and the generated directory `index.html` files for routes. The build requires Node.js 20.9 or later; the deployed site does not require a Node.js runtime or environment variables. The root `.env` is not used by the static frontend and must not be uploaded. The search and category filters remain interactive in the browser; published event data changes require rebuilding and redeploying the static files.

## Public content

- Event information is bundled in `app/data/events.json` and rendered as statically generated pages.
- Schedule, sponsor, and gallery details are in `app/data/site.js`.
- Content images are delivered from Cloudinary with responsive widths and automatic format/quality transformations. Smaller home-hero renditions use Cloudinary's eco quality profile; larger renditions retain the default quality profile. The loading-screen artwork and site icons remain local.
- Original public media copies are retained under `assets/public-backup/` and are excluded from the static export; the unused 3D model is also archived under `assets/`.
- Page metadata, canonical URLs, social previews, and structured data are generated from the App Router pages. `app/sitemap.js` and `app/robots.js` produce the public sitemap and crawler rules in the static export. Rebuild and redeploy after changing routes or event slugs.
- Vercel Preview builds use the `VERCEL_ENV` build variable to emit `noindex` metadata; production builds remain indexable.
- Submit `https://esperanza-aashayein.in/sitemap.xml` in Google Search Console after deployment. The `www` to apex domain redirect is managed in Vercel and must remain aligned with the canonical domain configured in metadata.

Update these files and rebuild the site to publish content changes. User input is limited to local event search and filtering; it is not sent or persisted.

## Security and performance

The deployment host must apply the response security and caching headers from `public/_headers` (or an equivalent provider configuration); static HTML alone cannot set HTTP headers. The file is copied to `frontend/out/_headers` during the build and is recognized by hosts such as Netlify and Cloudflare Pages. Configure equivalent headers separately on hosts that do not support `_headers`. Enable `includeSubDomains` or HSTS preload only after confirming every affected hostname is served exclusively over HTTPS. The site uses bundled Bangers and Bebas Neue Latin fonts, pre-rendered pages, client components only where interaction is needed, and reduced-motion support. Page transitions, reveal-on-scroll sections, cursor-follow ambient lighting, and interactive surfaces use CSS and Framer Motion; decorative video is omitted for reduced-motion, low-memory, and data-saver/slow-network devices. On narrow mobile screens, Events, Schedule, About, and Team have a fixed bottom tab bar with safe-area spacing; other sections remain available from the responsive menu. Web Vitals are reported to the browser console in development only.

The one-time home introduction preloads its local artwork and reveals the page when the initial-viewport images are ready; below-the-fold content does not block it.
