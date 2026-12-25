# ZENVITRA — Google Colab Deployment Guide

> **Repository:** `https://github.com/yuveerji/zenvitra-beta` (Public)  
> **Domain:** `zenvitra.xyz` (Registrar: GoDaddy | Tunnel/DNS: Cloudflare)  
> **Target Port:** `3000` (`0.0.0.0:3000`)  
> **Notebook:** [`ZENVITRA_HOSTING.ipynb`](./ZENVITRA_HOSTING.ipynb)

---

## 1. Reality Check: Google Colab as Hosting Infrastructure

Google Colab provides **temporary, session-bound Linux VMs**. It is ideal for **live staging previews, demos, QA, and development testing** — not guaranteed 24/7 production uptime.

- Sessions disconnect after idle timeouts or maximum lifetime limits (typically up to ~12 hours on free tier).
- Disconnecting resets running background processes (`next start` and `cloudflared`).
- Files under `/content/` are ephemeral and lost when a runtime is recycled.
- **Do not** attempt to bypass Colab idle/usage limits.

---

## 2. Verified Technical Stack (Source of Truth: `package.json`)

The repository `README.md` is outdated (it still cites Next.js 15 and Node.js 18/20). The **actual** inspected versions are:

| Component | Verified Version / Value | Source |
| --- | --- | --- |
| Framework | Next.js `^16.3.5` (App Router, Turbopack) | `package.json` |
| React | `^19.3.0` (`react-dom` `^19.3.0`) | `package.json` |
| Prisma / DB | Prisma `^6.12.0` (`sqlite`, `file:./dev.db`) | `package.json`, `prisma/schema.prisma` |
| Auth | `next-auth` `^5.0.0-beta.32`, `@auth/prisma-adapter` `^2.11.3` | `package.json` |
| Supabase | `@supabase/ssr` `^0.12.7`, `@supabase/supabase-js` `^2.116.0` | `package.json` |
| TypeScript | `^5.7.3` | `package.json` |
| Tailwind CSS | `^3.4.17` | `package.json` |
| Engine Requirement | `npm >= 12.2.0` | `package.json` (`engines.npm`) |
| Package Manager | `npm` (`package-lock.json`, 269 KB) | Repository root |
| Local Verified Runtime | Node `v24.15.0` / npm `12.2.0` | Local audit |
| Server Start Command | `npm run start -- --hostname 0.0.0.0 --port 3000` | `package.json` |

---

## 3. Prerequisites

