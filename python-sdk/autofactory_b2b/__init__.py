"""Zero-dependency Python SDK for AutoFactory B2B MCP & Cloudflare Edge APIs."""

from __future__ import annotations

import json
import urllib.parse
import urllib.request
from typing import Any, Dict, List, Optional

__version__ = "1.2.1"

ENDPOINTS: Dict[str, str] = {
    "email_dns": "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev",
    "vn_finance": "https://vn-english-api-mcp.autofactory-radar.workers.dev",
    "devsecops_kev": "https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev",
    "global_tenders": "https://global-tenders-recompete-mcp.autofactory-radar.workers.dev",
    "product_recalls": "https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev",
}


def _request_json(
    url: str,
    method: str = "GET",
    payload: Optional[Dict[str, Any]] = None,
    license_key: str = "",
    timeout: int = 30,
) -> Dict[str, Any]:
    headers = {
        "Accept": "application/json",
        "User-Agent": f"autofactory-b2b-python/{__version__}",
    }
    if license_key.strip():
        headers["X-License-Key"] = license_key.strip()
    data = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8", errors="replace"))


def audit_domain(domain: str, license_key: str = "", timeout: int = 20) -> Dict[str, Any]:
    """Audit SPF 10-lookup, DKIM, DMARC, MTA-STS, TLS-RPT, CAA & BIMI for a domain."""
    qs = urllib.parse.urlencode({"domain": domain.strip().lower()})
    return _request_json(f"{ENDPOINTS['email_dns']}/v1/audit?{qs}", license_key=license_key, timeout=timeout)


def audit_packages(
    packages: List[Dict[str, str]],
    license_key: str = "",
    timeout: int = 45,
) -> Dict[str, Any]:
    """Audit npm, PyPI, or Go packages against CISA KEV, EPSS, OSV.dev & SPDX licenses."""
    return _request_json(
        f"{ENDPOINTS['devsecops_kev']}/v1/audit/packages",
        method="POST",
        payload={"packages": packages},
        license_key=license_key,
        timeout=timeout,
    )


def health_check(timeout: int = 15) -> Dict[str, bool]:
    """Check /health across all 5 AutoFactory Cloudflare Edge MCP services."""
    status: Dict[str, bool] = {}
    for key, base in ENDPOINTS.items():
        try:
            req = urllib.request.Request(
                f"{base}/health",
                headers={"User-Agent": f"autofactory-b2b-python/{__version__}"},
                method="GET",
            )
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                status[key] = 200 <= resp.status < 300
        except Exception:
            status[key] = False
    return status


__all__ = ["__version__", "ENDPOINTS", "audit_domain", "audit_packages", "health_check"]
