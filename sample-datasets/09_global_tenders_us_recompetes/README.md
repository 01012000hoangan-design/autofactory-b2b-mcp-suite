---
license: other
pretty_name: "AutoFactory Global Tenders & US Federal Recompetes Sample (20 Rows)"
tags:
- procurement
- tenders
- world-bank
- usaspending
- government-contracts
- open-data
size_categories:
- n<1K
task_categories:
- tabular-classification
---

# AutoFactory Global Tenders & US Federal Recompetes Sample (20 Rows)

> **Snapshot date:** `2026-12-28` | **Sample size:** `20 rows` (`.csv` & `.jsonl`) | **Runtime:** `0% AI` deterministic public registry aggregation

## Summary

Combined 20-row sample of expiring USASpending federal contract recompetes and World Bank public procurement notices.

This mirror contains a strictly **PII-scrubbed 20-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos.

## Files

- `sample_20_rows.csv` — UTF-8 CSV (header + 20 rows)
- `sample_20_rows.jsonl` — UTF-8 JSON Lines (20 objects)
- `dataset-metadata.json` — Ready-to-upload Kaggle dataset metadata template

## Schema Columns (10)

- `source`
- `record_id`
- `date`
- `deadline_or_end`
- `sector`
- `agency_or_country`
- `entity_or_type`
- `amount_usd`
- `title_or_desc`
- `url`

## Full Dataset, Live API & Automation

- **Live Portal & Change Feed:** https://af-global-tenders.pages.dev/ ([/changes](https://af-global-tenders.pages.dev/changes))
- **Pro API & Full Dataset Pricing:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Apify Actor / Live Endpoint:** https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/docs
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
