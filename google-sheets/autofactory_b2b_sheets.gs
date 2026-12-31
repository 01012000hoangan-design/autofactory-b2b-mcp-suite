/**
 * AutoFactory B2B Zero-Friction Google Sheets Custom Functions (Zero-AI, Zero-Dependency)
 *
 * Paste into Google Sheets -> Extensions -> Apps Script -> Code.gs -> Save.
 * Optional (recommended for paid Apify runs): add APIFY_TOKEN in
 * Project Settings -> Script Properties instead of passing the token in cells.
 *
 * Data sources: Cloudflare Edge MCP Workers (*.autofactory-radar.workers.dev)
 * & Apify Store (tnha2902). No PII is collected; outputs are automated technical
 * screening signals only.
 */

const AF_CACHE_TTL_SEC = 21600; // 6 hours (Apps Script max for ScriptCache)
const AF_URLS = {
  emailDns: 'https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/v1/audit',
  recallScreen: 'https://global-product-recall-gpsr-mcp.autofactory-radar.workers.dev/v1/recalls/screen',
  cveCheck: 'https://devsecops-kev-osv-mcp.autofactory-radar.workers.dev/v1/cve/',
  vnProvince: 'https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/public/demo',
  exportsCsv: 'https://vn-english-api-mcp.autofactory-radar.workers.dev/v1/exports/csv',
  apifyBase: 'https://api.apify.com/v2/acts/tnha2902~'
};

/**
 * Internal helper: GET JSON with ScriptCache and safe error handling.
 * @param {string} cacheKey
 * @param {string} url
 * @return {{ok:boolean, status:number, data?:object, error?:string}}
 */
function afFetchJsonCached_(cacheKey, url) {
  const cache = CacheService.getScriptCache();
  try {
    const cached = cache.get(cacheKey);
    if (cached) {
      return { ok: true, status: 200, data: JSON.parse(cached) };
    }
  } catch (_) {
    // Ignore cache read error and proceed with live fetch
  }

  let resp;
  try {
    resp = UrlFetchApp.fetch(url, {
      method: 'get',
      muteHttpExceptions: true,
      followRedirects: true,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'AutoFactory-GoogleSheets/1.0'
      }
    });
  } catch (err) {
    return { ok: false, status: 0, error: 'Network error: ' + String(err.message || err) };
  }

  const status = resp.getResponseCode();
  const body = resp.getContentText() || '';
  if (status < 200 || status >= 300) {
    return { ok: false, status: status, error: 'HTTP ' + status + (body ? ': ' + body.slice(0, 140) : '') };
  }

  try {
    const parsed = JSON.parse(body);
    try {
      if (body.length < 90000) {
        cache.put(cacheKey, body, AF_CACHE_TTL_SEC);
      }
    } catch (_) {
      // Ignore cache size/put limits
    }
    return { ok: true, status: status, data: parsed };
  } catch (_) {
    return { ok: false, status: status, error: 'Invalid JSON response' };
  }
}

/**
 * Internal helper: normalize cache key within 250-char limit.
 * @param {string} prefix
 * @param {string} value
 * @return {string}
 */
function afCacheKey_(prefix, value) {
  const clean = String(value || '').trim().toLowerCase().replace(/[^a-z0-9._:-]/g, '_');
  return (prefix + ':' + clean).slice(0, 240);
}

/**
 * Audit a domain's Email Deliverability DNS posture (SPF 10-lookup, DKIM, DMARC, MTA-STS, BIMI).
 *
 * @param {string} domain Domain name to audit (e.g., "cloudflare.com").
 * @return {string} Compact grade, score, DMARC, and SPF summary.
 * @customfunction
 */
