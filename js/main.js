/* Renders the page from the data in projects.js */

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tagsHtml = tags => (tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("");
const detailsHtml = p => [["What I built", p.built], ["The challenge", p.challenge], ["The result", p.result]]
  .filter(([, text]) => text)
  .map(([label, text]) => `<div class="detail"><dt class="mono">${label}</dt><dd>${esc(text)}</dd></div>`).join("");

/* ---------- Cards ---------- */
const registry = [];

function card(p, opts = {}) {
  const i = registry.push(p) - 1;
  const isLive = !p.video && !p.clip && !p.trailer && p.live;
  const media = p.thumb
    ? `<img src="${esc(p.thumb)}" alt="" loading="lazy"${p.thumbPos ? ` style="object-position:${esc(p.thumbPos)}"` : ""}>`
    : (isLive || p.trailer ? `<span class="card-letter">${esc(p.title.charAt(0))}</span>` : "");
  const badge = isLive ? `<span class="card-badge">${esc(p.liveLabel || "Open live")} ↗</span>`
                       : `<span class="card-play" aria-hidden="true">▶</span>`;
  const top = opts.top ? `<p class="mono role">${esc(p.role || "")}</p>` : "";
  const details = opts.top && detailsHtml(p) ? `<dl class="details">${detailsHtml(p)}</dl>` : "";
  const body = opts.small
    ? `<h3>${esc(p.title)}</h3>`
    : `${top}<h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>${details}<div class="tags">${tagsHtml(p.tags)}</div>`;
  const cls = `card${opts.small ? " card-small" : ""}${opts.featured ? " card-featured" : ""}${opts.top ? " card-top" : ""}`;
  const inner = `<div class="card-media">${media}${badge}</div><div class="card-body">${body}</div>`;
  return isLive
    ? `<a class="${cls}" href="${esc(p.live)}" target="_blank" rel="noopener">${inner}</a>`
    : `<button class="${cls}" data-project="${i}">${inner}</button>`;
}

$("simFeatured").innerHTML = SIMULATIONS.filter(p => p.featured).map(p => card(p, { featured: true })).join("");
$("simGrid").innerHTML = SIMULATIONS.filter(p => !p.featured).map(p => card(p)).join("");
$("gamesGrid").innerHTML = GAMES.map(p => card(p)).join("");
$("casualGrid").innerHTML = CASUAL.map(p => card(p)).join("");
$("showreelLink").href = `https://drive.google.com/file/d/${SHOWREEL}/view`;
$("sideGrid").innerHTML = SIDE.map(p => card({ tags: ["Web", "Built with AI tools"], ...p, liveLabel: "Open live" })).join("");

/* ---------- Multiplayer grid with show more ---------- */
const CASINO_VISIBLE = 8;
let casinoOpen = false;
const casinoCards = CASINO.map(p => card(p, { small: true }));
function renderCasino() {
  $("casinoGrid").innerHTML = (casinoOpen ? casinoCards : casinoCards.slice(0, CASINO_VISIBLE)).join("");
  $("casinoMore").textContent = casinoOpen ? "Show fewer" : `Show all ${CASINO.length} games`;
}
$("casinoMore").addEventListener("click", () => { casinoOpen = !casinoOpen; renderCasino(); });
renderCasino();

/* ---------- OMG feature ---------- */
$("omg").innerHTML = `
  <div class="omg-info">
    <div class="omg-title">
      <img src="${esc(OMG.icon)}" alt="" width="72" height="72">
      <div>
        <p class="mono role">PUBLISHED · ${esc(OMG.studio)}</p>
        <h3>${esc(OMG.title)}</h3>
      </div>
    </div>
    <p>${esc(OMG.desc)}</p>
    <div class="tags">${tagsHtml(OMG.facts)}</div>
    <div class="omg-actions">
      <a class="btn" href="${esc(OMG.link)}" target="_blank" rel="noopener">Get it on Google Play ↗</a>
      <a class="btn btn-ghost" href="${esc(PROFILE.playStore)}" target="_blank" rel="noopener">Studio page</a>
    </div>
  </div>
  <div class="omg-shots">${OMG.shots.map(s => `<img src="${esc(s)}" alt="OMG screenshot" loading="lazy">`).join("")}</div>
  <div class="omg-games">
    <p class="mono role">MINI GAMES INSIDE OMG</p>
    <div class="omg-games-grid">${OMG.games.map(g => `
      <a class="mini" href="${esc(g.link)}" target="_blank" rel="noopener" title="${esc(g.desc)}">
        <img src="${esc(g.cover)}" alt="" loading="lazy">
        <strong>${esc(g.title)}</strong>
        <span>${esc(g.genre)}</span>
      </a>`).join("")}
    </div>
  </div>`;

/* ---------- Volleyball Family ---------- */
const volleyballIndex = registry.push(VOLLEYBALL) - 1;
$("volleyball").innerHTML = `
  <div class="omg-info">
    <div class="omg-title">
      <div>
        <p class="mono role">PUBLISHED · ${esc(VOLLEYBALL.studio)}</p>
        <h3>${esc(VOLLEYBALL.title)}</h3>
      </div>
    </div>
    <p>${esc(VOLLEYBALL.desc)}</p>
    <div class="tags">${tagsHtml(VOLLEYBALL.facts)}</div>
    <div class="omg-actions">
      <a class="btn" href="${esc(VOLLEYBALL.live)}" target="_blank" rel="noopener">Get it on Google Play ↗</a>
      <button class="btn btn-ghost" data-project="${volleyballIndex}">Watch trailer ▶</button>
    </div>
  </div>
  <button class="banner-trailer" data-project="${volleyballIndex}" aria-label="Watch Volleyball Family trailer">
    <img src="${esc(VOLLEYBALL.thumb)}" alt="">
    <span class="card-play" aria-hidden="true">▶</span>
    <span class="trailer-label">Watch trailer</span>
  </button>`;

/* ---------- Hero, skills, contact ---------- */
$("heroStats").innerHTML = [
  [SIMULATIONS.length + "+", "Simulations & XR"],
  [CASINO.length + "+", "Multiplayer games"],
  ["30+", "Games on Play Store"]
].map(([n, l]) => `<li><strong>${n}</strong><span>${l}</span></li>`).join("");

if (PROFILE.resume) {
  ["resumeBtn", "navResume", "expResume"].forEach(id => {
    $(id).href = PROFILE.resume;
    $(id).hidden = false;
  });
}

/* ---------- Experience ---------- */
$("timeline").innerHTML = EXPERIENCE.map(e => `
  <li class="job">
    <p class="mono job-period">${esc(e.period)}</p>
    <h3>${esc(e.role)} <span>· ${esc(e.company)}</span></h3>
    <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
  </li>`).join("");

$("education").innerHTML = EDUCATION.map(e =>
  `<div class="side-item"><strong>${esc(e.title)}</strong><p>${esc(e.place)}</p><p class="side-meta">${esc(e.period)}</p></div>`
).join("");

$("highlights").innerHTML = HIGHLIGHTS.map(h =>
  `<div class="side-item"><strong>${esc(h.title)}</strong><p class="side-meta">${esc(h.tag)}</p><p>${esc(h.desc)}</p></div>`
).join("");

$("skills").innerHTML = SKILLS.map(g =>
  `<div class="skill-group"><p class="mono">${esc(g.group)}</p><div class="tags">${tagsHtml(g.items)}</div></div>`
).join("");

$("contactLinks").innerHTML = [
  [`mailto:${PROFILE.email}`, "Email", PROFILE.email],
  [`tel:${PROFILE.phoneLink}`, "Phone", PROFILE.phone],
  [PROFILE.linkedin, "LinkedIn", "ashutosh-yadav"],
  [PROFILE.github, "GitHub", "ashuz1"],
  [PROFILE.playStore, "Play Store", "White House Gaming"],
  [PROFILE.allVideos, "All videos", "Google Drive"]
].concat(PROFILE.resume ? [[PROFILE.resume, "CV", "Download PDF"]] : []).map(([href, label, value]) =>
  `<a class="contact-link" href="${esc(href)}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}${label === "CV" ? " download" : ""}>
     <span class="mono">${label}</span><strong>${esc(value)}</strong></a>`
).join("");

$("year").textContent = new Date().getFullYear();

/* ---------- Video popup ---------- */
const modal = $("modal");
let lastFocus = null;

const drivePreview = id => `https://drive.google.com/file/d/${id}/preview`;
const driveView = id => `https://drive.google.com/file/d/${id}/view`;

// Shows a spinner until the player has loaded.
function setPlayer(html, readyEvent) {
  const box = $("modalVideo");
  box.classList.add("loading");
  box.innerHTML = `<div class="loader"><span class="spinner"></span>Loading video…</div>${html}`;
  box.lastElementChild.addEventListener(readyEvent, () => box.classList.remove("loading"), { once: true });
}

function playVideo(id) {
  setPlayer(`<iframe src="${drivePreview(id)}" allow="autoplay; fullscreen" allowfullscreen title="Project video"></iframe>`, "load");
}

function playTrailer(path) {
  setPlayer(`<video src="${esc(path)}" controls autoplay playsinline></video>`, "loadeddata");
  const box = $("modalVideo");
  box.querySelector("video").addEventListener("error", () => {
    box.classList.remove("loading");
    box.innerHTML = '<p class="trailer-unavailable">Trailer unavailable. Please try again.</p>';
  }, { once: true });
}

function openModal(p) {
  lastFocus = document.activeElement;
  if (p.trailer) {
    playTrailer(p.trailer);
  } else if (p.clip) {
    setPlayer(`<video src="${esc(p.clip)}" controls autoplay loop playsinline></video>`, "loadeddata");
  } else {
    playVideo(p.video);
  }
  $("modalRole").textContent = p.role || "";
  $("modalTitle").textContent = p.title;
  $("modalDesc").textContent = p.desc;
  $("modalDetails").innerHTML = detailsHtml(p);
  $("modalTags").innerHTML = tagsHtml(p.tags);
  const extra = (p.more || []).map(m => `<button class="btn btn-ghost btn-small" data-video="${esc(m.video)}">${esc(m.label)}</button>`).join("");
  const live = p.live ? `<a class="btn btn-small" href="${esc(p.live)}" target="_blank" rel="noopener">${esc(p.liveLabel || "Open live")} ↗</a>` : "";
  const drive = p.clip
    ? `<a class="btn btn-ghost btn-small" href="${driveView(SHOWREEL)}" target="_blank" rel="noopener">Watch full showreel ↗</a>`
    : p.video ? `<a class="btn btn-ghost btn-small" href="${driveView(p.video)}" target="_blank" rel="noopener">Open video in Drive ↗</a>` : "";
  $("modalActions").innerHTML = `${live}${extra}${drive}`;
  modal.hidden = false;
  document.body.classList.add("no-scroll");
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  $("modalVideo").innerHTML = "";
  document.body.classList.remove("no-scroll");
  if (lastFocus) lastFocus.focus();
}

document.addEventListener("click", e => {
  const c = e.target.closest("[data-project]");
  if (c) return openModal(registry[c.dataset.project]);
  const v = e.target.closest("[data-video]");
  if (v) return playVideo(v.dataset.video);
  if (e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* ---------- Playable portfolio (loads only when asked) ---------- */
$("playerNewTab").href = PROFILE.gamePortfolio;
$("playerStart").addEventListener("click", () => {
  $("player").innerHTML = `<iframe src="${PROFILE.gamePortfolio}" allow="fullscreen; autoplay; gamepad" allowfullscreen title="Playable portfolio game"></iframe>`;
});

/* ---------- Nav ---------- */
$("navToggle").addEventListener("click", () => {
  const open = $("navLinks").classList.toggle("open");
  $("navToggle").setAttribute("aria-expanded", open);
});
$("navLinks").addEventListener("click", e => { if (e.target.tagName === "A") $("navLinks").classList.remove("open"); });
window.addEventListener("scroll", () => $("nav").classList.toggle("scrolled", window.scrollY > 10), { passive: true });
