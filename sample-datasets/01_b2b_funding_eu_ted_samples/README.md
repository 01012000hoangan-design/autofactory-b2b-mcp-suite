---
license: other
pretty_name: "AutoFactory B2B SEC Form D & EU TED Tenders Sample (20 Rows)"
tags:
- b2b
- sec-form-d
- eu-ted
- procurement
- funding
- open-data
size_categories:
- n<1K
task_categories:
- tabular-classification
---

# AutoFactory B2B SEC Form D & EU TED Tenders Sample (20 Rows)

> **Snapshot date:** `2026-12-29` | **Sample size:** `20 rows` (`.csv` & `.jsonl`) | **Runtime:** `0% AI` deterministic public registry aggregation

## Summary

Non-PII corporate SEC EDGAR Form D funding filings and EU TED public procurement tender notices (20-row sample).

This mirror contains a strictly **PII-scrubbed 20-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos.

## Files

- `sample_20_rows.csv` — UTF-8 CSV (header + 20 rows)
- `sample_20_rows.jsonl` — UTF-8 JSON Lines (20 objects)
- `dataset-metadata.json` — Ready-to-upload Kaggle dataset metadata template

## Schema Columns (9)

- `record_type`
- `record_id`
- `published_date`
- `entity_or_buyer`
- `region_or_state`
- `sector`
- `amount_usd_or_deadline`
- `score_or_tier`
- `source_url`

## Full Dataset, Live API & Automation

- **Live Portal & Change Feed:** https://af-b2b-funding-tenders-geo.pages.dev/ ([/changes](https://af-b2b-funding-tenders-geo.pages.dev/changes))
- **Pro API & Full Dataset Pricing:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Apify Actor / Live Endpoint:** https://apify.com/tnha2902/sec-form-d-funding-tracker
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
