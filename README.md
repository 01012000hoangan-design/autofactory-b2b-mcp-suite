# AutoFactory B2B MCP & Automation Suite (Public Connector)

> Zero-AI, deterministic, publicly sourced B2B compliance, cybersecurity, procurement, and financial data **MCP servers**, **Apify Store Actors**, and **n8n workflow templates** — published by [`tnha2902`](https://apify.com/tnha2902).

This repository contains **only** the lightweight public MCP bridge (`src/index.mjs`), directory metadata (`glama.json`, `smithery.yaml`), and importable `n8n` workflow templates. All data processing runs server-side on Cloudflare Workers and Apify Store.

## Live Cloudflare Edge MCP Endpoints (24/7)

| ID | Service | Health URL | MCP Endpoint |
| :--- | :--- | :--- | :--- |
| `#02` | Email Deliverability, SPF 10-Lookup, DKIM, DMARC, MTA-STS & BIMI | `https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/health` | `.../mcp` |
| `#06` | Vietnam Financial, Macro & Resolution 202/2025/QH15 (63→34) | `https://vn-english-api-mcp.autofactory-radar.workers.dev/health` | `.../mcp` |
| `#08` | CISA KEV + FIRST EPSS + OSV.dev Risk & License | `https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/health` | `.../mcp` |
| `#09` | World Bank Tenders & USASpending Recompete Radar | `https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/health` | `.../mcp` |
| `#10` | EU GPSR, US CPSC & openFDA Product Recall Screener | `https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/health` | `.../mcp` |

## Apify Store Actors (`tnha2902`)

| Factory | Actor | Store URL |
| :--- | :--- | :--- |
| `#02` | Bulk Email Auth, SPF 10-Lookup, DMARC, MTA-STS & BIMI MCP | https://apify.com/tnha2902/bulk-email-deliverability-mta-bimi-mcp |
| `#03` | EU Accessibility Act (EAA) & BFSG WCAG 2.2 Bulk Auditor | https://apify.com/tnha2902/eu-eaa-wcag-bulk-auditor |
| `#10` | EU GPSR, US CPSC & openFDA Product Recall SKU Screener | https://apify.com/tnha2902/global-product-recall-gpsr-mcp |
| `#08` | CISA KEV, FIRST EPSS & OSV.dev Manifest Risk Auditor MCP | https://apify.com/tnha2902/cisa-kev-epss-osv-risk-mcp |
| `#01a` | SEC Form D Startup Funding Tracker | https://apify.com/tnha2902/sec-form-d-funding-tracker |
| `#01b` | EU TED Public Procurement Monitor | https://apify.com/tnha2902/eu-ted-tenders-monitor |
| `#01c` | B2B Domain AI Readiness, llms.txt & GEO Security Auditor | https://apify.com/tnha2902/b2b-domain-ai-security-auditor |
| `#04` | 24h Newly Launched B2B Website Leads (CT Logs) | https://apify.com/tnha2902/b2b-fresh-ssl-tech-intent-feed |
| `#05` | WordPress & VS Code Plugin M&A Acquisition Radar | https://apify.com/tnha2902/plugin-extension-ma-velocity-radar |
| `#06` | Vietnam Financial, Macro & Admin MCP | https://apify.com/tnha2902/vietnam-english-financial-macro-admin-mcp |
| `#07` | B2B SaaS Pricing Change & Stealth Hike Diff Monitor | https://apify.com/tnha2902/b2b-saas-pricing-diff-monitor |
| `#09` | World Bank Tenders & USASpending Recompete Radar | https://apify.com/tnha2902/worldbank-usaspending-recompete-radar |
| `#11` | B2B Agency 360° Compliance & Pitch Bundle (DNS + EAA + GEO) | https://apify.com/tnha2902/b2b-agency-360-compliance-pitch-bundle |
| `#12` | Global Gov Procurement & Recompete Bundle (TED + WB + USA) | https://apify.com/tnha2902/global-government-procurement-recompete-bundle |
| `#13` | US Funded Startup Tech & Security Lead Bundle (SEC + DNS) | https://apify.com/tnha2902/us-funded-startup-tech-security-lead-bundle |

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

## Importable n8n Workflow Templates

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
