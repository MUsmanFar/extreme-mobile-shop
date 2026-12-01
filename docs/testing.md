# Local showroom acceptance report

Verified on 1 December 2026 on Windows with Node.js 24.19.0, Next.js 16.4.6, Chrome 158 and Playwright Core. The local presentation used the optimized Next.js production build and presentation-mode content.

## Results

| Check | Result |
| --- | --- |
| ESLint | Passed with no reported warnings or errors |
| Strict TypeScript | Passed independently and in the final production build |
| Production build | Passed. Next generated 50 static entries, including framework routes. Contact and the searchable catalogue render on demand. |
| Content configuration | Passed sample exclusion, exchange-service gating, location visibility, missing-number fallback and WhatsApp encoding |
| Browser suite | See the [machine-readable results](../qa/results.json) for each of the 16 groups. |
| Responsive layout | Tested widths from 320 to 1920 pixels, including an 844 × 390 landscape viewport. Additional narrow checks covered comparison, wholesale, product, story, locations, blog and contact pages. |
| Runtime and network | Zero page exceptions or unexpected console errors in the final suite. The presentation initiated no external browser requests during these flows. |
| Links and discovery | Crawled sitemap pages and internal destinations, checked anchor targets, canonical links, noindex tags, robots configuration and the custom 404. External destinations were inspected as links. |

## Interaction coverage

- The opening switches between Optics, Finish and Display. Scrolling selects the next frame, reverse scrolling restores Optics, and Our showroom navigates to the trading floor.
- Hotspots switch category panels. The desktop collection pins in both scroll directions. On phones, a horizontal swipe changes the visible collection while the page stays at the same vertical position. The generation browser opens the matching model list. Product search, combined filters, reset, empty results and sorting change the catalogue.
- Footer checks cover its boundary with the closing photograph, link visibility, mobile section positioning and the themed comparison picker. See the [desktop footer](../qa/screenshots/footer-1440.png) and [mobile footer](../qa/screenshots/footer-390.png).
- Product details support all four enquiry preferences, zoom and gallery navigation. Tests decoded the WhatsApp URL and checked each selected value. The call action uses the separate telephone destination.
- Comparison enforces the three-device limit, supports removal and survives reloading. Its mobile table scrolls inside the page.
- Wholesale form validation rejects missing required fields. Valid input creates a structured draft, and editing a field invalidates the old draft. The unconfirmed exchange demonstration has a copyable draft and no send action.
- Tested keyboard entry through the skip link, Escape dismissal of the search dialog, mobile menu navigation and the filter drawer. Reduced-motion testing disabled WebGL contexts and verified the static experience.

## Visual refinement

Reviewed the opening and iPhone studio at 1440 and 390 pixels. Desktop places the silver and graphite camera study beside the headline. Mobile uses a closer crop above the headline and entry controls. The mobile model selector reserves room for the floating enquiry button. Footer links have a minimum height of 32 pixels. Finish and Display load after the visitor starts exploring. The iPhone studio prepares its front and back images as it approaches the viewport.

The catalogue includes 30 Apple models and three non-iPhone devices. Every detail page includes an overview, a photographic feature section, technical specifications, configuration, buying questions and related models. The model-data check checks family counts, unique routes, all three image assets, a source and a description for each iPhone. See the [mobile product overview](../qa/screenshots/iphone-12-mini-mobile.png) and the [mobile collection selector](../qa/screenshots/collection-mobile.png).

Home finder checks verify all 33 cards, search and reset. The owner portrait and its caption are checked together on [mobile](../qa/screenshots/owner-story-390.png) and [desktop](../qa/screenshots/owner-story-1440.png). The iPhone Studio travel increases from 210 to 375 viewport-height units.

The sticky iPhone studio features the iPhone 18 Pro, iPhone 18 Pro Max and iPhone Duo. Browser checks exercise scroll-driven model changes, manual selection, camera framing and front views. Captures include the [desktop opening](../qa/screenshots/hero-1440.png), [mobile opening](../qa/screenshots/hero-390.png), [desktop Duo](../qa/screenshots/iphone-duo-1440.png) and [mobile Duo](../qa/screenshots/iphone-duo-390.png).

## Local performance observations

| Viewport width | Largest contentful paint | Cumulative layout shift | Longest observed interaction event |
| ---: | ---: | ---: | ---: |
| 1920 | 1056 ms | 0.0022 | 232 ms |
| 1440 | 1680 ms | 0.0028 | 0 ms |
| 1024 | 684 ms | 0.0024 | 240 ms |
| 768 | 964 ms | 0.0019 | 224 ms |
| 430 | 1000 ms | 0 | 248 ms |
| 390 | 1132 ms | 0 | 216 ms |
| 375 | 1040 ms | 0 | 200 ms |

Measured on localhost without network throttling, once per viewport, using Chrome PerformanceObserver. Browser contexts were fresh and server caches were shared. The interaction column reports the longest sampled event for the scripted filmstrip interaction. Field INP and 75th-percentile Core Web Vitals require real visitor sessions after an approved launch.

## Scope

Browser verification covered Chromium desktop and simulated touch viewports. Physical iOS and Android devices, Safari, live inventory, message delivery, analytics-provider ingestion and public hosting were outside this local test. Contact links and structured drafts were checked without contacting the business. Opening hours, live stock, approved customer stories and owner/staff profiles are documented in the [business notes](business.md).

## Throttled mobile Lighthouse audit

Lighthouse 13.6.0 audited the local production homepage with simulated mobile throttling. It scored 61 for performance, 100 for accessibility, 100 for best practices and 69 for SEO. The preview disables indexing.

First contentful paint was 1.2 s, largest contentful paint was 3.6 s and total blocking time was 2,170 ms. Cumulative layout shift was 0. Simulated mobile LCP exceeded the 2.5-second target. Field performance still requires measurements from visitors on the deployed domain. [Audit summary](../qa/lighthouse.json)
