"""AutoFactory B2B Python Quickstart (stdlib urllib.request, zero dependencies).

Demonstrates:
1. Calling free Cloudflare Edge REST endpoints (#02, #08, #09, #10; plus #06 health/demo check).
2. Calling MCP JSON-RPC 2.0 `POST /mcp` (`tools/list`).
3. Optional `APIFY_TOKEN`-gated Apify Store `run-sync-get-dataset-items` call.

Run:
    python examples/quickstart_python.py
"""
from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request
from typing import Any

USER_AGENT = "AutoFactory-Quickstart-Python/1.0"
TIMEOUT_SEC = 15

ENDPOINTS = {
    "email_dns_02": "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/v1/audit?domain=cloudflare.com",
    "kev_cve_08": "https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/v1/cve/CVE-2021-44228",
    "tenders_09": "https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/v1/worldbank/tenders?limit=2",
    "recalls_10": "https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/v1/recalls/screen?q=battery&limit=2",
    "vn_health_06": "https://vn-english-api-mcp.autofactory-radar.workers.dev/health",
    "vn_demo_06": "https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/public/demo?legacy_province=Binh%20Duong",
}

MCP_TOOLS_TARGET = "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/mcp"
APIFY_ACTOR_SLUG = "cisa-kev-epss-osv-risk-mcp"


def http_json(
    url: str,
    method: str = "GET",
    body: dict[str, Any] | None = None,
    headers: dict[str, str] | None = None,
    timeout: int = TIMEOUT_SEC,
) -> tuple[int, Any]:
    req_headers = {"Accept": "application/json", "User-Agent": USER_AGENT}
    if headers:
        req_headers.update(headers)
    data = None
    if body is not None:
        data = json.dumps(body).encode("utf-8")
        req_headers["Content-Type"] = "application/json"

    req = urllib.request.Request(url, data=data, headers=req_headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8", errors="replace"))
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8", errors="replace")
        try:
            return exc.code, json.loads(raw)
        except Exception:
            return exc.code, {"raw": raw[:240]}
    except (urllib.error.URLError, TimeoutError) as exc:
        return 0, {"error": str(exc)}


def main() -> int:
    summary: dict[str, Any] = {"edge_rest": {}, "mcp_tools_list": {}, "apify_optional": {}}

    for key, url in ENDPOINTS.items():
        req_timeout = 6 if key.endswith("_06") else TIMEOUT_SEC
        status, payload = http_json(url, timeout=req_timeout)
        if key == "email_dns_02":
            summary["edge_rest"][key] = {
                "http_status": status,
                "domain": payload.get("domain"),
                "grade": payload.get("grade"),
                "deliverability_score": payload.get("deliverability_score"),
                "dmarc_policy": payload.get("dmarc_policy"),
                "spf_lookups": payload.get("spf_lookups"),
            }
        elif key == "kev_cve_08":
            summary["edge_rest"][key] = {
                "http_status": status,
                "cve_id": payload.get("cve_id"),
                "in_cisa_kev": payload.get("in_cisa_kev"),
                "priority_tier": payload.get("priority_tier"),
                "epss_score": payload.get("epss_score"),
            }
        elif key == "tenders_09":
            summary["edge_rest"][key] = {
                "http_status": status,
                "count": payload.get("count"),
                "sample_ids": [r.get("id") for r in (payload.get("results") or [])[:2]],
            }
        elif key == "recalls_10":
            summary["edge_rest"][key] = {
                "http_status": status,
                "screening_status": payload.get("screening_status"),
                "match_count": payload.get("match_count"),
                "sample_recall_ids": [m.get("recall_id") for m in (payload.get("matches") or [])[:2]],
            }
        elif key == "vn_health_06":
            summary["edge_rest"][key] = {
                "http_status": status,
                "status": payload.get("status") if status == 200 else "unreachable",
                "latest_trading_date": payload.get("latest_trading_date"),
            }
        elif key == "vn_demo_06":
            match = ((payload.get("province_merger_conversion") or {}).get("match") or {}) if isinstance(payload, dict) else {}
            note = "ok"
            if status == 401:
                note = "auth_required (RapidAPI/Apify)"
            elif status == 0:
                note = "unreachable_or_timeout"
            summary["edge_rest"][key] = {
                "http_status": status,
                "note": note,
                "legacy_name_en": match.get("legacy_name_en"),
                "new_province_en": match.get("new_province_en"),
                "new_province_code": match.get("new_province_code"),
                "legal_basis": match.get("legal_basis"),
            }

    mcp_status, mcp_payload = http_json(
        MCP_TOOLS_TARGET,
        method="POST",
        body={"jsonrpc": "2.0", "id": 1, "method": "tools/list"},
    )
    tools = [t.get("name") for t in ((mcp_payload.get("result") or {}).get("tools") or [])] if isinstance(mcp_payload, dict) else []
    summary["mcp_tools_list"] = {
        "http_status": mcp_status,
        "endpoint": MCP_TOOLS_TARGET,
        "tools": tools,
    }

    apify_token = os.environ.get("APIFY_TOKEN", "").strip()
    if apify_token:
        apify_url = f"https://api.apify.com/v2/acts/tnha2902~{APIFY_ACTOR_SLUG}/run-sync-get-dataset-items"
        st, items = http_json(
            apify_url,
            method="POST",
            body={"cveIds": ["CVE-2021-44228"]},
            headers={"Authorization": f"Bearer {apify_token}"},
        )
        summary["apify_optional"] = {
            "executed": True,
            "actor": f"tnha2902/{APIFY_ACTOR_SLUG}",
            "http_status": st,
            "item_count": len(items) if isinstance(items, list) else None,
        }
    else:
        summary["apify_optional"] = {
            "executed": False,
            "reason": "APIFY_TOKEN not set (optional paid Pay-Per-Event run skipped)",
        }

    print(json.dumps(summary, indent=2, ensure_ascii=False))
    core_ok = all(
        summary["edge_rest"][k]["http_status"] == 200
        for k in ("email_dns_02", "kev_cve_08", "tenders_09", "recalls_10")
    )
    return 0 if (core_ok and mcp_status == 200) else 1


if __name__ == "__main__":
    raise SystemExit(main())
