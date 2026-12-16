# Arup Technologies Website

Arup Technologies' public studio site, including services, marketplace listings,
case studies, and enquiries.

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

The static build is generated in `out/`. The live nginx site serves directory
indexes from `/home/aruptechnologies/public_html`. Keep the live `api/`,
`.well-known/`, and host-managed files when deploying a static release. Back up
the document root before overwriting site files. Exclude the local `api/`,
component-library previews, and `.htaccess` from the release package.

## Important

- The WhatsApp CTA is configured in `lib/utils.ts`.
- The public contact address is `contact@aruptechnologies.com`.
- The contact form posts to `/api/contact.php`. Production uses the existing
  Postfix-backed PHP endpoint, which is maintained separately from the export.
- The public sitemap is derived from the service and work entries. Public agent
  guides live in `public/AGENTS.md` and `public/llms.txt`.
- Read [PROJECT_MEMORY.md](PROJECT_MEMORY.md) before substantial changes.
