// Every number here was counted from the full server archive on 2026-12-07:
// member messages only, bots and log channels excluded, dates in Eastern time.

// tier: owner / admin / member (from the server's roles). tags: other roles worth showing.
// word: the word this person uses far more often than everyone else, and how many messages it's in.
const MEMBERS = [
  { slug: "crypto", name: "Crypto", handle: "._crypto", tier: "owner", tags: ["Premier", "Booster"], title: "The CEO", msgs: 11696, first: "2025-03-20", days: 606, streak: 142, word: ["goon", 106] },
  { slug: "pizzarmann", name: "pizzer", handle: "pizzarmann", tier: "owner", tags: ["Premier"], title: "Team Boss", msgs: 1513, first: "2025-03-23", days: 190, streak: 19, word: ["aswell", 12] },
  { slug: "pizza_mann1", name: "pizzar", handle: "pizza_mann1", tier: "owner", tags: [], title: "Server Owner", msgs: 1074, first: "2025-03-20", days: 106, streak: 6, word: ["kart", 7] },

  { slug: "braedo", name: "braedo.", handle: "braedo.", tier: "admin", tags: ["Premier", "Booster"], title: "Captain", msgs: 1911, first: "2025-03-20", days: 404, streak: 20, word: ["mimimimimim", 8] },
  { slug: "broadfeather", name: "broadfeather", handle: "broadfeather", tier: "admin", tags: [], title: "Laugh Track", msgs: 1802, first: "2025-03-23", days: 252, streak: 19, word: ["lmao", 70] },
  { slug: "mangnade", name: "mangnade", handle: "mangnade", tier: "admin", tags: ["Premier"], title: "IGL (forced)", msgs: 360, first: "2025-03-21", days: 103, streak: 5, word: ["lmfao", 9] },
  { slug: "badnailbiter", name: "ev", handle: "badnailbiter", tier: "admin", tags: [], title: "Admin", msgs: 144, first: "2025-03-20", days: 36, streak: 3 },
  { slug: "sailing", name: "Sailing", handle: "_sailing", tier: "admin", tags: [], title: "Admin", msgs: 27, first: "2025-06-02", days: 12, streak: 2 },

  { slug: "zort3xx", name: "chris", handle: "zort3xx", tier: "member", tags: [], title: "The Night Shift", msgs: 4243, first: "2025-03-20", days: 399, streak: 31, word: ["mouf", 29] },
  { slug: "kenichi36x8", name: "Kenichi36x8", handle: "kenichi36x8", tier: "member", tags: ["Premier"], title: "Caps Lock Champion", msgs: 3329, first: "2025-05-11", days: 340, streak: 48, word: ["holy", 90] },
  { slug: "acetetson", name: "Ace Tetson", handle: "ace.tetson", tier: "member", tags: [], title: "Member", msgs: 1117, first: "2025-03-20", days: 115, streak: 6, word: ["wizards", 8] },
  { slug: "wofie", name: "Wofie", handle: ".wofie", tier: "member", tags: [], title: "Gif Merchant", msgs: 339, first: "2025-03-20", days: 152, streak: 5 },
  { slug: "chickin890", name: "CB FLUX", handle: "chickin890", tier: "member", tags: ["Premier"], title: "Head Coach", msgs: 162, first: "2025-03-20", days: 76, streak: 4 },
  { slug: "swagasaurus318", name: "swagasaurus318", handle: "swagasaurus318", tier: "member", tags: [], title: "Party Planner", msgs: 128, first: "2025-03-22", days: 78, streak: 7 },
  { slug: "ceerson", name: "carson", handle: "ceerson", tier: "member", tags: ["Premier"], title: "High Stakes", msgs: 119, first: "2025-04-11", days: 61, streak: 3 },
  { slug: "zevsbetter", name: "Zev!", handle: "zevsbetter", tier: "member", tags: [], title: "Member", msgs: 96, first: "2025-08-06", days: 36, streak: 3 },
  { slug: "internetic", name: "Internetic", handle: "internetic", tier: "member", tags: [], title: "Member", msgs: 75, first: "2026-05-29", days: 17, streak: 2 },
  { slug: "kardel", name: "TheGOAT", handle: ".kardel", tier: "member", tags: [], title: "Synthetix", msgs: 74, first: "2025-03-24", days: 15, streak: 2 },
  { slug: "praguem", name: "The Big Ragu", handle: "praguem", tier: "member", tags: [], title: "Member", msgs: 67, first: "2025-03-20", days: 42, streak: 4 },
  { slug: "letsgohawks9507", name: "Merivack", handle: "letsgohawks9507", tier: "member", tags: [], title: "The Prophet", msgs: 58, first: "2025-06-15", days: 28, streak: 2 },
  { slug: "nick1_3", name: "NV13", handle: "nick1_3", tier: "member", tags: [], title: "Member", msgs: 47, first: "2025-03-21", days: 25, streak: 3 },
  { slug: "apolloxxx90", name: "Apollo", handle: "apolloxxx90", tier: "member", tags: [], title: "Member", msgs: 40, first: "2025-03-23", days: 17, streak: 2 },
  { slug: "toomuchdog_13", name: "toomuchdog_13", handle: "toomuchdog_13", tier: "member", tags: [], title: "Member", msgs: 38, first: "2026-03-12", days: 14, streak: 3 },
  { slug: "vangaurd", name: "Vangaurd", handle: "_vangaurd", tier: "member", tags: [], title: "Member", msgs: 33, first: "2025-05-20", days: 14, streak: 2 },
];

