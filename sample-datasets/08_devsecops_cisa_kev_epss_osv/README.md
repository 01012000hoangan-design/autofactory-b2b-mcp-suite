---
license: other
pretty_name: "AutoFactory DevSecOps CISA KEV + EPSS Risk Sample (20 Rows)"
tags:
- cybersecurity
- cve
- cisa-kev
- epss
- devsecops
- vulnerability-management
size_categories:
- n<1K
task_categories:
- tabular-classification
---

# AutoFactory DevSecOps CISA KEV + EPSS Risk Sample (20 Rows)

> **Snapshot date:** `2026-12-29` | **Sample size:** `20 rows` (`.csv` & `.jsonl`) | **Runtime:** `0% AI` deterministic public registry aggregation

## Summary

Top 20 CISA Known Exploited Vulnerabilities joined with FIRST.org EPSS exploitation probabilities and due dates.

This mirror contains a strictly **PII-scrubbed 20-row public sample** suitable for schema evaluation, data-pipeline testing, and AI agent integration demos.

## Files

- `sample_20_rows.csv` — UTF-8 CSV (header + 20 rows)
- `sample_20_rows.jsonl` — UTF-8 JSON Lines (20 objects)
- `dataset-metadata.json` — Ready-to-upload Kaggle dataset metadata template

## Schema Columns (11)

- `cve_id`
- `vendor_project`
- `product`
- `vulnerability_name`
- `date_added`
- `due_date`
- `known_ransomware_use`
- `cwes`
- `epss_score`
- `epss_percentile`
- `score_date`

## Full Dataset, Live API & Automation

- **Live Portal & Change Feed:** https://af-devsecops-kev-osv.pages.dev/ ([/changes](https://af-devsecops-kev-osv.pages.dev/changes))
- **Pro API & Full Dataset Pricing:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/#pricing
- **Apify Actor / Live Endpoint:** https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/docs
- **Apify Storefront:** https://apify.com/tnha2902
- **Documentation & Quickstarts:** https://01012000hoangan-design.github.io/autofactory-b2b-mcp-suite/
- **GitHub Suite (n8n / MCP / OpenAPI):** https://github.com/01012000hoangan-design/autofactory-b2b-mcp-suite

## Legal & Screening Disclaimer

Automated technical screening & public registry aggregation only (0% AI runtime; zero legal, medical, financial, or security certification advice). Always verify critical records directly on the authoritative source portal. No personal emails, phone numbers, or individual profile links are included.
