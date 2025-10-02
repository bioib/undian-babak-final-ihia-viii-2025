// js/main.js — IHIA 2025 Undian Nomor Urut (cutting-edge)

let participants = [];
let pool = [];
let history = [];
let lastPick = null;

const displayEl = document.getElementById("display");
const displayNameEl = document.getElementById("displayName");
const displayMetaEl = document.getElementById("displayMeta");
const statusLabel = document.getElementById("statusLabel");
const poolCountEl = document.getElementById("poolCount");
const historyListEl = document.getElementById("historyList");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const undoBtn = document.getElementById("undoBtn");
const exportBtn = document.getElementById("exportBtn");

const fileInput = document.getElementById("fileInput");
const pasteArea = document.getElementById("pasteArea");
const importBtn = document.getElementById("importBtn");
const addSampleBtn = document.getElementById("addSampleBtn");
const participantsListEl = document.getElementById("participantsList");

const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const themeToggleBtn = document.getElementById("themeToggle");
const fsBtn = document.getElementById("fsBtn");

const celebrationSfx = document.getElementById("celebrationSfx");

let rolling = false;
let rollingTimer = null;

function updatePoolCount() {
  poolCountEl.textContent = pool.length;
}

function renderParticipants() {
  participantsListEl.innerHTML = "";
  participants.forEach((p, i) => {
    const div = document.createElement("div");
    div.className =
      "flex items-center gap-2 p-2 rounded border border-overlay2 bg-surface0";
    div.innerHTML = `
      <div class="w-8 h-8 rounded-full flex items-center justify-center font-semibold" style="background:${hashColor(
        p.id
      )}">${makeInitials(p.name)}</div>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-semibold truncate">${p.name}</div>
        <div class="text-xs text-subtext0 truncate">${
          p.institution
        } · <span class="font-mono">${p.id}</span></div>
      </div>
    `;
    participantsListEl.appendChild(div);
  });
}

function renderHistory() {
  historyListEl.innerHTML = "";
  if (history.length === 0) {
    historyListEl.innerHTML =
      '<div class="text-xs text-slate-400">Belum ada hasil.</div>';
    return;
  }
  history.forEach((h) => {
    const p = participants[h.idx];
    const item = document.createElement("div");
    item.className = "flex items-center gap-3 p-2 rounded bg-surface0";
    item.innerHTML = `
      <div class="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-base" style="background:${hashColor(
        p.id
      )}">${makeInitials(p.name)}</div>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-semibold text-text truncate">#${h.order} — ${
      p.name
    }</div>
        <div class="text-xs text-subtext0 truncate">${
          p.institution
        } · <span class="font-mono">${p.id}</span></div>
      </div>
      <div class="text-xs text-subtext0 text-right">${formatTime(h.t)}</div>
    `;
    historyListEl.appendChild(item);
  });
}

function updateDisplayFor(idx) {
  const p = participants[idx];
  const order = history.length + 1;
  displayNameEl.textContent = `Nomor Urut ${order}`;
  displayEl.textContent = p ? `${p.name}` : "—";
  // displayMetaEl.innerHTML = p
  //   ? `<div class="text-sm text-slate-500">${p.institution} · <span class="font-mono">${p.id}</span></div>`
  //   : "";
}

function finalizePick(idx) {
  if (idx === null || pool.length === 0) {
    displayEl.textContent = "Selesai";
    statusLabel.textContent = "Selesai";
    startBtn.disabled = true;
    stopBtn.disabled = true;
    resetBtn.disabled = false;
    return;
  }

  const pos = pool.indexOf(idx);
  if (pos > -1) pool.splice(pos, 1);

  const record = { idx, t: Date.now(), order: history.length + 1 };
  history.push(record);
  lastPick = record;

  statusLabel.textContent = "Selesai";
  displayNameEl.textContent = `Nomor Urut ${record.order}`;
  displayEl.textContent = participants[idx].name;
  // displayMetaEl.innerHTML = `<div class="text-sm text-slate-500">${participants[idx].institution} · <span class="font-mono">${participants[idx].id}</span></div>`;

  updatePoolCount();
  renderHistory();

  // Confetti + sound
  confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  if (celebrationSfx) {
    celebrationSfx.currentTime = 0;
    celebrationSfx.play().catch(() => {});
  }
}

