---
license: other
pretty_name: "AutoFactory Email Deliverability & DNS Auth Audit Sample (20 Rows)"
tags:
- email-deliverability
- dns
- dmarc
- spf
- mta-sts
- bimi
- cybersecurity
size_categories:
- n<1K
task_categories:
- tabular-classification
---

# AutoFactory Email Deliverability & DNS Auth Audit Sample (20 Rows)

> **Snapshot date:** `2026-12-28` | **Sample size:** `20 rows` (`.csv` & `.jsonl`) | **Runtime:** `0% AI` deterministic public registry aggregation

## Summary

Public DNS authentication posture snapshots (SPF lookups, DMARC policy, MTA-STS mode, BIMI, bulk-sender status) across 20 corporate domains.

This mirror contains a strictly **PII-scrubbed 20-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos.

## Files

- `sample_20_rows.csv` — UTF-8 CSV (header + 20 rows)
- `sample_20_rows.jsonl` — UTF-8 JSON Lines (20 objects)
- `dataset-metadata.json` — Ready-to-upload Kaggle dataset metadata template

## Schema Columns (11)

- `domain`
- `run_date`
- `deliverability_score`
- `grade`
- `bulk_sender_2025_status`
- `spf_lookups`
- `spf_all_policy`
- `dmarc_policy`
- `mta_sts_mode`
- `bimi_present`
- `tls_days_until_expiry`

## Full Dataset, Live API & Automation

- **Live Portal & Change Feed:** https://af-email-deliverability.pages.dev/ ([/changes](https://af-email-deliverability.pages.dev/changes))
- **Pro API & Full Dataset Pricing:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Apify Actor / Live Endpoint:** https://apify.com/tnha2902/bulk-email-deliverability-mta-bimi-mcp
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
