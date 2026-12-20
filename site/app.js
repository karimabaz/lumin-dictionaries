// Lumin Dictionaries look-up page. Loads one letter at a time, straight from the data in this repository.
const $ = (s) => document.querySelector(s);
const result = $("#result");
const input = $("#q");
let dict = "kids";
const cache = { kids: new Map(), full: new Map() };
let kidForms = null;

const fold = (w) => w.trim().toLowerCase();
const letterOf = (w) => { const c = fold(w).normalize("NFD")[0] || ""; return c >= "a" && c <= "z" ? c : "other"; };

async function gunzipJSON(url, lines) {
  if (!("DecompressionStream" in window)) throw new Error("old-browser");
  const res = await fetch(url);
  if (!res.ok) throw new Error("missing");
  const text = await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).text();
  return lines ? text.split("\n").filter(Boolean).map((l) => JSON.parse(l)) : JSON.parse(text);
}

async function volume(which, letter) {
  const store = cache[which];
  if (store.has(letter)) return store.get(letter);
  let map;
  if (which === "kids") {
    map = new Map(Object.entries(await gunzipJSON(`site/kids/${letter}.json.gz`)));
  } else {
    map = new Map();
    for (const e of await gunzipJSON(`data/full/${letter}.jsonl.gz`, true)) {
      const k = fold(e.w);
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(e);
    }
  }
  store.set(letter, map);
  return map;
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function headOf(e, word) {
  const h = el("div", "head");
  h.append(el("span", "w", word || e.w));
  if (e.ipa) h.append(el("span", "ipa", e.ipa));
  if (e.say) h.append(el("span", "say", e.say.replace(/-/g, "\u00b7")));
  return h;
}

function meaningItem(d, opts = {}) {
  const li = el("li");
  for (const l of opts.labels || []) li.append(el("span", "lab", l));
  li.append(document.createTextNode(d));
  for (const x of opts.examples || []) li.append(el("span", "ex", x));
  if (opts.syn && opts.syn.length) {
    const s = el("span", "syn");
    s.append(el("b", null, "Similar: "), document.createTextNode(opts.syn.slice(0, 6).join(", ")));
    li.append(s);
  }
  if (opts.ant && opts.ant.length) {
    const s = el("span", "syn");
    s.append(el("b", null, "Opposite: "), document.createTextNode(opts.ant.slice(0, 4).join(", ")));
    li.append(s);
  }
  return li;
}

function renderKid(e, note) {
  const page = el("div", "page");
  page.append(headOf(e));
  const byPos = new Map();
  for (const m of e.m) { if (!byPos.has(m.p)) byPos.set(m.p, []); byPos.get(m.p).push(m); }
  for (const [p, ms] of byPos) {
    page.append(el("div", "pos", p));
    const ol = el("ol", "m");
    for (const m of ms) ol.append(meaningItem(m.d, { labels: m.l, examples: m.e ? [m.e] : [] }));
    page.append(ol);
  }
  if (note) page.append(el("p", "xref", note));
  return page;
}

function renderFull(entries, note) {
  const frag = document.createDocumentFragment();
  for (const e of entries) {
    const page = el("div", "page");
    page.append(headOf(e));
    for (const g of e.p || []) {
      page.append(el("div", "pos", g.p));
      const ol = el("ol", "m");
      for (const s of (g.s || []).slice(0, 8)) ol.append(meaningItem(s.d, { labels: s.l, examples: (s.e || []).slice(0, 1), syn: s.syn, ant: s.ant }));
      page.append(ol);
      if ((g.s || []).length > 8) page.append(el("p", "xref", `${g.s.length - 8} more meanings in the data files.`));
    }
    const o = (e.o || [])[0];
    if (o && o.t) { const d = el("div", "origin"); d.append(el("b", null, "Origin"), document.createTextNode(o.t)); page.append(d); }
    if (note) page.append(el("p", "xref", note));
    frag.append(page);
    if (frag.childNodes.length >= 2) break;
  }
  return frag;
}

function say(text) { result.replaceChildren(el("p", "note", text)); }

async function lookUp(raw) {
  const q = raw.trim();
  if (!q) return;
  input.value = q;
  const letter = letterOf(q);
  say(dict === "full" ? `Opening the ${letter.toUpperCase()} volume\u2026` : "Looking\u2026");
  try {
    const vol = await volume(dict, letter);
    if (dict === "kids") {
      let e = vol.get(fold(q)), note = "";
      if (!e) {
        kidForms = kidForms || new Map(Object.entries(await gunzipJSON("site/kids/forms.json.gz")));
        const head = kidForms.get(fold(q));
        if (head) { e = (await volume("kids", letterOf(head))).get(fold(head)); if (e) note = `\u201c${q}\u201d is a form of \u201c${e.w}\u201d.`; }
      }
      if (!e) return say(`\u201c${q}\u201d isn\u2019t in the kids\u2019 dictionary. Try the full dictionary.`);
      result.replaceChildren(renderKid(e, note));
    } else {
      let list = vol.get(fold(q)) || [], note = "";
      const real = list.filter((e) => e.p);
      if (!real.length && list.length && list[0].r) {
        const [to, why] = list[0].r[0];
        const target = ((await volume("full", letterOf(to))).get(fold(to)) || []).filter((e) => e.p);
        if (target.length) { list = target; note = why; }
      } else list = real;
      if (!list.length) return say(`\u201c${q}\u201d isn\u2019t in the full dictionary yet.`);
      list = [...list].sort((a, b) => (b.w === q) - (a.w === q) || (b.w === fold(b.w)) - (a.w === fold(a.w)));
      result.replaceChildren(renderFull(list, note));
    }
    history.replaceState(null, "", `#${dict === "full" ? "full/" : ""}${encodeURIComponent(q)}`);
  } catch (err) {
    say(err.message === "old-browser" ? "This browser is too old to open the data here. Download the files below instead." : "Couldn\u2019t open that part of the dictionary. Check your connection and try again.");
  }
}

function setDict(d) {
  dict = d;
  for (const b of document.querySelectorAll(".tabs button")) b.setAttribute("aria-selected", String(b.dataset.dict === d));
}

async function surprise() {
  const letters = "abcdefghilmnoprstw";
  const letter = letters[Math.floor(Math.random() * letters.length)];
  const vol = await volume("kids", letter);
  const good = [...vol.values()].filter((e) => e.f >= 30 && e.m.some((m) => m.e));
  const pick = good[Math.floor(Math.random() * good.length)];
  if (pick) { setDict("kids"); lookUp(pick.w); }
}

document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => { setDict(b.dataset.dict); if (input.value) lookUp(input.value); }));
$("#form").addEventListener("submit", (ev) => { ev.preventDefault(); lookUp(input.value); });
document.querySelectorAll("[data-try]").forEach((a) => a.addEventListener("click", (ev) => { ev.preventDefault(); lookUp(a.dataset.try); }));
$("#surprise").addEventListener("click", surprise);

const start = decodeURIComponent(location.hash.slice(1));
if (start.startsWith("full/")) { setDict("full"); lookUp(start.slice(5)); }
else if (start) lookUp(start);
