# Phase 3 verification

## Automated checks
- Strict TypeScript and Next.js production build for homepage, all seven case studies, recruiter page, interview booking page and two dynamic APIs.
- 18 unit tests: original 6 project records/filters/links tests plus 12 integration tests (validation, email formatting, malicious inputs, origin, body cap, honeypot, rate limiter, provider acknowledgement/failure, booking date/time zone and URL safety, GitHub normalization/cache/stale/unavailable, keyboard search).
- Production runtime smoke test: real local Next.js server; homepage anchors, 7 case studies, recruiter and booking views, PDF signature/download route, 404, all homepage chunk assets, noindex, API disabled without secrets, cross-origin request rejected and GitHub API honest fallback.
- GitHub provider returned unavailable in this sandbox. Success/cached/stale response tested with mock data; no fake public metrics are displayed.
- Email provider call tested using mocked fetch (success, rejection, missing acknowledgement). No email sent and no actual calendar was booked.
- Device/browser interaction verification pending when unavailable; responsive breakpoints and accessible native dialog/form controls are implemented. Physical device QA and live service checks required before launching.
- Real screenshots were not available in the retained project documentation. Phase 2 concept illustrations stay labelled; project pages add public repository signals and recruiter navigation.
- This is a local delivery; no remote repository or public deployment was modified.

## Security before production
The contact endpoint checks exact same-origin, JSON and request size, validates input, drops honeypot submissions, uses fixed sender and recipient, and applies per-address + global process-local rate limits. Production deployment across workers needs distributed rate limiting and bot protection, canonical SITE_ORIGIN, secure server-only secrets, a verified email sender, and a privacy notice. No API key is baked into the browser bundle. An email provider acknowledgement is not proof of inbox receipt. Booking requests are not confirmed calendar bookings.
