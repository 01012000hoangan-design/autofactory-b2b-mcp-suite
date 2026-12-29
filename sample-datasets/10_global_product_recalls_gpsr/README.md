---
license: other
pretty_name: "AutoFactory Global Product Recalls (CPSC / FDA / EU GPSR) Sample (20 Rows)"
tags:
- product-safety
- recalls
- gpsr
- cpsc
- openfda
- ecommerce-compliance
size_categories:
- n<1K
task_categories:
- tabular-classification
---

# AutoFactory Global Product Recalls (CPSC / FDA / EU GPSR) Sample (20 Rows)

> **Snapshot date:** `2026-12-29` | **Sample size:** `20 rows` (`.csv` & `.jsonl`) | **Runtime:** `0% AI` deterministic public registry aggregation

## Summary

Normalized Critical/High product recall records across US CPSC, EU Safety Gate (GPSR), and openFDA (20-row sample).

This mirror contains a strictly **PII-scrubbed 20-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos.

## Files

- `sample_20_rows.csv` — UTF-8 CSV (header + 20 rows)
- `sample_20_rows.jsonl` — UTF-8 JSON Lines (20 objects)
- `dataset-metadata.json` — Ready-to-upload Kaggle dataset metadata template

## Schema Columns (10)

- `recall_id`
- `jurisdiction`
- `recall_date`
- `severity`
- `product_name`
- `brand_or_firm`
- `category`
- `origin_country`
- `hazard_summary`
- `official_url`

## Full Dataset, Live API & Automation

- **Live Portal & Change Feed:** https://af-global-recalls-gpsr.pages.dev/ ([/changes](https://af-global-recalls-gpsr.pages.dev/changes))
- **Pro API & Full Dataset Pricing:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Apify Actor / Live Endpoint:** https://apify.com/tnha2902/global-product-recall-gpsr-mcp
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
