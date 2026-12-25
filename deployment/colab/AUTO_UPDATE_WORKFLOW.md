# ZENVITRA — GitHub → Colab → Live Website Update Workflow

This workflow keeps your **GitHub repo**, **Google Colab runtime**, and **live site (`https://zenvitra.xyz`)** in sync cleanly and safely — **without** touching your Cloudflare Named Tunnel, DNS, `.env.local` secrets, or database data.

```
Local PC (edit & push) ──▶ GitHub (origin/main) ──▶ Google Colab (pull & rebuild) ──▶ https://zenvitra.xyz
```

## 1. Push Changes From Your PC

```powershell
git add -A
git commit -m "Describe your change"
git push origin main
```

> Never commit `.env.local`, `FOUNDER_2FA_CODES.txt`, `public/founder_2fa_recovery_codes.txt`, or local runtime database snapshots unless intended.

## 2. Update Google Colab & Live Website

In your running Colab notebook, run **Cell 13** (or run this in a Colab cell):

```python
!python3 /content/zenvitra/deployment/colab/update_from_github.py
```

What it does automatically:
1. Checks `origin/main` for new commits (fast-forward only; refuses dirty working trees).
2. Runs `npm ci` **only if** `package.json` or `package-lock.json` changed.
3. Runs safe, non-destructive `npx prisma generate` if `prisma/schema.prisma` or dependencies changed.
4. Runs `npm run build` and verifies `.next/BUILD_ID`.
5. Tells you the exact PID to stop manually before re-running **Cell 09** (your Cloudflare Named Tunnel in Cell 11 stays connected the whole time!).

## 3. Optional Auto-Check Watcher

To automatically pull & rebuild whenever you push to `main`:

```python
!python3 /content/zenvitra/deployment/colab/update_from_github.py --watch --interval 60
```

> **Note:** Google Colab is temporary preview hosting. When a Colab runtime disconnects, open a fresh runtime and run `ZENVITRA_HOSTING_NAMED_TUNNEL.ipynb` from top to bottom.
