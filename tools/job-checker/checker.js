const API = "https://signalforge-api-dag5.onrender.com";
const form = document.getElementById("form");
const input = document.getElementById("url");
const submit = document.getElementById("submit");
const statusEl = document.getElementById("status");
const results = document.getElementById("results");
const unavailable = document.getElementById("unavailable");
const rows = document.getElementById("rows");
const summary = document.getElementById("summary");
const filter = document.getElementById("filter");
const csvBtn = document.getElementById("csv");
const copyBtn = document.getElementById("copy");

let warmed = false;
let busy = false;
let current = null;
let boardUrl = "";

function setStatus(text) { statusEl.textContent = text; }

function showUnavailable() {
  unavailable.hidden = false;
  results.hidden = true;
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
    const s = await fetch(API + "/public/v1/job-check", { signal: ctrl.signal });
    if (s.ok) {
      const body = await s.json();
      if (body.enabled === false) {
        showUnavailable();
        setStatus("The free job checker is temporarily unavailable.");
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

document.querySelectorAll("[data-example]").forEach((btn) => {
  btn.addEventListener("click", () => {
    input.value = btn.getAttribute("data-example");
    input.focus();
  });
});

function text(value) {
  return value == null || value === "" ? "—" : String(value);
}

function locationText(job) {
  const loc = text(job.location);
  if (job.isRemote === true && loc !== "—" && !/remote/i.test(loc)) return loc + " · Remote";
  if (job.isRemote === true && loc === "—") return "Remote";
  return loc;
}

function safeHref(url) {
  if (typeof url !== "string") return null;
  try {
    const u = new URL(url);
    if (u.protocol === "https:") return u.href;
  } catch (e) {}
  return null;
}

function visibleJobs() {
  if (!current) return [];
  const q = filter.value.trim().toLowerCase();
  if (!q) return current.jobs;
  return current.jobs.filter((job) => [job.title, job.department, job.location].some((v) => String(v || "").toLowerCase().includes(q)));
}

function render() {
  const jobs = visibleJobs();
  rows.replaceChildren();
  for (const job of jobs) {
    const tr = document.createElement("tr");
    const title = document.createElement("td");
    title.textContent = text(job.title);
    const dept = document.createElement("td");
    dept.textContent = text(job.department);
    const loc = document.createElement("td");
    loc.textContent = locationText(job);
    const posted = document.createElement("td");
    posted.textContent = text(job.publishedAt);
    const link = document.createElement("td");
    const href = safeHref(job.url);
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.rel = "noopener noreferrer";
      a.target = "_blank";
      a.textContent = "View job";
      link.appendChild(a);
    } else {
      link.textContent = "—";
    }
    tr.append(title, dept, loc, posted, link);
    rows.appendChild(tr);
  }
  csvBtn.disabled = jobs.length === 0;
}

function csvCell(value) {
  let s = value == null ? "" : String(value);
  if (/^[\s\u0000-\u001f]*[=+\-@]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}

function downloadCsv() {
  if (!current) return;
  const jobs = visibleJobs();
  const header = ["company", "ATS", "title", "department", "location", "remote", "employment type", "posted", "URL"];
  const lines = [header.map(csvCell).join(",")];
  for (const job of jobs) {
    lines.push([
      current.board.companyName,
      current.board.platform,
      job.title,
      job.department,
      job.location,
      job.isRemote == null ? "" : job.isRemote ? "yes" : "no",
      job.employmentType,
      job.publishedAt,
      job.url,
    ].map(csvCell).join(","));
  }
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const slug = (current.board.slug || "jobs").replace(/[^a-z0-9_-]+/gi, "-");
  a.download = slug + "-jobs.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

csvBtn.addEventListener("click", downloadCsv);
filter.addEventListener("input", render);
copyBtn.addEventListener("click", async () => {
  if (!boardUrl) return;
  try {
    await navigator.clipboard.writeText(boardUrl);
    setStatus("Board URL copied.");
  } catch (e) {
    setStatus(boardUrl);
  }
});

function messageFor(status, body) {
  const code = body && body.error && body.error.code;
  const msg = body && body.error && body.error.message;
  if (code === "checker_disabled") return "The free job checker is temporarily unavailable.";
  if (msg) return msg;
  if (status === 429) return "You've reached the free limit. Try again later.";
  return "The checker could not complete this request. Try again.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy) return;
  const url = input.value.trim();
  if (!url) {
    setStatus("Enter a valid job board URL.");
    return;
  }
  busy = true;
  submit.disabled = true;
  results.hidden = true;
  unavailable.hidden = true;
  setStatus("Checking openings…");
  const wake = setTimeout(() => setStatus("Waking up the free checker. This can take up to a minute."), 3000);
  const ctrl = new AbortController();
  const stop = setTimeout(() => ctrl.abort(), 75000);
  try {
    const r = await fetch(API + "/public/v1/job-check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
      signal: ctrl.signal,
    });
    let body = null;
    try { body = await r.json(); } catch (e) { body = null; }
    if (r.status === 503 && body && body.error && body.error.code === "checker_disabled") {
      showUnavailable();
      setStatus("The free job checker is temporarily unavailable.");
      return;
    }
    if (!r.ok) {
      setStatus(messageFor(r.status, body));
      return;
    }
    current = body.data;
    boardUrl = current.board && current.board.url ? current.board.url : url;
    const name = current.board.companyName || current.board.slug;
    let line = name + ": " + current.returnedCount + " opening" + (current.returnedCount === 1 ? "" : "s") + " shown.";
    if (current.truncated) line += " Showing 50 openings. See the original board for all jobs.";
    summary.textContent = line;
    filter.value = "";
    render();
    results.hidden = false;
    setStatus("");
  } catch (e) {
    setStatus("The checker took too long to respond. Try again.");
  } finally {
    clearTimeout(wake);
    clearTimeout(stop);
    busy = false;
    submit.disabled = false;
  }
});
