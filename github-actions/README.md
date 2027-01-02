# AveraField GitHub Actions CI/CD Security Gate (`#08` KEV / EPSS / OSV / License)

Copy [`autofactory-kev-osv-gate.yml`](./autofactory-kev-osv-gate.yml) into your repository at:

```text
.github/workflows/autofactory-kev-osv-gate.yml
```

## Features
- **Triggers** on Pull Requests modifying `package.json`, `requirements.txt`, or `go.mod` (plus manual `workflow_dispatch`).
- **Zero pip dependencies**: uses Python 3.12 stdlib to parse manifests and call the API.
- **Free default mode**: queries `https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/v1/audit/packages` with zero secrets.
- **Optional paid batch mode**: set repository secret `APIFY_TOKEN` to invoke `tnha2902~cisa-kev-epss-osv-risk-mcp` via `Authorization: Bearer` header (never echoed in logs).
- **Rich PR report**: renders a Markdown table directly into `$GITHUB_STEP_SUMMARY`.
- **Policy toggles** (GitHub Repository Variables):
  - `FAIL_ON_CRITICAL` (default: `true`)
  - `FAIL_ON_COPYLEFT` (default: `false`)

## Screening Disclaimer
Automated technical triage & screening signal only (powered by AveraField, founded by An Thai) — joins official public vulnerability feeds (`CISA KEV`, `FIRST.org EPSS`, `OSV.dev`). **Not a formal security certification, penetration test, or legal/compliance advice.** Always verify findings against your runtime environment and vendor advisories.