function AUTOFACTORY_EMAIL_DNS(domain) {
  const raw = String(domain || '').trim().toLowerCase()
    .replace(/^https?:\/\//, '')
    .split('/')[0]
    .replace(/:\d+$/, '');
  if (!raw || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(raw)) {
    return 'ERROR: Invalid domain';
  }

  const url = AF_URLS.emailDns + '?domain=' + encodeURIComponent(raw);
  const res = afFetchJsonCached_(afCacheKey_('dns', raw), url);
  if (!res.ok) return 'ERROR: ' + res.error;

  const d = res.data || {};
  const grade = d.grade || 'N/A';
  const score = (d.deliverability_score !== undefined) ? d.deliverability_score : 'N/A';
  const dmarc = d.dmarc_present ? (d.dmarc_policy || 'present') : 'MISSING';
  const spfCount = (d.spf_lookups !== undefined) ? d.spf_lookups : '?';
  const spfPolicy = d.spf_all_policy || (d.spf_present ? 'present' : 'MISSING');
  const spfWarn = d.spf_exceeds_10_lookups ? ' OVER10!' : '';
  const dkim = d.dkim_present ? 'OK' : 'MISSING';
  const sender2025 = d.bulk_sender_2025_status || 'N/A';

  return grade + ' (' + score + '/100) | DMARC=' + dmarc +
    ' | SPF=' + spfCount + '/10 (' + spfPolicy + spfWarn + ')' +
    ' | DKIM=' + dkim + ' | 2025=' + sender2025;
}

/**
 * Screen a product name, SKU, or brand against EU GPSR, US CPSC, and openFDA recalls.
 *
 * @param {string} keyword Product, brand, or hazard keyword (e.g., "battery").
 * @return {string} Screening status and up to 3 matching recalls.
 * @customfunction
 */
function AUTOFACTORY_RECALL_SCREEN(keyword) {
  const q = String(keyword || '').trim();
  if (q.length < 2) {
    return 'ERROR: Provide keyword (min 2 chars)';
  }

  const url = AF_URLS.recallScreen + '?q=' + encodeURIComponent(q) + '&limit=3';
  const res = afFetchJsonCached_(afCacheKey_('recall', q), url);
  if (!res.ok) return 'ERROR: ' + res.error;

  const d = res.data || {};
  const status = d.screening_status || 'UNKNOWN';
  const count = Number(d.match_count || 0);
  const matches = Array.isArray(d.matches) ? d.matches : [];
  if (count === 0 || matches.length === 0) {
    return status + ' | 0 matches for "' + q + '"';
  }

  const summary = matches.slice(0, 3).map(function(m) {
    const id = m.recall_id || m.jurisdiction || 'RECALL';
    const sev = m.severity ? ' [' + m.severity + ']' : '';
    const name = String(m.product_name || '').slice(0, 48);
    const date = m.recall_date ? ' (' + m.recall_date + ')' : '';
    return id + sev + ': ' + name + date;
  }).join(' ; ');

  return status + ' (' + count + ' hits) | ' + summary;
}

/**
 * Check a CVE ID against the CISA KEV and FIRST EPSS edge snapshot.
 *
 * @param {string} cveId CVE identifier (e.g., "CVE-2021-44228").
 * @return {string} KEV status, priority tier, and EPSS score/percentile.
 * @customfunction
 */
function AUTOFACTORY_CVE_CHECK(cveId) {
  const id = String(cveId || '').trim().toUpperCase();
  if (!/^CVE-\d{4}-\d{4,}$/.test(id)) {
    return 'ERROR: Invalid CVE ID (expected CVE-YYYY-NNNN+)';
  }

  const url = AF_URLS.cveCheck + encodeURIComponent(id);
  const res = afFetchJsonCached_(afCacheKey_('cve', id), url);
  if (res.status === 404) {
    return id + ' | NOT_IN_KEV_EPSS_SNAPSHOT';
  }
  if (!res.ok) return 'ERROR: ' + res.error;

  const d = res.data || {};
  const inKev = d.in_cisa_kev ? 'YES' : 'NO';
  const tier = d.priority_tier || 'STANDARD';
  const epss = (d.epss_score !== undefined && d.epss_score !== null)
    ? (Number(d.epss_score) * 100).toFixed(2) + '%'
    : 'N/A';
  const pct = (d.epss_percentile !== undefined && d.epss_percentile !== null)
    ? 'P' + Math.round(Number(d.epss_percentile) * 100)
    : '';
  const asOf = d.epss_date ? ' | EPSS_DATE=' + d.epss_date : '';

  return id + ' | KEV=' + inKev + ' | TIER=' + tier +
    ' | EPSS=' + epss + (pct ? ' (' + pct + ')' : '') + asOf;
}

/**
 * Convert a legacy Vietnam 63-province name to the July 2025 34-province system
 * (Resolution 202/2025/QH15) via the public demo endpoint.
 *
 * @param {string} legacyProvince Legacy province/city name (e.g., "Binh Duong").
 * @return {string} Post-merger province mapping summary.
 * @customfunction
 */
function AUTOFACTORY_VN_PROVINCE_2025(legacyProvince) {
  const prov = String(legacyProvince || '').trim();
  if (prov.length < 2) {
    return 'ERROR: Provide legacy province name';
  }

  const url = AF_URLS.vnProvince + '?legacy_province=' + encodeURIComponent(prov);
  const res = afFetchJsonCached_(afCacheKey_('vnprov', prov), url);
  if (res.status === 401) {
    return 'AUTH_REQUIRED: #06 demo requires RapidAPI/Apify auth (see RAPIDAPI_5_APIS_SETUP.md)';
  }
  if (!res.ok) return 'ERROR: ' + res.error;

  const d = res.data || {};
  const match = (d.province_merger_conversion && d.province_merger_conversion.match)
    ? d.province_merger_conversion.match
    : (d.data || d.result || d.mapping || d);
  const newProv = match.new_province_en || match.new_province || match.province_name_en || match.province_name || '';
  const code = (match.new_province_code !== undefined) ? match.new_province_code : (match.province_code || '');
  const merged = match.is_merged ? 'MERGED' : 'UNCHANGED';
  const basis = match.legal_basis || 'Resolution 202/2025/QH15';
  const eff = match.effective_date || '2025-07-01';

  if (newProv) {
    return prov + ' -> ' + newProv +
      (code !== '' ? ' (code=' + code + ')' : '') +
      ' | ' + merged + ' | eff=' + eff + ' | ' + basis;
  }
  return prov + ' | NOT_FOUND in 63->34 mapping';
}

/**
 * Trigger a paid Pay-Per-Event Apify Store Actor run directly from Google Sheets.
 * Reads APIFY_TOKEN from cell arg OR Script Properties ("APIFY_TOKEN").
 * Note: Token is never cached or echoed in outputs.
 *
 * @param {string} actorSlug Actor slug under tnha2902 (e.g., "bulk-email-deliverability-mta-bimi-mcp").
 * @param {string} inputJson Valid JSON object string matching the Actor input schema.
 * @param {string=} apifyToken Optional Apify API token (prefer storing APIFY_TOKEN in Script Properties).
 * @return {string} Compact summary of returned dataset items.
 * @customfunction
 */
function AUTOFACTORY_APIFY_BATCH(actorSlug, inputJson, apifyToken) {
  const slug = String(actorSlug || '').trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{2,80}$/.test(slug)) {
    return 'ERROR: Invalid actorSlug';
  }

  let payload;
  try {
    const rawJson = String(inputJson || '{}').trim();
    payload = JSON.parse(rawJson || '{}');
    if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
      return 'ERROR: inputJson must be a JSON object';
    }
  } catch (err) {
    return 'ERROR: Invalid JSON in inputJson';
  }

  let token = String(apifyToken || '').trim();
  if (!token) {
    try {
      token = String(PropertiesService.getScriptProperties().getProperty('APIFY_TOKEN') || '').trim();
    } catch (_) {
      token = '';
    }
  }
  if (!token) {
    return 'ERROR: Missing APIFY_TOKEN (pass arg or set Script Property APIFY_TOKEN)';
  }

  const url = AF_URLS.apifyBase + encodeURIComponent(slug) +
    '/run-sync-get-dataset-items?token=' + encodeURIComponent(token);

  let resp;
  try {
    resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true,
      followRedirects: true,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'AutoFactory-GoogleSheets/1.0'
      }
    });
  } catch (_) {
    // Do not include raw exception message in case URL contains token
    return 'ERROR: Apify request failed (network/timeout)';
  }

  const status = resp.getResponseCode();
  const body = resp.getContentText() || '';
  if (status < 200 || status >= 300) {
    return 'ERROR: Apify HTTP ' + status + ' (check actorSlug, token, and input schema)';
  }

  try {
    const items = JSON.parse(body);
    if (!Array.isArray(items)) {
      return JSON.stringify(items).slice(0, 300);
    }
    if (items.length === 0) {
      return 'OK (0 items returned)';
    }
    const previewKeys = Object.keys(items[0]).slice(0, 5).map(function(k) {
      const v = items[0][k];
      return k + '=' + String(typeof v === 'object' ? JSON.stringify(v) : v).slice(0, 35);
    }).join(', ');
    return 'OK (' + items.length + ' items) | #1: ' + previewKeys;
  } catch (_) {
    return 'ERROR: Could not parse Apify JSON dataset output';
  }
}

