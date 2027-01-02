(function () {
  "use strict";

  var API_BASE = "https://email-deliverability-dns-mcp.autofactory-radar.workers.dev/v1/audit";
  var STORAGE_KEY = "autofactory_license_key";

  var domainInput = document.getElementById("domain-input");
  var auditForm = document.getElementById("audit-form");
  var scanBtn = document.getElementById("scan-btn");
  var statusBanner = document.getElementById("status-banner");
  var resultsEl = document.getElementById("results");

  var licenseInput = document.getElementById("license-input");
  var licenseStatus = document.getElementById("license-status");
  var saveLicenseBtn = document.getElementById("save-license-btn");
  var clearLicenseBtn = document.getElementById("clear-license-btn");
  var themeToggleBtn = document.getElementById("theme-toggle");

  function applyTheme(t) {
    var mode = t === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    if (themeToggleBtn) themeToggleBtn.textContent = mode === "dark" ? "Light" : "Dark";
  }

  try {
    applyTheme(localStorage.getItem("af_v3_theme") || "light");
  } catch (e) {
    applyTheme("light");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "light";
      var next = cur === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("af_v3_theme", next); } catch (e) {}
    });
  }

  var currentLicenseKey = "";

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

  function normalizeDomain(raw) {
    var s = (raw || "").trim().toLowerCase();
    if (!s) return "";
    if (s.indexOf("://") !== -1) {
      try {
        s = new URL(s).hostname.toLowerCase();
      } catch (e) {
        return "";
      }
    }
    s = s.replace(/^www\./, "").replace(/\/.*$/, "").replace(/:\d+$/, "");
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(s)) {
      return "";
    }
    return s;
  }

  function setDot(id, state) {
    var el = document.getElementById(id);
    el.className = "dot " + state;
  }

  function setText(id, text) {
    document.getElementById(id).textContent = text;
  }

  function renderResult(data) {
    var grade = String(data.grade || "-").toUpperCase();
    var score = Number(data.deliverability_score || 0);
    var bulk = String(data.bulk_sender_2025_status || "UNKNOWN").toUpperCase();

    var gradeBadge = document.getElementById("grade-badge");
    gradeBadge.textContent = grade;
    gradeBadge.className = "grade-circle " + (score >= 80 ? "ok" : score >= 55 ? "warn" : "bad");

    setText("res-domain", data.domain || "-");
    setText("score-val", String(score));
    setText("provider-val", data.mail_provider || "Unknown");

    var bulkBadge = document.getElementById("bulk-badge");
    if (bulk === "COMPLIANT") {
      bulkBadge.textContent = "2025 COMPLIANT";
      bulkBadge.className = "bulk-badge ok";
    } else {
      bulkBadge.textContent = bulk.replace(/_/g, " ");
      bulkBadge.className = "bulk-badge bad";
    }

    // SPF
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

    // DKIM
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

    // DMARC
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

    // MTA-STS & TLS-RPT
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

    // BIMI
    if (data.bimi_present) {
      setDot("dot-bimi", data.bimi_vmc_present ? "ok" : "warn");
      setText("val-bimi", data.bimi_vmc_present ? "BIMI + VMC" : "Logo Only");
      setText("note-bimi", data.bimi_vmc_present ? "Verified mark cert" : "No VMC detected");
    } else {
      setDot("dot-bimi", "warn");
      setText("val-bimi", "Not Set");
      setText("note-bimi", "Optional brand logo");
    }

    // CAA & MX
    var mxCount = Number(data.mx_count || 0);
    var caaPresent = Boolean(data.caa_present);
    setDot("dot-caa", caaPresent && mxCount > 0 ? "ok" : "warn");
    setText("val-caa", "CAA:" + (caaPresent ? "Y" : "N") + " MX:" + mxCount);
    setText("note-caa", mxCount > 0 ? "Mail routing found" : "No MX records");

    // Remediation list
    var remWrap = document.getElementById("remediation-wrap");
    var remList = document.getElementById("remediation-list");
    while (remList.firstChild) {
      remList.removeChild(remList.firstChild);
    }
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

    resultsEl.classList.remove("hidden");
  }

  function runAudit(rawDomain) {
    var domain = normalizeDomain(rawDomain);
    if (!domain) {
      setStatus("Enter a valid public domain (for example: example.com).", true);
      resultsEl.classList.add("hidden");
      return;
    }

    domainInput.value = domain;
    scanBtn.disabled = true;
    scanBtn.textContent = "...";
    setStatus("Auditing " + domain + " via Cloudflare Edge DoH...", false);

    var headers = { "Accept": "application/json" };
    if (currentLicenseKey) {
      headers["X-License-Key"] = currentLicenseKey;
    }

    var url = API_BASE + "?domain=" + encodeURIComponent(domain);
    fetch(url, { method: "GET", headers: headers })
      .then(function (resp) {
        if (!resp.ok) {
          throw new Error("API returned HTTP " + resp.status);
        }
        return resp.json();
      })
      .then(function (data) {
        setStatus("", false);
        renderResult(data);
      })
      .catch(function (err) {
        resultsEl.classList.add("hidden");
        setStatus("Audit failed: " + (err && err.message ? err.message : String(err)), true);
      })
      .finally(function () {
        scanBtn.disabled = false;
        scanBtn.textContent = "Scan";
      });
  }

  auditForm.addEventListener("submit", function (e) {
    e.preventDefault();
    runAudit(domainInput.value);
  });

  saveLicenseBtn.addEventListener("click", function () {
    var key = licenseInput.value.trim();
    var payload = {};
    payload[STORAGE_KEY] = key;
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set(payload, function () {
        updateLicenseBadge(key);
        setStatus(key ? "Pro X-License-Key saved locally." : "Cleared license key.", false);
      });
    } else {
      updateLicenseBadge(key);
    }
  });

  clearLicenseBtn.addEventListener("click", function () {
    licenseInput.value = "";
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.remove(STORAGE_KEY, function () {
        updateLicenseBadge("");
        setStatus("License key cleared.", false);
      });
    } else {
      updateLicenseBadge("");
    }
  });

  function init() {
    var loadActiveTab = function () {
      if (typeof chrome !== "undefined" && chrome.tabs && chrome.tabs.query) {
        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
          var tab = tabs && tabs[0];
          var domain = tab && tab.url ? normalizeDomain(tab.url) : "";
          if (domain) {
            domainInput.value = domain;
            runAudit(domain);
          } else {
            setStatus("Open a website tab or enter a domain above to scan.", false);
          }
        });
      } else {
        setStatus("Enter a domain above to run a DNS X-Ray.", false);
      }
    };

    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get([STORAGE_KEY], function (res) {
        var saved = res && res[STORAGE_KEY] ? String(res[STORAGE_KEY]) : "";
        licenseInput.value = saved;
        updateLicenseBadge(saved);
        loadActiveTab();
      });
    } else {
      loadActiveTab();
    }
  }

  init();
})();
