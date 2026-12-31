"""AutoFactory B2B Python Quickstart (stdlib urllib.request, zero dependencies).

Demonstrates:
1. Calling free Cloudflare Edge REST endpoints (#02, #08, #09, #10; plus #06 health/demo check).
2. Inspecting the 10-pack catalog (`/v1/exports/meta`) and free 5-row Excel CSV sample.
3. Calling MCP JSON-RPC 2.0 `POST /mcp` (`tools/list`).
4. Optional `AUTOFACTORY_LICENSE_KEY` (or `AF_LICENSE_KEY`) test against `/v1/exports/csv?site=01&mode=pro&license_key=...`.
5. Optional `APIFY_TOKEN`-gated Apify Store `run-sync-get-dataset-items` call.

Run:
    python examples/quickstart_python.py
"""
from __future__ import annotations

import json
import os
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

USER_AGENT = "AutoFactory-Quickstart-Python/1.2"
TIMEOUT_SEC = 15

EXPORT_BASE = "https://vn-english-api-mcp.autofactory-radar.workers.dev"
POLAR_STARTER_URL = "https://buy.polar.sh/polar_cl_rQImyPeaS9CceFjGwR7A2sxceInkj5x5bl31o0mfstM"
POLAR_PRO_URL = "https://buy.polar.sh/polar_cl_nyWuV41GgVujCiKq6FncxJXaJaLvDRM8f29p51y6Lli"

ENDPOINTS = {
    "email_dns_02": "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/v1/audit?domain=cloudflare.com",
    "kev_cve_08": "https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/v1/cve/CVE-2021-44228",
    "tenders_09": "https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/v1/worldbank/tenders?limit=2",
    "recalls_10": "https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/v1/recalls/screen?q=battery&limit=2",
    "vn_health_06": f"{EXPORT_BASE}/health",
    "vn_demo_06": f"{EXPORT_BASE}/v1/public/demo?legacy_province=Binh%20Duong",
    "exports_meta": f"{EXPORT_BASE}/v1/exports/meta",
}

MCP_TOOLS_TARGET = "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/mcp"
APIFY_ACTOR_SLUG = "cisa-kev-epss-osv-risk-mcp"


def _base_headers(accept: str = "application/json") -> dict[str, str]:
    h = {"Accept": accept, "User-Agent": USER_AGENT}
    if os.environ.get("AF_INTERNAL_TEST", "").strip() == "1":
        h["X-AF-Internal-Test"] = "1"
    return h


def http_json(
    url: str,
    method: str = "GET",
    body: dict[str, Any] | None = None,
    headers: dict[str, str] | None = None,
    timeout: int = TIMEOUT_SEC,
) -> tuple[int, Any]:
    req_headers = _base_headers("application/json")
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


def http_text(url: str, timeout: int = TIMEOUT_SEC) -> tuple[int, str, dict[str, str]]:
    req = urllib.request.Request(url, headers=_base_headers("text/csv,application/json"), method="GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            hdrs = {k.lower(): v for k, v in resp.headers.items()}
            return resp.status, resp.read().decode("utf-8", errors="replace"), hdrs
    except urllib.error.HTTPError as exc:
        hdrs = {k.lower(): v for k, v in exc.headers.items()}
        return exc.code, exc.read().decode("utf-8", errors="replace"), hdrs
    except (urllib.error.URLError, TimeoutError) as exc:
        return 0, str(exc), {}


def main() -> int:
    summary: dict[str, Any] = {
        "edge_rest": {},
        "exports_catalog": {},
        "pro_csv_optional": {},
        "mcp_tools_list": {},
        "apify_optional": {},
    }

    for key, url in ENDPOINTS.items():
        req_timeout = 8 if key.endswith("_06") else TIMEOUT_SEC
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
        elif key == "exports_meta":
            packs = payload.get("packs") if isinstance(payload, dict) else []
            packs = packs if isinstance(packs, list) else []
            total_rows = sum(int(p.get("total_rows") or 0) for p in packs if isinstance(p, dict))
            summary["exports_catalog"] = {
                "http_status": status,
                "packs_count": len(packs),
                "total_rows": total_rows,
                "starter_pass_url": POLAR_STARTER_URL,
                "pro_monthly_url": POLAR_PRO_URL,
            }

    free_csv_status, free_csv_body, _ = http_text(f"{EXPORT_BASE}/v1/exports/csv?site=01&mode=free")
    free_lines = [ln for ln in free_csv_body.lstrip("\ufeff").splitlines() if ln.strip()]
    summary["exports_catalog"]["free_sample_csv_01"] = {
        "http_status": free_csv_status,
        "data_rows": max(0, len(free_lines) - 1) if free_csv_status == 200 else 0,
    }

    license_key = (
        os.environ.get("AUTOFACTORY_LICENSE_KEY", "").strip()
        or os.environ.get("AF_LICENSE_KEY", "").strip()
    )
    if license_key:
        pro_url = f"{EXPORT_BASE}/v1/exports/csv?site=01&mode=pro&license_key={urllib.parse.quote(license_key, safe='')}"
        st, body, hdrs = http_text(pro_url)
        lines = [ln for ln in body.lstrip("\ufeff").splitlines() if ln.strip()]
        summary["pro_csv_optional"] = {
            "executed": True,
            "http_status": st,
            "cache_control": hdrs.get("cache-control", ""),
            "data_rows": max(0, len(lines) - 1) if st == 200 else 0,
            "note": (
                "ok"
                if st == 200
                else "license_key_rejected_or_expired (get $9 AF7D or $19/mo AFPRO key)"
            ),
        }
    else:
        summary["pro_csv_optional"] = {
            "executed": False,
            "reason": "AUTOFACTORY_LICENSE_KEY not set (tested free 5-row sample instead; upgrade via Polar $9 AF7D / $19/mo AFPRO)",
            "starter_pass_url": POLAR_STARTER_URL,
            "pro_monthly_url": POLAR_PRO_URL,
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
    catalog_ok = (
        summary["exports_catalog"].get("http_status") == 200
        and summary["exports_catalog"].get("free_sample_csv_01", {}).get("http_status") == 200
    )
    return 0 if (core_ok and catalog_ok and mcp_status == 200) else 1


if __name__ == "__main__":
    raise SystemExit(main())
