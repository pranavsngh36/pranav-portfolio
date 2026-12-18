# Pranav Singh — Developer Portfolio

Version 2.0.0 · Next.js App Router, strict TypeScript, Tailwind CSS 4, Geist typography and static export.
The approved Phase 1 dark/violet Bento-inspired design is retained. This project includes seven case studies, project filtering, a persistent theme toggle, mobile navigation, career/education/skills, direct email links and a privacy-edited PDF résumé.

## Prerequisites

- Node.js 22 LTS (or a compatible newer version) and npm.
- Git for version control.
- No API keys, paid services, database or backend required.

## Run locally

Extract the ZIP, open a terminal in this directory, and run:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. To test the production export instead:

```bash
npm run check       # typecheck, unit tests, production build, export verification
npm start          # serve the generated out/ directory locally
```

Open the URL printed by the server (normally http://localhost:3000).
Stop either server with Ctrl+C. The app is a static export, not a server-rendered production API.
Use the site from the root of its host; a GitHub Pages project subpath needs a separate basePath/asset configuration.

## Project structure

- `app/`: App Router, layout/metadata, home, not-found, static project detail route and original visual design.
- `components/`: React components for navigation, theme, sections and project gallery/illustrations.
- `lib/projects.ts`: typed project data and filter/lookup functions.
- `lib/profile.ts`: contact and profile URLs.
- `public/assets/`: privacy-edited résumé, images and bundled fallback font assets.
- `tests/`: Node test suite covering project routes, filters, evidence and link policy.
- `scripts/verify-export.mjs`: validates production HTML routes, local asset links and résumé.
- `.github/workflows/ci.yml`: read-only GitHub Actions checks; no automatic deployment.
- `docs/VERIFICATION.md`: verification scope and pre-launch checklist.

## GitHub (you control the upload)

1. Go to https://github.com/new while logged into your own GitHub account.
2. Create an **empty private** repository named `pranav-portfolio`. Do not initialise it with a README, .gitignore or licence because the project already contains a README and .gitignore; decide on a licence separately. Private initially avoids exposing your professional contact information before review.
3. From this extracted project directory (the directory containing package.json):

```bash
git init
git branch -M main
git add .
git status --short
git commit -m "feat: build Phase 2 developer portfolio"
git remote add origin https://github.com/pranavsngh36/pranav-portfolio.git
git push -u origin main
```

Replace the remote URL if you choose another repository name or account. Authenticate using GitHub's supported browser/credential-manager or SSH flow; never paste a password or token into project files or chat. If `git remote add origin` says it already exists, check `git remote -v` first and update only if appropriate. If Git requests an author identity, configure your own name and preferred public/noreply email.

4. In GitHub, open the repository → Actions → Portfolio CI. Check the latest run. Alternatively, manually run the workflow using "Run workflow" after Actions is enabled.
5. Review all files (especially `public/assets/Pranav-Singh-Resume.pdf`). GitHub upload is separate from publishing a website; this workflow does not deploy.
6. When you explicitly decide to launch, confirm public content and remove the draft `robots` restriction in `app/layout.tsx`. Then configure your chosen static host with build command `npm run build`, output directory `out` and Node 22. Keep the site at the host root for this configuration.

## Edit your content

Update project copy in `lib/projects.ts`; each route is generated from its slug. Homepage career/education/skills/contact content is kept in separate components. Contact currently uses mailto (opens the visitor's email app), not a server-backed form. If you replace the résumé, ensure personal phone/contact information is intentionally approved for public posting.

## Before public launch

Confirm exact Cision end date and degree wording; validate project hyperlinks and résumé claims; replace concept illustrations with genuine screenshots when available. No public hosting or GitHub pushes were performed for this delivery.
