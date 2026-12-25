#!/usr/bin/env python3
"""
ZENVITRA — Safe GitHub -> Google Colab Pull & Rebuild Updater
=============================================================
Checks origin/<branch> for new commits, pulls safely with --ff-only,
re-runs `npm ci` only when package*.json changes, runs non-destructive
`npx prisma generate`, and rebuilds Next.js (`npm run build`).

Safety guarantees:
- Never overwrites local uncommitted changes.
- Never prints or modifies `.env.local` or secrets.
- Never runs destructive database commands (no reset, drop, migrate reset, or delete).
- Never kills running processes automatically (prints manual restart steps for port 3000).
- Does NOT disconnect or touch the running Cloudflare Named Tunnel.
"""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
import time
from pathlib import Path

REPO_DIR = Path(os.environ.get("ZENVITRA_REPO_DIR", "/content/zenvitra"))
BRANCH = os.environ.get("ZENVITRA_BRANCH", "main")
LOG_PATH = Path("/content/logs/build.log")
PID_FILE = Path("/content/logs/next.pid")


def run(cmd: list[str], cwd: Path = REPO_DIR, check: bool = True, capture: bool = False):
    return subprocess.run(
        cmd,
        cwd=str(cwd),
        text=True,
        check=check,
        capture_output=capture,
    )


def check_and_update_once() -> bool:
    """Return True if an update was pulled and rebuilt, False if already up to date."""
    if not (REPO_DIR / ".git").is_dir():
        raise RuntimeError(f"Not a Git repository: {REPO_DIR}")

    status = run(["git", "status", "--porcelain"], capture=True).stdout.strip()
    if status:
        print("SKIP: Uncommitted local changes detected in repo. Clean up before pulling:")
        print(status)
        return False

    old_head = run(["git", "rev-parse", "HEAD"], capture=True).stdout.strip()
    run(["git", "fetch", "origin", BRANCH])
    remote_head = run(["git", "rev-parse", f"origin/{BRANCH}"], capture=True).stdout.strip()

    if old_head == remote_head:
        print(f"UP TO DATE: {old_head[:7]} (origin/{BRANCH})")
        return False

    changed_files = run(
        ["git", "diff", "--name-only", old_head, remote_head],
        capture=True,
    ).stdout.splitlines()
    print(f"UPDATE FOUND: {old_head[:7]} -> {remote_head[:7]} ({len(changed_files)} file(s) changed)")

    # Fast-forward only (safe; refuses rewritten history automatically)
    ff = run(["git", "pull", "--ff-only", "origin", BRANCH], check=False, capture=True)
    if ff.returncode != 0:
        print("ERROR: Could not fast-forward pull. If GitHub history was rewritten, use a fresh Colab runtime.")
        print((ff.stderr or ff.stdout).strip())
        return False

    # Reinstall dependencies only when lockfile or manifest changed
    deps_changed = any(f in ("package.json", "package-lock.json") for f in changed_files)
    if deps_changed:
        print("Dependencies changed — running npm ci...")
        ci = run(["npm", "ci", "--no-audit", "--no-fund"], check=False)
        if ci.returncode != 0:
            raise RuntimeError(f"npm ci failed with exit code {ci.returncode}")

    # Safe non-destructive Prisma client regeneration
    if any(f.startswith("prisma/schema.prisma") for f in changed_files) or deps_changed:
        print("Prisma schema or deps changed — running npx prisma generate...")
        run(["npx", "prisma", "generate"])

    # Verify .env.local exists before building
    if not (REPO_DIR / ".env.local").exists():
        raise RuntimeError("Missing .env.local. Run CELL 05 first before rebuilding.")

    LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    env = os.environ.copy()
    env.setdefault("NODE_OPTIONS", "--max-old-space-size=4096")
    env.setdefault("NEXT_TELEMETRY_DISABLED", "1")

    print(f"Rebuilding Next.js (logging to {LOG_PATH})...")
    with open(LOG_PATH, "w", encoding="utf-8") as logf:
        build = subprocess.run(
            ["npm", "run", "build"],
            cwd=str(REPO_DIR),
            env=env,
            stdout=logf,
            stderr=subprocess.STDOUT,
        )

    if build.returncode != 0:
        tail = "".join(LOG_PATH.read_text(encoding="utf-8", errors="ignore").splitlines(True)[-35:])
        print(tail)
        raise RuntimeError(f"BUILD FAILED (exit {build.returncode}). See {LOG_PATH}")

    build_id = (REPO_DIR / ".next" / "BUILD_ID").read_text(encoding="utf-8").strip()
    print(f"BUILD READY: commit={remote_head[:7]} | BUILD_ID={build_id}")
    print("\n=== FINAL STEP: RESTART NEXT.JS TO SERVE THE NEW BUILD ===")
    if PID_FILE.exists():
        pid_txt = PID_FILE.read_text(encoding="utf-8").strip()
        print(f"1. Stop the old Next.js server manually:  kill {pid_txt}")
    else:
        print("1. Stop the old Next.js server manually (find PID with: lsof -nP -iTCP:3000 -sTCP:LISTEN)")
    print("2. Re-run CELL 09 (Start Production Server) — your Cloudflare Named Tunnel stays connected!")
    return True


def main():
    parser = argparse.ArgumentParser(description="Safe GitHub -> Colab updater for ZENVITRA")
    parser.add_argument("--watch", action="store_true", help="Continuously check origin for new commits")
    parser.add_argument("--interval", type=int, default=60, help="Polling interval in seconds for --watch (default: 60)")
    args = parser.parse_args()

    if not args.watch:
        check_and_update_once()
        return

    print(f"Watching origin/{BRANCH} every {args.interval}s (Ctrl+C to stop)...")
    try:
        while True:
            try:
                check_and_update_once()
            except Exception as exc:
                print(f"[ERROR] {exc}", file=sys.stderr)
            time.sleep(max(15, args.interval))
    except KeyboardInterrupt:
        print("\nStopped watcher.")


if __name__ == "__main__":
    main()
