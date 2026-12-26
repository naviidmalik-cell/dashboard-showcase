const accounts = [
  { name: "Northbeam Freight", meta: "Logistics SaaS, Austin", type: "funding", signal: "Seed extension closed", detail: "Announced 6 days ago", person: "Maya Chen, VP Growth", fit: 94, pipeline: 38400, status: "Qualified" },
  { name: "ClinicLoop", meta: "Med spa software, Toronto", type: "hiring", signal: "Hiring 3 account executives", detail: "Posted this week", person: "Daniel Ross, Head of Sales", fit: 91, pipeline: 29750, status: "Qualified" },
  { name: "HarborLegal", meta: "Legal workflow, London", type: "tech", signal: "Moved to a new CRM", detail: "Detected 4 days ago", person: "Priya Shah, RevOps Lead", fit: 88, pipeline: 26120, status: "Research" },
  { name: "FleetNest", meta: "Fleet operations, Chicago", type: "hiring", signal: "Opened a second office", detail: "Lease signed in November", person: "Tom Alvarez, COO", fit: 86, pipeline: 24890, status: "Research" },
  { name: "DentalGrid", meta: "Dental practice SaaS, Denver", type: "funding", signal: "Pre-seed round closed", detail: "Announced 11 days ago", person: "Sara Iqbal, Founder", fit: 84, pipeline: 21300, status: "New signal" },
  { name: "RoofSignal", meta: "Home services platform, Dallas", type: "tech", signal: "Added online booking", detail: "Live since Monday", person: "Ben Carter, GM", fit: 81, pipeline: 19800, status: "New signal" }
];

const rows = document.querySelector("#rows");
const note = document.querySelector("#tableNote");
const toast = document.querySelector("#toast");
const money = value => "$" + value.toLocaleString("en-US");

function render(filter = "all") {
  const visible = accounts.filter(account => filter === "all" || account.type === filter);
  rows.innerHTML = visible.map(account => `
    <tr>
      <td class="account">${account.name}<small>${account.meta}</small></td>
      <td class="signal">${account.signal}<small>${account.detail}</small></td>
      <td>${account.person}</td>
      <td class="num fit">${account.fit}</td>
      <td class="num">${money(account.pipeline)}</td>
      <td><span class="status${account.status === "Qualified" ? "" : " muted"}">${account.status}</span></td>
    </tr>`).join("");
  note.textContent = `Showing ${visible.length} of 37 signal accounts. Invented concept data only.`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(item => item.classList.remove("active"));
    chip.classList.add("active");
    render(chip.dataset.filter);
  });
});

document.querySelector("#reviewBtn").addEventListener("click", () => {
  document.querySelector(".panel").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("Top accounts ranked by signal and fit.");
});

document.querySelector("#exportBtn").addEventListener("click", () => {
  showToast("Concept export ready: 37 CRM ready accounts.");
});

const palette = document.querySelector("#palette");
const paletteInput = document.querySelector("#paletteInput");
const paletteList = document.querySelector("#paletteList");
const commands = [
  "Open Northbeam Freight account",
  "Show funding signals",
  "Show hiring signals",
  "Export CRM ready list",
  "View weekly pipeline report"
];

function renderCommands(query = "") {
  const visible = commands.filter(command => command.toLowerCase().includes(query.toLowerCase()));
  paletteList.innerHTML = visible.map((command, index) =>
    `<li class="${index === 0 ? "selected" : ""}" data-command="${command}">${command}</li>`).join("");
  paletteList.querySelectorAll("li").forEach(item => {
    item.addEventListener("click", () => runCommand(item.dataset.command));
  });
}

function openPalette() {
  palette.hidden = false;
  paletteInput.value = "";
  renderCommands();
  paletteInput.focus();
}

function closePalette() {
  palette.hidden = true;
}

function runCommand(command) {
  closePalette();
  if (command.includes("funding")) document.querySelector('[data-filter="funding"]').click();
  if (command.includes("hiring")) document.querySelector('[data-filter="hiring"]').click();
  showToast(command + " selected.");
}

document.querySelector("#cmdBtn").addEventListener("click", openPalette);
paletteInput.addEventListener("input", event => renderCommands(event.target.value));
palette.addEventListener("click", event => { if (event.target === palette) closePalette(); });
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openPalette();
  }
  if (event.key === "Escape") closePalette();
  if (event.key === "Enter" && !palette.hidden) {
    const selected = paletteList.querySelector(".selected");
    if (selected) runCommand(selected.dataset.command);
  }
});

render();
