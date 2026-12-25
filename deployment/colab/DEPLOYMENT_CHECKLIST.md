# ZENVITRA — Google Colab Deployment Checklist

Track each item honestly. Do **not** mark an item complete until verified in the target environment.

---

## Pre-Deployment Security (Do First!)
- [ ] **Rotate all 2FA recovery codes** associated with `FOUNDER_2FA_CODES.txt` and `public/founder_2fa_recovery_codes.txt`.
- [ ] Remove `public/founder_2fa_recovery_codes.txt` so recovery codes are not served publicly over HTTP.
- [ ] Remove `FOUNDER_2FA_CODES.txt` and purge sensitive files from Git history (see [`SECURITY_AUDIT.md`](./SECURITY_AUDIT.md)).
- [ ] Verify whether `prisma/dev.db` contains any sensitive real user data before keeping it in a public repo.
- [ ] Set strong `AUTH_SECRET`, `NEXTAUTH_SECRET`, and `JWT_SECRET` in Google Colab Secrets (never rely on hardcoded fallbacks).
- [ ] Confirm Cashfree is set to **`sandbox`** (`TEST...` keys only) for testing.

---

## Local Repository Audit (Completed 2026-12-25)
- [x] `package.json`, `package-lock.json`, `next.config.js`, `tsconfig.json`, `.gitignore`, `.env.example`, `middleware.ts`, and `prisma/schema.prisma` inspected.
- [x] Exact framework versions verified: Next.js `^16.3.5`, React `^19.3.0`, Prisma `^6.12.0`, npm `>=12.2.0`.
- [x] All 41 `process.env.*` references catalogued.
- [x] Security exposure audit completed (metadata only; zero secret values printed).
- [x] Deployment notebook & all 5 documentation guides created inside `deployment/colab/`.

---

## Google Colab Execution Checklist (Run Inside Colab)
- [ ] Notebook `ZENVITRA_HOSTING.ipynb` uploaded to Google Colab.
- [ ] Cell 01: System specs, OS, RAM, disk, Python/Node/npm versions displayed.
- [ ] Cell 02: `https://github.com/yuveerji/zenvitra-beta.git` cloned to `/content/zenvitra`.
- [ ] Cell 03: Node.js `v24.x` + `npm >= 12.2.0` configured and verified.
- [ ] Cell 04: `npm ci` succeeded using existing `package-lock.json`.
- [ ] Cell 05: `.env.local` created safely from Colab Secrets; missing-variable report reviewed.
- [ ] Cell 06: `npx prisma generate` succeeded; SQLite `prisma/dev.db` checked (no destructive migrations).
- [ ] Cell 07: Pre-deployment validation checks ran and reviewed.
- [ ] Cell 08: `npm run build` exited with code `0`.
- [ ] Cell 09: `npm run start -- --hostname 0.0.0.0 --port 3000` running in background.
- [ ] Cell 10: Local health check passed (`/` `200`, `/about` `200`, `/vision` `200`, `/assets/logo-new.png` `200`, `/api/auth/session` `401`).
- [ ] Cell 11: Official `cloudflared` installed; Quick Tunnel started.
- [ ] Cell 12: Public `https://*.trycloudflare.com` URL responds with `200`, assets load, navigation works, logs clean.

---

## Custom Domain Checklist (`zenvitra.xyz` — Optional, Approval Required)
- [ ] Backed up all existing GoDaddy DNS records (`A`, `CNAME`, `MX`, `TXT`, `SPF`, `DKIM`, `DMARC`).
- [ ] Added `zenvitra.xyz` to Cloudflare and replicated **every** email/verification record.
- [ ] Received explicit owner approval before changing GoDaddy nameservers.
- [ ] Switched GoDaddy nameservers to Cloudflare and confirmed status **Active**.
- [ ] Created Named Tunnel `zenvitra-colab` and saved `CLOUDFLARE_TUNNEL_TOKEN` in Colab Secrets.
- [ ] Mapped `zenvitra.xyz` (and optional `www.zenvitra.xyz`) → `http://localhost:3000`.
- [ ] Verified `https://zenvitra.xyz` responds with valid TLS certificate and `HTTP/2 200`.
