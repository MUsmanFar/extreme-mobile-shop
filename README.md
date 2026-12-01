# Extreme Mobiles digital showroom

A Next.js mobile retail and wholesale showroom for Township, Lahore. The opening moves through three studio photographs. The homepage includes the complete searchable sample catalogue, a scroll-driven iPhone studio, the owner’s portrait and the physical shop.

**Pappu ke liye:** [Project chalane, content update karne aur GitHub se Vercel deploy karne ki Roman Urdu guide](docs/handoff.md).

## Run locally

Use Node.js 24.x and npm. The locked dependency set was installed using Node.js 24 and npm 11 on Windows.

```powershell
npm ci
npm run dev
```

Open the local address printed by Next.js. To run the optimized presentation, use the following commands from the project directory.

```powershell
npm run build
npm start
```

On Windows systems that restrict PowerShell scripts, use `npm.cmd`. No database, API key or external font connection is required. Fonts, photography and device illustrations are served locally.

## Explore the presentation

- Use the Optics, Finish and Display controls or scroll through the opening sequence. **Find your phone** opens the full finder. **Our showroom** opens the on-site floor photographs.
- Choose the tablet display at the interactive counter and select a hotspot. The collection pins for its measured horizontal travel, with category buttons, previous/next controls and touch swiping. The iPhone generation browser opens individual product stories.
- Open `/mobiles` to filter 33 sample configurations, including all 30 Apple-listed iPhones from the iPhone 12 launch through the iPhone 18 Pro and Duo launches. Choose a device, inspect its enlarged gallery, change enquiry preferences and preview the resulting WhatsApp text.
- Add up to three models at `/compare`. The comparison is saved in this browser. Cards and detail pages share the selection.
- Use `/wholesale` to prepare a quantity enquiry. The exchange demonstration on the homepage produces a copyable draft. The team must confirm that service before a business-facing action is enabled.
- Read the original buying guides at `/blog`, find the Township address at `/locations`, or prepare a general enquiry at `/contact`.

Enquiry forms generate a local draft. Opening WhatsApp passes the encoded text to the visitor’s WhatsApp client, where the visitor controls delivery. The site does not collect submitted form content on a server.

## Content and publication modes

Copy `.env.example` to `.env.local` when changing defaults. Rebuild after changing public environment variables.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_MODE` | Defaults to `presentation`. Set to `production` to exclude sample products, draft timeline entries and unapproved profile/story placeholders. |
| `NEXT_PUBLIC_SITE_URL` | Official HTTPS origin for canonical metadata, structured data, sitemap and crawler links. Set it before the production build. Without it the preview stays unindexed and `/llms.txt` uses relative links. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Defaults to false. Public indexing requires production content mode, a configured origin and this flag set to true. |
| `NEXT_PUBLIC_BUSINESS_PHONE` | Optional E.164 replacement for the verified call number. An explicitly empty value hides call actions. |
| `NEXT_PUBLIC_BUSINESS_WHATSAPP` | Optional E.164 replacement for the separate verified WhatsApp recipient. An explicitly empty value switches the interface to local drafts. |
| `NEXT_PUBLIC_EXCHANGE_CONFIRMED` | Set true only once the business confirms this service. |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GTM_ID` | Optional analytics IDs. Leave empty for the initial presentation. A valid GTM container takes precedence when both are set. |

Presentation builds send noindex metadata and disallow crawling. A production application build (`npm run build`) can run either content mode. Verified business data, owner-approved publication and verified stock are separate decisions.

## Code and assets

