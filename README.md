# Vamsi Travels — Next.js App Router

Next.js 16.4.6, React 19 and strict TypeScript. The original homepage CSS, images, offers and section order are retained. New service and package pages use the same colors and typography.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
# Copy .env.example to .env.local if needed (PowerShell: Copy-Item .env.example .env.local)
npm run dev
```

Production:

```sh
npm run build
npm start
```

Webpack is explicitly selected for dev/build because Turbopack's CSS worker failed to launch on this Windows environment. The production build completes with Webpack.

## Domain configuration

Edit `.env.local`, or set the same values in the deployment environment:

- `NEXT_PUBLIC_PRIMARY_DOMAIN`: absolute primary HTTPS origin, without a trailing path.
- `NEXT_PUBLIC_SECONDARY_DOMAIN`: absolute secondary HTTPS origin.
- `NEXT_PUBLIC_REDIRECT_SECONDARY_TO_PRIMARY=true`: secondary and www-secondary requests redirect directly to primary with HTTP 301. All content pages are statically generated.
- Set the redirect flag to `false` to serve both domains independently. Content pages then render on the server per request, with a self-referencing canonical and OpenGraph URL for the recognized requesting domain. Unknown hosts fall back to the primary canonical.
- Swap the two domain values to switch primary/secondary roles.
- `NEXT_PUBLIC_BRAND_NAME` and `NEXT_PUBLIC_CITY_FOCUS` control metadata and the shared brand configuration. Existing editorial homepage copy is retained and can be edited in the home components when rebranding.

Rebuild and redeploy after changing these public environment values. Attach both domains and their www variants to the same Next.js deployment and provision HTTPS. DNS alone cannot perform these application redirects. A static-file-only host cannot run the middleware or independent-domain SSR.

`middleware.ts` contains the requested redirect implementation. `src/middleware.ts` re-exports it because Next.js discovers middleware alongside `src/app`. Next.js 16 supports this convention with a deprecation warning; its replacement is `proxy.ts`. URL normalization and trailing slash redirects are disabled so redirect paths and encoded query parameters are retained.

The sitemap and robots sitemap URL always use the configured primary domain, as requested. If the businesses are later separated into distinct deployments, configure each deployment's primary domain separately.

## Content and SEO

- `src/data/seo-routes.ts`: services, package routes, homepage package data, and car rental data.
- `src/lib/seo.ts`: page titles, descriptions, canonicals, OpenGraph and Twitter cards.
- `src/components/seo/LocalBusinessSchema.tsx`: TravelAgency and TaxiService JSON-LD. The address uses only the city/region shown in the original footer; no unverified street address or business hours are invented.
- `src/components/home`: server-rendered homepage sections. Only booking fields, the mobile menu, category filtering and slider controls hydrate on the client.
- `src/app`: homepage, hubs, service/package detail pages, fleet, about, contact, sitemap, robots and manifest.

Service/package detail pages are starter enquiry pages. Confirm itineraries, current rates, vehicle availability (including self-drive and Tempo Traveller) and any exact street address before expanding the copy. Existing homepage prices and offers were preserved from the SPA and should be checked by the business before launch.

Images use `next/image` with `unoptimized` to retain the original image rendering and avoid introducing an image optimization service dependency. The original Mulish Google Fonts stylesheet and Search Console verification token are retained.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
# With npm start running in another terminal:
npm run verify:seo
```

The integration check fetches all sitemap pages without executing JavaScript. It verifies readable homepage/car/tour text, one H1 per page, canonical/OG/Twitter metadata, JSON-LD, 301 redirects with encoded queries, invalid-slug 404s, sitemap, robots and manifest. To check independent mode, build/start/check with `NEXT_PUBLIC_REDIRECT_SECONDARY_TO_PRIMARY=false` in each terminal's environment. Set `TEST_BASE_URL` for a different local port. Domain test overrides can be supplied with the primary/secondary environment values.


