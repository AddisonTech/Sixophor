# Sixophor Software

Marketing site for Sixophor Software, a small software design studio. The home page links to industry pages, interactive demo sites, the website grader, a project planner and the client portal.

Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/page.tsx` composes the page from section components
- `components/` has one file per section, plus the wordmark and contact form
- `lib/services.ts` is the single source for service names, descriptions, and pricing; the contact form dropdown reads from it too
- Brand colors live in `app/globals.css` under `@theme` (`ink`, `panel`, `accent`, `fg`, `muted`)

## Contact form

The form POSTs to `/api/contact`, which sends the message through Resend to `FORM_TO_EMAIL`. Setup:

1. Create a free account at resend.com (sign up with the address in `lib/site.ts` so the free tier can deliver to it)
2. Create an API key
3. Locally: copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`
4. On Vercel: add `RESEND_API_KEY` under Project Settings > Environment Variables

Until the key is set, the form shows a fallback link that opens a prefilled email instead. Contact details (email, phone, service area, site URL) all live in `lib/site.ts`.

Note: on Resend's free tier without a verified domain, mail sends from `onboarding@resend.dev` and can only deliver to the account owner's email. Once a real domain exists, verify it in Resend and update the `from` address in `app/api/contact/route.ts`.

## Demos and planning

The three demos simulate reservations, estimates, pickup orders and signups in the browser. The brand preview keeps the logo and business name local. Only the demo ID and hex color pass to `/plan`. Visitors can download a brief before deciding whether to send an inquiry. Keep the ranges in `lib/plans.ts` consistent with the service and industry pages. The ROI calculator values hours saved over 52 weeks and subtracts monthly upkeep. The first-year return also subtracts the initial build cost.

## Client portal

`/portal` includes a public sample. For real projects, generate a fresh access code and its SHA-256 digest in a private terminal for each client.

```sh
node -e 'const c=require("node:crypto");const code=c.randomBytes(32).toString("hex"); console.log(code,c.createHash("sha256").update(code).digest("hex"))'
```

Send the first value privately to the client. Use the second as a key in the server-only `SIXOPHOR_PROJECTS` environment variable. Each key maps to a project matching `lib/portal.ts`.

```json
{
  "<digest>": {
    "name": "Example project",
    "updated": "Design review",
    "milestones": [{"title": "First draft", "status": "In review"}],
    "deliverables": [{"title": "Design", "url": "https://example.com/review"}]
  }
}
```

Anyone with the code can read the project. Keep sensitive files behind separate access controls. Use HTTPS links and keep all client records and codes out of version control. Approvals and requests open email drafts. Update the server setting and redeploy to reflect decisions or revoke access. There is no database or automatic approval tracking.

## Verification

Run `npm run lint` and `npm run build`. With Node 24, run `node --test tests/*.test.mjs` for the portal and grader checks.

## SEO

- `app/opengraph-image.png` is the social share card
- JSON-LD (ProfessionalService + FAQPage) is in `app/page.tsx`
- `app/robots.ts` and `app/sitemap.ts` generate robots.txt and sitemap.xml
- Set `NEXT_PUBLIC_SITE_URL` when the real domain exists

## Deploy

Push to GitHub and import the repo in Vercel. No extra configuration needed beyond the env vars above.

## License

The source code is MIT licensed (see `LICENSE`). The Sixophor name, logo, and site copy are not covered by that license and may not be reused.