function startRolling() {
  if (rolling || pool.length === 0) return;
  rolling = true;
  statusLabel.textContent = "Berjalan...";
  startBtn.disabled = true;
  stopBtn.disabled = false;
  let idx = null;
  rollingTimer = setInterval(() => {
    idx = pool[Math.floor(Math.random() * pool.length)];
    updateDisplayFor(idx);
  }, 60);
}

function stopRolling() {
  if (!rolling) return;
  clearInterval(rollingTimer);
  rollingTimer = null;
  rolling = false;
  stopBtn.disabled = true;
  setTimeout(() => {
    finalizePick(pool[Math.floor(Math.random() * pool.length)] ?? null);
    startBtn.disabled = false;
  }, 600);
}

function resetAll() {
  pool = participants.map((_, i) => i);
  history = [];
  lastPick = null;
  displayEl.textContent = "—";
  displayNameEl.textContent = "Tekan Mulai untuk mengacak";
  displayMetaEl.innerHTML = "";
  statusLabel.textContent = "Siap";
  updatePoolCount();
  renderHistory();
  startBtn.disabled = false;
  stopBtn.disabled = true;
}

function undoLast() {
  if (!lastPick) return;
  pool.push(lastPick.idx);
  history.pop();
  lastPick = null;
  updatePoolCount();
  renderHistory();
}

function exportCSV() {
  let csv = "order,id,name,institution,time\n";
  history.forEach((h) => {
    const p = participants[h.idx];
    csv += `${h.order},${p.id},"${p.name}","${p.institution}",${new Date(
      h.t
    ).toISOString()}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "undian.csv";
  a.click();
  URL.revokeObjectURL(url);
}

// Helpers
function makeInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
function hashColor(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  const c = (h & 0x00ffffff).toString(16).toUpperCase();
  return "#" + "00000".substring(0, 6 - c.length) + c;
}
function formatTime(ts) {
  return new Date(ts).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

// Sample
function loadSample() {
  participants = [
    { id: "P01", name: "RS TNI AL Mintohardjo", institution: "Jakarta" },
    { id: "P02", name: "PSC 119 Kota Cirebon", institution: "Cirebon" },
    { id: "P03", name: "Dinkes Badung", institution: "Bali" },
    { id: "P04", name: "RSPAL dr. Ramelan", institution: "Surabaya" },
  ];
  resetAll();
  renderParticipants();
}

// Parse CSV
function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  return lines.map((l) => {
    const [id, name, institution] = l.split(",");
    return {
      id: id.trim(),
      name: name.trim(),
      institution: institution?.trim() || "",
    };
  });
}

// Event bindings
startBtn.onclick = startRolling;
stopBtn.onclick = stopRolling;
resetBtn.onclick = resetAll;
undoBtn.onclick = undoLast;
exportBtn.onclick = exportCSV;
importBtn.onclick = () => {
  const pasted = pasteArea.value.trim();
  if (pasted) {
    participants = parseCSV(pasted);
    resetAll();
    renderParticipants();
  }
};
addSampleBtn.onclick = loadSample;
clearHistoryBtn.onclick = () => {
  history = [];
  renderHistory();
};
fileInput.onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    participants = parseCSV(ev.target.result);
    resetAll();
    renderParticipants();
  };
  reader.readAsText(file);
};
themeToggleBtn.onclick = () =>
  document.documentElement.classList.toggle("dark");
fsBtn.onclick = () => document.documentElement.requestFullscreen?.();

// document.addEventListener("keydown", (e) => {
//   if (e.code === "Space") {
//     e.preventDefault();
//     if (rolling) stopRolling();
//     else startRolling();
//   } else if (e.key === "r" || e.key === "R") {
//     resetAll();
//   } else if (e.key === "u" || e.key === "U") {
//     undoLast();
//   }
// });

// Init
loadSample();