## Automatic sitemap and deployment environment

The five public business/domain values are set in `.env.local`, `.env.example` and the tracked `vercel.json`. These are public settings, not secrets. Vercel must deploy this revision to apply them; no live dashboard settings were changed from this workspace. The Vercel framework is explicitly configured as Next.js.

`npm run build` and `npm run dev` automatically discover every static `src/app/**/page` route and regenerate `src/data/static-routes.ts`. `/sitemap.xml` combines those routes with every service/package slug, removes duplicates, and revalidates hourly. Adding a configured service/package or a static page requires only a normal rebuild/deploy, not manual XML editing. For a future database/CMS, fetch its published slugs in `sitemap.ts` too. No search-engine submission or indexing is implied by sitemap generation.

### Required Vercel domain correction

The supplied screenshot shows `kakinadatravels.in` redirecting to `www.kakinadatravels.in`, while application middleware redirects www back to non-www. Before deploying this migration, configure `kakinadatravels.in` as **Production**, with no domain-level redirect. Point `www.kakinadatravels.in`, `vamsitravels.in` and `www.vamsitravels.in` to `https://kakinadatravels.in` with permanent redirects, or attach all four domains directly to Production and let application middleware manage redirects. The latter preserves the environment switch for independent-domain mode. Do not retain the existing non-www-to-www redirect.

### Local search content

Metadata covers relevant Kakinada travel, car hire, cab booking, airport transfer, sightseeing and temple-tour intent. Pages include visible booking guidance, questions, internal links and breadcrumb/service structured data. The generated `/opengraph-image` provides a branded social-sharing preview. No hidden keyword lists, fabricated reviews, or ranking guarantees are used.

After deployment, submit `https://kakinadatravels.in/sitemap.xml` in the property's Google Search Console and request indexing of key pages. Verify your Google Business Profile with the real business name, accurate address or service area, phone numbers, hours and photos; keep those details consistent with the website. Verify current prices and itineraries before publishing additional claims. Useful relevant content and genuine business information matter more than repeating keywords; appearing for every search containing Kakinada cannot be guaranteed.


## Lead-generation improvements

The main headline now directly describes car rentals and cabs in Kakinada, with visible call and WhatsApp quote links. Mobile visitors have persistent booking links. The enquiry form asks only for a name, mobile number and trip details; it submits to a server route and opens a WhatsApp draft for the visitor to review and send, including with JavaScript disabled. A redirect is not a confirmed lead or booking. No enquiry is stored on the website.

The business owner confirmed self-drive and group travel services. All listed services are indexable, including self-drive and Tempo Traveller rental, and appear in the sitemap and service links. Existing code provides the service-area basis; no additional street address, opening hours, ratings or review count have been invented.

Measure qualified enquiries and bookings, not only positions: use Search Console for non-brand query impressions/clicks and landing pages, and a business call/booking log for source, trip request, quote, confirmed booking and revenue. Analytics conversion events require an actual connected analytics property and must distinguish contact clicks from messages sent or bookings. No analytics or lead-count results are claimed by this code change.


## Legacy package URLs (19 November 2026 audit)

Search Console still lists older www `/packages` URLs. The live audit found those paths returning 404, while the replacement `/tour-packages` pages return 200 with self-referencing canonicals. Middleware now permanently redirects `/packages` and its child paths to the equivalent `/tour-packages` paths with HTTP 301. The obsolete `category` filter is discarded; other query parameters are retained. These redirects require deploying this revision. Existing Vercel domain redirects can add a host-normalization hop before the route redirect.

`/lander` is not a current page and is absent from the sitemap; it remains 404. Do not create an empty page or redirect every missing URL to the homepage to inflate indexed-page counts. The http/www homepage should redirect and is not intended to be indexed separately. Search Console's historical examples need recrawling to reflect migration changes; validation does not guarantee indexing.
