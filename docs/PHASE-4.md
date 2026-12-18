# Phase 4 verification

The complete Phase 3 ZIP was extracted as the baseline. Existing content, seven case studies, résumé, theme, contact/booking, recruiter and command palette were retained. Phase 4 adds new routes, server endpoints, CSS-only motion and public event chart; no website was published and no GitHub repository was modified.

## Verification performed
- Strict TypeScript compilation, 29 automated tests, production build and real HTTP runtime smoke tests.
- GitHub public API returned live data during initial runtime and browser QA. The chart only reflects the limited public feed, not the total of all contributions.
- Three blog routes, seven original project routes, recruiter, booking, privacy, lab, business card, résumé, 404 and static assets checked over HTTP.
- Analytics runtime tested enabled with disposable local token; unauthorized reads, wrong origin, non-allowlisted paths, extra fields and oversized requests rejected. Opt-in default and disabled configuration preserved. No real provider email or calendar booking acted upon.
- QR PNG signature checked via HTTP, vCard header checked and the QR generator decoded byte-for-byte to the intended vCard in a unit test.
- Desktop Chrome preview visually checked original hero and contact card, live GitHub chart; exercised supported and insufficient retrieval, ranking, graph bridge, blog search and command palette.
- Visually checked home, lab and card in 390px viewport iframes; mobile navigation opened successfully. No device-lab certification or full formal accessibility audit.
- npm audit --omit=dev returned zero reported vulnerabilities during the initial verification; not a guarantee against future disclosures.
- Performance: route-scoped demos, CSS-only animations, locally optimized 1200x630 social card, server-only QR encoder. No Lighthouse score or measured field Core Web Vitals claim.

## Owner review still required
Review the three drafted engineering articles before attributing or publishing them. Confirm Phase 3 employment dates, CV figures and external links. Analytics are opt-in, disabled by default, process-local and not durable; for multi-instance hosting use a privacy-reviewed aggregate store and rate limiting. Configure the optional mail and calendar providers yourself; check QR contact import on a physical phone. Enable indexing only when the site is approved for public launch and a canonical HTTPS origin is available.