const HOLDERS = [
  ["Crypto", 11696], ["chris", 4243], ["Kenichi36x8", 3329], ["braedo.", 1911],
  ["broadfeather", 1802], ["pizzer", 1513], ["Ace Tetson", 1117], ["pizzar", 1074],
  ["Everyone else (74 people)", 2523],
];
const SUPPLY = 29208;

const MONTHS = [
  ["2025-03", 364], ["2025-04", 1336], ["2025-05", 2650], ["2025-06", 1873], ["2025-07", 2236],
  ["2025-08", 1682], ["2025-09", 1023], ["2025-10", 1647], ["2025-11", 844], ["2025-12", 1841],
  ["2026-01", 1563], ["2026-02", 1177], ["2026-03", 1260], ["2026-04", 1445], ["2026-05", 1318],
  ["2026-06", 2377], ["2026-07", 1222], ["2026-08", 1089], ["2026-09", 996], ["2026-10", 575],
  ["2026-11", 535], ["2026-12", 155],
];
const GAMES = [
  ["VALORANT", 158], ["Clash Royale", 70], ["Fortnite", 62], ["osu!", 56], ["Wordle", 47],
  ["Roblox", 47], ["Rise of Kingdoms", 41], ["GTA", 26], ["Chess", 20], ["Minecraft", 19],
];

