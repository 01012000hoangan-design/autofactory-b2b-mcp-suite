# Community Launch Posts (Zero-Cost, Factual Submission Templates)

Ready-to-paste, non-spammy, zero-hype submission drafts for four free developer discovery channels. Every URL and count below matches live verified assets as of `2026-12-28`.

---

## 1. `community.n8n.io` — Built with n8n Showcase

**Category:** `Built with n8n` (or `Share your workflow`)  
**Title:** `12 free MIT-licensed n8n workflow templates for deterministic B2B compliance, security, and procurement checks`

**Body:**

```markdown
I put together a small MIT-licensed repository containing 12 importable n8n JSON workflow templates built around deterministic, zero-AI public API checks (no personal PII scraped; all outputs are technical screening signals only).

Templates included:
1. `01_daily_domain_dmarc_spf_alert.n8n.json` — Daily DMARC & SPF 10-lookup audit (`#02`)
2. `02_eu_eaa_wcag_agency_lead_enricher.n8n.json` — EU EAA / BFSG WCAG 2.2 multi-page audit (`#03`)
3. `03_eu_gpsr_sku_recall_watchdog.n8n.json` — EU GPSR, US CPSC & openFDA SKU recall watchdog (`#10`)
4. `04_newly_launched_b2b_domains_daily_feed.n8n.json` — Newly launched B2B domains from Certificate Transparency logs (`#04`)
5. `05_abandoned_plugin_ma_radar_weekly.n8n.json` — Weekly stale WordPress / VS Code plugin M&A scan (`#05`)
6. `06_vietnam_fx_gold_vn100_morning_brief.n8n.json` — Daily Vietnam FX, gold, fuel & VN100 brief (`#06`)
7. `07_competitor_saas_pricing_change_alert.n8n.json` — Daily SaaS pricing diff check (`#07`)
8. `08_cisa_kev_osv_manifest_security_gate.n8n.json` — Daily CISA KEV + FIRST EPSS + OSV.dev security gate (`#08`)
9. `09_worldbank_usaspending_recompete_alert.n8n.json` — Daily World Bank & USASpending recompete radar (`#09`)
10. `10_sec_form_d_funded_startup_tech_enricher.n8n.json` — US SEC Form D funded startup + DNS/tech enrichment (`#13`)
11. `11_b2b_agency_360_compliance_pitch_generator.n8n.json` — Weekly Email DNS + EAA + AI/GEO 3-in-1 compliance bundle (`#11`)
12. `12_global_eu_wb_usa_procurement_radar.n8n.json` — Unified EU TED + World Bank + USASpending procurement radar (`#12`)

How to use:
- Download any JSON from `n8n-templates/` and import it into n8n.
- Templates calling Apify Actors require replacing `<YOUR_APIFY_TOKEN>` with your own token (5 Actors are currently live publicly on Apify Store: `#02`, `#03`, `#10`, `#08`, `#01a`; additional catalog Actors are staged).
- For quick testing without an Apify token, the 5 underlying Cloudflare Edge REST/OpenAPI 3.1.0 endpoints also have interactive `/docs` playgrounds listed on the docs hub.

Links:
- Templates folder: https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite/tree/main/n8n-templates
- Docs hub: https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- Release v1.0.0: https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite/releases/tag/v1.0.0

Disclaimer: Automated technical screening and public registry aggregation only — not legal, compliance, product safety, security certification, or financial advice. Always verify critical records on the official source portal.
```

---

## 2. `glama.ai/mcp/servers` — Repository Submission

**Submit URL:** `https://glama.ai/mcp/servers`  
**GitHub Repository:** `https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite`  
**Metadata files already in repo:** `glama.json`, `server.json`, `smithery.yaml`, `package.json`, `src/index.mjs`

**Short description:**

```text
MIT-licensed stdio-to-HTTP MCP bridge and directory metadata connecting Claude Desktop, Cursor, and Windsurf to 5 zero-AI Cloudflare Edge MCP servers: Email Deliverability/DNS (#02), Vietnam Financial/Macro & 2025 Admin (#06), DevSecOps CISA KEV/EPSS/OSV (#08), World Bank & USASpending Tenders (#09), and EU GPSR/CPSC/openFDA Recalls (#10).
```

**Notes for review:**

```text
- Transport: stdio bridge (`node src/index.mjs`) forwarding via `MCP_TARGET_URL` to 5 live `streamable-http` endpoints listed in `server.json`.
- Dependencies: Node.js 18+ (zero external npm runtime dependencies).
- OpenAPI 3.1.0 specs and interactive `/docs` playgrounds are available for all 5 endpoints.
- Docs hub: https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- Sources: Official public DNS/DoH, CISA KEV, FIRST EPSS, OSV.dev, World Bank, USASpending.gov, EU Safety Gate, US CPSC, openFDA, and public VN market/admin references. Zero personal PII; automated technical screening only.
```

---

## 3. `pulsemcp.com/submit` — Server & Catalog Submission

**Submit URL:** `https://pulsemcp.com/submit`  
**AI Catalog / Discovery URL:** `https://af-b2b-funding-tenders-geo.pages.dev/.well-known/ai-catalog.json`  
**Repository URL:** `https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite`  
**Documentation URL:** `https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/`

**Name:** `AutoFactory B2B MCP Suite`

**Summary:**

```text
5 live Cloudflare Edge streamable-http MCP servers (plus a zero-dependency Node.js stdio bridge) backed by deterministic, zero-AI public registries:
- #02 Email Deliverability DNS (SPF 10-lookup, DKIM, DMARC, MTA-STS, TLS-RPT, CAA, BIMI): https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/mcp
- #06 Vietnam Financial, Macro & Resolution 202/2025/QH15 (63→34 provinces): https://vn-english-api-mcp.autofactory-radar.workers.dev/mcp
- #08 DevSecOps CISA KEV + FIRST EPSS + OSV.dev & SPDX License Risk: https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/mcp
- #09 World Bank Tenders & USASpending Recompete Radar: https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/mcp
- #10 EU GPSR, US CPSC & openFDA Product Recall Screener: https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/mcp

Machine-readable catalog: https://af-b2b-funding-tenders-geo.pages.dev/.well-known/ai-catalog.json
MCP registry descriptor: https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite/blob/main/server.json

Zero personal PII; automated technical screening signals only.
```

---

## 4. `awesome-mcp-servers` — GitHub Pull Request Template

> Before opening the PR, check the target repository's `CONTRIBUTING.md` for exact section placement, alphabetical order, and emoji tag conventions.

**PR Title:** `Add autofactory-b2b-mcp-suite`

**Single-line entry to add (strict awesome-list 1-line convention):**

```markdown
- [01012000hoangan-design/autofactory-b2b-mcp-suite](https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite) - Zero-AI stdio/HTTP MCP bridge for 5 public B2B compliance endpoints (SPF/DKIM/DMARC/BIMI, CISA KEV/EPSS/OSV, World Bank/USASpending tenders, EU GPSR/CPSC/openFDA recalls, and Vietnam financial/macro/admin data).
```

*(Adjust emoji/category markers only if required by that repo's `CONTRIBUTING.md`.)*

**PR Body:**

```markdown
Adds `autofactory-b2b-mcp-suite` in alphabetical order under the appropriate category.

- **Repository:** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite
- **Docs & Discovery Hub:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **MCP Registry Descriptor:** `server.json` (5 `streamable-http` remote endpoints + zero-dependency Node.js 18+ `src/index.mjs` stdio bridge)
- **License:** MIT
- **Data Scope:** Public official DNS/government/open registry APIs only; zero-AI runtime; zero personal PII; technical screening only.
```
