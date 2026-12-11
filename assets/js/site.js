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
  { slug: "praguem", name: "The Big Ragu", handle: "praguem", tier: "member", tags: ["In memory"], title: "Day one", msgs: 67, first: "2025-03-20", days: 42, streak: 4, memorial: true },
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

// Yearbook: one superlative and one real quote per regular. busy = busiest day [date, messages], hour = most active hour (0-23, Eastern).
const YEARBOOK = [
  { slug: "crypto", name: "Crypto", sup: "Most likely to @everyone", q: "Dr Goon himself has arrived", when: "His first message, Mar 20, 2025", busy: ["2025-03-31", 136], hour: 22 },
  { slug: "pizzarmann", name: "pizzer", sup: "Most likely to ask for $20", q: "5 of yall send me 20 bucks each so i can buy a new one fr 🗣️", when: "Nov 10, 2026", busy: ["2026-06-11", 113], hour: 14 },
  { slug: "pizza_mann1", name: "pizzar", sup: "Most goodbyes, fewest departures", q: "i will never understand, how someone can be as addicted to peggle as you are", when: "Jun 21, 2025", busy: ["2025-10-24", 109], hour: 16 },
  { slug: "braedo", name: "braedo.", sup: "Most likely to pass chemistry", q: "dont fear mr chemistry is here", when: "Dec 16, 2025", busy: ["2026-08-18", 42], hour: 21 },
  { slug: "broadfeather", name: "broadfeather", sup: "Most likely to pick console", q: "there’s smth different about sitting down at a console with homies and passing a controller", when: "Jun 27, 2026", busy: ["2025-10-16", 122], hour: 17, link: "#broadfeather" },
  { slug: "zort3xx", name: "chris", sup: "Most messages in one day, ever", q: "kidding its opposite day last one to respond gets on", when: "Jun 8, 2025", busy: ["2025-05-30", 170], hour: 22 },
  { slug: "kenichi36x8", name: "Kenichi36x8", sup: "Most likely to hit 10,000 trophies", q: "I’m always sleepy but this is like 3 times more sleepy than usual", when: "Jul 2, 2025", busy: ["2026-06-11", 128], hour: 15 },
  { slug: "acetetson", name: "Ace Tetson", sup: "Most composed: zero all-caps messages", q: "I eat 6k calories a day and my BMI just reached the lower bound of the healthy range this year", when: "Jan 6, 2026", busy: ["2025-05-07", 103], hour: 22 },
  { slug: "wofie", name: "Wofie", sup: "Most likely to already be in the call", q: "Note to self never stay up to watch almost seven hour’s of baseball this game started at 8;00 pm and ended at 3 AM", when: "Oct 28, 2025", busy: ["2025-04-20", 12], hour: 19 },
  { slug: "mangnade", name: "mangnade", sup: "Most likely to pick the teams", q: "TEAM 1 - me, zev, yung, wofie, feather TEAM 2 - Braedo, crypto, chris, lance, swag", when: "Dec 29, 2025", busy: ["2025-12-29", 37], hour: 23 },
  { slug: "badnailbiter", name: "ev", sup: "First in the door", q: "naming it v4 is technically mentioning there was a v1 2 and 3", when: "One minute after the server opened", busy: ["2025-03-20", 28], hour: 12 },
  { slug: "sailing", name: "Sailing", sup: "Most likely to request evidence", q: "Somebody send pic of wofie rq", when: "Sep 13, 2025", busy: ["2025-08-17", 6], hour: 18 },
  { slug: "chickin890", name: "CB FLUX", sup: "Most likely to be at a tournament", q: "I just signed up for pokemon North America international championship in New Orleans", when: "Apr 14, 2026", busy: ["2026-01-15", 10], hour: 13 },
  { slug: "swagasaurus318", name: "swagasaurus318", sup: "Most hours per message", q: "@everyone give times and dates for the goon nation Christmas party", when: "Dec 19, 2025", busy: ["2025-09-18", 7], hour: 21 },
  { slug: "ceerson", name: "carson", sup: "Most likely to give life advice", q: "U cannot ask a fish how to catch a fish. U must ask a fisherman.", when: "Jul 25, 2026", busy: ["2026-06-23", 11], hour: 0 },
  { slug: "zevsbetter", name: "Zev!", sup: "Most likely to write a strategy guide", q: "chug jugs are better than other heals no matter the situation.", when: "#zev-is-swags-daddy, Aug 13, 2026", busy: ["2026-06-27", 11], hour: 0 },
  { slug: "internetic", name: "Internetic", sup: "Most likely to do the Wordle", q: "everyone start listening to new york new york by frank sinatra", when: "The night the Knicks won, Jun 13, 2026", busy: ["2026-06-29", 21], hour: 22 },
  { slug: "kardel", name: "TheGOAT", sup: "Most likely to issue a statement", q: "Hello chat.", when: "His first message, Mar 24, 2025", busy: ["2026-03-24", 18], hour: 12 },
  { slug: "praguem", name: "The Big Ragu", sup: "Day one. Forever.", q: "So it’s time for round 2", when: "Jan 30, 2026", busy: ["2025-06-13", 4], hour: 22, link: "#makai", memorial: true },
  { slug: "letsgohawks9507", name: "Merivack", sup: "Most likely to talk hockey", q: "But 12.5 seems a little steep atm", when: "On a free-agent signing, Jul 1, 2026", busy: ["2025-12-16", 8], hour: 0 },
  { slug: "nick1_3", name: "NV13", sup: "Most likely to ask where the money went", q: "what happened to the money you already lost while trading?", when: "His first message, Mar 28, 2025", busy: ["2025-07-18", 7], hour: 22 },
  { slug: "apolloxxx90", name: "Apollo", sup: "Most likely to offer support", q: "anyone need a positive message here", when: "Mar 24, 2025", busy: ["2026-05-26", 5], hour: 12 },
  { slug: "toomuchdog_13", name: "toomuchdog_13", sup: "Most likely to ask your AP score", q: "What was your AP score", when: "Jul 6, 2026", busy: ["2026-07-06", 9], hour: 18 },
  { slug: "vangaurd", name: "Vangaurd", sup: "Most likely to be right about Rise of Kingdoms", q: "rise of  kingdoms is a whale game", when: "Jul 3, 2025, a year before the giveaway", busy: ["2025-07-29", 8], hour: 17 },
];

