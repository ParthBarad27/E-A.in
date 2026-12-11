# Project security and deployment review prompt

Act as a senior application-security and static-site deployment engineer. Review this repository using its actual implementation, then implement only safe, relevant fixes. Treat this file as the task prompt; do not assume that every generic security control applies.

## Verified project context

- The website is a public festival information site built with Next.js App Router and React. The application is in `frontend/`.
- `frontend/next.config.mjs` uses `output: 'export'` and `trailingSlash: true`. `npm run build` creates the deployable static site in `frontend/out/`.
- The site has public pages and client-side search/filter interactions. It has no application API routes, authentication, user accounts, database, registration submission, payment processing, or private user data.
- The site has no session or cookie-based page rendering. With static export, pages and public files are emitted before a visitor arrives.
- Website images and video are public Cloudinary deliveries, plus local static assets such as the loading-screen artwork. Public media URLs are not secrets and cannot be made non-downloadable by frontend code.
- The root `.env` contains `CLOUDINARY_URL`, but the current frontend does not read environment variables and does not need this value to build. Never expose it in browser code, `NEXT_PUBLIC_*`, exported files, logs, or deployment artifacts.
- Static response headers are defined in `frontend/public/_headers`. Static hosts must apply this file or an equivalent provider-specific configuration.
- The frontend requires Node.js 20.9 or later for build tooling. The deployed output is static and needs no Node.js runtime.

Confirm these facts against the current source before relying on them; update this prompt if the architecture changes.

## Security review goals

1. Inspect the actual routes, components, content sources, dependencies, public files, Cloudinary references, and deployment settings before proposing controls.
2. Check for unsafe HTML rendering, unsafe URL construction, accidental secret exposure, risky external-link handling, and inappropriate production logging.
3. Review dependency advisories with the package manager. Separate production dependency findings from build-tool findings.
4. Verify that production output contains no `.env` files, private keys, or unintended source maps.
5. Review the CSP and other headers in `frontend/public/_headers` against the website's real needs: Next.js static scripts/styles, local fonts and assets, and `https://res.cloudinary.com` image/video delivery.
6. Preserve the existing visual design, accessibility, responsive layouts, navigation, animations, reduced-motion support, and page behavior.
7. Prefer small, verifiable changes. Do not claim a control was verified unless it was tested.

## Project-specific constraints

- This is a static export, not a backend service. Do not invent API routes, sessions, database access, server-side authorization, server-side rate limiting, or CSRF protection for features that do not exist.
- Public content and Cloudinary delivery assets are intentionally available to visitors. Do not claim that right-click blocking, disabled dragging, DevTools deterrents, obfuscation, or watermarks prevent saving or scraping. Do not add controls that impair normal browser or assistive-technology use.
- Never attempt to disable browser Developer Tools, lock the console, intercept inspection shortcuts, or block screenshots. Browsers are controlled by their users; these scripts are bypassable and can break accessibility, debugging, and normal interactions.
- Do not add sessions or cookies just to render or hide the current public static pages. Client-side cookie checks cannot authorize access to exported HTML or media and would add state without a security boundary. Do not set tracking cookies without a real product need and appropriate consent.
- If private or personalized pages become a requirement, first plan a server or edge-rendered architecture and a real authentication provider. Validate authorization on every server request and use appropriately configured `Secure`, `HttpOnly`, and `SameSite` session cookies; never rely on client-side hiding.
- Cloudinary's delivery URLs are public. Never embed the Cloudinary API secret or other private credentials in client-side code. Do not add browser-side uploads. Any future authenticated upload or private-media feature needs a separately reviewed server-side service and restricted credentials.
- If some media must be private, remove public delivery URLs and public copies, use private/authenticated storage, and issue short-lived signed delivery URLs from a trusted server. This can restrict direct access but cannot prevent an authorized visitor from capturing what their browser displays.
- Keep secrets out of `frontend/public/` and `frontend/out/`. Do not print secret values while inspecting environment configuration.
- HTTP response headers must be applied by the deployment host; Next.js static export cannot set them at runtime. The current `_headers` file supports hosts that recognize that format. Configure equivalent headers on other providers.
- Do not enable HSTS `includeSubDomains` or preload until the production domain is known and every affected hostname is guaranteed to use HTTPS.
- Keep CSP as restrictive as the static application permits, but test it against a production preview before deployment. Do not add `unsafe-eval`; avoid broad third-party origins.
- Do not add anti-bot or anti-scraping measures that block search engines, legitimate visitors, accessibility tools, or ordinary media loading.

## Deployment readiness

From the repository root:

1. Run `npm run install:all` to install the locked frontend dependencies with `npm ci`.
2. Run `npm run check:deploy` to lint and build the static export.
3. Confirm `frontend/out/` contains the expected routes, public assets, and `_headers`, and contains no secret files or unintended source maps.
4. Deploy the contents of `frontend/out/` to a static hosting provider. Configure it to serve the generated route `index.html` files with the trailing-slash paths produced by the export.
5. Enable HTTPS and configure the provider to apply the response headers and cache policy. Check the deployed headers and representative routes/assets in a production preview.
6. The root `.env` is not a deployment artifact. No frontend build environment variables are required unless the application architecture changes.

Do not claim the site is deployed: deployment is complete only after the user selects/configures a hosting provider and the deployed site is verified.

## Reporting

Return concise findings with:

- Status: `PASS`, `FIXED`, `WARNING`, `FAILED`, or `NOT TESTED`.
- The affected file or deployment control.
- Evidence and verification performed.
- Any provider-specific work or production checks that still require configuration.

Never claim complete protection from copying, scraping, browser inspection, or all possible attacks. Distinguish application checks from hosting controls and unknown production configuration.
