/**
 * AutoFactory B2B Node.js Quickstart (native fetch, zero dependencies, Node 18+).
 *
 * Demonstrates:
 * 1. Calling free Cloudflare Edge REST endpoints (#02, #08, #09, #10; plus #06 health/demo check).
 * 2. Calling MCP JSON-RPC 2.0 POST /mcp (tools/list).
 * 3. Optional APIFY_TOKEN-gated Apify Store run-sync-get-dataset-items call.
 *
 * Run:
 *   node examples/quickstart_node.mjs
 */

const USER_AGENT = 'AutoFactory-Quickstart-Node/1.0';
const MCP_TOOLS_TARGET = 'https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/mcp';
const APIFY_ACTOR_SLUG = 'cisa-kev-epss-osv-risk-mcp';

async function fetchJson(url, options = {}, timeoutMs = 15000) {
  try {
    const resp = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/json',
        'User-Agent': USER_AGENT,
        ...(options.headers || {}),
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await resp.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { raw: text.slice(0, 240) };
    }
    return { status: resp.status, data };
  } catch (err) {
    return { status: 0, data: { error: err?.message || String(err) } };
  }
}

async function main() {
  const [dnsRes, cveRes, tenderRes, recallRes, vnHealthRes, vnDemoRes] = await Promise.all([
    fetchJson('https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/v1/audit?domain=cloudflare.com'),
    fetchJson('https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/v1/cve/CVE-2021-44228'),
    fetchJson('https://global-tenders-recompete-mcp.autofactory-radar.workers.dev/v1/worldbank/tenders?limit=2'),
    fetchJson('https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/v1/recalls/screen?q=battery&limit=2'),
    fetchJson('https://vn-english-api-mcp.autofactory-radar.workers.dev/health', {}, 6000),
    fetchJson('https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/public/demo?legacy_province=Binh%20Duong', {}, 6000),
  ]);

  const mcpRes = await fetchJson(MCP_TOOLS_TARGET, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
  });

  const tools = Array.isArray(mcpRes.data?.result?.tools)
    ? mcpRes.data.result.tools.map((t) => t.name)
    : [];

  let apifyOptional = {
    executed: false,
    reason: 'APIFY_TOKEN not set (optional paid Pay-Per-Event run skipped)',
  };

  const apifyToken = (process.env.APIFY_TOKEN || '').trim();
  if (apifyToken) {
    const apifyRes = await fetchJson(
      `https://api.apify.com/v2/acts/tnha2902~${APIFY_ACTOR_SLUG}/run-sync-get-dataset-items`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apifyToken}`,
        },
        body: JSON.stringify({ cveIds: ['CVE-2021-44228'] }),
      },
    );
    apifyOptional = {
      executed: true,
      actor: `tnha2902/${APIFY_ACTOR_SLUG}`,
      http_status: apifyRes.status,
      item_count: Array.isArray(apifyRes.data) ? apifyRes.data.length : null,
    };
  }

  const output = {
    edge_rest: {
      email_dns_02: {
        http_status: dnsRes.status,
        domain: dnsRes.data?.domain,
        grade: dnsRes.data?.grade,
        deliverability_score: dnsRes.data?.deliverability_score,
        dmarc_policy: dnsRes.data?.dmarc_policy,
        spf_lookups: dnsRes.data?.spf_lookups,
      },
      kev_cve_08: {
        http_status: cveRes.status,
        cve_id: cveRes.data?.cve_id,
        in_cisa_kev: cveRes.data?.in_cisa_kev,
        priority_tier: cveRes.data?.priority_tier,
        epss_score: cveRes.data?.epss_score,
      },
      tenders_09: {
        http_status: tenderRes.status,
        count: tenderRes.data?.count,
        sample_ids: (tenderRes.data?.results || []).slice(0, 2).map((r) => r.id),
      },
      recalls_10: {
        http_status: recallRes.status,
        screening_status: recallRes.data?.screening_status,
        match_count: recallRes.data?.match_count,
        sample_recall_ids: (recallRes.data?.matches || []).slice(0, 2).map((m) => m.recall_id),
      },
      vn_health_06: {
        http_status: vnHealthRes.status,
        status: vnHealthRes.status === 200 ? vnHealthRes.data?.status : 'unreachable',
        latest_trading_date: vnHealthRes.data?.latest_trading_date,
      },
      vn_demo_06: {
        http_status: vnDemoRes.status,
        note: vnDemoRes.status === 401
          ? 'auth_required (RapidAPI/Apify)'
          : (vnDemoRes.status === 0 ? 'unreachable_or_timeout' : 'ok'),
        legacy_name_en: vnDemoRes.data?.province_merger_conversion?.match?.legacy_name_en,
        new_province_en: vnDemoRes.data?.province_merger_conversion?.match?.new_province_en,
        new_province_code: vnDemoRes.data?.province_merger_conversion?.match?.new_province_code,
        legal_basis: vnDemoRes.data?.province_merger_conversion?.match?.legal_basis,
      },
    },
    mcp_tools_list: {
      http_status: mcpRes.status,
      endpoint: MCP_TOOLS_TARGET,
      tools,
    },
    apify_optional: apifyOptional,
  };

  console.log(JSON.stringify(output, null, 2));
  const coreOk = [dnsRes.status, cveRes.status, tenderRes.status, recallRes.status, mcpRes.status].every((s) => s === 200);
  process.exit(coreOk ? 0 : 1);
}

main().catch((err) => {
  console.error('Quickstart failed:', err?.message || err);
  process.exit(1);
});
