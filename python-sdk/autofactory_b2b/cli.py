"""CLI entrypoint for the zero-dependency AutoFactory B2B Python SDK."""

from __future__ import annotations

import argparse
import json
import os
import sys

# Allow direct execution: python python-sdk/autofactory_b2b/cli.py --smoke-test
if __package__ is None or __package__ == "":
    sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from autofactory_b2b import ENDPOINTS, __version__, audit_domain, health_check  # noqa: E402


def build_mcp_config() -> dict:
    return {
        "mcpServers": {
            f"autofactory-{key.replace('_', '-')}": {"url": f"{base}/mcp"}
            for key, base in ENDPOINTS.items()
        }
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="autofactory-b2b",
        description=f"AutoFactory B2B MCP Suite Python CLI v{__version__} (zero-dep, 0% AI)",
    )
    parser.add_argument("--smoke-test", action="store_true", help="Verify /health on all 5 Edge MCP APIs")
    parser.add_argument("--print-config", action="store_true", help="Print remote Streamable HTTP mcpServers JSON")
    parser.add_argument("--audit-domain", metavar="DOMAIN", help="Run DNS & Email Deliverability audit for a domain")
    parser.add_argument("--license-key", default=os.environ.get("AUTOFACTORY_LICENSE_KEY", ""), help="Optional Pro X-License-Key")
    args = parser.parse_args(argv)

    if args.print_config:
        print(json.dumps(build_mcp_config(), indent=2))
        return 0

    if args.audit_domain:
        result = audit_domain(args.audit_domain, license_key=args.license_key)
        print(json.dumps(result, indent=2))
        return 0

    if args.smoke_test:
        results = health_check()
        ok = sum(1 for v in results.values() if v)
        for key, healthy in results.items():
            print(f"{'OK' if healthy else 'FAIL'} {key}: {ENDPOINTS[key]}/health")
        print(f"SMOKE_PASSED={ok}/{len(results)}")
        return 0 if ok == len(results) else 1

    parser.print_help()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
