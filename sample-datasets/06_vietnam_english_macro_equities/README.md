---
license: other
pretty_name: "AutoFactory Vietnam English Equities & Province Merger Sample (20 Rows)"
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

# AutoFactory Vietnam English Equities & Province Merger Sample (20 Rows)

> **Snapshot date:** `2026-12-29` | **Sample size:** `20 rows` (`.csv` & `.jsonl`) | **Runtime:** `0% AI` deterministic public registry aggregation

## Summary

English-standardized Vietnam equity snapshots (price USD/VND, market cap, valuation, foreign ownership room) and post-merger context (20-row sample).

This mirror contains a strictly **PII-scrubbed 20-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos.

## Files

- `sample_20_rows.csv` — UTF-8 CSV (header + 20 rows)
- `sample_20_rows.jsonl` — UTF-8 JSON Lines (20 objects)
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

## Full Dataset, Live API & Automation

- **Live Portal & Change Feed:** https://af-vn-english-finance.pages.dev/ ([/changes](https://af-vn-english-finance.pages.dev/changes))
- **Pro API & Full Dataset Pricing:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Apify Actor / Live Endpoint:** https://vn-english-api-mcp.autofactory-radar.workers.dev/docs
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
