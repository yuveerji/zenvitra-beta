# Cloudflare Named Tunnel & Custom Domain Setup (`zenvitra.xyz`)

> **Domain:** `zenvitra.xyz` (Optional: `www.zenvitra.xyz`)  
> **Registrar:** GoDaddy  
> **DNS & Tunnel Provider:** Cloudflare  
> **Origin Service:** `http://localhost:3000` (running in Google Colab)

> [!WARNING]
> **DO NOT change GoDaddy nameservers or DNS records automatically.**  
> Review every existing DNS record first — especially **MX, TXT, SPF, DKIM, DMARC** records used for email delivery. Get explicit approval before switching nameservers.

> [!IMPORTANT]
> A **Named Tunnel** gives you a permanent hostname (`zenvitra.xyz`), **not** 24/7 uptime. When your Google Colab runtime disconnects or sleeps, `zenvitra.xyz` will return a Cloudflare **Error 502 / 1033** until you restart the Colab notebook and `cloudflared` tunnel.

---

## 1. Prerequisites

- A Cloudflare account ([dash.cloudflare.com](https://dash.cloudflare.com)).
- Access to the GoDaddy account managing `zenvitra.xyz`.
- A working local Next.js server verified via Quick Tunnel in [`ZENVITRA_HOSTING.ipynb`](./ZENVITRA_HOSTING.ipynb).

---

## 2. Step 1 — Audit Existing GoDaddy DNS Records (BEFORE Changing Anything)

1. Log in to **GoDaddy → My Products → Domains → `zenvitra.xyz` → DNS**.
2. Export or screenshot **every single existing record**, specifically checking:
   - `A` / `AAAA` records (`@`, subdomains)
   - `CNAME` records (`www`, verification records, SaaS tools)
   - `MX` records (critical for Google Workspace / Zoho / Microsoft 365 / custom email)
   - `TXT` records (`SPF`, `DKIM`, `DMARC`, domain verification for Resend/Google/Cashfree)
   - `NS` records
3. Save a backup copy offline before making any changes.

---

## 3. Step 2 — Add `zenvitra.xyz` to Cloudflare

1. Log in to **Cloudflare Dashboard → Add a Site**.
2. Enter `zenvitra.xyz` and select the **Free** plan.
3. Cloudflare will scan existing DNS records. **Compare line-by-line against your GoDaddy export.**
   - Re-add any missing `MX`, `TXT` (`v=spf1`, `_dmarc`, `*._domainkey`), or verification records.
   - Leave email `CNAME` / `MX` records as **DNS only (grey cloud)**, never proxied.
4. Cloudflare will display two assigned nameservers, for example:
   ```text
   <name1>.ns.cloudflare.com
   <name2>.ns.cloudflare.com
   ```

---

## 4. Step 3 — Change Plan & Approval Gate (GoDaddy Nameservers)

Before modifying GoDaddy nameservers, confirm:
- [ ] All existing `MX`, `TXT` (SPF/DKIM/DMARC), and verification records are replicated in Cloudflare.
- [ ] You understand propagation takes from a few minutes up to 24–48 hours.
- [ ] You have explicit owner approval to switch nameservers.

Once approved:
1. In GoDaddy → `zenvitra.xyz` → **DNS → Nameservers → Change Nameservers**.
2. Choose **I'll use my own nameservers**.
3. Enter the two Cloudflare nameservers and save.
4. Return to Cloudflare and click **Check nameservers now**. Wait until status reads **Active**.

---

## 5. Step 4 — Create a Named Cloudflare Tunnel

### Option A: Zero Trust Dashboard (Recommended for Colab — Uses Single Token)

1. Go to **Cloudflare One / Zero Trust → Networks → Tunnels → Create a tunnel**.
2. Choose **Cloudflared**.
3. Name it `zenvitra-colab`.
4. Copy the generated tunnel **token** (from the install command shown on screen).
   - **Never** paste this token into GitHub, markdown files, or printed notebook outputs.
5. Store it in **Google Colab Secrets** under the name:
   ```text
   CLOUDFLARE_TUNNEL_TOKEN
   ```
6. Under **Public Hostnames → Add a public hostname**:
   - **Root domain:**
     - Subdomain: *(leave empty)*
     - Domain: `zenvitra.xyz`
     - Service Type: `HTTP`
     - URL: `localhost:3000`
   - **Optional `www` subdomain:**
     - Subdomain: `www`
     - Domain: `zenvitra.xyz`
     - Service Type: `HTTP`
     - URL: `localhost:3000`
7. Cloudflare automatically creates proxied `CNAME` DNS records pointing `zenvitra.xyz` (and `www.zenvitra.xyz`) to `<tunnel-id>.cfargotunnel.com`.

### Option B: CLI Workflow (Requires Interactive Browser Login)

```bash
cloudflared tunnel login
cloudflared tunnel create zenvitra-colab
cloudflared tunnel route dns zenvitra-colab zenvitra.xyz
cloudflared tunnel route dns zenvitra-colab www.zenvitra.xyz
```

Create `~/.cloudflared/config.yml`:
```yaml
tunnel: <TUNNEL_UUID>
credentials-file: /root/.cloudflared/<TUNNEL_UUID>.json

ingress:
  - hostname: zenvitra.xyz
    service: http://localhost:3000
  - hostname: www.zenvitra.xyz
    service: http://localhost:3000
  - service: http_status:404
```

---

## 6. Step 5 — Run the Named Tunnel Inside Google Colab

Replace the Quick Tunnel command in Cell 11 with:

```python
import os, subprocess
from google.colab import userdata

token = userdata.get('CLOUDFLARE_TUNNEL_TOKEN')
if not token:
    raise RuntimeError("Missing Colab Secret: CLOUDFLARE_TUNNEL_TOKEN")

# Pass token securely via environment variable so it is not exposed in process args or logs
env = os.environ.copy()
env["TUNNEL_TOKEN"] = token

log_file = open("/content/logs/cloudflared-named.log", "w")
subprocess.Popen(
    ["cloudflared", "tunnel", "--no-autoupdate", "run"],
    env=env,
    stdout=log_file,
    stderr=subprocess.STDOUT,
)
print("Named tunnel started. Check /content/logs/cloudflared-named.log for connection status.")
```

> **Note:** Update `NEXT_PUBLIC_SITE_URL` and `NEXTAUTH_URL` in Colab Secrets to `https://zenvitra.xyz`, keep `AUTH_TRUST_HOST=true`, and rebuild/restart Next.js if `NEXT_PUBLIC_*` changed.

---

## 7. Step 6 — SSL/TLS & HTTPS Settings

In **Cloudflare Dashboard → SSL/TLS**:
- Mode: **Full** (or **Full (strict)** — Cloudflare Tunnel terminates TLS over an encrypted outbound QUIC/HTTP2 connection to Cloudflare's edge).
- Enable **Always Use HTTPS**.
- Verify HTTP/2 and Brotli are enabled (default on Cloudflare).

---

## 8. Step 7 — Verification

```bash
curl -I https://zenvitra.xyz
curl -I https://www.zenvitra.xyz
curl -I https://zenvitra.xyz/assets/logo-new.png
```

Expected:
- `HTTP/2 200` on `https://zenvitra.xyz`
- `HTTP/2 200` on static assets
- Valid TLS certificate issued by Cloudflare
- Confirm `https://zenvitra.xyz/api/auth/session` returns `401` when unauthenticated (not `502`/`500`)

---

## 9. External Webhook Note (Cashfree & Resend)

While testing on a **Quick Tunnel** (`*.trycloudflare.com`), update your **Cashfree Sandbox** webhook temporarily if you need to test webhook callbacks — never point live/production Cashfree webhooks at a temporary Colab tunnel. Only switch to production Cashfree credentials after moving to persistent production hosting.
