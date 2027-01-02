(function () {
  "use strict";

  var API_ENDPOINTS = {
    dns: "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/v1/audit",
    tech: "https://b2b-live-dom-auditor.autofactory-radar.workers.dev/v1/live/tech-intent",
    geo: "https://b2b-live-dom-auditor.autofactory-radar.workers.dev/v1/live/geo-ai"
  };

  var PORTAL_LINKS = {
    dns: "https://af-email-deliverability.pages.dev/",
    tech: "https://af-b2b-website-lead-feed.pages.dev/",
    geo: "https://af-b2b-funding-tenders-geo.pages.dev/"
  };

  var STORAGE_KEY = "averafield_license_key";
  var LEGACY_STORAGE_KEY = "autofactory_license_key";

  var extApi = (typeof browser !== "undefined" && browser.runtime)
    ? browser
    : ((typeof chrome !== "undefined" && chrome.runtime) ? chrome : null);

  var domainInput = document.getElementById("domain-input");
  var auditForm = document.getElementById("audit-form");
  var scanBtn = document.getElementById("scan-btn");
  var statusBanner = document.getElementById("status-banner");
  var licenseBox = document.getElementById("license-details");
  var licenseInput = document.getElementById("license-input");
  var licenseStatus = document.getElementById("license-status");
  var saveLicenseBtn = document.getElementById("save-license-btn");
  var clearLicenseBtn = document.getElementById("clear-license-btn");
  var actionBar = document.getElementById("action-bar");
  var copyNoteBtn = document.getElementById("copy-note-btn");
  var portalCtaLink = document.getElementById("portal-cta-link");

  var panels = {
    dns: document.getElementById("panel-dns"),
    tech: document.getElementById("panel-tech"),
    geo: document.getElementById("panel-geo")
  };

  var tabButtons = [
    document.getElementById("tab-dns"),
    document.getElementById("tab-tech"),
    document.getElementById("tab-geo")
  ];

  var activeTab = "dns";
  var scannedDomain = "";
  var currentLicenseKey = "";
  var resultCache = {};
  var copyResetTimer = null;

  function setStatus(message, isError) {
    if (!message) {
      statusBanner.classList.add("hidden");
      statusBanner.classList.remove("error");
      statusBanner.textContent = "";
      return;
    }
    statusBanner.textContent = message;
    statusBanner.classList.remove("hidden");
    if (isError) {
      statusBanner.classList.add("error");
    } else {
      statusBanner.classList.remove("error");
    }
  }

  function setDot(id, state) {
    var el = document.getElementById(id);
    if (el) el.className = "dot " + state;
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = String(text);
  }

  function clearChildren(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function updateLicenseBadge(key) {
    currentLicenseKey = (key || "").trim();
    if (currentLicenseKey) {
      licenseStatus.textContent = "Pro Saved";
      licenseStatus.classList.add("pro");
    } else {
      licenseStatus.textContent = "Free";
      licenseStatus.classList.remove("pro");
    }
  }

  function isPrivateOrLocalHost(host) {
    if (!host) return true;
    if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) return true;
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return true;
    if (host.indexOf(":") !== -1 || host.charAt(0) === "[") return true;
    return false;
  }

  function normalizeDomain(raw) {
    var s = (raw || "").trim().toLowerCase();
    if (!s) return "";
    if (s.indexOf("://") !== -1) {
      try {
        var parsed = new URL(s);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
        s = parsed.hostname.toLowerCase();
      } catch (_e) {
        return "";
      }
    }
    s = s.replace(/^www\./, "").replace(/\/.*$/, "").replace(/:\d+$/, "");
    if (isPrivateOrLocalHost(s)) return "";
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(s)) {
      return "";
    }
    return s;
  }

  function hideAllPanels() {
    panels.dns.classList.add("hidden");
    panels.tech.classList.add("hidden");
    panels.geo.classList.add("hidden");
  }

  function updatePortalLink() {
    portalCtaLink.href = PORTAL_LINKS[activeTab] || PORTAL_LINKS.dns;
    if (activeTab === "dns") {
      licenseBox.classList.remove("hidden");
    } else {
      licenseBox.classList.add("hidden");
    }
  }

  function renderDnsResult(data) {
    var grade = String(data.grade || "-").toUpperCase();
    var score = Number(data.deliverability_score || 0);
    var bulk = String(data.bulk_sender_2025_status || "UNKNOWN").toUpperCase();

    var gradeBadge = document.getElementById("dns-grade-badge");
    gradeBadge.textContent = grade;
    gradeBadge.className = "grade-circle " + (score >= 80 ? "ok" : score >= 55 ? "warn" : "bad");

    setText("dns-domain", data.domain || "-");
    setText("dns-score-val", String(score));
    setText("dns-provider-val", data.mail_provider || "Unknown");

    var bulkBadge = document.getElementById("dns-bulk-badge");
    if (bulk === "COMPLIANT") {
      bulkBadge.textContent = "2025 COMPLIANT";
      bulkBadge.className = "status-pill ok";
    } else {
      bulkBadge.textContent = bulk.replace(/_/g, " ");
      bulkBadge.className = "status-pill bad";
    }

    var spfLookups = Number(data.spf_lookups || 0);
    if (!data.spf_present) {
      setDot("dot-spf", "bad");
      setText("val-spf", "Missing");
      setText("note-spf", "No SPF TXT record");
    } else if (data.spf_exceeds_10_lookups || data.multiple_spf_records || data.spf_cycle_detected) {
      setDot("dot-spf", "bad");
      setText("val-spf", spfLookups + "/10 (FAIL)");
      setText("note-spf", data.multiple_spf_records ? "Multiple SPF records" : (data.spf_cycle_detected ? "Include cycle" : "Exceeds RFC 7208 limit"));
    } else {
      setDot("dot-spf", data.spf_ptr_deprecated ? "warn" : "ok");
      setText("val-spf", spfLookups + "/10 (" + (data.spf_all_policy || "?") + ")");
      setText("note-spf", data.spf_ptr_deprecated ? "Deprecated ptr found" : "RFC 7208 valid");
    }

    var found = Array.isArray(data.dkim_selectors_found) ? data.dkim_selectors_found : [];
    var probed = Array.isArray(data.dkim_selectors_probed) ? data.dkim_selectors_probed : [];
    if (data.dkim_present && found.length > 0) {
      setDot("dot-dkim", "ok");
      setText("val-dkim", found.length + " Active");
      setText("note-dkim", found.slice(0, 3).join(", "));
    } else {
      setDot("dot-dkim", "bad");
      setText("val-dkim", "Not Found");
      setText("note-dkim", probed.length + " selectors probed");
    }

    var policy = String(data.dmarc_policy || "none").toLowerCase();
    if (!data.dmarc_present) {
      setDot("dot-dmarc", "bad");
      setText("val-dmarc", "Missing");
      setText("note-dmarc", "No _dmarc TXT record");
    } else if (policy === "reject" || policy === "quarantine") {
      setDot("dot-dmarc", data.dmarc_rua ? "ok" : "warn");
      setText("val-dmarc", "p=" + policy + " (" + (data.dmarc_pct !== undefined ? data.dmarc_pct : 100) + "%)");
      setText("note-dmarc", data.dmarc_rua ? "rua reporting active" : "Missing rua= report");
    } else {
      setDot("dot-dmarc", "warn");
      setText("val-dmarc", "p=" + policy);
      setText("note-dmarc", "Monitor only");
    }

    var mtaMode = String(data.mta_sts_mode || "missing");
    var tlsRpt = Boolean(data.tls_rpt_present);
    if (data.mta_sts_dns_present && mtaMode === "enforce" && tlsRpt) {
      setDot("dot-mtasts", "ok");
      setText("val-mtasts", "Enforce + RPT");
      setText("note-mtasts", "max_age=" + (data.mta_sts_max_age || "-"));
    } else if (data.mta_sts_dns_present || tlsRpt) {
      setDot("dot-mtasts", "warn");
      setText("val-mtasts", data.mta_sts_dns_present ? mtaMode : "TLS-RPT only");
      setText("note-mtasts", "MTA-STS:" + (data.mta_sts_dns_present ? "Y" : "N") + " RPT:" + (tlsRpt ? "Y" : "N"));
    } else {
      setDot("dot-mtasts", "bad");
      setText("val-mtasts", "Missing");
      setText("note-mtasts", "No _mta-sts / _smtp._tls");
    }

    if (data.bimi_present) {
      setDot("dot-bimi", data.bimi_vmc_present ? "ok" : "warn");
      setText("val-bimi", data.bimi_vmc_present ? "BIMI + VMC" : "Logo Only");
      setText("note-bimi", data.bimi_vmc_present ? "Verified mark cert" : "No VMC detected");
    } else {
      setDot("dot-bimi", "warn");
      setText("val-bimi", "Not Set");
      setText("note-bimi", "Optional brand logo");
    }

    var mxCount = Number(data.mx_count || 0);
    var caaPresent = Boolean(data.caa_present);
    setDot("dot-caa", caaPresent && mxCount > 0 ? "ok" : "warn");
    setText("val-caa", "CAA:" + (caaPresent ? "Y" : "N") + " MX:" + mxCount);
    setText("note-caa", mxCount > 0 ? "Mail routing found" : "No MX records");

    var remWrap = document.getElementById("dns-rem-wrap");
    var remList = document.getElementById("dns-rem-list");
    clearChildren(remList);
    var actions = Array.isArray(data.remediation_actions) ? data.remediation_actions : [];
    if (actions.length > 0) {
      actions.slice(0, 5).forEach(function (act) {
        var li = document.createElement("li");
        li.textContent = String(act);
        remList.appendChild(li);
      });
      remWrap.classList.remove("hidden");
    } else {
      remWrap.classList.add("hidden");
    }

    hideAllPanels();
    panels.dns.classList.remove("hidden");
    actionBar.classList.remove("hidden");
  }

  function renderTechResult(data) {
    var score = Number(data.intent_score || 0);
    var httpStatus = data.http_status !== undefined ? String(data.http_status) : "-";
    var cms = String(data.cms_or_platform || "Custom HTML");
    var gaps = Array.isArray(data.missing_signals) ? data.missing_signals : [];
    var stack = Array.isArray(data.detected_stack) ? data.detected_stack : [];

    var badge = document.getElementById("tech-score-badge");
    badge.textContent = String(score);
    badge.className = "grade-circle " + (score >= 70 ? "bad" : score >= 40 ? "warn" : "ok");

    setText("tech-domain", data.domain || "-");
    setText("tech-score-val", String(score));
    setText("tech-http-val", httpStatus);
    setText("tech-cms-badge", cms);

    setDot("dot-h1", data.has_h1 ? "ok" : "bad");
    setText("val-h1", data.has_h1 ? "Present" : "Missing");
    setText("note-h1", data.has_h1 ? "Primary heading found" : "SEO structure gap");

    setDot("dot-meta", data.has_meta_description ? "ok" : "warn");
    setText("val-meta", data.has_meta_description ? "Present" : "Missing");
    setText("note-meta", data.has_meta_description ? "Snippet tag active" : "Search CTR gap");

    setDot("dot-tech-ld", data.has_json_ld ? "ok" : "warn");
    setText("val-tech-ld", data.has_json_ld ? "Present" : "Missing");
    setText("note-tech-ld", data.has_json_ld ? "Structured data found" : "Rich snippet gap");

    setDot("dot-gaps", gaps.length === 0 ? "ok" : (gaps.length <= 2 ? "warn" : "bad"));
    setText("val-gaps", gaps.length + " Detected");
    setText("note-gaps", gaps.length === 0 ? "Stack looks mature" : "Service opportunities");

    var stackWrap = document.getElementById("tech-stack-wrap");
    var stackPills = document.getElementById("tech-stack-pills");
    clearChildren(stackPills);
    if (stack.length > 0) {
      stack.slice(0, 10).forEach(function (item) {
        var chip = document.createElement("span");
        chip.className = "stack-chip";
        chip.textContent = String(item);
        stackPills.appendChild(chip);
      });
      stackWrap.classList.remove("hidden");
    } else {
      stackWrap.classList.add("hidden");
    }

    var gapsWrap = document.getElementById("tech-gaps-wrap");
    var gapsList = document.getElementById("tech-gaps-list");
    clearChildren(gapsList);
    if (gaps.length > 0) {
      gaps.slice(0, 5).forEach(function (g) {
        var li = document.createElement("li");
        li.textContent = String(g);
        gapsList.appendChild(li);
      });
      gapsWrap.classList.remove("hidden");
    } else {
      gapsWrap.classList.add("hidden");
    }

    var pitchWrap = document.getElementById("tech-pitch-wrap");
    if (data.agency_pitch_angle) {
      setText("tech-pitch-text", String(data.agency_pitch_angle));
      pitchWrap.classList.remove("hidden");
    } else {
      pitchWrap.classList.add("hidden");
    }

    hideAllPanels();
    panels.tech.classList.remove("hidden");
    actionBar.classList.remove("hidden");
  }

  function renderGeoResult(data) {
    var score = Number(data.geo_score || 0);
    var grade = String(data.grade || "-").toUpperCase();
    var httpStatus = data.http_status !== undefined ? String(data.http_status) : "-";
    var gaps = Array.isArray(data.missing_signals) ? data.missing_signals : [];

    var gradeBadge = document.getElementById("geo-grade-badge");
    gradeBadge.textContent = grade;
    gradeBadge.className = "grade-circle " + (score >= 80 ? "ok" : score >= 50 ? "warn" : "bad");

    setText("geo-domain", data.domain || "-");
    setText("geo-score-val", String(score));
    setText("geo-http-badge", "HTTP " + httpStatus);

    setDot("dot-llms", data.has_llms_txt ? "ok" : "bad");
    setText("val-llms", data.has_llms_txt ? "Found" : "Missing");
    setText("note-llms", data.has_llms_txt ? "AI summary manifest" : "No /llms.txt file");

    setDot("dot-sec", data.has_security_txt ? "ok" : "warn");
    setText("val-sec", data.has_security_txt ? "Found" : "Missing");
    setText("note-sec", data.has_security_txt ? "RFC 9116 active" : "No security.txt");

    setDot("dot-gpt", data.gptbot_allowed ? "ok" : "bad");
    setText("val-gpt", data.gptbot_allowed ? "Allowed" : "Blocked");
    setText("note-gpt", "robots.txt check");

    setDot("dot-claude", data.claudebot_allowed ? "ok" : "bad");
    setText("val-claude", data.claudebot_allowed ? "Allowed" : "Blocked");
    setText("note-claude", "robots.txt check");

    setDot("dot-pplx", data.perplexitybot_allowed ? "ok" : "bad");
    setText("val-pplx", data.perplexitybot_allowed ? "Allowed" : "Blocked");
    setText("note-pplx", "robots.txt check");

    var hsts = Boolean(data.hsts_enabled);
    var ld = Boolean(data.has_json_ld);
    setDot("dot-geo-sec", hsts && ld ? "ok" : (hsts || ld ? "warn" : "bad"));
    setText("val-geo-sec", "HSTS:" + (hsts ? "Y" : "N") + " LD:" + (ld ? "Y" : "N"));
    setText("note-geo-sec", hsts && ld ? "Trust signals active" : "Header / schema gap");

    var gapsWrap = document.getElementById("geo-gaps-wrap");
    var gapsList = document.getElementById("geo-gaps-list");
    clearChildren(gapsList);
    if (gaps.length > 0) {
      gaps.slice(0, 5).forEach(function (g) {
        var li = document.createElement("li");
        li.textContent = String(g);
        gapsList.appendChild(li);
      });
      gapsWrap.classList.remove("hidden");
    } else {
      gapsWrap.classList.add("hidden");
    }

    var pitchWrap = document.getElementById("geo-pitch-wrap");
    if (data.pitch_angle) {
      setText("geo-pitch-text", String(data.pitch_angle));
      pitchWrap.classList.remove("hidden");
    } else {
      pitchWrap.classList.add("hidden");
    }

    hideAllPanels();
    panels.geo.classList.remove("hidden");
    actionBar.classList.remove("hidden");
  }

  function renderCached(tab, data) {
    if (tab === "dns") renderDnsResult(data);
    else if (tab === "tech") renderTechResult(data);
    else renderGeoResult(data);
  }

  function buildCopyNote() {
    if (!scannedDomain) return "";
    var cacheKey = scannedDomain + "::" + activeTab;
    var data = resultCache[cacheKey];
    if (!data) return "";

    if (activeTab === "dns") {
      var fixes = Array.isArray(data.remediation_actions) ? data.remediation_actions.slice(0, 2).join("; ") : "Review SPF/DMARC setup";
      return [
        "Email Deliverability X-Ray — " + data.domain,
        "Score: " + data.deliverability_score + "/100 (Grade " + data.grade + ") · 2025 Bulk-Sender: " + data.bulk_sender_2025_status,
        "Top fix: " + (fixes || "None detected"),
        "Free 3s live check & 5-row sample: " + PORTAL_LINKS.dns
      ].join("\n");
    }
    if (activeTab === "tech") {
      var gaps = Array.isArray(data.missing_signals) ? data.missing_signals.slice(0, 3).join(", ") : "None";
      return [
        "Website Tech & Growth Gap X-Ray — " + data.domain,
        "Platform: " + (data.cms_or_platform || "Custom HTML") + " · Intent Score: " + data.intent_score + "/100",
        "Signals missing: " + (gaps || "None") + (data.agency_pitch_angle ? " — " + data.agency_pitch_angle : ""),
        "Free live feed & 5-row sample: " + PORTAL_LINKS.tech
      ].join("\n");
    }
    var gGaps = Array.isArray(data.missing_signals) ? data.missing_signals.slice(0, 3).join(", ") : "None";
    return [
      "AI Search & Security Readiness X-Ray — " + data.domain,
      "GEO Score: " + data.geo_score + "/100 (Grade " + data.grade + ") · llms.txt: " + (data.has_llms_txt ? "Yes" : "Missing") + " · security.txt: " + (data.has_security_txt ? "Yes" : "Missing"),
      "Gap note: " + (gGaps || "None") + (data.pitch_angle ? " — " + data.pitch_angle : ""),
      "Free live check & 5-row sample: " + PORTAL_LINKS.geo
    ].join("\n");
  }

  function runAudit(rawDomain, tabOverride) {
    var targetTab = tabOverride || activeTab;
    var domain = normalizeDomain(rawDomain);
    if (!domain) {
      setStatus("Enter a valid public domain (for example: cloudflare.com).", true);
      hideAllPanels();
      actionBar.classList.add("hidden");
      return;
    }

    domainInput.value = domain;
    scannedDomain = domain;
    var cacheKey = domain + "::" + targetTab;
    if (resultCache[cacheKey]) {
      setStatus("", false);
      renderCached(targetTab, resultCache[cacheKey]);
      return;
    }

    scanBtn.disabled = true;
    scanBtn.textContent = "...";
    var labelMap = {
      dns: "Checking public DNS (SPF/DKIM/DMARC/MTA-STS/BIMI)...",
      tech: "Checking public homepage stack & growth gaps...",
      geo: "Checking AI crawlers, llms.txt & security.txt..."
    };
    setStatus(labelMap[targetTab] || "Scanning...", false);

    var headers = { "Accept": "application/json" };
    if (targetTab === "dns" && currentLicenseKey) {
      headers["X-License-Key"] = currentLicenseKey;
    }

    var url = API_ENDPOINTS[targetTab] + "?domain=" + encodeURIComponent(domain);
    fetch(url, { method: "GET", headers: headers })
      .then(function (resp) {
        if (!resp.ok) {
          throw new Error("API returned HTTP " + resp.status);
        }
        return resp.json();
      })
      .then(function (data) {
        resultCache[cacheKey] = data;
        setStatus("", false);
        if (targetTab === activeTab) {
          renderCached(targetTab, data);
        }
      })
      .catch(function (err) {
        hideAllPanels();
        actionBar.classList.add("hidden");
        setStatus("Scan failed: " + (err && err.message ? err.message : String(err)), true);
      })
      .finally(function () {
        scanBtn.disabled = false;
        scanBtn.textContent = "Scan";
      });
  }

  function switchTab(nextTab) {
    if (nextTab === activeTab) return;
    activeTab = nextTab;
    tabButtons.forEach(function (btn) {
      var isCurrent = btn.getAttribute("data-tab") === nextTab;
      btn.classList.toggle("active", isCurrent);
      btn.setAttribute("aria-selected", isCurrent ? "true" : "false");
    });
    updatePortalLink();

    var typed = normalizeDomain(domainInput.value);
    if (scannedDomain && typed === scannedDomain) {
      runAudit(scannedDomain, nextTab);
    } else {
      hideAllPanels();
      actionBar.classList.add("hidden");
      if (typed) {
        setStatus("Ready — click Scan to inspect " + typed + " (" + nextTab.toUpperCase() + ").", false);
      } else {
        setStatus("Enter a public domain and click Scan.", false);
      }
    }
  }

  function storageGet(keys, cb) {
    if (!extApi || !extApi.storage || !extApi.storage.local) {
      cb({});
      return;
    }
    try {
      var res = extApi.storage.local.get(keys, function (items) {
        cb(items || {});
      });
      if (res && typeof res.then === "function") {
        res.then(function (items) { cb(items || {}); }).catch(function () { cb({}); });
      }
    } catch (_e) {
      cb({});
    }
  }

  function storageSet(payload, cb) {
    if (!extApi || !extApi.storage || !extApi.storage.local) {
      cb();
      return;
    }
    try {
      var res = extApi.storage.local.set(payload, function () { cb(); });
      if (res && typeof res.then === "function") {
        res.then(function () { cb(); }).catch(function () { cb(); });
      }
    } catch (_e) {
      cb();
    }
  }

  function storageRemove(keys, cb) {
    if (!extApi || !extApi.storage || !extApi.storage.local) {
      cb();
      return;
    }
    try {
      var res = extApi.storage.local.remove(keys, function () { cb(); });
      if (res && typeof res.then === "function") {
        res.then(function () { cb(); }).catch(function () { cb(); });
      }
    } catch (_e) {
      cb();
    }
  }

  function readActiveTabDomain(cb) {
    if (!extApi || !extApi.tabs || !extApi.tabs.query) {
      cb("");
      return;
    }
    try {
      var res = extApi.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        var tab = tabs && tabs[0];
        cb(tab && tab.url ? normalizeDomain(tab.url) : "");
      });
      if (res && typeof res.then === "function") {
        res.then(function (tabs) {
          var tab = tabs && tabs[0];
          cb(tab && tab.url ? normalizeDomain(tab.url) : "");
        }).catch(function () { cb(""); });
      }
    } catch (_e) {
      cb("");
    }
  }

  auditForm.addEventListener("submit", function (e) {
    e.preventDefault();
    runAudit(domainInput.value, activeTab);
  });

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTab(btn.getAttribute("data-tab"));
    });
  });

  copyNoteBtn.addEventListener("click", function () {
    var note = buildCopyNote();
    if (!note) return;
    var done = function () {
      copyNoteBtn.textContent = "Copied!";
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(function () {
        copyNoteBtn.textContent = "Copy Pitch / Fix Note";
      }, 1800);
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(note).then(done).catch(function () {
        setStatus("Clipboard blocked — copy manually from the card above.", true);
      });
    } else {
      setStatus("Clipboard unavailable in this browser context.", true);
    }
  });

  saveLicenseBtn.addEventListener("click", function () {
    var key = licenseInput.value.trim();
    var payload = {};
    payload[STORAGE_KEY] = key;
    storageSet(payload, function () {
      updateLicenseBadge(key);
      if (scannedDomain) delete resultCache[scannedDomain + "::dns"];
      setStatus(key ? "Pro X-License-Key saved locally for MailAuth (#02)." : "Cleared license key.", false);
    });
  });

  clearLicenseBtn.addEventListener("click", function () {
    licenseInput.value = "";
    storageRemove([STORAGE_KEY, LEGACY_STORAGE_KEY], function () {
      updateLicenseBadge("");
      if (scannedDomain) delete resultCache[scannedDomain + "::dns"];
      setStatus("License key cleared from local browser storage.", false);
    });
  });

  function init() {
    updatePortalLink();
    storageGet([STORAGE_KEY, LEGACY_STORAGE_KEY], function (items) {
      var saved = String(items[STORAGE_KEY] || items[LEGACY_STORAGE_KEY] || "");
      licenseInput.value = saved;
      updateLicenseBadge(saved);
      readActiveTabDomain(function (domain) {
        if (domain) {
          domainInput.value = domain;
          setStatus("Active tab pre-filled — click Scan to inspect " + domain + " (0 history logged).", false);
        } else {
          setStatus("Enter any public domain and click Scan (0% AI, 0 history logged).", false);
        }
      });
    });
  }

  init();
})();