// Member messages by hour of day, Eastern, all of history
const HOURS = [1193, 767, 272, 194, 102, 120, 285, 153, 169, 271, 601, 1275, 1430, 1524, 1972, 2031, 2346, 2059, 1878, 1978, 2039, 2293, 2625, 1501];

/* Messages per day, Eastern, from 2025-03-20 to 2026-12-07 */
const DAILY_START = "2025-03-20";
const DAILY = "137,30,6,29,47,31,10,5,1,51,4,296,13,13,8,4,52,24,49,15,4,39,2,24,31,2,82,66,33,25,9,61,37,5,19,83,32,210,47,29,16,32,26,19,31,101,22,0,237,113,108,111,109,86,15,12,14,30,281,150,69,55,31,101,44,79,50,41,21,25,152,310,202,76,46,180,95,52,49,71,148,48,108,59,39,60,83,39,32,45,31,24,39,68,48,59,67,112,73,49,25,26,22,42,45,95,21,71,20,38,88,76,47,26,59,71,29,167,44,56,144,89,83,72,39,61,23,91,88,119,70,88,164,161,64,18,28,28,68,41,15,63,95,41,47,85,81,69,33,29,35,37,27,103,71,54,62,69,75,22,27,56,75,101,15,33,17,12,36,16,27,25,17,5,3,3,15,13,7,5,40,51,26,9,30,49,21,125,238,13,2,85,46,41,242,76,52,10,209,22,5,16,8,1,12,10,36,45,30,13,231,9,52,11,17,0,60,44,238,69,17,6,21,66,17,54,48,34,53,7,6,34,5,23,25,70,30,34,9,22,42,16,6,7,33,4,45,8,33,24,14,34,21,28,36,44,79,54,96,26,47,87,18,61,79,62,53,65,91,28,12,59,12,20,98,46,10,143,10,17,61,98,182,17,105,47,79,46,17,65,33,13,89,95,19,18,5,4,56,40,38,106,102,124,99,45,74,133,66,63,28,22,16,43,33,17,21,18,43,24,44,75,3,9,12,24,4,124,57,153,43,64,56,23,44,49,23,37,39,29,11,34,38,45,33,47,10,7,72,63,90,41,32,7,35,39,18,96,107,7,25,14,28,58,23,42,77,36,20,45,22,23,132,37,28,4,32,61,47,46,82,34,17,33,38,32,20,65,83,103,85,112,77,59,25,15,37,39,39,27,32,12,80,33,37,17,65,54,74,44,21,4,6,27,32,18,86,6,42,73,38,18,7,80,18,35,119,69,58,68,76,39,40,16,17,34,53,17,29,35,53,105,75,36,24,93,32,34,472,27,81,96,9,87,61,20,25,23,42,107,181,8,55,36,265,110,124,32,106,41,28,81,30,61,90,23,20,52,72,16,35,54,79,29,42,19,3,7,68,22,8,39,33,10,19,14,26,56,38,16,2,15,11,29,7,43,52,13,66,18,14,27,34,2,3,18,110,97,91,34,76,8,28,15,36,192,10,4,4,11,73,6,27,22,6,22,0,11,32,25,74,19,5,15,5,61,23,22,10,294,10,15,17,18,20,49,13,30,44,36,30,24,9,9,21,22,29,39,1,19,45,37,42,49,18,8,3,5,10,14,12,27,25,11,12,20,5,0,2,9,12,21,8,6,11,8,8,12,14,12,35,15,27,8,3,13,1,5,22,6,14,36,11,37,0,8,12,8,47,103,24,26,4,14,7,16,60,25".split(",").map(Number);
const DAILY_MARKS = { "2025-03-20": "the server opens", "2026-03-27": "the night we heard about Makai", "2026-06-11": "busiest day ever" };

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
  for (const t of m.tags) tags.append(h("span", { class: `tag tag-${t.toLowerCase().replace(/\s+/g, "-")}` }, t));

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
  return h("li", { class: `card-wrap card-${m.tier}${m.memorial ? " card-memorial" : ""}` }, btn);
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
  const cap = document.getElementById("lightbox-cap");
  if (!dlg || !cap || typeof dlg.showModal !== "function") return;
  const img = h("img", { id: "lightbox-img", alt: "" });
  cap.before(img);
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
    "yes king": "Long live the King. 👑",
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
        if (word === "yes king") emoteRain();
        toast.hidden = false;
        clearTimeout(timer);
        timer = setTimeout(hide, 6000);
        buf = "";
      }
    }
  });
}