| Location | Contents |
| --- | --- |
| `src/app` | App Router pages, per-page metadata, structured data, custom 404, sitemap and robots |
| `src/components/journey.tsx` | Showroom interior, counter hotspots and desktop scroll behaviour |
| `src/components/campaign.tsx`, `src/components/iphone-studio.tsx` | Opening frames and the slower device presentation |
| `src/components/section-motion.tsx`, `src/app/showroom.css` | Viewport entry motion, backgrounds, portrait and responsive finder |
| `src/components/catalogue.tsx` | Catalogue search, filters, detail pages and comparison table |
| `src/components/enquiries.tsx` | Validated local drafts and explicit WhatsApp handoff |
| `src/components/stories.tsx` | Business editorial, customer material, social, location, Google profile, guides and FAQs |
| `src/data/business.ts` | Business evidence, contact settings, approval states and optional editorial records |
| `src/data/devices.ts` | Typed product data, stock visibility and manufacturer sources |
| `src/data/editorial.ts` | Buying guides, primary references and FAQs |
| `source-assets`, `public/images`, `public/devices` | Original files, optimized showroom photographs and original device renders |

Read [business verification and missing information](docs/business.md), [photography attribution and processing](docs/assets.md), [device sources and renderer](docs/devices.md) and the [testing report](docs/testing.md).

## Motion and performance

The opening crossfades from Optics to Finish to Display and reverses with scrolling. The two later images load on the first interaction. The iPhone studio uses original rear and front renders with scroll-driven framing, material colour changes and direct view controls. Native sticky chapters adapt their offsets to the height of expanding forms and galleries. Scroll motion has a static photographic fallback and requires no WebGL context. Lenis runs from the GSAP ticker on fine-pointer devices. Mobile uses native scrolling. Reduced-motion preferences disable the scrub sequences.

The opening camera study receives image preload priority. The rest of the showroom uses responsive Next Image sizing, optimized WebPs and small local placeholders. The device illustrations and fonts require no third-party hosts. The build limits Next.js worker concurrency for memory-constrained machines.

## Analytics

With a configured analytics ID, visitors can accept or decline the site’s analytics prompt. Scripts load only after opt-in. Preference is local to the browser. The default presentation makes no analytics requests. Events include `showroom_entry`, `showroom_skip`, `product_view`, `product_search`, `filter_usage`, `product_comparison`, `whatsapp_click`, `call_click`, `wholesale_enquiry`, `directions_click` and `instagram_click`. The app sends result counts, filter choices, product slugs or action context. It excludes free-text search terms, form content, contact names and message bodies. A GTM container must be configured to forward the named data-layer events to the desired destination. Review consent language and the container configuration with the site owner before launch.

## Vercel deployment

1. Obtain the owner’s approval for public use of the business identity and photographs of identifiable visitors, and review the verified content and contact numbers.
2. Import this project into Vercel as a Next.js project. Use the project root and the committed lockfile. Standard install and build commands are `npm ci` and `npm run build`.
3. Set a compatible Node.js runtime, the chosen content mode and the canonical origin. Keep indexing disabled for owner presentations. No paid backend is needed.
4. Review the preview, test a configured device and wholesale enquiry, and check the phone and directions destinations. Publish and enable indexing only when approved.

## Future inventory integration

Use a server-side adapter to map approved CMS or inventory records into the device catalogue. Preserve stable slugs and key individual handsets by an inventory identifier. Store actual variant-level availability, prices, condition, battery health and PTA evidence together. The sample options model buyer preferences and may combine attributes that are unavailable together on a real unit. Before enabling live pricing, offer only verified combinations and recheck stock at enquiry time. Product schema can then use the actual model, availability, currency and price. Keep the existing trade portal independent until the business supplies an authorized integration interface.

## Quality checks

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

With the server running, use a second terminal to run `npm test`. The browser suite uses Playwright Core and locally installed Chrome or Edge. Set `CHROME_PATH` to another Chromium executable or `QA_BASE_URL` for a different port. It checks the presentation configuration, blocks outgoing browser traffic and writes screenshots and results to `qa`. The asset preparation scripts are optional and documented separately.

### This workspace preview

The local presentation uses http://127.0.0.1:3189 and the matching canonical origin in the ignored .env.local file. To restart on that port, run `npm.cmd start -- --hostname 127.0.0.1 --port 3189` after building. For its browser tests, set `$env:QA_BASE_URL='http://127.0.0.1:3189'` before `npm.cmd test`.
