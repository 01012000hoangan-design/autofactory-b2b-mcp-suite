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

## Importable n8n Workflow Templates

Located under [`n8n-templates/`](./n8n-templates/):
1. `01_daily_domain_dmarc_spf_alert.n8n.json` — Daily DMARC/SPF 10-lookup check.
2. `02_eu_eaa_wcag_agency_lead_enricher.n8n.json` — Scheduled EU EAA / WCAG 2.2 DOM audit.
3. `03_eu_gpsr_sku_recall_watchdog.n8n.json` — Automated EU GPSR / CPSC / openFDA SKU screening.

## Legal & Data Notice
All data originates strictly from official public government, DNS, RFC 6962 CT-log, or open marketplace APIs. Zero personal PII is collected; outputs are automated technical screening signals only.
