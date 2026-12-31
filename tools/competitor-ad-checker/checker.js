const API = "https://signalforge-api-dag5.onrender.com";
// Swap this single constant to the Apify listing URL once the ad monitor is public on Apify.
const MONITOR_URL = "https://rapidapi.com/signalforgehq1/api/google-ads-transparency-scraper-competitor-ad-monitor-api";

const form = document.getElementById("form");
const input = document.getElementById("advertiser");
const submit = document.getElementById("submit");
const statusEl = document.getElementById("status");
const results = document.getElementById("results");
const unavailable = document.getElementById("unavailable");
const rows = document.getElementById("rows");
const summary = document.getElementById("summary");
const csvBtn = document.getElementById("csv");
const copyBtn = document.getElementById("copy");
const retryBtn = document.getElementById("retry");
const UNAVAILABLE_MESSAGE = "The ad checker is temporarily unavailable. Try again shortly.";

let warmed = false;
let busy = false;
let current = null;
let advertiserValue = "";
let retryValue = "";

document.querySelectorAll("[data-monitor-link]").forEach((a) => { a.href = MONITOR_URL; });

function setStatus(text) { statusEl.textContent = text; }

function showRetry(value) {
  retryValue = value;
  document.getElementById("retry-wrap").hidden = false;
}

function showUnavailable(message) {
  unavailable.hidden = false;
  results.hidden = true;
  document.getElementById("unavailable-message").textContent = message || UNAVAILABLE_MESSAGE;
}

async function warm() {
  if (warmed) return;
  warmed = true;
  const timer = setTimeout(() => setStatus("Waking up the free checker. This can take up to a minute."), 3000);
  const ctrl = new AbortController();
  const stop = setTimeout(() => ctrl.abort(), 75000);
  try {
    const r = await fetch(API + "/health", { signal: ctrl.signal });
    if (!r.ok) throw new Error("health");
    const s = await fetch(API + "/public/v1/ad-check", { signal: ctrl.signal });
    if (s.ok) {
      const body = await s.json();
      if (body.enabled === false) {
        showUnavailable(UNAVAILABLE_MESSAGE);
        setStatus("");
        return;
      }
    }
    if (statusEl.textContent.startsWith("Waking")) setStatus("");
  } catch (e) {
    setStatus("The checker is taking longer than usual to start. Try again.");
  } finally {
    clearTimeout(timer);
    clearTimeout(stop);
  }
}

input.addEventListener("focus", warm);
warm();

document.querySelectorAll("[data-example]").forEach((btn) => {
  btn.addEventListener("click", () => {
    input.value = btn.getAttribute("data-example");
    updateDomainHint();
    input.focus();
  });
});

function looksLikeDomain(value) {
  const v = String(value || "").trim();
  if (!v || /\s/.test(v) || /^AR\d{15,25}$/i.test(v)) return false;
  if (/^(?:https?:\/\/)?(?:[a-z0-9-]+\.)*adstransparency\.google\.com(?:\/|$)/i.test(v)) return false;
  return v.includes(".") || v.includes("://") || v.includes("/");
}

function updateDomainHint() {
  document.getElementById("domain-hint").hidden = !looksLikeDomain(input.value);
}

input.addEventListener("input", updateDomainHint);

function text(value) {
  return value == null || value === "" ? "—" : String(value);
}

function dateText(value) {
  if (typeof value !== "string" || !value) return "—";
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!m) return value;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(d.getTime())) return value;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear();
}

function formatText(value) {
  if (!value) return "—";
  const s = String(value).toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function safeHref(url) {
  if (typeof url !== "string") return null;
  try {
    const u = new URL(url);
    if (u.protocol === "https:" && u.hostname === "adstransparency.google.com") return u.href;
  } catch (e) {}
  return null;
}

function dateCell(value) {
  const td = document.createElement("td");
  td.className = "nowrap";
  td.textContent = dateText(value);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    const t = document.createElement("time");
    t.dateTime = value;
    t.textContent = td.textContent;
    td.replaceChildren(t);
  }
  return td;
}

