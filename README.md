# Pranav Singh — Developer Portfolio v4

Phase 4: Next.js 16.5.3, strict TypeScript, Tailwind CSS 4, Geist, and the approved dark/violet design. Seven case studies, GitHub public activity, recruiter overview, interview requests, contact delivery, keyboard command palette, and responsive layouts, plus the engineering blog, interactive project lab, contact card, GitHub event chart, opt-in analytics and configurable SEO.

## Featured engineering projects

| Project | What it demonstrates | Technologies |
| --- | --- | --- |
| [DocuMind AI](https://github.com/pranavsngh36/documind-ai) · [Live demo](https://pranavsngh36.github.io/documind-ai/) | PDF/TXT research, hybrid RAG, reranking, exact page citations and reproducible evaluation. The public demo replays 40 recorded question/configuration results; the full workspace runs locally. | Next.js, FastAPI, PostgreSQL/pgvector, Redis, Docker |
| [DevPulse](https://github.com/pranavsngh36/devpulse) | Repository-aware task planner with deterministic maintenance findings, scheduled GitHub Actions and actionable issues for human review. | Python, GitHub API, GitHub Actions |
| Email Notification Service (private repository) | Separate backend integrated with the portfolio for contact and interview-request notifications; authenticated server-to-server requests, validation and SMTP delivery. | Node.js, TypeScript, Express, Nodemailer, Vercel |
| [Developer Portfolio](https://github.com/pranavsngh36/pranav-portfolio) | Responsive engineering website with seven case studies, PDF/DOCX résumé downloads, recruiter tools, project demos, blog, institution logos, digital business card and opt-in analytics. | Next.js, React, TypeScript, Tailwind CSS, Vercel |

The site also documents academic and personal work in graph community detection, text categorisation, diabetes prediction (academic experiment), a social media interface and sticky notes. See `lib/projects.ts` for case-study content and its verification notes.

## Run locally (Node 22+)

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No secrets are needed to browse, use the command palette, draft an email, or request an interview by email.

```bash
npm run check    # strict TS, unit tests, production build, production HTTP smoke test
npm start        # serve the production Next.js build
```

**Architecture change:** Phase 3 uses a Next.js Node runtime for its API routes. The old static export and `out/` hosting instructions no longer apply. Do not use GitHub Pages for this build. The portfolio is deployed on Vercel. For a separate deployment, use a Next.js-compatible server host, build with `npm run build`, start with `npm start` if needed, and use Node 22+.

## Optional integrations

Copy `.env.example` to `.env.local`. Keep the real file out of Git (gitignore already excludes it); never use NEXT_PUBLIC_ for secrets. Restart Next after editing.

### GitHub
The server fetches the owner's public profile, recent original repositories and public event feed from GitHub REST. No API key is needed for public requests; an optional server-only, least-privilege token can raise request limits. The service caches a successful response for 15 minutes, deduplicates concurrent requests, backs off on errors and displays a marked stale snapshot or an unavailable state rather than inventing counts. Only public fields are exposed. The feed is limited and is **not** an annual contribution graph or total. Public GitHub requests did not succeed in the delivery environment; adapter and failure paths were tested with synthetic fixtures.

### Email delivery (standalone notification service, Formspree or Resend)

**Standalone Node.js notification microservice:** deploy the separate `email-notification-service` repository to a Node.js host or Vercel, configure its Gmail SMTP sender and fixed destination, then set the portfolio's Production environment variables:

- `CONTACT_PROVIDER=microservice`
- `EMAIL_SERVICE_URL=https://your-email-service.vercel.app` (HTTPS origin only)
- `EMAIL_SERVICE_TOKEN` (the same 64-character hexadecimal secret as the service's `SERVICE_API_TOKEN`)
- `SITE_ORIGIN` (exact public portfolio origin, without path)

Redeploy each project after changing its environment. Check the service's `/api/v1/health` for configuration, the portfolio's `/api/contact/` for provider selection, then submit a labelled test contact and interview request and verify receipt in your inbox. A health response only verifies configured values, not successful SMTP authentication or delivery. Tokens and SMTP credentials must never be committed. Existing providers remain selectable; no automatic failover is performed after an ambiguous send because it can duplicate messages.



**Formspree — recommended for a Vercel subdomain (no custom sender domain required):**

1. Create a form at https://formspree.io/forms and verify the email address that should receive notifications. Enable email notifications for that recipient.
2. Copy only the form ID from the endpoint `https://formspree.io/f/YOUR_FORM_ID`.
3. In Vercel, open the portfolio project → Settings → Environment Variables. Set `CONTACT_PROVIDER=formspree`, `FORMSPREE_FORM_ID=YOUR_FORM_ID`, and `SITE_ORIGIN` to the exact public HTTPS portfolio origin (no path). Select Production and redeploy. For local development, put these settings into the ignored `.env.local` file with `SITE_ORIGIN=http://localhost:3000`.
4. Submit a labelled test enquiry on the deployed portfolio. Verify the Formspree dashboard submission, email notification in your inbox (including spam), and Reply-To address. Repeat with an interview request. A successful API response confirms provider acceptance, not inbox receipt or a confirmed calendar reservation.
5. Formspree's free plan has a submission allowance; monitor the dashboard and review its current limits at https://formspree.io/plans. Notifications can be affected by quotas, spam filtering, or provider settings. No paid plan is required for basic use.

**Alternative Resend:** set `CONTACT_PROVIDER=resend`, `RESEND_API_KEY`, `CONTACT_FROM` (a verified sender), `CONTACT_TO` (an allowed inbox), and `SITE_ORIGIN`. Existing Resend-only configurations continue to work when no provider is selected and no Formspree ID is set. An explicitly selected but incomplete provider disables delivery rather than silently switching providers. No automatic retry/failover is performed, to avoid duplicate messages.

The same endpoint serves contact and interview requests. Without a configured provider or after a failed submission, the visitor can use the email-draft fallback. The handler validates origin, content type, size, form fields and a honeypot; limits requests; uses only the server-configured destination; preserves Reply-To; and reports sanitized errors. Formspree and Resend may retain submission or delivery records; see the privacy page. The portfolio does not persist visitor submissions. Process-local rate limits reset on restarts and do not coordinate across deployments; for stronger abuse protection add shared gateway/distributed rate limiting and monitor provider spam protection. For Vercel, configure Production separately from Preview and avoid sending real messages from preview builds unless intended. Provider adapters are tested with mocked responses; live inbox delivery must be verified after setup.

### Interview booking
Set `BOOKING_URL` to the HTTPS URL of a real scheduling page you own (e.g. Calendly or Google Calendar appointment scheduling). The page then shows a link to its actual availability and booking flow. No availability or confirmed slot is invented. Without this URL, the on-site form collects a preferred future time and the visitor's time zone; it sends an interview **request** through the same configured mail delivery or email draft fallback. It does not reserve a calendar event. Confirm a request yourself.

### Command palette and recruiter mode
Use Ctrl/Cmd+K or the command button to search pages, case studies and actions. Escape closes the dialog. Recruiter overview is at /recruiter/; interview scheduling is at /book/. Project pages display live repository metadata if the repository is in the recent public list; lack of metadata is explicitly reported.

## Upgrade your existing GitHub repository

The archive contains the complete Phase 4 source, not a new Git history. **Do not git init inside the new folder.** Extract it beside your existing repository and use a branch. On macOS, from the directory containing your existing repo and the extracted `pranav-portfolio-v4` folder:

```bash
cd pranav-portfolio-v3
git status
git pull --ff-only origin main
git switch -c phase-4-portfolio
rsync -av --exclude='.git' --exclude='node_modules' --exclude='.next' --exclude='out' --exclude='.env*' ../pranav-portfolio-v4/ ./
cp ../pranav-portfolio-v4/.env.example .env.example
npm ci
npm run check
git add .
git status --short
git diff --cached --stat
git commit -m "feat: add portfolio blog, demos, activity and contact card"
 # Optional, only when you personally decide to upload:
# git push -u origin phase-4-portfolio
```

If you have existing uncommitted changes, commit or stash them first; inspect changes carefully before copying. Adjust folder paths to your machine. The copy preserves existing Git history and local secrets; never use rsync --delete. Create a pull request into main and check GitHub Actions > Portfolio CI. Merge only after review. The existing repository is connected to Vercel; merges to `main` can trigger a deployment.

If you do not have a Git repository yet, create an empty private repo at https://github.com/new, then git init, git branch -M main, git add ., commit, add the remote from GitHub, and git push -u origin main.

## Content and pre-launch checks
- Update `lib/projects.ts`, `lib/profile.ts`, and the experience/education components.
- The seven existing case studies and original résumé are preserved. Illustrations are explicitly conceptual, not real project screenshots; add verified screenshots if you supply them.
- Confirm the provisional Cision end month, claim figures, repo/demo URLs and degree wording before publishing. The PDF has the phone number removed; professional email remains.
- The draft metadata still has noindex/nofollow. Set PORTFOLIO_URL and ENABLE_INDEXING only after approving public launch. Draft blog articles remain noindex; review and revise their draft status before publication.
- Existing profile and contact links are preserved. Review privacy before sharing the repository publicly.

## Phase 4 features and configuration

- **Blog:** /blog/ contains three original draft articles, with search, categories, reading views and case-study links. Edit `lib/articles.ts`; review the text before attributing it to yourself. Draft articles are excluded from the sitemap and have noindex metadata, even with indexing enabled.
- **Demos:** /lab/ includes a lexical retrieval sandbox, deterministic repository finding ranking and a connected-components graph. These are illustrative algorithms using synthetic inputs, not embedded production project backends or live scans.
- **GitHub chart:** charts up to 30 public event entries over the 30 UTC days preceding the last successful snapshot. Only recognized, public, deduplicated events are counted. It does not represent complete contribution history or private activity. Unavailable and stale states retain the Phase 3 behavior.
- **Digital business card:** /card/ offers a standards-style vCard and a locally generated QR PNG containing the same contact payload. No external QR API or phone number. The professional email and GitHub URL are encoded.
- **Analytics:** disabled by default. Set `ANALYTICS_ENABLED=true` and `ANALYTICS_ADMIN_TOKEN` to a strong random secret (at least 24 chars; macOS: `openssl rand -hex 32`). Set SITE_ORIGIN to the exact origin. Visitors must opt in and may withdraw consent in the footer. /insights/ accepts the administrator token in memory; it is not embedded in the client bundle. Analytics record only an approved path and UTC day as aggregate counts; no unique visitors, IDs, IPs, cookies, referrers or query strings are stored by the analytics feature. The opt-in preference is browser-local. Counts are process-local with a rolling 30-day window and reset at restart; multiple instances do not share data. For durable production analytics, use a privacy-reviewed shared aggregate store and upstream abuse controls; hosting/access logs are separate.
- **SEO:** set `PORTFOLIO_URL=https://your-real-domain.example` and `ENABLE_INDEXING=true` at build time only once the owner authorizes public launch. Until then robots disallow all and pages noindex. Social metadata, canonical page URLs, a locally generated share image, Person structured data, and a sitemap are included. Google indexing is not guaranteed. Neither robots nor noindex provides access control.
- **Motion and performance:** CSS-only short entrance and hover transitions honor reduced motion. Interactive demos are route-scoped, QR is generated server-side, and the social image is optimized. No numeric Lighthouse or Core Web Vitals claim is made without a measured audit.
- **Accessibility:** preserve the skip link and keyboard command palette, add focus outlines, labelled controls, live feedback and text equivalents for the activity chart and graph. Review with real assistive technology before launch.

Before uploading: check .env.local is ignored, run npm run check, verify the QR with a phone, review the drafts, and confirm the intended domain. Use a reviewed pull request for future code changes.
