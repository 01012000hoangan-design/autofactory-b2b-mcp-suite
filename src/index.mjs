#!/usr/bin/env node
/**
 * Minimal zero-dependency stdio-to-HTTP JSON-RPC 2.0 MCP forwarder.
 * Contains zero backend scraping or scoring logic; forwards strictly to
 * public allowlisted AutoFactory MCP endpoints.
 */
import readline from "node:readline";

const DEFAULT_ENDPOINT =
  "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/mcp";
const ALLOWED_HOST_SUFFIXES = [
  ".autofactory-radar.workers.dev",
  ".apify.actor",
];

function resolveTargetUrl(raw) {
  const candidate = (raw || DEFAULT_ENDPOINT).trim();
  const parsed = new URL(candidate);
  if (parsed.protocol !== "https:") {
    throw new Error("MCP_TARGET_URL must use HTTPS.");
  }
  const ok = ALLOWED_HOST_SUFFIXES.some((s) => parsed.hostname.endsWith(s));
  if (!ok) {
    throw new Error(`Disallowed host: ${parsed.hostname}`);
  }
  return parsed.toString();
}

const TARGET_URL = resolveTargetUrl(process.env.MCP_TARGET_URL);
const APIFY_TOKEN = (process.env.APIFY_TOKEN || "").trim();

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      }) + "\n"
    );
    return;
  }

  try {
    const headers = { "Content-Type": "application/json" };
    if (APIFY_TOKEN && TARGET_URL.includes(".apify.actor")) {
      headers.Authorization = `Bearer ${APIFY_TOKEN}`;
    }
    const resp = await fetch(TARGET_URL, {
      method: "POST",
      headers,
      body: trimmed,
    });
    const text = await resp.text();
    if (resp.status === 204 || !text.trim()) {
      return;
    }
    process.stdout.write(text.trim() + "\n");
  } catch (err) {
    if (parsed && parsed.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: parsed.id,
          error: {
            code: -32000,
            message: `Upstream MCP error: ${err?.message || String(err)}`,
          },
        }) + "\n"
      );
    }
  }
});
