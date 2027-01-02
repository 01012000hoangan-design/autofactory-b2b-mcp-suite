---
license: other
pretty_name: "AveraField Vietnam English Equities & Province Merger Sample (5 Rows)"
tags:
- vietnam
- finance
- equities
- macroeconomics
- administrative-divisions
- open-data
size_categories:
- n<1K
task_categories:
- tabular-classification
---

# AveraField Vietnam English Equities & Province Merger Sample (5 Rows)

> **Snapshot date:** `2027-01-02` | **Sample size:** `5 rows` (`.csv` & `.jsonl`, full dataset unlocked via Polar `$9`/`$19`) | **Runtime:** `0% AI` deterministic public registry aggregation | **Privacy:** `0% PII` (public corporate/registry records only)

## Summary

English-standardized Vietnam equity snapshots (price USD/VND, market cap, valuation, foreign ownership room) and post-merger context (5-row free sample).

This mirror contains a strictly **PII-scrubbed 5-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos. Zero personal emails, phone numbers, or individual social profile links are included.

## Files

- `sample_5_rows.csv` — UTF-8 CSV (header + 5 rows)
- `sample_5_rows.jsonl` — UTF-8 JSON Lines (5 objects)
- `DATASET_CARD.md` — Hugging Face / Kaggle compatible dataset card
- `datapackage.json` — Frictionless Data Tabular Data Package descriptor
- `dataset-metadata.json` — Ready-to-upload Kaggle dataset metadata template

## Schema Columns (17)

- `symbol`
- `exchange`
- `isin`
- `company_name_en`
- `icb_sector_en`
- `is_vn100`
- `trading_date`
- `close_vnd`
- `close_usd`
- `change_pct`
- `market_cap_usd`
- `pe_ttm`
- `pb_current`
- `roe_pct`
- `dividend_yield_pct`
- `foreign_ownership_pct`
- `foreign_limit_pct`

## Full Dataset, Live API & Pricing

- **Live Portal & Change Feed:** https://af-vn-english-finance.pages.dev/ ([/changes](https://af-vn-english-finance.pages.dev/changes))
- **Free 5-Row Live Sample CSV:** https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv?site=06&mode=free
- **$9 7-Day Starter Pass (50 uses, no auto-renew, all 10 packs):** https://buy.polar.sh/polar_cl_rQImyPeaS9CceFjGwR7A2sxceInkj5x5bl31o0mfstM
- **$19/mo Unlimited Pro (live Excel/Sheets sync, all 10 packs):** https://buy.polar.sh/polar_cl_nyWuV41GgVujCiKq6FncxJXaJaLvDRM8f29p51y6Lli
- **Pro API & Pricing Overview:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Dedicated Niche GitHub Repo & CLI:** https://github.com/01012000hoangan-design/vietnam-stock-english-api-mcp
- **Apify Actor / Live Endpoint:** https://vn-english-api-mcp.autofactory-radar.workers.dev/docs
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
