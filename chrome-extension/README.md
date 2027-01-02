# AveraField B2B Compliance & DNS X-Ray (Manifest V3)

Zero-AI, read-only Chrome & Microsoft Edge extension by **AveraField (Founded by An Thai)** that audits any website's public email authentication and TLS posture directly against the **AveraField #02 Cloudflare Edge API** (`https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/v1/audit`).

## What It Checks
- **RFC 7208 SPF 10-Lookup Limit** (including multiple SPF, deprecated `ptr`, and include cycles)
- **DKIM Selector Probing** (up to 12 common selectors when using a Pro `X-License-Key`)
- **DMARC Policy & Reporting** (`p=reject` / `quarantine` / `none`, `pct`, `rua=`)
- **MTA-STS & TLS-RPT** (`_mta-sts` TXT, policy mode, `max_age`, `_smtp._tls`)
- **BIMI / VMC, CAA & MX Routing**
- **Bulk-Sender 2025 Status**, Grade (`A`–`F`), Score (`/100`), and remediation checklist

## Permissions (Minimal & Privacy-First)
- `activeTab` — reads the active tab's hostname only when you open the popup.
- `storage` — stores your optional Pro `X-License-Key` locally in `chrome.storage.local`.
- `host_permissions`: `https://*.autofactory-radar.workers.dev/*`
- Zero external CDN scripts, zero analytics trackers, zero emails sent, zero PII collected.

## Sideload Instructions (Chrome / Brave / Edge)
1. Download and unzip `autofactory-b2b-xray-mv3.zip` (make sure `manifest.json` is directly inside the extracted folder).
2. Open `chrome://extensions` (or `edge://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
5. Pin **AveraField B2B Compliance & DNS X-Ray** to your toolbar and click it on any website.

## Microsoft Edge Add-ons Submission (`0đ` Developer Account)
Microsoft Edge Partner Center developer registration is free (`$0`):
1. Register at `https://partner.microsoft.com/en-us/dashboard/microsoftedge/overview`.
2. Click **Create new extension** and upload `autofactory-b2b-xray-mv3.zip`.
3. Confirm single-purpose description: *"Read-only public DNS and email authentication (SPF, DKIM, DMARC, MTA-STS, BIMI) audit for the active tab domain."*
4. Privacy declaration: No personal data, browsing history, or authentication credentials are collected or transmitted. Only the domain hostname is sent over HTTPS to `*.autofactory-radar.workers.dev`.

## Links
- Live `/changes` Feed: https://af-email-deliverability.pages.dev/changes
- Apify Storefront: https://apify.com/tnha2902
- Docs & Pricing (`$9` 7-Day Pass / `$19/mo` All-Access): https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing

## Disclaimer
Automated public DNS & TLS technical posture screening only; not a legal or regulatory compliance certification.
