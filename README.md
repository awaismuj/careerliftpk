# CareerLift Pakistan (CareerLiftPK)

Free-first Job + CV + Cover Letter + Interview Prep website built with Next.js.  
Designed to work **without any paid APIs** or API keys.

## Features
- Jobs listing with search + filters + saved jobs (localStorage)
- Job detail pages with `JobPosting` schema JSON-LD
- CV Builder with live preview + **free PDF export**
- Cover Letter generator (template-based) + **Copy Prompt** button for ChatGPT/Gemini free (manual)
- Interview preparation library + mock interview checklist
- Blog with seed SEO posts + `BlogPosting` schema JSON-LD
- Dark mode
- `sitemap.xml` + `robots.txt`
- Admin page: **Export/Import JSON** (free-hosting compatible)

## Tech
- Next.js App Router + TypeScript
- Tailwind CSS
- next-themes
- @react-pdf/renderer
- Local JSON (`data/*.json`) + localStorage (no database)

## Local setup
1) Install Node.js (LTS)
2) In the project folder:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Netlify deploy (free)
1) Push this repo to GitHub (free)
2) Netlify → **Add new site** → **Import from Git**
3) Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4) Ensure plugin is enabled (this repo includes `netlify.toml` with `@netlify/plugin-nextjs`)

## Editing jobs and blog posts
- Jobs: `data/jobs.json`
- Blog: `data/posts.json`

You can also use `/admin` to edit and export JSON, then replace the files locally and redeploy.

## Monetization placeholders (future)
- Adsense banner areas (UI placeholders)
- Sponsored jobs badge
- Featured employers section (add later)
- Premium CV templates (lock UI; keep free templates)

## Future upgrade roadmap
- Real job ingestion (RSS, scraping with permission, or partner submissions)
- Real contact inbox (email provider / form backend)
- Authentication for admin
- Database (SQLite/Postgres) and CMS
- Payments (premium templates, CV review, sponsored listings)

