# Google Sheets No-Code Custom Functions (AveraField B2B)

Zero-dependency Google Apps Script ([`autofactory_b2b_sheets.gs`](./autofactory_b2b_sheets.gs)) by **AveraField (Founded by An Thai)** that brings AveraField's Cloudflare Edge compliance APIs, **Pro nightly full CSV datasets**, and Apify Store Pay-Per-Event Actors directly into Google Sheets cells.

## Setup (60 Seconds)

1. Open your Google Sheet -> **Extensions** -> **Apps Script**.
2. Replace `Code.gs` with the full contents of [`autofactory_b2b_sheets.gs`](./autofactory_b2b_sheets.gs).
3. Click **Save** (`Ctrl+S`).
4. *(Recommended for Pro CSV packs)* Open **Project Settings** -> **Script Properties** -> add `AUTOFACTORY_LICENSE_KEY` (or `AF_LICENSE_KEY`) with your Polar key (`AF7D-...` $9 7-Day Pass or `AFPRO-...` $19/mo Pro). Storing it in Script Properties keeps the key out of cell formulas and shared sheets.
5. *(Optional — for paid Apify batch runs)* Add `APIFY_TOKEN` in Script Properties.

## Available Formulas (6 Functions)

| Formula | Data Source | Output |
| :--- | :--- | :--- |
| `=AUTOFACTORY_EMAIL_DNS("cloudflare.com")` | `#02` Edge API (Free, 6h cache) | Grade, Score, DMARC, SPF 10-lookup, DKIM, 2025 sender status |
| `=AUTOFACTORY_RECALL_SCREEN("battery")` | `#10` Edge API (Free, 6h cache) | Screening status + top 3 EU GPSR / US CPSC / openFDA recall hits |
| `=AUTOFACTORY_CVE_CHECK("CVE-2021-44228")` | `#08` Edge API (Free, 6h cache) | CISA KEV flag, priority tier, FIRST EPSS score & percentile |
| `=AUTOFACTORY_VN_PROVINCE_2025("Binh Duong")` | `#06` Public Demo Endpoint (Free, 6h cache) | Post-July-2025 34-province mapping (Resolution 202/2025/QH15) |
| `=AUTOFACTORY_PRO_CSV("01")` *(or pass 2nd arg key)* | `#01`–`#10` Pro CSV API (`?mode=pro&license_key=...`, **uncached**) | Full nightly verified table (4,505+ total rows across 10 packs) spilling directly into cells |
| `=AUTOFACTORY_APIFY_BATCH("cisa-kev-epss-osv-risk-mcp", "{""cveIds"":[""CVE-2021-44228""]}")` | Apify Store Pay-Per-Event (`tnha2902`) | Triggers `run-sync-get-dataset-items` using Script Property `APIFY_TOKEN` |

## Get a License Key (All 10 Nightly Packs Included)

- **Free 5-Row Sample (No Signup):** Use `=IMPORTDATA("https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=01&mode=free")`
- **$9 7-Day Starter Pass (`AF7D-...`, 50 uses, no auto-renew):** https://buy.polar.sh/polar_cl_rQImyPeaS9CceFjGwR7A2sxceInkj5x5bl31o0mfstM
- **$19/mo Unlimited Pro (`AFPRO-...`, cancel anytime):** https://buy.polar.sh/polar_cl_nyWuV41GgVujCiKq6FncxJXaJaLvDRM8f29p51y6Lli

> Note: Each execution of `AUTOFACTORY_PRO_CSV` counts as 1 use on the `$9` 7-Day Pass (`AF7D`, 50 uses). Use `$19/mo` Pro (`AFPRO`) for continuous auto-refreshing dashboards.

## Built-in Safety & Limits
- **6-hour caching** via `CacheService.getScriptCache()` for the 4 free read-only Edge functions so recalculations stay fast.
- **Zero token/key caching & zero leakage**: `AUTOFACTORY_PRO_CSV` and `AUTOFACTORY_APIFY_BATCH` never cache licensed responses and never echo keys or URLs in error messages.
- **Disclaimer**: Automated technical screening signals only — not legal, safety, or financial advice.
