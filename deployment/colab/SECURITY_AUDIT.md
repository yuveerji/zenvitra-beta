# ZENVITRA — Mandatory Security Audit Report

> **Repository:** `https://github.com/yuveerji/zenvitra-beta` (Public)  
> **Audit Date:** 2026-12-25  
> **Scope:** Public Git tracking, credential exposure, auth/config fallbacks, payment mode safety  
> **Policy:** **Zero secret values are reproduced in this document.**

---

## Executive Summary

**CRITICAL ACTION REQUIRED BEFORE PUBLIC HOSTING.**  
Multiple sensitive files and fallback secrets were found **tracked in the public GitHub repository** (`yuveerji/zenvitra-beta`). Because the repository is public, **all exposed credentials and recovery codes must be treated as compromised and rotated immediately.**

| ID | Severity | Finding | Location | Status |
| --- | --- | --- | --- | --- |
| SEC-01 | **CRITICAL** | 2FA recovery codes file committed to public repo | `FOUNDER_2FA_CODES.txt` (root) | Open — Rotate & purge |
| SEC-02 | **CRITICAL** | 2FA recovery codes file committed inside `public/` (served directly over HTTP!) | `public/founder_2fa_recovery_codes.txt` | Open — Rotate & purge |
| SEC-03 | **HIGH** | SQLite database committed to public repo | `prisma/dev.db` (1.17 MB) | Open — Audit & remove from tracking |
| SEC-04 | **HIGH** | Hardcoded fallback JWT / auth / API secrets in source code | `middleware.ts`, `lib/session.ts`, `lib/auth.ts`, API routes | Open — Require env vars |
| SEC-05 | **MEDIUM** | Full 2.74 MB source dump committed to repo root | `zenvitra-source-dump.txt` | Open — Remove from repo |
| SEC-06 | **LOW** | Trailing space on `.env ` entry in `.gitignore` | `.gitignore` line 10 | Open — Trim whitespace |
| SEC-07 | **LOW** | Stale redirects pointing to deleted `/zen-diplomacy/brochure` route | `next.config.js` lines 42–51 | Open — Update/remove |

---

## Detailed Findings & Remediation

### SEC-01 — `FOUNDER_2FA_CODES.txt` Exposed in Public Git History (CRITICAL)
- **Evidence:** Tracked in `git ls-files`; introduced in commit `85b831671ed05ca4eaea9af221c67748de6586bc` (56 lines, 2,550 bytes).
- **Contents:** **Not read or reproduced here.** Must be treated as compromised authentication recovery codes.
- **Remediation:**
  1. **Rotate immediately:** Regenerate all 2FA recovery codes on the associated founder accounts right now. Simply deleting the file does **not** un-compromise leaked codes.
  2. Remove from working tree & tracking (after approval):
     ```bash
     git rm --cached FOUNDER_2FA_CODES.txt
     ```
  3. Add `FOUNDER_2FA_CODES.txt` and `*2fa*` / `*recovery*codes*` to `.gitignore`.
  4. Rewrite Git history to purge the file from all commits (see **Safe Git History Cleanup** below).

### SEC-02 — `public/founder_2fa_recovery_codes.txt` Served Publicly Over HTTP (CRITICAL)
- **Evidence:** Tracked in `git ls-files`; introduced in `85b831671ed05ca4eaea9af221c67748de6586bc` and modified in `b9467db42d6aca7be5d1b35ae2b7c8c108208d63`.
- **Risk:** Anything inside Next.js `public/` is served **unauthenticated** at `https://<your-domain>/founder_2fa_recovery_codes.txt`. Even before inspecting GitHub, any visitor or crawler can fetch it directly!
- **Remediation:**
  1. **Immediately delete** `public/founder_2fa_recovery_codes.txt` from the repo and redeploy after owner approval.
  2. Rotate any codes that were ever placed in this file.
  3. Purge from Git history along with `FOUNDER_2FA_CODES.txt`.