const NS = "http://www.w3.org/2000/svg";
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (n) => n.toLocaleString("en-US");
const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MON[m - 1]} ${d}, ${y}`;
};
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") el.className = v;
    else el.setAttribute(k, v);
  }
  for (const kid of kids) if (kid != null) el.append(kid);
  return el;
}

function svg(name, attrs, text) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text != null) node.textContent = text;
  return node;
}

/* Roster: flip cards */
function memberCard(m) {
  const tags = h("span", { class: "tags" });
  for (const t of m.tags) tags.append(h("span", { class: `tag tag-${t.toLowerCase()}` }, t));

  const front = h("span", { class: "card-front" },
    h("img", { class: "avatar", src: `/assets/img/members/${m.slug}.webp`, alt: "", width: "192", height: "192", loading: "lazy" }),
    h("span", { class: "card-title" }, m.title),
    h("span", { class: m.name.length > 11 ? "card-name long" : "card-name" }, m.name),
    h("span", { class: "card-handle" }, `@${m.handle}`),
    tags,
  );

  const rows = [
    ["Messages", fmt(m.msgs)],
    ["First message", fmtDate(m.first)],
    ["Days active", fmt(m.days)],
    ["Best streak", `${m.streak} day${m.streak === 1 ? "" : "s"}`],
  ];
  const dl = h("dl", { class: "card-stats" });
  for (const [k, v] of rows) dl.append(h("div", {}, h("dt", {}, k), h("dd", {}, v)));
  const back = h("span", { class: "card-back" }, h("span", { class: "card-name" }, m.name), dl);
  if (m.word) back.append(h("span", { class: "card-word" }, "Signature word ", h("b", {}, `“${m.word[0]}”`), ` in ${m.word[1]} messages`));

  const btn = h("button", { type: "button", class: "card", "aria-pressed": "false", "aria-label": `${m.name}, ${m.title}. Show stats` }, front, back);
  btn.addEventListener("click", () => {
    const on = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", `${m.name}, ${m.title}. ${on ? "Hide" : "Show"} stats`);
  });
  return h("li", { class: `card-wrap card-${m.tier}` }, btn);
}

function drawRoster() {
  for (const tier of ["owner", "admin", "member"]) {
    const list = document.getElementById(`tier-${tier}`);
    if (!list) continue;
    MEMBERS.filter((m) => m.tier === tier).forEach((m) => list.append(memberCard(m)));
  }
  const wall = document.getElementById("wall");
  if (wall) {
    MEMBERS.forEach((m, i) => {
      wall.append(h("li", { style: `--n:${i}` },
        h("img", { src: `/assets/img/members/${m.slug}.webp`, alt: "", width: "64", height: "64" }),
        h("span", {}, m.name),
      ));
    });
  }
}

/* $GOON donut + holders: one ink ramp, darkest for the biggest holder */
const SHADES = ["#2668f0", "#f2f0eb", "#cfccc4", "#aeaba4", "#8f8c86", "#73716c", "#5a5955", "#45444a", "#34343a"];

function drawDonut(host, list) {
  const R = 90, r = 56, C = 100;
  const s = svg("svg", { viewBox: "0 0 200 200", "aria-hidden": "true", focusable: "false" });
  let a0 = -Math.PI / 2;
  HOLDERS.forEach(([name, n], i) => {
    const a1 = a0 + (n / SUPPLY) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (rad, ang) => `${C + rad * Math.cos(ang)} ${C + rad * Math.sin(ang)}`;
    const d = `M ${p(R, a0)} A ${R} ${R} 0 ${large} 1 ${p(R, a1)} L ${p(r, a1)} A ${r} ${r} 0 ${large} 0 ${p(r, a0)} Z`;
    const path = svg("path", { d, fill: SHADES[i], stroke: "#15171c", "stroke-width": "2" });
    path.append(svg("title", {}, `${name}: ${(n / SUPPLY * 100).toFixed(1)}%`));
    s.append(path);
    a0 = a1;
  });
  host.append(s);

  HOLDERS.forEach(([name, n], i) => {
    list.append(h("li", {},
      h("span", { class: "sw", style: `background:${SHADES[i]}` }),
      h("span", { class: "hn" }, name),
      h("span", { class: "hv" }, fmt(n)),
      h("span", { class: "hp" }, `${(n / SUPPLY * 100).toFixed(1)}%`),
    ));
  });
}

/* Monthly chart, drawn at the container's real width so labels stay readable */
function drawChart(host) {
  host.replaceChildren();
  const W = Math.max(300, Math.round(host.clientWidth || 1000));
  const H = W < 600 ? 240 : 320, top = 34, bottom = 40;
  const plotH = H - top - bottom;
  const max = Math.max(...MONTHS.map((m) => m[1]));
  const slot = W / MONTHS.length, barW = slot * 0.66;
  const s = svg("svg", { viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true", focusable: "false" });

  MONTHS.forEach(([key, n], i) => {
    const [y, m] = key.split("-").map(Number);
    const bh = Math.max(2, (n / max) * plotH);
    const x = i * slot + (slot - barW) / 2;
    const last = i === MONTHS.length - 1;
    const hi = key === "2025-05" || key === "2026-06";
    const rect = svg("rect", { class: last ? "bar part" : hi ? "bar hi" : "bar", x, y: top + plotH - bh, width: barW, height: bh, rx: Math.min(4, barW / 4) });
    rect.append(svg("title", {}, `${MON[m - 1]} ${y}: ${fmt(n)} messages${last ? " (month in progress)" : ""}`));
    s.append(rect);
    if (hi) s.append(svg("text", { class: "val", x: x + barW / 2, y: top + plotH - bh - 8, "text-anchor": "middle" }, fmt(n)));
    if (last) s.append(svg("text", { class: "note", x: x + barW / 2, y: top + plotH - bh - 8, "text-anchor": "middle" }, "so far"));
    if (m === 1 || i === 0 || m === 6) {
      s.append(svg("text", { class: "ax", x: x + barW / 2, y: H - 18, "text-anchor": "middle" }, MON[m - 1]));
      if (m === 1 || i === 0) s.append(svg("text", { class: "ax", x: x + barW / 2, y: H - 2, "text-anchor": "middle" }, String(y)));
    }
  });
  s.append(svg("line", { class: "base", x1: 0, x2: W, y1: top + plotH + 0.5, y2: top + plotH + 0.5 }));
  host.append(s);
}

function drawGames(list) {
  const max = GAMES[0][1];
  for (const [name, n] of GAMES) {
    const bar = h("span", { class: "g-bar", "aria-hidden": "true" });
    bar.style.width = `${(n / max) * 100}%`;
    list.append(h("li", { "aria-label": `${name}: ${n} messages` },
      h("span", { class: "g-name" }, name), h("span", { class: "g-track" }, bar), h("span", { class: "g-n" }, String(n))));
  }
}

/* Poster lightbox */
function wireLightbox() {
  const dlg = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-cap");
  if (!dlg || typeof dlg.showModal !== "function") return;
  let opener = null;
  document.querySelectorAll("[data-full]").forEach((btn) => {
    btn.addEventListener("click", () => {
      opener = btn;
      img.src = btn.dataset.full;
      img.alt = btn.querySelector("img").alt;
      cap.textContent = btn.dataset.caption;
      dlg.showModal();
    });
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { if (opener) opener.focus(); });
}

/* Type "wordle" or "superlight" anywhere for a rules reminder */
function wireEasterEggs() {
  const toast = document.getElementById("toast");
  const text = document.getElementById("toast-text");
  const close = document.getElementById("toast-close");
  if (!toast) return;
  const LINES = {
    wordle: "Rule 1 detected. Cheating in the Wordle costs you all text channel perms.",
    superlight: "Rule 0 violation. Superlight owners will be shamed.",
  };
  let buf = "", timer = null;
  const hide = () => { toast.hidden = true; };
  close.addEventListener("click", hide);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") return hide();
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
    if (e.target instanceof Element && e.target.closest("input, textarea, [contenteditable]")) return;
    buf = (buf + e.key.toLowerCase()).slice(-12);
    for (const [word, line] of Object.entries(LINES)) {
      if (buf.endsWith(word)) {
        text.textContent = line;
        toast.hidden = false;
        clearTimeout(timer);
        timer = setTimeout(hide, 6000);
        buf = "";
      }
    }
  });
}

/* The tape */
function wireTape() {
  const video = document.getElementById("tape-video");
  const btn = document.getElementById("tape-sound");
  if (!video || !btn) return;
  if (!reduceMotion && "IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!video.muted) continue;
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      }
    }, { threshold: 0.4 }).observe(video);
  }
  const sync = () => {
    const on = !video.muted && !video.paused;
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "Mute" : "Play with sound";
  };
  btn.addEventListener("click", () => {
    if (video.muted || video.paused) {
      video.muted = false;
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.muted = true;
    }
    sync();
  });
  for (const ev of ["volumechange", "play", "pause"]) video.addEventListener(ev, sync);
}

drawRoster();
const donut = document.getElementById("donut");
const holders = document.getElementById("holders");
if (donut && holders) drawDonut(donut, holders);
const chart = document.getElementById("chart");
if (chart) {
  drawChart(chart);
  let lastW = chart.clientWidth;
  new ResizeObserver(() => {
    if (Math.abs(chart.clientWidth - lastW) < 8) return;
    lastW = chart.clientWidth;
    drawChart(chart);
  }).observe(chart);
}
const games = document.getElementById("games");
if (games) drawGames(games);
wireLightbox();
wireEasterEggs();
wireTape();

/* Join finale background: every regular's avatar, faded into the page */
function drawJoinBg() {
  const bg = document.getElementById("join-bg");
  if (!bg) return;
  for (let i = 0; i < 96; i++) {
    const m = MEMBERS[(i * 7) % MEMBERS.length];
    bg.append(h("li", {}, h("img", { src: `/assets/img/members/${m.slug}.webp`, alt: "", width: "96", height: "96", loading: "lazy" })));
  }
}

/* Motion (dial 3). Purposes: reveal content as you reach it, count the milestone and stat numbers up so they read as
   totals, grow the bars to their real lengths, let the stickers and faded backgrounds drift at a different speed from the
   page so they sit "on" it, and play the closing quote word by word as the payoff. Nothing loops; reduced motion gets
   the finished page with no movement. */
function wireMotion() {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("motion");

  const groups = [
    ".head", ".ms-head", ".dayone-head", ".laws-head", ".join-top", ".tape-panel", ".chat-card", ".paper", ".letter",
    ".members > li", ".posters > li", ".ms-step", ".events > li", ".editions > li", ".fact", ".vc-list > li", ".award",
    ".memo", ".q-hero", ".q", ".record > li", ".law-list > li", ".entry", ".panel", ".phase", ".join-steps > li", ".lebron",
  ];
  const items = document.querySelectorAll(groups.join(","));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach((el) => {
    const sibs = el.parentElement ? [...el.parentElement.children] : [];
    el.style.setProperty("--i", String(Math.min(sibs.indexOf(el), 8)));
    el.classList.add("rv");
    io.observe(el);
  });

  /* Count-ups on numbers that are totals */
  const nums = document.querySelectorAll(".ms-count, .fact dd b, .award-stat b, .dayone-facts dd");
  const cio = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      cio.unobserve(e.target);
      const el = e.target;
      const m = el.textContent.trim().match(/^([\d,]+)(\.\d+)?(%?)$/);
      if (!m) continue;
      const end = parseFloat((m[1] + (m[2] || "")).replace(/,/g, ""));
      const dec = m[2] ? m[2].length - 1 : 0;
      const final = el.textContent;
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1100);
        const v = end * (1 - Math.pow(1 - p, 3));
        el.textContent = p < 1 ? v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3] : final;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.6 });
  nums.forEach((n) => cio.observe(n));

  /* Bars grow when their list arrives */
  const bars = document.querySelectorAll(".vc-list, .game-list, .day-list");
  const bio = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("grown"); bio.unobserve(e.target); }
  }, { threshold: 0.25 });
  bars.forEach((b) => { b.classList.add("grow"); bio.observe(b); });

  /* Closing quote, word by word */
  const q = document.querySelector("#join-quote p");
  if (q) {
    const words = q.textContent.split(" ");
    q.setAttribute("aria-label", q.textContent);
    q.textContent = "";
    words.forEach((w, i) => {
      const s = h("span", { "aria-hidden": "true" }, w);
      s.style.setProperty("--w", String(i));
      q.append(s, " ");
    });
    const qio = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { q.parentElement.classList.add("in"); qio.disconnect(); }
    }, { threshold: 0.5 });
    qio.observe(q);
  }

  /* Drift: stickers and faded backgrounds move at their own speed while you scroll */
  const drifters = [...document.querySelectorAll("[data-speed]")];
  let ticking = false;
  const drift = () => {
    ticking = false;
    const mid = window.innerHeight / 2;
    for (const el of drifters) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
      const raw = (r.top - mid) * parseFloat(el.dataset.speed);
      /* Stickers rise into the gap above their section as it comes up, and never slide down onto its heading */
      const d = el.classList.contains("stk") ? Math.max(-50, Math.min(8, -raw)) : Math.max(-70, Math.min(70, raw));
      el.style.setProperty("--drift", `${d.toFixed(1)}px`);
    }
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(drift); } }, { passive: true });
  window.addEventListener("resize", drift);
  drift();
}

drawJoinBg();
wireMotion();
