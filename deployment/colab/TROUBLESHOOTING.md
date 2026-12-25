# ZENVITRA — Google Colab & Cloudflare Troubleshooting Guide

## 1. `npm ci` Fails (Lockfile / Node / npm Version Mismatch)

**Symptoms:** `npm error Missing ... from lock file` or `EBADENGINE` warnings/errors.  
**Fixes:**
- Verify Cell 03 installed **Node.js `v24.x`** and **`npm >= 12.2.0`** (`node -v && npm -v`).
- If `npm` is older than `12.2.0` on Node 24, upgrade npm specifically:
  ```bash
  npm install -g npm@12.2.0
  ```
- Confirm you are inside `/content/zenvitra` and `package-lock.json` exists.
- Do **not** blindly run `npm install` (which mutates `package-lock.json`). Only re-check why `npm ci` failed first.

---

## 2. `npm run build` Fails With TypeScript or Missing Env Errors

**Symptoms:** Build exits non-zero during compilation or static page generation.  
**Fixes:**
1. Inspect the full build log:
   ```bash
   tail -n 120 /content/logs/build.log
   ```
2. Verify all mandatory env vars were written to `/content/zenvitra/.env.local` (Cell 05) — especially `AUTH_SECRET`, `NEXTAUTH_SECRET`, `JWT_SECRET`, `DATABASE_URL`.
3. If Prisma types are missing, re-run:
   ```bash
   cd /content/zenvitra && npx prisma generate
   ```
4. If stale `.next/types/validator.ts` errors appear after deleting routes:
   ```bash
   rm -rf /content/zenvitra/.next
   cd /content/zenvitra && npm run build
   ```
5. Check available RAM (`free -h`). Next.js 16 builds can spike memory on free Colab VMs; if killed (`SIGKILL` / exit 137), close other tabs/processes and try:
   ```bash
   NODE_OPTIONS="--max-old-space-size=4096" npm run build
   ```

---

## 3. Port 3000 Already in Use

**Symptoms:** `Error: listen EADDRINUSE: address already in use :::3000`.  
**Fix:**
```bash
fuser -k 3000/tcp || true
sleep 2
# Re-run Cell 09
```

---

## 4. `http://localhost:3000` Returns Connection Refused / `500`

**Fixes:**
1. Check if `next-server` is running:
   ```bash
   pgrep -af next-server || echo "NOT RUNNING"
   ```
2. Check runtime logs:
   ```bash
   tail -n 100 /content/logs/next.log
   ```
3. Confirm you started with **`--hostname 0.0.0.0 --port 3000`** so both localhost and tunnel connections work cleanly.
4. Note: `GET /api/auth/session` returning **`HTTP 401`** when unauthenticated is **expected and healthy**.

---

## 5. Prisma / SQLite Errors (`SQLITE_CANTOPEN`, `PrismaClientInitializationError`)

**Fixes:**
1. Verify `DATABASE_URL="file:./dev.db"` resolves to `/content/zenvitra/prisma/dev.db`:
   ```bash
   ls -la /content/zenvitra/prisma/dev.db
   ```
2. Re-generate client:
   ```bash
   cd /content/zenvitra && npx prisma generate
   ```
3. **Never** run `prisma db push --force-reset` or `prisma migrate reset`.

---

## 6. Cloudflare Tunnel Does Not Print a `trycloudflare.com` URL

**Fixes:**
1. Verify `cloudflared` installed properly:
   ```bash
   cloudflared --version
   ```
2. Inspect tunnel log:
   ```bash
   cat /content/logs/cloudflared.log
   ```
3. Kill stale processes and restart:
   ```bash
   pkill -f cloudflared || true
   nohup cloudflared tunnel --url http://localhost:3000 > /content/logs/cloudflared.log 2>&1 &
   sleep 8
   grep -o 'https://[-0-9a-zA-Z]*\.trycloudflare\.com' /content/logs/cloudflared.log | head -n 1
   ```

---

## 7. Public URL Shows Cloudflare `Error 502` or `Error 1033`

- **502 Bad Gateway:** `cloudflared` is running, but Next.js on `localhost:3000` is stopped or crashed. Check `tail -n 80 /content/logs/next.log` and re-run Cell 09.
- **1033 Argo Tunnel error:** Your Named Tunnel (`zenvitra-colab`) is disconnected because the Colab runtime stopped/restarted. Re-run the Colab notebook and restart `cloudflared`.

---

## 8. Colab Runtime Disconnected

Colab VMs are ephemeral. When disconnected:
1. Reconnect to a runtime.
2. Re-run Cells **01 → 12** in order (secrets remain safely stored in Colab Secrets!).
3. Quick Tunnel generates a **new** `trycloudflare.com` URL; Named Tunnel reconnects automatically to `zenvitra.xyz` once Cell 11 runs with `CLOUDFLARE_TUNNEL_TOKEN`.

---

## 9. Assets or Auth Redirects Break Behind Tunnel

- Ensure `AUTH_TRUST_HOST=true` is set in `.env.local`.
- Set `NEXT_PUBLIC_SITE_URL` and `NEXTAUTH_URL` to your active HTTPS URL (`https://xxxx.trycloudflare.com` or `https://zenvitra.xyz`).
- If you changed any `NEXT_PUBLIC_*` variable, **re-run `npm run build`** before restarting the server.

---

## 10. Clean Recovery From Git Conflicts

Cell 02 never overwrites uncommitted changes silently. Inspect them first:
```bash
cd /content/zenvitra
git status
git diff
```
Only discard changes if you explicitly intend to reset the temporary Colab clone.