/**
 * Fetch a full nightly Pro Excel/CSV dataset pack directly into Google Sheets cells.
 * Reads license key from cell arg OR Script Properties ("AUTOFACTORY_LICENSE_KEY" / "AF_LICENSE_KEY").
 * IMPORTANT: Paid responses are never cached in ScriptCache, and license keys are never echoed in errors.
 *
 * @param {string} siteKey Pack key from "01" to "10" (also accepts "#01".."#10").
 * @param {string=} licenseKey Optional Polar license key (AF7D-... or AFPRO-...). Prefer Script Properties.
 * @return {Array<Array<string>>} 2D table ready to spill into Google Sheets rows and columns.
 * @customfunction
 */
function AUTOFACTORY_PRO_CSV(siteKey, licenseKey) {
  var digits = String(siteKey || '').replace(/[^0-9]/g, '');
  if (digits.length === 1) digits = '0' + digits;
  var num = Number(digits);
  if (!digits || digits.length !== 2 || num < 1 || num > 10) {
    return [['ERROR: siteKey must be 01..10 (e.g., "01", "02", ..., "10")']];
  }

  var key = String(licenseKey || '').trim();
  if (!key) {
    try {
      var props = PropertiesService.getScriptProperties();
      key = String(props.getProperty('AUTOFACTORY_LICENSE_KEY') || props.getProperty('AF_LICENSE_KEY') || '').trim();
    } catch (_) {
      key = '';
    }
  }
  if (!key) {
    return [['ERROR: Missing license key. Pass arg or set Script Property AUTOFACTORY_LICENSE_KEY ($9 AF7D / $19/mo AFPRO at buy.polar.sh).']];
  }

  var url = AF_URLS.exportsCsv +
    '?site=' + encodeURIComponent(digits) +
    '&mode=pro&license_key=' + encodeURIComponent(key);

  var resp;
  try {
    resp = UrlFetchApp.fetch(url, {
      method: 'get',
      muteHttpExceptions: true,
      followRedirects: true,
      headers: {
        Accept: 'text/csv',
        'User-Agent': 'AutoFactory-GoogleSheets/1.2'
      }
    });
  } catch (_) {
    // Never include exception message in case URL contains license_key
    return [['ERROR: Pro CSV request failed (network/timeout).']];
  }

  var status = resp.getResponseCode();
  if (status === 401 || status === 402) {
    return [['ERROR: HTTP ' + status + ' — License key invalid, expired, or quota exhausted. Get $9 7-Day Pass (AF7D) or $19/mo Pro (AFPRO).']];
  }
  if (status === 429) {
    return [['ERROR: HTTP 429 — Daily anti-sharing limit reached for this license key.']];
  }
  if (status < 200 || status >= 300) {
    return [['ERROR: Pro CSV HTTP ' + status + ' — Please retry shortly.']];
  }

  var csvText = String(resp.getContentText() || '').replace(/^\uFEFF/, '');
  if (!csvText.trim()) {
    return [['ERROR: Empty CSV returned for pack #' + digits]];
  }

  try {
    var rows = Utilities.parseCsv(csvText);
    if (!Array.isArray(rows) || rows.length === 0) {
      return [['ERROR: Parsed 0 rows for pack #' + digits]];
    }
    return rows;
  } catch (_) {
    return [['ERROR: Could not parse CSV payload for pack #' + digits]];
  }
}
