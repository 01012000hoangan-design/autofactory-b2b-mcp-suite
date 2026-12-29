---
license: other
pretty_name: "AutoFactory B2B SaaS Pricing & Diff Monitor Sample (20 Rows)"
tags:
- saas
- pricing
- competitive-intelligence
- packaging
- open-data
size_categories:
- n<1K
task_categories:
- tabular-classification
---

# AutoFactory B2B SaaS Pricing & Diff Monitor Sample (20 Rows)

> **Snapshot date:** `2026-12-29` | **Sample size:** `20 rows` (`.csv` & `.jsonl`) | **Runtime:** `0% AI` deterministic public registry aggregation

## Summary

Deterministic SHA-256 SaaS pricing page snapshots and billing structure flags (free tier, enterprise custom, AI gating) across 20 vendors.

This mirror contains a strictly **PII-scrubbed 20-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos.

## Files

- `sample_20_rows.csv` — UTF-8 CSV (header + 20 rows)
- `sample_20_rows.jsonl` — UTF-8 JSON Lines (20 objects)
- `dataset-metadata.json` — Ready-to-upload Kaggle dataset metadata template

## Schema Columns (12)

- `record_type`
- `run_date`
- `vendor`
- `domain`
- `category`
- `price_count`
- `free_tier`
- `enterprise_custom`
- `ai_gated`
- `severity_or_status`
- `summary`
- `pricing_url`

## Full Dataset, Live API & Automation

- **Live Portal & Change Feed:** https://af-saas-pricing-diff.pages.dev/ ([/changes](https://af-saas-pricing-diff.pages.dev/changes))
- **Pro API & Full Dataset Pricing:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Apify Actor / Live Endpoint:** https://apify.com/tnha2902
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
