#!/usr/bin/env node
/**
 * AutoFactory B2B MCP Suite CLI (zero external dependencies, Node 18+).
 */
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BRIDGE_ENTRY = path.resolve(__dirname, "../src/index.mjs");

const SERVERS = {
  "autofactory-email-dns": {
    id: "#02",
    name: "Email Deliverability & DNS MCP",
    url: "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/mcp",
    health: "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/health",
    portal: "https://af-email-deliverability.pages.dev/changes",
  },
  "autofactory-vn-finance": {
    id: "#06",
    name: "Vietnam Finance & Admin 2025 MCP",
    url: "https://vn-english-api-mcp.autofactory-radar.workers.dev/mcp",
    health: "https://vn-english-api-mcp.autofactory-radar.workers.dev/health",
    portal: "https://af-vn-english-finance.pages.dev/changes",
  },
  "autofactory-devsecops-kev": {
    id: "#08",
    name: "DevSecOps KEV, EPSS & OSV MCP",
    url: "https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/mcp",
    health: "https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/health",
    portal: "https://af-devsecops-kev-osv.pages.dev/changes",
  },
  "autofactory-global-tenders": {
    id: "#09",
    name: "Global Tenders & Recompete MCP",
    url: "https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/mcp",
    health: "https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/health",
    portal: "https://af-global-tenders.pages.dev/changes",
  },
  "autofactory-product-recalls": {
    id: "#10",
    name: "EU GPSR & Product Recall MCP",
    url: "https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/mcp",
    health: "https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/health",
    portal: "https://af-global-recalls-gpsr.pages.dev/changes",
  },
};

function buildMcpConfig(mode = "http") {
  const mcpServers = {};
  for (const [key, meta] of Object.entries(SERVERS)) {
    if (mode === "stdio") {
      mcpServers[key] = {
        command: "node",
        args: [BRIDGE_ENTRY],
        env: { MCP_TARGET_URL: meta.url },
      };
    } else {
      mcpServers[key] = { url: meta.url };
    }
  }
  return { mcpServers };
}

function printHelp() {
  console.log(
    [
      "autofactory-b2b-mcp v1.1.0 — Zero-AI B2B MCP Suite CLI",
      "",
      "Usage:",
      "  autofactory-b2b-mcp --print-config [--stdio]   Print mcpServers JSON for Claude/Cursor/Windsurf",
      "  autofactory-b2b-mcp --list                     List all 5 live Cloudflare Edge MCP endpoints",
      "  autofactory-b2b-mcp --smoke-test               Verify /health on all 5 MCP workers",
      "  autofactory-b2b-mcp --bridge                   Start stdio-to-HTTP MCP forwarder (src/index.mjs)",
      "  autofactory-b2b-mcp --help                     Show this help message",
    ].join("\n")
  );
}

async function runSmokeTest() {
  let ok = 0;
  const entries = Object.entries(SERVERS);
  for (const [key, meta] of entries) {
    try {
      const resp = await fetch(meta.health, { method: "GET" });
      console.log(`${resp.ok ? "OK" : "FAIL"} ${meta.id} ${key} HTTP ${resp.status}`);
      if (resp.ok) ok += 1;
    } catch (err) {
      console.log(`ERR ${meta.id} ${key} ${err?.message || String(err)}`);
    }
  }
  console.log(`SMOKE_PASSED=${ok}/${entries.length}`);
  process.exit(ok === entries.length ? 0 : 1);
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  printHelp();
} else if (args.includes("--list")) {
  for (const [key, meta] of Object.entries(SERVERS)) {
    console.log(`${meta.id} ${key} — ${meta.name}\n   MCP:    ${meta.url}\n   Feed:   ${meta.portal}`);
  }
} else if (args.includes("--print-config")) {
  const mode = args.includes("--stdio") ? "stdio" : "http";
  console.log(JSON.stringify(buildMcpConfig(mode), null, 2));
} else if (args.includes("--smoke-test")) {
  await runSmokeTest();
} else if (args.includes("--bridge")) {
  await import(pathToFileURL(BRIDGE_ENTRY).href);
} else {
  printHelp();
}
