# Pranav Singh — Developer Portfolio v3

Phase 3: Next.js 16.5.3, strict TypeScript, Tailwind CSS 4, Geist, and the approved dark/violet design. Seven case studies, GitHub public activity, recruiter overview, interview requests, contact delivery, keyboard command palette, and responsive layouts.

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

**Architecture change:** Phase 3 uses a Next.js Node runtime for its API routes. The old static export and `out/` hosting instructions no longer apply. Do not use GitHub Pages for this build. For a future approved deployment select a Next.js-compatible server host (e.g. Vercel or a Node host); configure build `npm run build`, startup `npm start` if needed, and Node 22+. Deployment is not part of this delivery.

## Optional integrations

Copy `.env.example` to `.env.local`. Keep the real file out of Git (gitignore already excludes it); never use NEXT_PUBLIC_ for secrets. Restart Next after editing.

### GitHub
The server fetches the owner's public profile, recent original repositories and public event feed from GitHub REST. No API key is needed for public requests; an optional server-only, least-privilege token can raise request limits. The service caches a successful response for 15 minutes, deduplicates concurrent requests, backs off on errors and displays a marked stale snapshot or an unavailable state rather than inventing counts. Only public fields are exposed. The feed is limited and is **not** an annual contribution graph or total. Public GitHub requests did not succeed in the delivery environment; adapter and failure paths were tested with synthetic fixtures.

### Email delivery (Resend)
1. Sign in to Resend and configure a sender identity/domain that you control; use a verified sender and permitted recipient.
2. Create a sending API key. Set `RESEND_API_KEY`, `CONTACT_FROM` (e.g. `Portfolio <hello@yourdomain.example>`), `CONTACT_TO` (your chosen inbox).
3. Set `SITE_ORIGIN=http://localhost:3000` locally, and the exact HTTPS origin of your future site in production. Do not add a path.
4. Restart development and send yourself a clearly labelled test enquiry from your own browser. Verify the received mail and reply-to. The app displays delivery-provider acceptance, not inbox receipt.
5. Without a configured provider, the form prepares a mailto draft; no delivery is claimed. The visitor must send the draft in their mail client.

The handler validates type, origin, content type, length, honeypot, email, and message; limits requests; uses fixed configured recipient and sender; sends plain text with visitor as reply-to; and sanitizes failures. No visitor data is stored by this app. Process-local rate limits reset on restarts and do not coordinate across deployments: before a public launch add shared gateway/distributed rate limiting, bot protection and a privacy notice describing third-party processing. Set an appropriate upstream body/read timeout. No live email was sent during development.

### Interview booking
Set `BOOKING_URL` to the HTTPS URL of a real scheduling page you own (e.g. Calendly or Google Calendar appointment scheduling). The page then shows a link to its actual availability and booking flow. No availability or confirmed slot is invented. Without this URL, the on-site form collects a preferred future time and the visitor's time zone; it sends an interview **request** through the same configured mail delivery or email draft fallback. It does not reserve a calendar event. Confirm a request yourself.

### Command palette and recruiter mode
Use Ctrl/Cmd+K or the command button to search pages, case studies and actions. Escape closes the dialog. Recruiter overview is at /recruiter/; interview scheduling is at /book/. Project pages display live repository metadata if the repository is in the recent public list; lack of metadata is explicitly reported.

## Upgrade your existing GitHub repository

The archive contains the complete Phase 3 source, not a new Git history. **Do not git init inside the new folder.** Extract it beside your existing repository and use a branch. On macOS, from the directory containing your existing repo and the extracted `pranav-portfolio-v3` folder:

```bash
cd pranav-portfolio-v2
git status
git pull --ff-only origin main
git switch -c phase-3-integrations
rsync -av --exclude='.git' --exclude='node_modules' --exclude='.next' --exclude='out' --exclude='.env*' ../pranav-portfolio-v3/ ./
cp ../pranav-portfolio-v3/.env.example .env.example
# This obsolete Phase 2 script is intentionally removed in Phase 3:
git rm --ignore-unmatch scripts/verify-export.mjs
npm ci
npm run check
git add .
git status --short
git diff --cached --stat
git commit -m "feat: add portfolio integrations and recruiter experience"
git push -u origin phase-3-integrations
```

If you have existing uncommitted changes, commit or stash them first; inspect changes carefully before copying. Adjust folder paths to your machine. The copy preserves existing Git history and local secrets; never use rsync --delete. Create a pull request into main and check GitHub Actions > Portfolio CI. Merge only after review. No automatic hosting is configured.

If you do not have a Git repository yet, create an empty private repo at https://github.com/new, then git init, git branch -M main, git add ., commit, add the remote from GitHub, and git push -u origin main.

## Content and pre-launch checks
- Update `lib/projects.ts`, `lib/profile.ts`, and the experience/education components.
- The seven existing case studies and original résumé are preserved. Illustrations are explicitly conceptual, not real project screenshots; add verified screenshots if you supply them.
- Confirm the provisional Cision end month, claim figures, repo/demo URLs and degree wording before publishing. The PDF has the phone number removed; professional email remains.
- The draft metadata still has noindex/nofollow. Remove only after approving public launch.
- Existing profile and contact links are preserved. Review privacy before sharing the repository publicly.
- No source pushes or website publication were performed.
