# Arup Technologies Website

Premium four-page marketing website for Arup Technologies, an AI-powered
digital agency covering websites, marketing, SEO, software, apps, and workflow
automation.

## Project links

- Repository: https://github.com/Arpit11-ops/arup-technologies
- Persistent handoff: [PROJECT_MEMORY.md](PROJECT_MEMORY.md)

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- Motion and Lenis
- pnpm
- Root-hosted Next.js static export

## Local development

```powershell
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Production static output

```powershell
pnpm build
```

The deployable website is generated in `out/`. Upload the contents of that
directory to the hosting account's document root, such as `public_html/` or
`www/`. The host must serve directory indexes so `/services/` resolves to
`/services/index.html`.

This export is rooted at `/`. It has no GitHub Pages base path and no GitHub
Pages deployment workflow.

## Important

- The WhatsApp CTA is configured in `lib/utils.ts`.
- The public contact address is `contact@aruptechnologies.com`.
- The contact form posts to `public/api/contact.php`, which uses authenticated
  Zoho SMTP. Configure the hosting-only `ARUP_ZOHO_SMTP_PASSWORD` environment
  variable with a Zoho app password; never commit the credential.
- Read [PROJECT_MEMORY.md](PROJECT_MEMORY.md) before substantial changes.