### SEC-03 — `prisma/dev.db` Tracked in Public Repository (HIGH)
- **Evidence:** `prisma/dev.db` (1,171,456 bytes) is tracked in Git.
- **Risk:** SQLite files may contain user emails, password hashes, form submissions, session records, or application tickets.
- **Remediation:**
  1. Verify whether any real user data exists in `prisma/dev.db`.
  2. **Do not** run destructive commands against live data. Back it up securely offline first.
  3. Consider moving to managed Postgres (e.g., Supabase) for production, untrack `prisma/dev.db` (`git rm --cached prisma/dev.db`), and add `prisma/*.db` to `.gitignore`.

### SEC-04 — Hardcoded Fallback Secrets in Source Code (HIGH)
Locations identified by metadata scan (values intentionally omitted):
- `middleware.ts:6`
- `lib/session.ts:8`
- `lib/auth.ts:275`
- `app/api/access/verify/route.ts:6`
- `app/api/events/sheets/config/route.ts:33`
- `app/api/mun/committees/[id]/roles/route.ts:10`
- `app/api/mun/sessions/[sessionId]/permissions/route.ts:6`
- `app/api/mun/sessions/[sessionId]/queue/route.ts:10`
- `app/api/mun/sessions/[sessionId]/timer/route.ts:10`

- **Risk:** If `JWT_SECRET`, `AUTH_SECRET`, or related env vars are unset in deployment, the app falls back to hardcoded strings known publicly on GitHub — allowing anyone to forge session tokens or bypass access checks.
- **Remediation:**
  1. **Always** supply strong random values for `AUTH_SECRET`, `NEXTAUTH_SECRET`, and `JWT_SECRET` in Google Colab Secrets / production hosting.
  2. Refactor fallback expressions to fail closed (`throw new Error(...)`) when `NODE_ENV === 'production'`.

### SEC-05 — `zenvitra-source-dump.txt` (MEDIUM)
- **Evidence:** 2.74 MB snapshot file tracked at repo root.
- **Risk:** May preserve old secrets, credentials, or internal logic snapshots even after source files are cleaned.
- **Remediation:** Remove from repository and add `*-source-dump.txt` to `.gitignore`.

### SEC-06 — `.gitignore` Whitespace & Coverage (LOW)
- `.env` and `.env.local` are **currently NOT tracked** by Git (verified via `git ls-files` and `git check-ignore -v`).
- Line 10 has a trailing space (`.env `). Clean it to `.env` and consider adding:
  ```gitignore
  FOUNDER_2FA_CODES.txt
  public/founder_2fa_recovery_codes.txt
  *recovery_codes*
  *-source-dump.txt
  prisma/*.db
  prisma/*.db-journal
  ```

### SEC-07 — Cashfree Payment Safety (INFO)
- Always keep `CASHFREE_ENVIRONMENT="sandbox"` and `NEXT_PUBLIC_CASHFREE_ENVIRONMENT="sandbox"` in Google Colab testing.
- Use `TEST...` sandbox keys only. Never initiate real transactions through temporary Colab tunnels.

---

## Safe Git History Cleanup Procedure (Requires Explicit Owner Approval)

> [!CAUTION]
> Rewriting Git history changes commit SHAs and requires a **force-push** (`--force-with-lease`). Coordinate with any collaborators first and back up the repository before proceeding.

1. **Rotate all exposed credentials first** (2FA recovery codes, any secrets ever committed, JWT/AUTH secrets).
2. Make a full mirror backup outside the working folder:
   ```bash
   git clone --mirror https://github.com/yuveerji/zenvitra-beta.git zenvitra-beta-backup.git
   ```
3. Install `git-filter-repo` and purge sensitive paths:
   ```bash
   pip install git-filter-repo
   git filter-repo --invert-paths \
     --path FOUNDER_2FA_CODES.txt \
     --path public/founder_2fa_recovery_codes.txt \
     --path zenvitra-source-dump.txt
   ```
4. Re-add the remote and force-push **only after reviewing locally**:
   ```bash
   git remote add origin https://github.com/yuveerji/zenvitra-beta.git
   git push origin --force --all
   git push origin --force --tags
   ```
5. Ask GitHub Support if cached views/forks must be purged, or recreate the repository if strictly confidential.

---

## Note on Actions Taken During This Audit
- **No repository secrets were printed or copied.**
- **No Git history was rewritten and nothing was pushed to GitHub.**
- **No existing application source files were modified.**
