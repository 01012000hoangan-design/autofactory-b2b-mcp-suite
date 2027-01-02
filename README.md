# AveraField B2B MCP & Automation Suite (Public Connector)

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/01012000hoangan-design/autofactory-b2b-mcp-suite) [![AveraField B2B MCP Suite on Glama](https://glama.ai/mcp/connectors/io.github.01012000hoangan-design/autofactory-b2b-mcp-suite/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.01012000hoangan-design/autofactory-b2b-mcp-suite)

> Zero-AI, deterministic, publicly sourced B2B compliance, cybersecurity, procurement, and financial data **MCP servers**, **15 Apify Store Actors** (`12` Core + `3` High-Ticket Bundles), **10 live interactive web portals**, **12 n8n workflow templates**, **Google Sheets custom functions**, **GitHub Actions CI/CD gate**, and **Python/Node.js quickstarts** — published by [`tnha2902`](https://apify.com/tnha2902).

This repository contains **only** the lightweight public MCP bridge (`src/index.mjs`), directory metadata (`glama.json`, `smithery.yaml`, `server.json`), importable automation kits, and OpenAPI 3.1.0 specs. All data processing runs server-side on Cloudflare Workers and Apify Store.

**Canonical Repo:** `https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite`  
**Docs & Discovery Hub:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/  
**Quick Clone:** `git clone https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite.git`

## Live Spearhead Preview Cards (Click Any Card for the Free 3-Second Web Scanner)

| `#01` AveraField · Capital (SEC Form D) | `#02` AveraField · MailAuth (SPF/DMARC/TLS) | `#04` AveraField · LaunchRadar (Fresh SSL B2B) |
| :---: | :---: | :---: |
| [![AveraField Capital — Free 3s Domain Check](https://af-b2b-funding-tenders-geo.pages.dev/social-card.png)](https://af-b2b-funding-tenders-geo.pages.dev/) | [![AveraField MailAuth — Free 3s DNS Check](https://af-email-deliverability.pages.dev/social-card.png)](https://af-email-deliverability.pages.dev/) | [![AveraField LaunchRadar — Free 3s Tech Check](https://af-b2b-newsite-feed.pages.dev/social-card.png)](https://af-b2b-newsite-feed.pages.dev/) |
| [Open 3s Scanner & 5-Row Sheet →](https://af-b2b-funding-tenders-geo.pages.dev/) | [Open 3s DNS Check & 5-Row Sheet →](https://af-email-deliverability.pages.dev/) | [Open 3s Tech Check & 5-Row Sheet →](https://af-b2b-newsite-feed.pages.dev/) |

## 📥 No-Code Self-Serve B2B Excel / CSV Downloads (10 Live Portals — Free Sample, $9 Pass & $19/mo Pro)

No Apify account, CLI, or coding required — open any portal below to download a **free 5-row Excel-ready `.CSV` sample** (UTF-8 BOM) or filter and export the **full nightly Excel/CSV dataset (`4,505+` total rows across 10 packs)** directly in your browser or Google Sheets (`=AUTOFACTORY_PRO_CSV("01")`).

```excel
=IMPORTDATA("https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=01&mode=free")
```

> **Unlock All 10 Nightly Full Excel/CSV Packs + Bulk API & MCP Limits:**  
> **[⚡ Try $9 One-Time Starter Pass (7 Days, 50 Uses, No Auto-Renew) →](https://buy.polar.sh/polar_cl_rQImyPeaS9CceFjGwR7A2sxceInkj5x5bl31o0mfstM)** · **[💳 Subscribe $19/mo Pro All-Access (Unlimited) →](https://buy.polar.sh/polar_cl_nyWuV41GgVujCiKq6FncxJXaJaLvDRM8f29p51y6Lli)** · [Full Pricing Table](./PRICING.md)  
> *(One `AF7D-...` or `AFPRO-...` key unlocks all 10 web CSV workbenches, Google Sheets `=AUTOFACTORY_PRO_CSV(...)`, up to 200-domain MSP bulk DNS scanning on `#02`, and Pro limits across all 5 Edge APIs & MCP servers.)*

| ID | Dataset / Workbench | Rows | Live Web Workbench (Filter & Export) | 1-Click Free 5-Row `.CSV` | Niche CLI / Action Repo |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `#01` | SEC Form D Operating Startups (Funds Excluded), EU TED & AI/GEO | 151 | [Open Workbench →](https://af-b2b-funding-tenders-geo.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=01&mode=free) | [`sec-form-d-startup-leads-feed`](https://github.com/01012000hoangan-design/sec-form-d-startup-leads-feed) |
| `#02` | Email Deliverability (SPF 10-Lookup, DMARC, MTA-STS, BIMI) + **200-Domain MSP Bulk Scanner** | 220 | [Open Workbench →](https://af-email-deliverability.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=02&mode=free) | [`spf-dmarc-bimi-bulk-auditor`](https://github.com/01012000hoangan-design/spf-dmarc-bimi-bulk-auditor) |
| `#03` | EU EAA & WCAG 2.2 AA DOM Accessibility Screening | 189 | [Open Workbench →](https://af-eu-eaa-wcag.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=03&mode=free) | [`eu-eaa-wcag-22-compliance-scanner`](https://github.com/01012000hoangan-design/eu-eaa-wcag-22-compliance-scanner) |
| `#04` | Newly-Launched SSL B2B Domains, CMS & Tech Stack (0% PII) | 1,000 | [Open Workbench →](https://af-b2b-newsite-feed.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=04&mode=free) | [`fresh-ssl-b2b-tech-leads`](https://github.com/01012000hoangan-design/fresh-ssl-b2b-tech-leads) |
| `#05` | High-Install Abandoned WordPress / VS Code / OpenVSX M&A Radar | 1,000 | [Open Workbench →](https://af-plugin-ma-radar.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=05&mode=free) | [`abandoned-plugin-ma-radar`](https://github.com/01012000hoangan-design/abandoned-plugin-ma-radar) |
| `#06` | Vietnam Listed Equities English Valuation & Foreign Room (Top 250) | 1,000 | [Open Workbench →](https://af-vn-english-finance.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=06&mode=free) | [`vietnam-stock-english-api-mcp`](https://github.com/01012000hoangan-design/vietnam-stock-english-api-mcp) |
| `#07` | B2B SaaS Pricing Snapshots, Value Metrics & Diff Monitor | 134 | [Open Workbench →](https://af-saas-pricing-diff.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=07&mode=free) | [`b2b-saas-pricing-page-tracker`](https://github.com/01012000hoangan-design/b2b-saas-pricing-page-tracker) |
| `#08` | DevSecOps CISA KEV + FIRST.org EPSS Vulnerability Priority | 286 | [Open Workbench →](https://af-devsecops-kev-osv.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=08&mode=free) | [`cisa-kev-epss-vulnerability-gate`](https://github.com/01012000hoangan-design/cisa-kev-epss-vulnerability-gate) |
| `#09` | Expiring US Federal Recompetes (USASpending) & World Bank Tenders | 229 | [Open Workbench →](https://af-global-tenders.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=09&mode=free) | [`us-federal-contract-recompetes-feed`](https://github.com/01012000hoangan-design/us-federal-contract-recompetes-feed) |
| `#10` | Global Critical & High Product Recalls (US CPSC, EU GPSR, openFDA) | 200 | [Open Workbench →](https://af-global-recalls-gpsr.pages.dev/) | [Download `.CSV`](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=10&mode=free) | [`global-product-recalls-gpsr-feed`](https://github.com/01012000hoangan-design/global-product-recalls-gpsr-feed) |

## Live Cloudflare Edge MCP & API Playgrounds (24/7)

| ID | Service | Health | Interactive `/docs` Playground | MCP Endpoint | OpenAPI 3.1.0 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `#02` | Email Deliverability, SPF 10-Lookup, DKIM, DMARC, MTA-STS & BIMI | [`/health`](https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/health) | [`/docs`](https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/docs) | `.../mcp` | [`/openapi.json`](https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/openapi.json) |
| `#06` | Vietnam Financial, Macro & Resolution 202/2025/QH15 (63→34) | [`/health`](https://vn-english-api-mcp.autofactory-radar.workers.dev/health) | [`/docs`](https://vn-english-api-mcp.autofactory-radar.workers.dev/docs) | `.../mcp` | [`/openapi.json`](https://vn-english-api-mcp.autofactory-radar.workers.dev/openapi.json) |
| `#08` | CISA KEV + FIRST EPSS + OSV.dev Risk & License | [`/health`](https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/health) | [`/docs`](https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/docs) | `.../mcp` | [`/openapi.json`](https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/openapi.json) |
| `#09` | World Bank Tenders & USASpending Recompete Radar | [`/health`](https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/health) | [`/docs`](https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/docs) | `.../mcp` | [`/openapi.json`](https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/openapi.json) |
| `#10` | EU GPSR, US CPSC & openFDA Product Recall Screener | [`/health`](https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/health) | [`/docs`](https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/docs) | `.../mcp` | [`/openapi.json`](https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/openapi.json) |

Compare plans, OpenAPI 3.1.0 specs, and live playgrounds on the [AveraField Pricing & Docs Hub](https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing).

## Live Embeddable Compliance & Risk SVG Badges (Free Public Residue)

Embed live, zero-AI, zero-PII status badges in READMEs, trust pages, wikis, or client pitch decks via each Worker's `/v1/badge.svg` endpoint (live across all 5 Workers):

| ID | Service | SVG Badge Endpoint | Copyable Markdown |
| :--- | :--- | :--- | :--- |
| `#02` | Email DNS (SPF/DKIM/DMARC) | `.../v1/badge.svg?domain=example.com` | `[![Email DNS Status](https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/v1/badge.svg?domain=example.com)](https://af-email-deliverability.pages.dev/)` |
| `#06` | Vietnam Equity & Admin 2025 | `.../v1/badge.svg?symbol=FPT` | `[![VN Equity FPT](https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/badge.svg?symbol=FPT)](https://af-vn-english-finance.pages.dev/)` |
| `#08` | DevSecOps CISA KEV / EPSS / OSV | `.../v1/badge.svg?cve=CVE-2024-3094` | `[![CVE Risk](https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/v1/badge.svg?cve=CVE-2024-3094)](https://af-devsecops-kev-osv.pages.dev/)` |
| `#09` | Global Tenders & Recompetes | `.../v1/badge.svg?sector=IT_Software` | `[![Global Tenders IT](https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/v1/badge.svg?sector=IT_Software)](https://af-global-tenders.pages.dev/)` |
| `#10` | EU GPSR / CPSC / openFDA Recalls | `.../v1/badge.svg?q=charger` | `[![Recall Screen charger](https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/v1/badge.svg?q=charger)](https://af-global-recalls-gpsr.pages.dev/)` |

## Value Stack & Pricing Comparison (`$100M Offers`)

| Option | Effort / Cost | Time to Value | Data & PII Posture |
| :--- | :--- | :--- | :--- |
| **DIY Scrapers** | `6+ hrs/wk` maintenance when layouts/schemas change | Days to build & normalize | Easy to collect PII accidentally |
| **Enterprise Suites** | `$1,500+/mo` annual contracts & seat locks | Sales calls + multi-week onboarding | Often mixes personal emails / opaque scoring |
| **AveraField Zero-AI** | **`$0` Free Preview** · **`$9` 7-Day Pass (`AF7D`, 50 uses)** · **`$19/mo` Pro Unlimited (`AFPRO`)** · `$3–$15/1k` Apify PPE | **< 2 minutes** (no signup for Edge APIs) | **100% Official Public Registries · 0% Personal PII · Deterministic OpenAPI 3.1** |

**4 Included Zero-Effort Integration Bonuses (Free):**
1. **Google Sheets Functions** — [`google-sheets/autofactory_b2b_sheets.gs`](./google-sheets/autofactory_b2b_sheets.gs) (**6 formulas**, incl. `AUTOFACTORY_PRO_CSV(siteKey, licenseKey)`).
2. **n8n Cloud / Self-Hosted JSON** — [`n8n-templates/`](./n8n-templates/) (12 importable workflows).
3. **GitHub Marketplace Action + CLI/SDK** — [`action.yml`](./action.yml), [`bin/autofactory-mcp.mjs`](./bin/autofactory-mcp.mjs), [`python-sdk/`](./python-sdk/).
4. **Chrome & Edge X-Ray Extension `v1.1.0`** — [Download MV3 `.zip`](https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite/releases/download/v1.1.0/autofactory-b2b-xray-mv3.zip). *(Latest Suite Release: [`v1.2.1`](https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite/releases/tag/v1.2.1))*

**Transparent Technical Guarantee:** `100% Official Public Registries` • `0% Personal PII` • `Test Live Free Before Paying` • `Deterministic OpenAPI 3.1`.

## 10 Cloudflare Pages Live Interactive Portals

| ID | Portal | URL |
| :--- | :--- | :--- |
| `#01` | B2B Funding, EU TED Tenders & GEO Auditor (+ Bundles) | https://af-b2b-funding-tenders-geo.pages.dev |
| `#02` | Email Deliverability & DMARC/SPF Monitor | https://af-email-deliverability.pages.dev |
| `#03` | EU Accessibility Act (EAA) & WCAG 2.2 Auditor | https://af-eu-eaa-wcag.pages.dev |
| `#04` | Newly Launched B2B Website Leads (CT Logs) | https://af-b2b-newsite-feed.pages.dev |
| `#05` | WordPress & VS Code Plugin M&A Radar | https://af-plugin-ma-radar.pages.dev |
| `#06` | Vietnam English Financial, Macro & Admin 2025 | https://af-vn-english-finance.pages.dev |
| `#07` | B2B SaaS Pricing Diff Monitor | https://af-saas-pricing-diff.pages.dev |
| `#08` | DevSecOps CISA KEV / EPSS / OSV Risk Radar | https://af-devsecops-kev-osv.pages.dev |
| `#09` | Global Tenders & USASpending Recompete Radar | https://af-global-tenders.pages.dev |
| `#10` | EU GPSR, US CPSC & openFDA Product Recalls | https://af-global-recalls-gpsr.pages.dev |

## 15 Apify Store Actors (`tnha2902` — 12 Core + 3 High-Ticket Bundles)

### 12 Core Actors
| Factory | Actor | Store URL |
| :--- | :--- | :--- |
| `#01a` | SEC Form D Startup Funding Tracker | https://apify.com/tnha2902/sec-form-d-funding-tracker |
| `#01b` | EU TED Public Procurement Monitor | https://apify.com/tnha2902/eu-ted-tenders-monitor |
| `#01c` | B2B Domain AI Readiness, llms.txt & GEO Security Auditor | https://apify.com/tnha2902/b2b-domain-ai-security-auditor |
| `#02` | Bulk Email Auth, SPF 10-Lookup, DMARC, MTA-STS & BIMI MCP | https://apify.com/tnha2902/bulk-email-deliverability-mta-bimi-mcp |
| `#03` | EU Accessibility Act (EAA) & BFSG WCAG 2.2 Bulk Auditor | https://apify.com/tnha2902/eu-eaa-wcag-bulk-auditor |
| `#04` | 24h Newly Launched B2B Website Leads (CT Logs) | https://apify.com/tnha2902/b2b-fresh-ssl-tech-intent-feed |
| `#05` | WordPress & VS Code Plugin M&A Acquisition Radar | https://apify.com/tnha2902/plugin-extension-ma-velocity-radar |
| `#06` | Vietnam Financial, Macro & Admin MCP | https://apify.com/tnha2902/vietnam-english-financial-macro-admin-mcp |
| `#07` | B2B SaaS Pricing Change & Stealth Hike Diff Monitor | https://apify.com/tnha2902/b2b-saas-pricing-diff-monitor |
| `#08` | CISA KEV, FIRST EPSS & OSV.dev Manifest Risk Auditor MCP | https://apify.com/tnha2902/cisa-kev-epss-osv-risk-mcp |
| `#09` | World Bank Tenders & USASpending Recompete Radar | https://apify.com/tnha2902/worldbank-usaspending-recompete-radar |
| `#10` | EU GPSR, US CPSC & openFDA Product Recall SKU Screener | https://apify.com/tnha2902/global-product-recall-gpsr-mcp |

### 3 High-Ticket Bundles
| Bundle | Actor | Store URL |
| :--- | :--- | :--- |
| `#11` | B2B Agency 360° Compliance & Pitch Bundle (DNS + EAA + GEO) | https://apify.com/tnha2902/b2b-agency-360-compliance-pitch-bundle |
| `#12` | Global Gov Procurement & Recompete Bundle (TED + WB + USA) | https://apify.com/tnha2902/global-government-procurement-recompete-bundle |
| `#13` | US Funded Startup Tech & Security Lead Bundle (SEC + DNS) | https://apify.com/tnha2902/us-funded-startup-tech-security-lead-bundle |

## Zero-Friction B2B Adoption Accelerators

| Kit | Path | Purpose |
| :--- | :--- | :--- |
| **Google Sheets Custom Functions** | [`google-sheets/autofactory_b2b_sheets.gs`](./google-sheets/autofactory_b2b_sheets.gs) ([docs](./google-sheets/README.md)) | 6 zero-dependency formulas: `AUTOFACTORY_EMAIL_DNS`, `AUTOFACTORY_RECALL_SCREEN`, `AUTOFACTORY_CVE_CHECK`, `AUTOFACTORY_VN_PROVINCE_2025`, `AUTOFACTORY_PRO_CSV`, and `AUTOFACTORY_APIFY_BATCH`. |
| **GitHub Actions CI/CD Security Gate** | [`github-actions/autofactory-kev-osv-gate.yml`](./github-actions/autofactory-kev-osv-gate.yml) ([docs](./github-actions/README.md)) | Scans `package.json`, `requirements.txt`, and `go.mod` on PRs via `#08` Edge API (or paid Apify Actor with `APIFY_TOKEN`), prints Markdown summary table, optional fail on `CRITICAL` / `GPL` copyleft. |
| **Python Quickstart (stdlib)** | [`examples/quickstart_python.py`](./examples/quickstart_python.py) | Zero-dependency `urllib.request` demo covering `#02, #08, #09, #10` (+ `#06` health check), `POST /mcp` (`tools/list`), and optional `APIFY_TOKEN` run. |
| **Node.js Quickstart (native fetch)** | [`examples/quickstart_node.mjs`](./examples/quickstart_node.mjs) | Zero-dependency Node 18+ `fetch` demo covering `#02, #08, #09, #10` (+ `#06` health check), `POST /mcp` (`tools/list`), and optional `APIFY_TOKEN` run. |
| **Docs & Pricing Hub** | [`docs/PRICING.md`](./docs/PRICING.md) | Complete comparison of `$0` Free Preview, `$9` 7-Day Starter Pass (`AF7D`, one-time, zero auto-renew), and `$19/mo` Unlimited All-Access (`AFPRO`). |

### Run SDK Quickstarts Locally
```bash
python examples/quickstart_python.py
node examples/quickstart_node.mjs
```

## Quickstart: Claude Desktop / Cursor / Windsurf (Stdio Bridge)

```json
{
  "mcpServers": {
    "autofactory-b2b-email-dns": {
      "command": "node",
      "args": ["src/index.mjs"],
      "env": {
        "MCP_TARGET_URL": "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/mcp"
      }
    }
  }
}
```

Swap `MCP_TARGET_URL` to any of the 5 Cloudflare Edge `/mcp` endpoints above (`#02`, `#06`, `#08`, `#09`, `#10`).

## OpenAPI 3.1.0 Specs (RapidAPI / Custom GPT / Postman / LangChain)

Exported under [`openapi-specs/`](./openapi-specs/) and served live on each Cloudflare Worker at `/openapi.json`:
1. `email-deliverability-dns-mcp.openapi.json` (`#02`)
2. `vn-english-api-mcp.openapi.json` (`#06`)
3. `devsecops-kev-osv-mcp.openapi.json` (`#08`)
4. `global-tenders-recompete-mcp.openapi.json` (`#09`)
5. `global-product-recall-gpsr-mcp.openapi.json` (`#10`)

## 12 Importable n8n Workflow Templates

Located under [`n8n-templates/`](./n8n-templates/) (replace `<YOUR_APIFY_TOKEN>` where needed):
1. `01_daily_domain_dmarc_spf_alert.n8n.json` — Daily DMARC/SPF 10-lookup check (`#02`).
2. `02_eu_eaa_wcag_agency_lead_enricher.n8n.json` — Scheduled EU EAA / WCAG 2.2 DOM audit (`#03`).
3. `03_eu_gpsr_sku_recall_watchdog.n8n.json` — Automated EU GPSR / CPSC / openFDA SKU screening (`#10`).
4. `04_newly_launched_b2b_domains_daily_feed.n8n.json` — Daily newly launched B2B websites from CT logs (`#04`).
5. `05_abandoned_plugin_ma_radar_weekly.n8n.json` — Weekly abandoned WordPress/VS Code plugin M&A scan (`#05`).
6. `06_vietnam_fx_gold_vn100_morning_brief.n8n.json` — Daily Vietnam macro & VN100 MCP brief (`#06`).
7. `07_competitor_saas_pricing_change_alert.n8n.json` — Daily SaaS pricing diff tracker (`#07`).
8. `08_cisa_kev_osv_manifest_security_gate.n8n.json` — Daily CISA KEV/EPSS/OSV.dev check (`#08`).
9. `09_worldbank_usaspending_recompete_alert.n8n.json` — Daily World Bank & USASpending recompete radar (`#09`).
10. `10_sec_form_d_funded_startup_tech_enricher.n8n.json` — Daily US SEC Form D funded startup + DNS/AI enrichment bundle (`#13`).
11. `11_b2b_agency_360_compliance_pitch_generator.n8n.json` — Weekly B2B Agency 360° compliance audit (Email DNS + EAA + AI/GEO) bundle (`#11`).
12. `12_global_eu_wb_usa_procurement_radar.n8n.json` — Daily EU TED + World Bank + USASpending unified procurement radar (`#12`).

## Official MCP Registry Descriptor
See [`server.json`](./server.json) for `streamable-http` remote endpoints.

## Legal & Data Notice
All data originates strictly from official public government, DNS, RFC 6962 CT-log, or open marketplace APIs. Zero personal PII is collected; outputs are automated technical screening signals only.