/* Emote rain: type "yes king" anywhere, or press Pay respects */
const RAIN = ["praying", "salute", "innocent", "wow", "sigma", "agreed", "money", "lethimcook", "gato_elegante", "frogeread", "joe_shocked_2", "132176bet", "lilith", "mrfrogirl"];
function emoteRain() {
  if (reduceMotion || document.querySelector(".rain")) return;
  const box = h("div", { class: "rain", "aria-hidden": "true" });
  for (let i = 0; i < 34; i++) {
    const img = h("img", { src: `/assets/img/emoji/${RAIN[i % RAIN.length]}.png`, alt: "" });
    img.style.left = `${Math.random() * 96}vw`;
    img.style.setProperty("--delay", `${(Math.random() * 1.4).toFixed(2)}s`);
    img.style.setProperty("--dur", `${(2.2 + Math.random() * 1.6).toFixed(2)}s`);
    img.style.setProperty("--spin", `${Math.round(Math.random() * 540 - 270)}deg`);
    box.append(img);
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 5600);
}
function wireRespects() {
  const btn = document.getElementById("yk-respect");
  const toast = document.getElementById("toast");
  const text = document.getElementById("toast-text");
  if (!btn) return;
  btn.addEventListener("click", () => {
    emoteRain();
    if (toast && text) {
      text.textContent = "Respects paid. Long live the King. Psst: type “yes king” anywhere on the page.";
      toast.hidden = false;
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { toast.hidden = true; }, 6000);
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

/* Yearbook */
function drawYearbook(list) {
  for (const y of YEARBOOK) {
    const hr = y.hour % 12 === 0 ? 12 : y.hour % 12;
    const hourLabel = `${hr} ${y.hour < 12 ? "AM" : "PM"}`;
    const name = y.link ? h("a", { href: y.link }, y.name) : y.name;
    const card = h("li", { class: y.memorial ? "yb-card yb-memorial" : "yb-card" },
      h("div", { class: "yb-top" },
        h("img", { class: "yb-av", src: `/assets/img/members/${y.slug}.webp`, alt: "", width: "64", height: "64", loading: "lazy" }),
        h("div", {}, h("p", { class: "yb-name" }, name), h("p", { class: "yb-sup" }, y.sup)),
      ),
      h("blockquote", { class: "yb-q" }, `“${y.q}”`),
      h("p", { class: "yb-when" }, y.when),
      h("dl", { class: "yb-stats" },
        h("div", {}, h("dt", {}, "Busiest day"), h("dd", {}, `${fmtDate(y.busy[0])}, ${y.busy[1]} msgs`)),
        h("div", {}, h("dt", {}, "Peak hour"), h("dd", {}, hourLabel)),
      ),
    );
    list.append(card);
  }
}

/* Trading hours: member messages by hour of the day */
function drawHours(list) {
  const max = Math.max(...HOURS);
  HOURS.forEach((n, i) => {
    const hr = i % 12 === 0 ? 12 : i % 12;
    const label = `${hr} ${i < 12 ? "AM" : "PM"}`;
    const bar = h("i");
    bar.style.setProperty("--h", `${(n / max * 100).toFixed(1)}%`);
    const li = h("li", { class: n === max ? "hi" : "" },
      h("span", { class: "db", "aria-hidden": "true" }, bar),
      h("span", { class: "hr-l", "aria-hidden": "true" }, i % 3 === 0 ? (i === 0 ? "12a" : i === 12 ? "12p" : `${hr}${i < 12 ? "a" : "p"}`) : ""),
      h("span", { class: "sr-only" }, `${label}: ${fmt(n)} messages`),
    );
    list.append(li);
  });
}

/* Every single day: calendar heatmap, one column per week */
function drawCalendar(grid, months) {
  const start = new Date(DAILY_START + "T12:00:00");
  const lead = start.getDay();
  const level = (n) => (n === 0 ? 0 : n <= 17 ? 1 : n <= 33 ? 2 : n <= 61 ? 3 : n <= 96 ? 4 : 5);
  const weeks = Math.ceil((lead + DAILY.length) / 7);
  grid.style.setProperty("--weeks", weeks);
  months.style.setProperty("--weeks", weeks);
  for (let i = 0; i < lead; i++) grid.append(h("span", { class: "cal-pad" }));
  let lastMonth = -1;
  let lastYear = -1;
  DAILY.forEach((n, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const mark = DAILY_MARKS[iso];
    const label = `${fmtDate(iso)}: ${n === 0 ? "no messages" : `${fmt(n)} message${n === 1 ? "" : "s"}`}${mark ? `, ${mark}` : ""}`;
    grid.append(h("span", { class: `l${level(n)}${mark ? " cal-mark" : ""}`, title: label }));
    if (d.getMonth() !== lastMonth && d.getDate() <= 7) {
      lastMonth = d.getMonth();
      const col = Math.floor((lead + i) / 7) + 1;
      const name = d.toLocaleString("en-US", { month: "short" });
      const m = h("span", {}, d.getFullYear() !== lastYear && lastYear !== -1 ? `${name} ${d.getFullYear()}` : name);
      lastYear = d.getFullYear();
      m.style.gridColumn = `${col} / span 4`;
      months.append(m);
    }
  });
}

/* On this day: the history entry closest to today's date in an earlier year */
function drawOnThisDay(box) {
  const now = new Date();
  const today = new Date(2000, now.getMonth(), now.getDate());
  let best = null;
  document.querySelectorAll("#history li > time[datetime]").forEach((t) => {
    const m = t.getAttribute("datetime").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return;
    const year = +m[1];
    if (year >= now.getFullYear()) return;
    const then = new Date(2000, +m[2] - 1, +m[3]);
    let diff = Math.round((then - today) / 864e5);
    if (diff > 182) diff -= 366;
    if (diff < -182) diff += 366;
    const score = Math.abs(diff) + (diff < 0 ? 0.5 : 0);
    if (Math.abs(diff) <= 10 && (!best || score < best.score)) best = { score, diff, year, li: t.parentElement };
  });
  if (!best) return;
  const p = best.li.querySelector("p");
  if (!p) return;
  const t = best.li.querySelector("time");
  const when = `${best.diff === 0 ? "On this day" : "This week"} in ${best.year} · ${t.textContent}`;
  const id = best.li.id || `ev-${t.getAttribute("datetime")}`;
  best.li.id = id;
  const body = h("p", { class: "otd-text" });
  body.append(...Array.from(p.childNodes, (n) => n.cloneNode(true)));
  box.append(
    h("p", { class: "otd-k", id: "otd-h" }, when),
    body,
    h("a", { class: "otd-link", href: `#${id}` }, "Find it in the history"),
  );
  box.hidden = false;
}

drawRoster();
const calGrid = document.getElementById("cal-grid");
const calMonths = document.getElementById("cal-months");
if (calGrid && calMonths) drawCalendar(calGrid, calMonths);
const otd = document.getElementById("otd");
if (otd) drawOnThisDay(otd);
const yb = document.getElementById("yb");
if (yb) drawYearbook(yb);
const hoursList = document.getElementById("hours");
if (hoursList) drawHours(hoursList);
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
wireRespects();

/* Only one clip plays at a time. The muted tape autoplay is left alone. */
document.addEventListener("play", (e) => {
  const v = e.target;
  if (!(v instanceof HTMLVideoElement) || v.muted) return;
  for (const other of document.querySelectorAll("video")) if (other !== v && !other.paused && !other.muted) other.pause();
}, true);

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
    ".memo", ".otd", ".cal-panel", ".yb-card", ".bf-block", ".bf-card", ".bf-record > li", ".makai-facts > div", ".makai-col", ".makai-end", ".q-hero", ".q", ".record > li", ".law-list > li", ".entry", ".panel", ".phase", ".join-steps > li", ".lebron",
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
  const bars = document.querySelectorAll(".vc-list, .game-list, .day-list, .hour-list, .bf-bars");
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
