# RapidAPI 5-API 1-Click OpenAPI Import Kit

Publish all **5 AutoFactory Cloudflare Edge MCP & REST APIs** to RapidAPI Hub using OpenAPI 3.1.0 URL import. Zero infrastructure cost (`0đ` hosting on Cloudflare Workers), zero AI runtime, and deterministic public sources.

---

## Standard Pricing Tiers (Apply to All 5 APIs)

| Tier | Monthly Price | Quota | Overage / Notes |
| :--- | ---: | :--- | :--- |
| **Basic** | `$0` | `50 req/mo` | Free evaluation tier (rate-limited; attract developers & AI agents). |
| **Pro** | `$19/mo` | `5,000 req/mo` | Small teams, agencies, CI/CD pipelines, and indie SaaS. |
| **Ultra** | `$49/mo` | `25,000 req/mo` | Mid-market automation (`n8n`, Google Sheets, daily watchdogs). |
| **Mega** | `$149/mo` | `100,000 req/mo` (or custom) | High-volume production & enterprise SLA. |

---

## 5 Workers — Exact Import URLs, Categories & SEO Descriptions

### 1. `#02` — Email Deliverability, SPF 10-Lookup, DMARC, MTA-STS & BIMI API
- **RapidAPI Category**: `Tools` / `Cybersecurity` (secondary: `Email`)
- **OpenAPI 3.1.0 Import URL**: `https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/openapi.json`
- **Interactive `/docs` Playground**: `https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/docs`
- **MCP Discovery (`/.well-known/mcp.json`)**: `https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/.well-known/mcp.json`
- **Streamable HTTP MCP**: `https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/mcp`
- **SEO Description**:
  > Audit any B2B domain's email authentication & deliverability DNS posture in milliseconds. Checks RFC 7208 SPF 10-lookup limits, 12-selector DKIM, DMARC enforcement, MTA-STS, TLS-RPT, CAA, and BIMI via public DNS-over-HTTPS. Returns a 0–100 score, A–F grade, and 2025 bulk-sender compliance flags. Ideal for cold email agencies, MSPs, and AI agents.

---

### 2. `#06` — Vietnam English Financial, Macro & Admin 2025 API
- **RapidAPI Category**: `Financial` / `Data`
- **OpenAPI 3.1.0 Import URL**: `https://vn-english-api-mcp.autofactory-radar.workers.dev/openapi.json`
- **Interactive `/docs` Playground**: `https://vn-english-api-mcp.autofactory-radar.workers.dev/docs`
- **MCP Discovery (`/.well-known/mcp.json`)**: `https://vn-english-api-mcp.autofactory-radar.workers.dev/.well-known/mcp.json`
- **Streamable HTTP MCP**: `https://vn-english-api-mcp.autofactory-radar.workers.dev/mcp`
- **Auth Header**: `X-RapidAPI-Proxy-Secret` (configured in RapidAPI Hub Security tab).
- **SEO Description**:
  > Institutional-grade, English-standardized Vietnam market & macro API: 1,500+ HOSE/HNX/UPCOM stocks with Foreign Ownership Room (FOL), par-value-adjusted dividends, VAS-to-IFRS quarterly financials, commercial bank FX rates, SJC gold in USD/troy oz, Petrolimex fuel, and the July 2025 63→34 province converter (Resolution 202/2025/QH15).

---

### 3. `#08` — DevSecOps CISA KEV + FIRST EPSS + OSV.dev Risk API
- **RapidAPI Category**: `Cybersecurity` / `Developer Tools`
- **OpenAPI 3.1.0 Import URL**: `https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/openapi.json`
- **Interactive `/docs` Playground**: `https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/docs`
- **MCP Discovery (`/.well-known/mcp.json`)**: `https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/.well-known/mcp.json`
- **Streamable HTTP MCP**: `https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/mcp`
- **SEO Description**:
  > Zero-AI DevSecOps triage API combining official CISA KEV, FIRST.org EPSS probability scores, Google OSV.dev advisories, and deps.dev SPDX license risk. Check any CVE or POST `npm`, `PyPI`, and `Go` dependencies to flag CRITICAL vulnerabilities, fixed versions, and GPL copyleft exposure in CI/CD pull requests.

---

### 4. `#09` — Global Tenders & USASpending Recompete Radar API
- **RapidAPI Category**: `Business` / `Government`
- **OpenAPI 3.1.0 Import URL**: `https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/openapi.json`
- **Interactive `/docs` Playground**: `https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/docs`
- **MCP Discovery (`/.well-known/mcp.json`)**: `https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/.well-known/mcp.json`
- **Streamable HTTP MCP**: `https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/mcp`
- **SEO Description**:
  > Discover public-sector contracts before competitors. Unifies official World Bank procurement notices and expiring USASpending.gov federal contract recompetes filtered by sector (`IT_Software`, `Infrastructure`, `Healthcare`, `Energy_Climate`, `Consulting_Finance`), country, and minimum award value.

---

### 5. `#10` — Global Product Recall & EU GPSR Compliance API
- **RapidAPI Category**: `eCommerce` / `Compliance`
- **OpenAPI 3.1.0 Import URL**: `https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/openapi.json`
- **Interactive `/docs` Playground**: `https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/docs`
- **MCP Discovery (`/.well-known/mcp.json`)**: `https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/.well-known/mcp.json`
- **Streamable HTTP MCP**: `https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/mcp`
- **SEO Description**:
  > Automated SKU recall & EU GPSR screening API unifying official EU Safety Gate (RAPEX), US CPSC, and US openFDA (Food & Device) recall feeds. Built for Shopify, Amazon, dropshipping, and marketplace QA workflows to flag hazardous products with normalized severity tiers.

---

## RapidAPI Studio 5-Minute Import Checklist

1. Go to **RapidAPI Provider Dashboard** -> **Add New API**.
2. Set **Specify using** -> **OpenAPI**, paste the `openapi.json` URL from above (or upload from `openapi-specs/`).
3. Paste the **Category** and **SEO Description** above; add website link `https://apify.com/tnha2902`.
4. Under **Monetize** -> create the 4 plans: `Basic ($0 / 50)`, `Pro ($19 / 5,000)`, `Ultra ($49 / 25,000)`, `Mega ($149)`.
5. Under **Security** (especially for `#06`), enable `X-RapidAPI-Proxy-Secret` header verification.
6. Set visibility to **Public** and test one endpoint via **Endpoints -> Test Endpoint**.

> **Disclaimer**: All endpoints aggregate official public government, DNS, or open feeds for automated technical screening only; not legal, safety, security certification, or financial advice.

> **Endpoint Verification (2026-12-28)**: All 5 `/openapi.json`, all 5 `/docs` interactive Swagger playgrounds, all 5 `/.well-known/mcp.json` discovery manifests, and all 5 `/health` endpoints returned **HTTP 200**.
