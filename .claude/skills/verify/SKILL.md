---
name: verify
description: How to build, run, and drive the TikTok affiliate system end-to-end for this repo.
---

# Verify: TikTok Affiliate System (Next.js)

## Setup

```bash
npm install
cp .env.example .env   # only if .env doesn't exist yet
npx prisma migrate dev --name init   # creates prisma/dev.db + runs seed (admin@example.com / admin12345)
```

## Build + run

```bash
npm run build
npm run start -- -p 3100     # use run_in_background: true — foreground blocks
```

**Gotcha:** `.env`'s `NEXTAUTH_URL` must match the port you actually run on
(e.g. `http://localhost:3100`), or `signOut()` redirects to a dead port
and the browser gets `ERR_CONNECTION_REFUSED`.

## Driving it (Playwright)

No project-local Playwright install. Use the global one:

```js
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
```

## Flows worth exercising

1. `/cadastro` — public registration form → redirects to `/cadastro/sucesso`
2. Login as the new affiliate at `/login` → `/dashboard` shows "Em análise" (PENDING)
3. Login as admin (`admin@example.com` / `admin12345`) → `/admin` lists the affiliate
4. Click "Aprovar" or "Rejeitar" (rejection has a reason text field) → row updates without reload (uses `router.refresh()`)
5. Log back in as the affiliate → dashboard reflects APPROVED/REJECTED + rejection reason
6. Non-admin hitting `/admin` → redirected to `/dashboard` (proxy.ts /middleware enforces this)
7. Duplicate email registration → 409 + Portuguese error message inline

## Known-good regression caught here

The admin table's Ações column can overflow its `overflow-x-auto` wrapper on
narrower containers, clipping the "Rejeitar" button. Check
`wrapper.scrollWidth === wrapper.clientWidth` via `page.evaluate` if you
change table columns or container width in `src/app/admin/page.tsx`.