function render() {
  const ads = current.ads || [];
  rows.replaceChildren();
  for (const ad of ads) {
    const tr = document.createElement("tr");
    const copy = document.createElement("td");
    copy.className = "ad-text";
    const href = safeHref(ad.transparencyUrl);
    const format = String(ad.format || "").toUpperCase();
    if (ad.text) {
      copy.textContent = ad.text;
    } else if (format === "IMAGE") {
      copy.textContent = "No text (image ad)";
    } else if (format === "VIDEO") {
      copy.textContent = "No text (video ad)";
    } else {
      copy.appendChild(document.createTextNode("Ad text not available — "));
      if (href) {
        const a = document.createElement("a");
        a.href = href;
        a.rel = "noopener noreferrer";
        a.target = "_blank";
        a.textContent = "view ad";
        copy.appendChild(a);
      } else {
        copy.appendChild(document.createTextNode("view ad"));
      }
    }
    const adv = document.createElement("td");
    adv.textContent = text(ad.advertiserName);
    const fmt = document.createElement("td");
    fmt.textContent = formatText(ad.format);
    const link = document.createElement("td");
    link.className = "nowrap";
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.rel = "noopener noreferrer";
      a.target = "_blank";
      a.textContent = "View ad";
      link.appendChild(a);
    } else {
      link.textContent = "—";
    }
    tr.append(copy, adv, fmt, dateCell(ad.firstShownAt), dateCell(ad.lastShownAt), link);
    rows.appendChild(tr);
  }
  csvBtn.disabled = ads.length === 0;
  const name = (current.advertiser && (current.advertiser.input || current.advertiser.value)) || advertiserValue;
  const isDomain = current.advertiser ? current.advertiser.kind === "domain" : looksLikeDomain(name);
  document.getElementById("results-domain-hint").hidden = !isDomain;
  document.getElementById("ads-caption").textContent = isDomain ? "Current Google ads pointing to this site" : "Current Google ads";
  let line = name + ": " + ads.length + " current ad" + (ads.length === 1 ? "" : "s") + " shown (up to 10).";
  if (ads.length === 0) line = "No current Google ads were found for " + name + " in the United States.";
  if (isDomain) {
    line = name + ": " + ads.length + " current ad" + (ads.length === 1 ? "" : "s") + " pointing to this site shown (up to 10).";
    if (ads.length === 0) line = name + ": no current Google ads pointing to this site were found in the United States.";
  }
  if (current.cached) line += " Saved result from an earlier check today.";
  summary.textContent = line;
  results.classList.toggle("empty", ads.length === 0);
}

function csvCell(value) {
  let s = value == null ? "" : String(value);
  if (/^[\s\u0000-\u001f]*[=+\-@]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}

csvBtn.addEventListener("click", () => {
  if (!current) return;
  const header = ["advertiser", "domain", "ad text", "format", "first shown", "last shown", "ad URL"];
  const lines = [header.map(csvCell).join(",")];
  for (const ad of current.ads || []) {
    lines.push([ad.advertiserName, ad.domain, ad.text, ad.format, ad.firstShownAt, ad.lastShownAt, ad.transparencyUrl].map(csvCell).join(","));
  }
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const slug = ((current.advertiser && current.advertiser.value) || "ads").replace(/[^a-z0-9_-]+/gi, "-");
  a.download = slug + "-google-ads.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

copyBtn.addEventListener("click", async () => {
  if (!advertiserValue) return;
  const copyStatus = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(advertiserValue);
    copyStatus.textContent = "Advertiser copied.";
  } catch (e) {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById("checked-advertiser"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "Advertiser selected. Copy it and paste it into the monitor.";
  }
});

function messageFor(status, body) {
  const msg = body && body.error && body.error.message;
  if (msg) return msg;
  return "The checker could not complete this request. Try again.";
}

retryBtn.addEventListener("click", () => {
  if (busy || !retryValue) return;
  input.value = retryValue;
  updateDomainHint();
  form.requestSubmit();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy) return;
  const value = input.value.trim();
  if (!value) {
    setStatus("Enter an advertiser domain or name.");
    return;
  }
  document.getElementById("copy-status").textContent = "";
  document.getElementById("retry-wrap").hidden = true;
  retryValue = "";
  busy = true;
  submit.disabled = true;
  results.hidden = true;
  unavailable.hidden = true;
  setStatus("Checking ads. This takes about 20 seconds.");
  const wake = setTimeout(() => setStatus("Still checking. A new check can take about 20 seconds, and waking the free checker can take up to a minute."), 25000);
  const ctrl = new AbortController();
  const stop = setTimeout(() => ctrl.abort(), 90000);
  try {
    const r = await fetch(API + "/public/v1/ad-check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ advertiser: value }),
      signal: ctrl.signal,
    });
    let body = null;
    try { body = await r.json(); } catch (e) { body = null; }
    if (r.status === 503) {
      const message = body && body.error && typeof body.error.message === "string" && body.error.message
        ? body.error.message : UNAVAILABLE_MESSAGE;
      showUnavailable(message);
      setStatus("");
      return;
    }
    if (r.status === 504) {
      setStatus(body && body.error && body.error.message ? body.error.message : "This check took too long. Try again.");
      showRetry(value);
      return;
    }
    if (!r.ok) {
      setStatus(messageFor(r.status, body));
      return;
    }
    current = body.data;
    advertiserValue = current.advertiser && current.advertiser.value ? current.advertiser.value : value;
    document.getElementById("checked-advertiser").textContent = advertiserValue;
    render();
    results.hidden = false;
    setStatus("");
  } catch (e) {
    if (ctrl.signal.aborted) {
      setStatus("This check took too long. Try again.");
      showRetry(value);
    } else {
      setStatus("The checker could not complete this request. Try again.");
    }
  } finally {
    clearTimeout(wake);
    clearTimeout(stop);
    busy = false;
    submit.disabled = false;
  }
});
