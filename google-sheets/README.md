# Google Sheets No-Code Custom Functions (AutoFactory B2B)

Zero-dependency Google Apps Script ([`autofactory_b2b_sheets.gs`](./autofactory_b2b_sheets.gs)) that brings AutoFactory's Cloudflare Edge compliance APIs and Apify Store Pay-Per-Event Actors directly into Google Sheets cells.

## Setup (60 Seconds)

1. Open your Google Sheet -> **Extensions** -> **Apps Script**.
2. Replace `Code.gs` with the full contents of [`autofactory_b2b_sheets.gs`](./autofactory_b2b_sheets.gs).
3. Click **Save** (`Ctrl+S`).
4. *(Optional — for paid Apify batch runs)* Open **Project Settings** -> **Script Properties** -> add property `APIFY_TOKEN` with your Apify token (safer than pasting tokens into sheet cells).

## Available Formulas

| Formula | Data Source | Example |
| :--- | :--- | :--- |
| `=AUTOFACTORY_EMAIL_DNS("cloudflare.com")` | `#02` Edge API (Free, 6h cache) | Grade, Score, DMARC, SPF 10-lookup, DKIM, 2025 sender status |
| `=AUTOFACTORY_RECALL_SCREEN("battery")` | `#10` Edge API (Free, 6h cache) | Screening status + top 3 EU GPSR / US CPSC / openFDA recall hits |
| `=AUTOFACTORY_CVE_CHECK("CVE-2021-44228")` | `#08` Edge API (Free, 6h cache) | CISA KEV flag, priority tier, FIRST EPSS score & percentile |
| `=AUTOFACTORY_VN_PROVINCE_2025("Binh Duong")` | `#06` Public Demo Endpoint (Free, 6h cache) | Post-July-2025 34-province mapping (Resolution 202/2025/QH15) |
| `=AUTOFACTORY_APIFY_BATCH("cisa-kev-epss-osv-risk-mcp", "{""cveIds"":[""CVE-2021-44228""]}")` | Apify Store Pay-Per-Event (`tnha2902`) | Triggers `run-sync-get-dataset-items` using Script Property `APIFY_TOKEN` (or optional 3rd arg) |

> Full bulk VN equities/macro/admin API requires RapidAPI or Apify MCP Store auth — see [`../RAPIDAPI_5_APIS_SETUP.md`](../RAPIDAPI_5_APIS_SETUP.md).

## Built-in Safety & Limits
- **6-hour caching** via `CacheService.getScriptCache()` for the 4 read-only Edge functions so recalculations stay fast and friendly to rate limits.
- **Zero token leakage**: `AUTOFACTORY_APIFY_BATCH` never caches or prints `APIFY_TOKEN` in error messages.
- **Disclaimer**: Automated technical screening signals only — not legal, safety, or financial advice.