1. A Google account with access to [Google Colab](https://colab.research.google.com/).
2. Upload [`ZENVITRA_HOSTING.ipynb`](./ZENVITRA_HOSTING.ipynb) to Colab.
3. Add required **Google Colab Secrets** (left sidebar → 🔑 **Secrets** icon):

### Mandatory vs. Optional Environment Variables (41 found in source)

| Category | Variable | Required? | Notes |
| --- | --- | --- | --- |
| Core App | `NODE_ENV` | Recommended | Set to `production` |
| Core App | `AUTH_TRUST_HOST` | Mandatory | Set to `true` behind Cloudflare Tunnel |
| Core App | `NEXT_PUBLIC_SITE_URL` | Recommended | Set to your preview URL or `https://zenvitra.xyz` |
| Core App | `NEXTAUTH_URL` | Recommended | Same as `NEXT_PUBLIC_SITE_URL` |
| Core App | `DATABASE_URL` | Mandatory | Defaults to `file:./dev.db` (SQLite) |
| Auth | `AUTH_SECRET` | Mandatory | Generate a strong random 32+ byte base64 string |
| Auth | `NEXTAUTH_SECRET` | Mandatory | Match `AUTH_SECRET` for NextAuth compatibility |
| Auth | `JWT_SECRET` | Mandatory | Replace hardcoded fallback in `middleware.ts` |
| Auth | `FOUNDER_EMAIL` | Optional | Founder identity check |
| Auth | `ADMIN_MASTER_PIN` | Optional | Admin PIN override (use strong secret) |
| Supabase | `NEXT_PUBLIC_SUPABASE_URL` | Optional* | Required if Supabase features are used |
| Supabase | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional* | Required for Supabase client auth/DB |
| Supabase | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Optional* | Required if publishable key path used |
| OAuth | `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional | Needed for Google OAuth sign-in |
| OAuth | `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Optional | Needed for GitHub OAuth sign-in |
| Payments | `CASHFREE_ENVIRONMENT`, `NEXT_PUBLIC_CASHFREE_ENVIRONMENT` | Optional* | Keep **`sandbox`** during Colab testing |
| Payments | `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY` | Optional* | Sandbox keys (`TEST...`) only for staging |
| Payments | `CASHFREE_SECURE_ID_*` (5 vars) | Optional | Secure ID KYC/verification flows |
| Email | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_WEBHOOK_SECRET` | Optional | Mail Studio / transactional email |
| Integrations | `GOOGLE_SHEETS_WEBHOOK_URL`, `NEXT_PUBLIC_GOOGLE_SHEETS_SCRIPT_URL`, `ZENITH_GOOGLE_SHEETS_WEBHOOK_URL` | Optional | ZEN.SHEETS & newsletter sync |
| Integrations | `GOOGLE_MAPS_API_KEY`, `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, `GOOGLE_API_KEY` | Optional | Maps / Google API features |
| Integrations | `GEMINI_API_KEY`, `GIPHY_API_KEY`, `TVC_DOMAIN`, `ZENPASS_CRYPTO_SECRET` | Optional | Feature-specific integrations |

> **Security Rule:** Never hardcode secrets in notebook cells, never commit `.env.local`, and never print secret values to cell outputs.

---

## 4. Step-by-Step Execution

Run the cells of [`ZENVITRA_HOSTING.ipynb`](./ZENVITRA_HOSTING.ipynb) sequentially from **Cell 01** through **Cell 12**:

| Cell | Stage | Success Condition |
| --- | --- | --- |
| 01 | Environment Information | Prints OS, Python, RAM, disk space, current Node/npm |
| 02 | Clone / Pull Repository | `/content/zenvitra` exists with clean git status (no silent overwrite) |
| 03 | Runtime Setup | Node.js `v24.x` (or compatible LTS) + `npm >= 12.2.0` installed & verified |
| 04 | Dependency Installation | `npm ci` exits with code `0` using existing `package-lock.json` |
| 05 | Environment Variables | `.env.local` created securely from Colab Secrets (values never printed); missing vars reported |
| 06 | Prisma Setup | `npx prisma generate` succeeds; SQLite `prisma/dev.db` presence checked (no destructive migrations) |
| 07 | Pre-deployment Validation | `tsc --noEmit` & prerequisites audited without disabling checks |
| 08 | Production Build | `npm run build` exits with code `0` (logs saved to `/content/logs/build.log`) |
| 09 | Start Next.js | Server listening on `0.0.0.0:3000`; `http://localhost:3000` responds |
| 10 | Health Check | `/`, `/about`, `/vision`, `/assets/logo-new.png` return `200`; `/api/auth/session` returns expected `401` when logged out |
| 11 | Cloudflare Tunnel Install | Official `cloudflared` binary verified; Quick Tunnel outputs `https://*.trycloudflare.com` |
| 12 | Public Connectivity Test | Public HTTPS URL responds with `200` and serves homepage + static assets |

---

## 5. Daily Colab Operations

### Restarting Next.js Only
```bash
fuser -k 3000/tcp || true
cd /content/zenvitra
nohup npm run start -- --hostname 0.0.0.0 --port 3000 > /content/logs/next.log 2>&1 &
sleep 3
curl -I http://localhost:3000
```

### Restarting Cloudflare Quick Tunnel Only
```bash
pkill -f cloudflared || true
nohup cloudflared tunnel --url http://localhost:3000 > /content/logs/cloudflared.log 2>&1 &
sleep 5
grep -o 'https://[-0-9a-zA-Z]*\.trycloudflare\.com' /content/logs/cloudflared.log | head -n 1
```

### Viewing Logs
```bash
tail -n 80 /content/logs/next.log
tail -n 80 /content/logs/cloudflared.log
```

### Checking Process Status & Public URL
```bash
ss -tlnp | grep 3000 || true
pgrep -af "next-server|cloudflared" || true
```

### Updating From GitHub & Rebuilding
```bash
cd /content/zenvitra
git status -s
# Only pull if working tree is clean:
git pull --ff-only origin main
npm ci
npx prisma generate
npm run build
# Then restart Next.js (above)
```

### What Must Be Restarted After a Colab Disconnect?
When Colab recycles a VM, **everything** restarts from scratch:
1. Run Cells 01–06 (clone, Node/npm, `npm ci`, `.env.local` from Secrets, Prisma generate).
2. Run Cell 08 (`npm run build`).
3. Run Cells 09–12 (start Next.js, verify health, start `cloudflared`, test public URL).

Note that **Quick Tunnel** assigns a new `*.trycloudflare.com` URL on every restart. For a stable URL pointing at `zenvitra.xyz`, follow [`CLOUDFLARE_DOMAIN_SETUP.md`](./CLOUDFLARE_DOMAIN_SETUP.md).
