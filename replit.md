# Andreas Goldberg Dachdeckerei

Premium German roofer website for Hamburg with a full database-backed CMS admin panel.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/goldberg-dach run dev` — run the website frontend (proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/scripts run seed-admin` — seed admin user + all content tables
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — session signing key

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Wouter, shadcn/ui, Tailwind CSS, sonner (toasts)
- API: Express 5 + express-session + connect-pg-simple
- DB: PostgreSQL + Drizzle ORM
- Auth: bcryptjs password hashing, server-side sessions stored in PostgreSQL
- Build: esbuild (CJS bundle for API server)

## Where things live

- `artifacts/goldberg-dach/` — React/Vite website + admin panel SPA
  - `src/pages/` — public pages (Home, Leistungen, UeberUns, Referenzen, Kontakt, Impressum, Datenschutz)
  - `src/pages/admin/` — admin CMS pages (Login, Dashboard, HeroEditor, ServicesEditor, TestimonialsEditor, ProjectsEditor, AboutEditor, ContactEditor)
  - `src/components/admin/AdminLayout.tsx` — sidebar layout for all admin pages
  - `src/lib/admin-api.ts` — typed fetch helper with `credentials: "include"` for sessions
  - `src/assets/` — all AI-generated images
- `artifacts/api-server/` — Express API server
  - `src/routes/auth.ts` — POST /api/auth/login, /logout, GET /api/auth/me
  - `src/routes/content.ts` — public GET endpoints for all CMS content
  - `src/routes/admin.ts` — protected PUT/POST/DELETE CRUD for CMS content
  - `src/routes/requireAuth.ts` — session auth middleware
  - `src/types/session.d.ts` — express-session augmentation (adminUserId, adminUsername)
- `lib/db/src/schema/` — Drizzle ORM schema (admin.ts = admin_users, content.ts = 6 CMS tables)
- `scripts/src/seed-admin.ts` — seeds admin user + all content with realistic German copy

## Architecture decisions

- **Session-based auth** over JWT: simpler to revoke, stored server-side in PostgreSQL via `connect-pg-simple`.
- **Separate content + admin routes**: `/api/content/*` is public (no auth) for SEO/CDN friendliness; `/api/admin/*` requires session.
- **Static images**: images are bundled assets, not managed via admin panel (file upload out of scope for MVP).
- **Single SPA for website + admin**: admin panel is part of the same Vite app under `/admin/*` routes, avoiding a second frontend artifact.
- **Wouter** as the router (not React Router) to stay aligned with the existing project setup.

## Product

Full 7-page German roofer website (Startseite, Leistungen, Über uns, Referenzen, Kontakt, Impressum, Datenschutz) with:
- Anthracite + copper premium design, Playfair Display/Inter fonts
- AI-generated section images, customer testimonials, sticky mobile CTA bar
- Password-protected admin panel at `/admin` to edit all content sections via database

## User preferences

- Language: German for all user-facing copy; English for code/comments
- No emojis in code or UI

## Gotchas

- Default admin credentials: `admin` / `admin123` — change in production!
- API server uses build+start (not HMR). Must restart after route/middleware changes.
- `session.d.ts` is a declaration file only — do NOT import it at runtime (esbuild will fail).
- `credentials: "include"` is required on all fetch calls to the API for session cookies to work.
- The `pool` export from `@workspace/db` is used by `connect-pg-simple` for session storage.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
