---
license: other
pretty_name: "AutoFactory EU EAA & WCAG 2.2 DOM Screening Sample (20 Rows)"
tags:
- accessibility
- wcag
- eu-eaa
- compliance
- dom-audit
- open-data
size_categories:
- n<1K
task_categories:
- tabular-classification
---

# AutoFactory EU EAA & WCAG 2.2 DOM Screening Sample (20 Rows)

> **Snapshot date:** `2026-12-29` | **Sample size:** `20 rows` (`.csv` & `.jsonl`) | **Runtime:** `0% AI` deterministic public registry aggregation

## Summary

Automated DOM accessibility risk screening indicators for 20 European domains under WCAG 2.2 / EN 301 549 / EAA.

This mirror contains a strictly **PII-scrubbed 20-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos.

## Files

- `sample_20_rows.csv` — UTF-8 CSV (header + 20 rows)
- `sample_20_rows.jsonl` — UTF-8 JSON Lines (20 objects)
- `dataset-metadata.json` — Ready-to-upload Kaggle dataset metadata template

## Schema Columns (12)

- `run_date`
- `domain`
- `organization`
- `country`
- `sector`
- `wcag_risk_score`
- `eaa_priority_tier`
- `violations_count`
- `images_missing_alt_count`
- `unlabeled_form_controls_count`
- `has_accessibility_statement`
- `overlay_widget_detected`

## Full Dataset, Live API & Automation

- **Live Portal & Change Feed:** https://af-eu-eaa-wcag.pages.dev/ ([/changes](https://af-eu-eaa-wcag.pages.dev/changes))
- **Pro API & Full Dataset Pricing:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Apify Actor / Live Endpoint:** https://apify.com/tnha2902/eu-eaa-wcag-bulk-auditor
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
