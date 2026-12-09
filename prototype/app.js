/* =========================================================
   YourDeal — prototip məntiqi (vanilla JS, framework yoxdur)
   Bölmələr: köməkçilər → vəziyyət → tərcümə → render → hadisələr
   ========================================================= */

/* ---------- 1. Köməkçilər ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const PHONE = "+994500000000";
const WA = "https://wa.me/994500000000";
// WhatsApp loqosu (Simple Icons, CC0) — rəngi CSS-dən (--wa), düymənin özü saytın soft stilindədir
const WA_ICON = `<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

/** Tərcümə: t("card.match", { n: 92 }) → "92% uyğun" */
function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.az;
  let s = dict[key] ?? I18N.az[key] ?? key;
  for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
  return s;
}
/** Çoxdilli obyektdən cari dili seç: L({az, en, ru}) */
const L = (obj) => (obj ? obj[state.lang] || obj.az : "");

/** Axtarış üçün sadələşdirmə: "Təmir" → "temir" (hərf fərqi olmadan tapsın) */
function norm(s) {
  return String(s).toLowerCase()
    .replace(/ə/g, "e").replace(/ı/g, "i").replace(/ş/g, "s").replace(/ç/g, "c")
    .replace(/ğ/g, "g").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ё/g, "е");
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const catById = (id) => CATEGORIES.find((c) => c.id === id);
const regionName = (id) => L(REGIONS.find((r) => r.id === id)?.name);
const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
function ago(mins) {
  if (mins < 60) return t("time.min", { n: mins });
  if (mins < 1440) return t("time.hour", { n: Math.round(mins / 60) });
  return t("time.day", { n: Math.round(mins / 1440) });
}

/* Qiymət sürgüsünün hədləri tab-a görə fərqlidir */
const PRICE = {
  pros: { min: 5, max: 300, step: 5 },   // maksimum qiymət (AZN)
  jobs: { min: 0, max: 5000, step: 50 }, // minimum büdcə (AZN)
};

/* ---------- 2. Vəziyyət (state) ---------- */
const PAGE = document.body.dataset.page;          // home | list | contact
const params = new URLSearchParams(location.search);
const savedRole = localStorage.getItem("yd-role") || "client";

const state = {
  lang: localStorage.getItem("yd-lang") || "az",
  role: savedRole,  // client = usta axtarır, pro = iş axtarır
  // URL-dən gələn dəyərlər yalnız icazəli siyahıdan qəbul olunur (XSS-ə qarşı)
  tab: ["pros", "jobs"].includes(params.get("tab")) ? params.get("tab") : (savedRole === "client" ? "pros" : "jobs"),
  q: params.get("q") || "",
  cats: new Set(CATEGORIES.some((c) => c.id === params.get("cat")) ? [params.get("cat")] : []),
  region: "all",
  price: null,      // null = məhdudiyyət yoxdur
  rating: 0,
  verified: false,
  urgent: false,
  sort: "match",
  how: "client",
  topic: "client",
};

/* ---------- 3. Filtr və sıralama ---------- */
function haystack(item) {
  const cat = catById(item.cat);
  return norm([
    item.name || "",
    ...Object.values(item.title),
    ...Object.values(item.desc || item.bio || {}),
    ...Object.values(cat.name), cat.keys,
    ...Object.values(REGIONS.find((r) => r.id === item.region).name),
  ].join(" "));
}

function filtered(tab = state.tab) {
  const list = tab === "pros" ? PROS : JOBS;
  const tokens = norm(state.q).split(/\s+/).filter(Boolean);
  const lim = PRICE[tab];
  // Qiymət sürgüsü yalnız açıq olan tab-a aiddir (digər tab-ın sayğacını pozmasın)
  const price = tab === state.tab ? state.price : null;

  const out = list.filter((it) => {
    if (state.cats.size && !state.cats.has(it.cat)) return false;
    if (state.region !== "all" && it.region !== state.region) return false;
    if (state.verified && !it.verified) return false;
    if (tab === "pros") {
      if (price !== null && price < lim.max && it.price > price) return false;
      if (state.rating && it.rating < state.rating) return false;
      if (state.urgent && !it.today) return false;
    } else {
      if (price !== null && it.budget < price) return false;
      if (state.urgent && !it.urgent) return false;
    }
    if (tokens.length) {
      const h = haystack(it);
      if (!tokens.every((tk) => h.includes(tk))) return false;
    }
    return true;
  });

  const by = {
    match: (a, b) => b.match - a.match,
    rating: (a, b) => (b.rating ?? b.match) - (a.rating ?? a.match),
    price: (a, b) => (a.price ?? a.budget) - (b.price ?? b.budget),
    new: (a, b) => (tab === "pros" ? b.isNew - a.isNew || b.since - a.since : a.mins - b.mins),
  };
  return out.sort(by[state.sort]);
}

function activeFilterCount() {
  let n = state.cats.size;
  if (state.region !== "all") n++;
  if (state.price !== null && isPriceActive()) n++;
  if (state.tab === "pros" && state.rating) n++;
  if (state.verified) n++;
  if (state.urgent) n++;
  if (state.q) n++;
  return n;
}
function isPriceActive() {
  const lim = PRICE[state.tab];
  return state.tab === "pros" ? state.price < lim.max : state.price > lim.min;
}

/* ---------- 4. Slayder komponenti ---------- */
/**
 * İrad 15a/17: sonsuz dövrə — slayder və rəy karuseli üçün ortaq.
 * Kənarlara surət (clone) elementlər qoyulur; sürüşmə bitəndə surətin üstündəyiksə,
 * səssizcə eyni görünən əsl elementə sıçrayırıq. Jest də, düymə də dövrə vurur.
 * track: scroll-snap konteyneri; step(): bir addımın eni (px).
 */
function loopScroller(track, { step, cloneN = 1, onSettle } = {}) {
  const items = [...track.children];
  const n = items.length;
  if (n < 2) return null;
  const k = Math.min(cloneN, n);
  const mk = (el) => {
    const c = el.cloneNode(true);
    c.classList.add("is-clone");
    c.setAttribute("aria-hidden", "true");
    $$("button, a, [tabindex]", c).forEach((b) => b.setAttribute("tabindex", "-1"));
    return c;
  };
  track.prepend(...items.slice(-k).map(mk));   // [son k surət] [əsllər] [ilk k surət]
  track.append(...items.slice(0, k).map(mk));

  const wrap = (i) => ((i % n) + n) % n;
  const pos = () => track.scrollLeft / (step() || 1) - k;   // əsl indeks (kəsr ola bilər)
  let cur = 0;
  const jumpTo = (i) => {                                     // animasiyasız, snap-sız
    cur = i;
    track.style.scrollSnapType = "none";
    track.scrollLeft = (i + k) * step();
    setTimeout(() => { track.style.scrollSnapType = ""; }, 30);   // rAF arxa fon tabında işləmir
  };
  let wheeling = false;
  const settle = () => {
    if (wheeling) return;
    const i = Math.round(pos());
    if (i < 0 || i >= n) jumpTo(wrap(i)); else cur = i;
    onSettle?.(cur);
  };
  let st;
  const onScroll = () => { clearTimeout(st); st = setTimeout(settle, 140); };
  const onEnd = () => { clearTimeout(st); settle(); };
  track.addEventListener("scroll", onScroll, { passive: true });
  track.addEventListener("scrollend", onEnd);
  /* İrad 20: touchpad. Brauzerin scroll-snap-i barmaq buraxılanda ən yaxın nöqtəyə qaytarır —
     qısa jest həmişə geri qayıdırdı. Üfüqi jesti özümüz idarə edirik:
     kart barmağın arxasınca gedir, addımın 12%-ni keçən kimi növbətiyə hamar keçir,
     jestin qalan ətalət (momentum) hissəsi nəzərə alınmır. Hədd keçilməsə — yumşaq geri. */
  let acc = 0, base = 0, locked = false, idle;
  const endGesture = () => {
    if (!locked && acc) { track.style.scrollSnapType = ""; api.go(base); }
    acc = 0; locked = false; wheeling = false;
  };
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // şaquli — səhifə sürüşsün
    e.preventDefault();
    clearTimeout(idle);
    idle = setTimeout(endGesture, 180);                       // 180ms sakitlik = jest bitdi
    if (locked) return;
    if (!wheeling) { wheeling = true; base = Math.round(pos()); track.style.scrollSnapType = "none"; }
    acc += e.deltaX;
    track.scrollLeft += e.deltaX;
    if (Math.abs(acc) > step() * 0.12) {
      locked = true;
      track.style.scrollSnapType = "";
      wheeling = false;
      api.go(base + (acc > 0 ? 1 : -1));
    }
  };
  track.addEventListener("wheel", onWheel, { passive: false });

  // Ölçü dəyişəndə (ekran döndü, pəncərə kiçildi) yerimizi itirməyək
  const ro = new ResizeObserver(() => jumpTo(cur));
  ro.observe(track);

  const api = {
    n, pos, jumpTo,
    index: () => wrap(Math.round(pos())),
    // to: əsl indeks; -1 və ya n ola bilər — surətə sürüşür, sonra settle əslinə qaytarır
    go(to) { track.scrollTo({ left: (to + k) * step(), behavior: "smooth" }); },
    by(d) { api.go(Math.round(pos()) + d); },
    destroy() { ro.disconnect(); clearTimeout(st); clearTimeout(idle); track.removeEventListener("scroll", onScroll); track.removeEventListener("scrollend", onEnd); track.removeEventListener("wheel", onWheel); },
  };
  return api;
}

/**
 * createSlider(el, slides, { autoplay })
 * slides: [{ src, alt, caption }]  — caption istəyə bağlı HTML-dir
 */
function createSlider(el, slides, opts = {}) {
  if (el._slider) el._slider.destroy();
  let timer = null, resume = null;
  const many = slides.length > 1;
  el.innerHTML = `
    <div class="slider__track">
      ${slides.map((s, n) => `
        <div class="slider__slide" role="group" aria-roledescription="slide" aria-label="${n + 1} / ${slides.length}">
          <img src="${s.src}" alt="${esc(s.alt || "")}" draggable="false" ${n ? 'loading="lazy"' : ""}>
          ${s.caption || ""}
        </div>`).join("")}
    </div>
    ${many ? `
      <button class="slider__nav slider__nav--prev" type="button" aria-label="${t("slider.prev")}"><span class="ms">chevron_left</span></button>
      <button class="slider__nav slider__nav--next" type="button" aria-label="${t("slider.next")}"><span class="ms">chevron_right</span></button>
      <div class="slider__dots">${slides.map((_, n) => `<button type="button" aria-label="${t("slider.goto", { n: n + 1 })}"></button>`).join("")}</div>` : ""}
  `;
  const track = $(".slider__track", el);
  const dots = $$(".slider__dots button", el);
  const loop = many ? loopScroller(track, { step: () => track.clientWidth }) : null;
  if (loop) loop.jumpTo(0);

  // İrad 15b: nöqtənin eni sürüşmə ilə canlı dəyişir (8px → 22px), sıçrayış yoxdur
  function paintDots() {
    if (!loop) return;
    const p = loop.pos(), n = slides.length;
    const at = ((Math.round(p) % n) + n) % n;
    dots.forEach((d, k) => {
      let dist = Math.abs((((p - k) % n) + n) % n);
      dist = Math.min(dist, n - dist);                       // dövrəvi məsafə
      const w = Math.max(0, 1 - dist);
      d.style.width = (8 + 14 * w).toFixed(1) + "px";
      d.style.opacity = (0.55 + 0.45 * w).toFixed(2);
      d.setAttribute("aria-current", k === at);
    });
  }
  let raf = 0;
  track.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; paintDots(); }); }, { passive: true });

  const go = (n) => loop?.go(n);
  const stop = () => { clearInterval(timer); clearTimeout(resume); };
  const start = () => { stop(); if (opts.autoplay && many) timer = setInterval(() => loop.by(1), opts.autoplay); };
  // İstifadəçi toxunanda avtomatik dönmə dayanır, 10 saniyə sakitlikdən sonra davam edir
  const pause = () => { stop(); if (opts.autoplay) resume = setTimeout(start, 10000); };

  $(".slider__nav--next", el)?.addEventListener("click", () => { pause(); loop.by(1); });
  $(".slider__nav--prev", el)?.addEventListener("click", () => { pause(); loop.by(-1); });
  dots.forEach((d, k) => d.addEventListener("click", () => { pause(); go(k); }));
  ["wheel", "touchstart"].forEach((ev) => track.addEventListener(ev, pause, { passive: true }));

  // Siçanla çəkmə (touchpad və barmaq onsuz da native işləyir)
  let x0 = null, s0 = 0, moved = 0;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || !many) return;
    x0 = e.clientX; s0 = track.scrollLeft; moved = 0; pause();
    el.classList.add("is-dragging");
  });
  const onMove = (e) => {
    if (x0 === null) return;
    moved = e.clientX - x0;
    track.scrollLeft = s0 - moved;
  };
  const onUp = () => {
    if (x0 === null) return;
    x0 = null; el.classList.remove("is-dragging");
    const w = track.clientWidth || 1;
    const base = Math.round(s0 / w) - 1;                     // -1: əvvəldəki surət
    go(Math.abs(moved) > w * 0.15 ? base + (moved < 0 ? 1 : -1) : base);
  };
  addEventListener("pointermove", onMove);
  addEventListener("pointerup", onUp);

  el.tabIndex = 0;
  el.onkeydown = (e) => {
    if (!loop) return;
    if (e.key === "ArrowRight") { pause(); loop.by(1); }
    if (e.key === "ArrowLeft") { pause(); loop.by(-1); }
  };

  paintDots(); start();
  el._slider = {
    destroy() { stop(); loop?.destroy(); removeEventListener("pointermove", onMove); removeEventListener("pointerup", onUp); },
    go: (n) => { pause(); go(n); },
  };
  return el._slider;
}

/* ---------- 5. Render funksiyaları ---------- */
function applyStaticI18n() {
  document.documentElement.lang = state.lang;
  $$("[data-i18n]").forEach((el) => {
    const v = t(el.dataset.i18n);
    if (v.includes("<")) el.innerHTML = v; else el.textContent = v;
  });
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $("#langLabel").textContent = state.lang.toUpperCase();
  $("#langFlag").innerHTML = flag(state.lang);
  $$("[data-lang]").forEach((b) => b.setAttribute("aria-selected", b.dataset.lang === state.lang));
}

function renderHero() {
  if ($("#q")) $("#q").placeholder = t(`search.ph.${state.role}`);
  if ($("#q") && state.q && !$("#q").value) $("#q").value = state.q;
  $$(".role__opt").forEach((b) => {
    const on = b.dataset.role === state.role;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on);
  });
}

function renderHeroSlider() {
  createSlider($("#heroSlider"), HERO_SLIDES.map((s) => ({
    src: photo(s.img, 900),
    alt: L(s.t),
    caption: `<span class="slider__label">${L(s.t)}</span>`,
  })), { autoplay: +$("#heroSlider").dataset.autoplay });
}

function renderRegions() {
  $("#fRegion").innerHTML = REGIONS.map((r) => `<option value="${r.id}">${L(r.name)}</option>`).join("");
  $("#fRegion").value = state.region;
}

function renderCats() {
  const list = state.role === "client" ? PROS : JOBS;
  const key = state.role === "client" ? "cats.count.pros" : "cats.count.jobs";
  $("#cats").innerHTML = CATEGORIES.map((c) => `
    <button class="cat" type="button" data-cat-go="${c.id}">
      <span class="ms">${c.icon}</span>
      <span><b>${L(c.name)}</b><small>${t(key, { n: list.filter((x) => x.cat === c.id).length * 37 + 12 })}</small></span>
    </button>`).join("");
}

function renderFilters() {
  // Sahə çipləri
  $("#fCats").innerHTML =
    `<button class="chip ${state.cats.size ? "" : "is-on"}" type="button" data-fcat="">${t("f.all")}</button>` +
    CATEGORIES.map((c) => `<button class="chip ${state.cats.has(c.id) ? "is-on" : ""}" type="button" data-fcat="${c.id}" aria-pressed="${state.cats.has(c.id)}"><span class="ms">${c.icon}</span>${L(c.name)}</button>`).join("");

  // Qiymət sürgüsü
  const lim = PRICE[state.tab];
  const r = $("#fPrice");
  r.min = lim.min; r.max = lim.max; r.step = lim.step;
  if (state.price === null) state.price = state.tab === "pros" ? lim.max : lim.min;
  r.value = state.price;
  $("#fPriceLabel").textContent = t(`f.price.${state.tab}`);
  $("#fPriceMin").textContent = `${money(lim.min)} AZN`;
  $("#fPriceVal").textContent = isPriceActive() ? `${state.tab === "pros" ? "≤" : "≥"} ${money(state.price)} AZN` : t("f.any");

  // Reytinq (yalnız peşə sahibləri üçün)
  $("#fRating").closest(".fgroup").hidden = state.tab !== "pros";
  $("#fRating").innerHTML = [0, 4, 4.5, 4.8].map((v) =>
    `<button class="chip ${state.rating === v ? "is-on" : ""}" type="button" data-rating="${v}">${v ? `<span class="ms ms--fill" style="color:${state.rating === v ? "inherit" : "var(--star)"}">star</span>${v}+` : t("f.any")}</button>`).join("");

  $("#fRegion").value = state.region;
  $("#fVerified").checked = state.verified;
  $("#fUrgent").checked = state.urgent;
  $("#fUrgentLabel").textContent = t(`f.urgent.${state.tab}`);
  $("#sort").value = state.sort;
}

const clientById = (id) => CLIENTS.find((c) => c.id === id);
const proById = (id) => PROS.find((p) => p.id === id);
// Brauzerin "az" tarix formatı zəifdir ("2026 M08"), ona görə ay adları əl ilə
const MONTHS = {
  az: ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avq", "sen", "okt", "noy", "dek"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ru: ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
};
const monthYear = (d) => {
  const [y, m] = d.split("-").map(Number);
  return `${MONTHS[state.lang][m - 1]} ${y}`;
};
const starsTxt = (n) => "★".repeat(n) + "☆".repeat(5 - n);
const shortName = (name) => { const [a, b] = name.split(" "); return b ? `${a} ${b[0]}.` : a; };
const personById = (id) => (id?.[0] === "c" ? clientById(id) : proById(id));

/** Sifarişçi reytinqi: ★ 4.8 (3) + aşağıdırsa ⚠ nişan (rəngdən əlavə ikon da var) */
function clientRating(cl, withLabel = false) {
  const r = cl.reviews ? `<span class="crate"><span class="ms ms--fill star">star</span><b>${cl.rating.toFixed(1)}</b> (${cl.reviews})${withLabel ? ` <span class="muted">${t("c.short")}</span>` : ""}</span>` : `<span class="muted">${t("c.none")}</span>`;
  return r;
}
const clientWarn = (cl) => (cl.warn ? `<span class="pill pill--warn"><span class="ms">warning</span>${t(cl.late ? "warn.late" : "warn.low")}</span>` : "");

/** Bir sifariş sətri. who = "client" (usta profilində) və ya "pro" (sifarişçi profilində) */
function orderRow(o, who, k) {
  const other = who === "client" ? clientById(o.client) : proById(o.pro);
  const label = who === "client" ? t("d.client") : t("d.by");
  // usta profilində sifarişçinin ustaya verdiyi, sifarişçi profilində ustanın sifarişçiyə verdiyi rəy
  const stars = who === "client" ? o.stars : o.cs;
  return `
    <li class="order">
      <button class="order__img" type="button" ${who === "client" ? `data-slide="${k}"` : `data-detail="${o.pro}"`} aria-label="${esc(L(o.title))}">
        <img src="${photo(o.photo, 160)}" alt="" loading="lazy"></button>
      <div class="order__body">
        <b>${esc(L(o.title))}</b>
        <span class="muted">${label}: <button class="linkbtn" type="button" data-detail="${other.id}">${esc(other.name)}</button></span>
        ${who === "pro" && o.late ? `<span class="pill pill--warn order__flag"><span class="ms">warning</span>${t("warn.late")}</span>` : ""}
      </div>
      <div class="order__meta">
        <span class="order__stars" aria-label="${stars}/5">${starsTxt(stars)}</span>
        <small>${money(o.price)} AZN · ${monthYear(o.date)}</small>
      </div>
    </li>`;
}

function proCard(p) {
  return `
  <article class="card" data-detail="${p.id}">
    <img class="card__img" src="${photo(p.photos[0], 600)}" alt="${esc(L(p.title))}" loading="lazy">
    <div class="card__body">
      <div class="card__title-row">
        <h3>${esc(p.name)}</h3>
        ${p.verified ? `<span class="ms ms--fill verified" role="img" aria-label="${t("card.verified")}" title="${t("card.verified")}">verified</span>` : ""}
      </div>
      <p class="card__role">${esc(L(p.title))}</p>
      <div class="meta">
        <span><span class="ms ms--fill star">star</span><b>${p.rating.toFixed(1)}</b> (${p.reviews})</span>
        <span><span class="ms">location_on</span>${regionName(p.region)}</span>
      </div>
      <div class="card__tags">
        <span class="pill pill--brand">${t("card.match", { n: p.match })}</span>
        ${p.today ? `<span class="pill pill--accent"><span class="ms">event_available</span>${t("card.today")}</span>` : ""}
      </div>
      <div class="card__foot">
        <span class="price">${money(p.price)} AZN<small>${t("unit." + p.unit)}</small></span>
        <button class="btn btn--soft" type="button" data-detail="${p.id}">${t("card.view")}</button>
      </div>
    </div>
  </article>`;
}

function jobCard(j) {
  const c = catById(j.cat);
  const cl = clientById(j.client);
  return `
  <article class="card" data-detail="${j.id}">
    <div class="card__body">
      <div class="job__top">
        <span class="pill pill--plain"><span class="ms">${c.icon}</span>${L(c.name)}</span>
        ${j.urgent ? `<span class="pill pill--warn"><span class="ms">bolt</span>${t("card.urgent")}</span>` : ""}
        <time>${ago(j.mins)}</time>
      </div>
      <h3>${esc(L(j.title))}</h3>
      <p class="card__desc">${esc(L(j.desc))}</p>
      <div class="meta">
        <span><span class="ms">location_on</span>${regionName(j.region)}</span>
        <span><span class="ms">event</span>${j.days <= 1 ? t("deadline.today") : t("deadline", { n: j.days })}</span>
        <span><span class="ms">forum</span>${t("card.offers", { n: j.offers })}</span>
        ${clientRating(cl, true)}
      </div>
      <div class="card__tags"><span class="pill pill--brand">${t("card.match", { n: j.match })}</span>${clientWarn(cl)}</div>
      <div class="card__foot">
        <span class="price">${money(j.budget)} AZN</span>
        <button class="btn btn--primary" type="button" data-detail="${j.id}">${t("card.offer")}</button>
      </div>
    </div>
  </article>`;
}

function renderResults() {
  $("#resultsTitle").textContent = t(state.tab === "pros" ? "results.title.client" : "results.title.pro");
  $("#resultsSub").textContent = t(state.tab === "pros" ? "results.sub.client" : "results.sub.pro");
  $$("[data-tab]").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === state.tab));
  $("#countPros").textContent = filtered("pros").length;
  $("#countJobs").textContent = filtered("jobs").length;

  const items = filtered();
  $("#grid").innerHTML = items.map(state.tab === "pros" ? proCard : jobCard).join("");
  $("#empty").hidden = items.length > 0;
  $("#resultCount").innerHTML = t("result.count", { n: items.length });
  $("#fApply").textContent = t("f.apply", { n: items.length });

  const n = activeFilterCount();
  $("#fCount").hidden = !n;
  $("#fCount").textContent = n;

  // Aktiv filtr çipləri — bir kliklə silinir
  const chips = [];
  if (state.q) chips.push(["q", `“${esc(state.q)}”`]);
  state.cats.forEach((id) => chips.push(["cat:" + id, L(catById(id).name)]));
  if (state.region !== "all") chips.push(["region", regionName(state.region)]);
  if (state.price !== null && isPriceActive()) chips.push(["price", $("#fPriceVal").textContent]);
  if (state.tab === "pros" && state.rating) chips.push(["rating", `★ ${state.rating}+`]);
  if (state.verified) chips.push(["verified", t("f.verified")]);
  if (state.urgent) chips.push(["urgent", t(`f.urgent.${state.tab}`)]);
  $("#activeChips").innerHTML = chips.map(([k, label]) =>
    `<button class="chip chip--x" type="button" data-unset="${esc(k)}">${label}<span class="ms">close</span></button>`).join("");
  if ($("#lbanner")) renderBanner();
}

function renderSteps() {
  $$("[data-how]").forEach((b) => b.setAttribute("aria-selected", b.dataset.how === state.how));
  const icons = state.how === "client" ? ["edit_note", "compare_arrows", "call"] : ["badge", "filter_alt", "payments"];
  $("#steps").innerHTML = [1, 2, 3].map((n, k) => `
    <div class="step">
      <span class="step__num"><span class="ms">${icons[k]}</span></span>
      <small>0${n}</small>
      <h3>${t(`how.${state.how}.${n}.t`)}</h3>
      <p>${t(`how.${state.how}.${n}.d`)}</p>
    </div>`).join("");
}

let revLoop = null;
function renderReviews() {
  const box = $("#reviews");
  box.innerHTML = REVIEWS.map((r) => {
    const person = personById(r.who);
    const role = r.who[0] === "c" ? "client" : "pro";
    const o = r.order && ORDERS.find((x) => x.id === r.order);
    const pro = o && proById(o.pro);
    const stars = o ? o.stars : r.stars;
    return `
    <figure class="review" style="margin:0">
      <div class="stars" role="img" aria-label="${stars}/5">${'<span class="ms ms--fill">star</span>'.repeat(stars)}${'<span class="ms">star</span>'.repeat(5 - stars)}</div>
      <blockquote>“${esc(L(r.text))}”</blockquote>
      ${pro ? `<button class="review__job" type="button" data-detail="${pro.id}"><span class="ms">${catById(pro.cat).icon}</span>${esc(L(o.title))} · <b>${esc(pro.name)}</b></button>` : ""}
      <footer><span class="avatar">${initials(person.name)}</span><span><button class="linkbtn review__who" type="button" data-detail="${person.id}">${esc(shortName(person.name))}</button><br><span class="muted">${t("review.role." + role)} · ${regionName(person.region)}</span></span></footer>
    </figure>`;
  }).join("");
  // İrad 17: jestlə də dövrə vurur — slayderlə eyni köməkçi
  revLoop?.destroy();
  const gap = () => parseFloat(getComputedStyle(box).columnGap) || 16;
  revLoop = loopScroller(box, { step: () => ($(".review", box)?.getBoundingClientRect().width || 1) + gap(), cloneN: 3 });
  revLoop?.jumpTo(0);
}

function renderTeam() {
  $("#teamList").innerHTML = TEAM.map((m) => `
    <figure class="member">
      <span class="member__av">${initials(m.name)}</span>
      <figcaption><b>${esc(m.name)}</b><span class="muted">${esc(L(m.role))}</span></figcaption>
    </figure>`).join("");
}

function renderContact() {
  $$(".route").forEach((b) => {
    const on = b.dataset.topic === state.topic;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-checked", on);
  });
  $("#contactTopic").value = state.topic;
  $("#contactFormTitle").textContent = t("contact.form." + state.topic);
}

function renderTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  $("#themeIcon").textContent = dark ? "light_mode" : "dark_mode";
}

function renderAll() {
  applyStaticI18n();
  renderTheme();
  renderMenus();
  renderHero();
  if ($("#heroSlider")) renderHeroSlider();
  if ($("#storySteps")) renderStory();
  if ($("#grid")) { renderRegions(); renderFilters(); renderResults(); }
  if ($("#steps")) renderSteps();
  if ($("#reviews")) renderReviews();
  if ($("#teamList")) renderTeam();
  if ($("#contactForm")) renderContact();
  renderFontPick();
}

function renderFontPick() {
  $$("button[data-font]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.font === document.documentElement.dataset.font));
}

/** Hover menyu + mobil menyu: sahələr şəkilləri ilə */
function renderMenus() {
  const href = (c) => `elanlar.html?cat=${c.id}&tab=${state.role === "client" ? "pros" : "jobs"}`;
  $("#megaCats").innerHTML = CATEGORIES.map((c) => `
    <a href="${href(c)}"><img src="${photo(c.bg, 120)}" alt="" loading="lazy"><span>${L(c.name)}<small>${L(c.tag)}</small></span></a>`).join("");
  $("#drawerCats").innerHTML = CATEGORIES.map((c) => `<a class="chip" href="${href(c)}"><span class="ms">${c.icon}</span>${L(c.name)}</a>`).join("");
}

/** Ana səhifə: hər sahə öz fon şəkli ilə — sürüşdürdükcə dəyişir */
function renderStory() {
  const list = state.role === "client" ? PROS : JOBS;
  const key = state.role === "client" ? "cats.count.pros" : "cats.count.jobs";
  const tab = state.role === "client" ? "pros" : "jobs";
  $("#storyBgs").innerHTML = CATEGORIES.map((c, i) =>
    `<div class="story__bg${i === storyIndex ? " is-on" : ""}" style="background-image:url('${photo(c.bg, 1800)}')"></div>`).join("");
  $("#storySteps").innerHTML = CATEGORIES.map((c, i) => `
    <div class="story__step${i === storyIndex ? " is-active" : ""}" data-i="${i}">
      <div class="story__card">
        <span class="ms">${c.icon}</span>
        <small>${String(i + 1).padStart(2, "0")} / ${CATEGORIES.length} · ${t(key, { n: list.filter((x) => x.cat === c.id).length * 37 + 12 })}</small>
        <h3>${L(c.name)}</h3>
        <p>${L(c.tag)}</p>
        <a class="btn btn--lg" href="elanlar.html?cat=${c.id}&tab=${tab}">${t("story.go." + state.role)}<span class="ms">arrow_forward</span></a>
      </div>
    </div>`).join("") + '<div class="story__end"></div>';
  watchStory();
  storyScrub();
}

let storyIndex = 0, storyObserver = null;
function watchStory() {
  storyObserver?.disconnect();
  // Ekranın ortasına gələn kart "aktiv" olur, fon da onun şəklinə keçir
  storyObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      storyIndex = +e.target.dataset.i;
      $$(".story__step").forEach((s, k) => s.classList.toggle("is-active", k === storyIndex));
      $$(".story__bg").forEach((b, k) => b.classList.toggle("is-on", k === storyIndex));
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  $$(".story__step").forEach((s) => storyObserver.observe(s));
}

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

/**
 * İrad 16: fonlar arasında keçid sürüşdürmə mövqeyinə bağlıdır (opacity scrub),
 * hər fon da öz kartı boyunca yavaşca yaxınlaşır (1.0 → 1.08).
 * Reduced-motion: solub-açılma qalır (hərəkət deyil), yalnız zoom və parallaks sönür.
 * Diqqət: şəkil özü də inline style-dadır — bütün style atributunu silmək olmaz.
 */
function storyScrub() {
  const bgs = $$(".story__bg");
  if (!bgs.length) return;
  const steps = $$(".story__step");
  const mid = innerHeight / 2;
  const c = steps.map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; });
  // f: kəsr indeks — 0..n-1 arası, ekranın ortasındakı karta görə
  let f = 0;
  if (mid <= c[0]) f = 0;
  else if (mid >= c[c.length - 1]) f = c.length - 1;
  else for (let k = 0; k < c.length - 1; k++) {
    if (mid >= c[k] && mid < c[k + 1]) { f = k + (mid - c[k]) / (c[k + 1] - c[k]); break; }
  }
  bgs.forEach((b, k) => {
    const d = f - k;                                        // -1..0: gəlir, 0..1: gedir
    const op = Math.max(0, Math.min(1, 1 - Math.abs(d) * 1.6 + 0.3));
    const zoom = reduceMotion.matches ? 1 : 1 + 0.08 * Math.max(0, Math.min(1, (d + 1) / 2));
    b.style.opacity = op.toFixed(3);
    b.style.transform = `scale(${zoom.toFixed(4)})`;
  });
}

/** Yumşaq parallaks: fon şəkilləri məzmundan yavaş hərəkət edir */
function parallax() {
  const story = $("#categories.story");
  if (story) {
    const r = story.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) {
      storyScrub();                                   // yumşaq keçid həmişə
      if (!reduceMotion.matches) $("#storyBgs").style.transform = `translateY(${(-r.top * 0.06).toFixed(1)}px)`;
    }
  }
  if (reduceMotion.matches) return;
  const bg = $("#lbannerBg");
  if (bg) bg.style.transform = `translateY(${(scrollY * 0.3).toFixed(1)}px)`;
}

/** Elanlar səhifəsi: başlıq zolağının fonu seçilmiş sahənin şəklidir */
let bannerImg = "";
function renderBanner() {
  const one = state.cats.size === 1 ? catById([...state.cats][0]) : null;
  const img = one ? one.bg : HERO_SLIDES[0].img;
  $("#crumbCat").textContent = one ? L(one.name) : t("list.all");
  if (one) { $("#resultsTitle").textContent = L(one.name); $("#resultsSub").textContent = L(one.tag); }
  if (img !== bannerImg) {
    bannerImg = img;
    const bg = $("#lbannerBg");
    bg.classList.add("is-fading");
    const pic = new Image();
    pic.onload = () => { bg.style.backgroundImage = `url('${pic.src}')`; bg.classList.remove("is-fading"); };
    pic.src = photo(img, 1800);
  }
  // URL-i yenilə ki, link paylaşılanda eyni seçim açılsın
  const u = new URLSearchParams();
  if (state.tab) u.set("tab", state.tab);
  if (one) u.set("cat", one.id);
  if (state.q) u.set("q", state.q);
  history.replaceState(null, "", "?" + u.toString());
}

/* ---------- 6. Detal pəncərəsi ---------- */
const closeBtn = () => `<form method="dialog"><button class="icon-btn dlg__close" aria-label="${t("common.close")}"><span class="ms">close</span></button></form>`;
const fact = (label, value) => `<div class="fact"><small>${label}</small><b>${value}</b></div>`;
/** İrad 22: kliklənən fakt — pəncərənin içində uyğun bölməyə sürüşdürür */
const factLink = (label, value, target) =>
  `<button class="fact fact--link" type="button" data-jump="${target}"><small>${label}</small><b>${value}</b><span class="ms fact__go">chevron_right</span></button>`;

/** Bir rəy. dir = "pro" (sifarişçi ustaya yazıb) və ya "client" (usta sifarişçiyə yazıb) */
function reviewRow(o, dir) {
  const author = dir === "pro" ? clientById(o.client) : proById(o.pro);
  const stars = dir === "pro" ? o.stars : o.cs;
  const text = dir === "pro" ? o.note : o.cnote;
  return `
    <li class="rrow">
      <div class="rrow__top">
        <span class="order__stars" role="img" aria-label="${stars}/5">${starsTxt(stars)}</span>
        <small class="muted">${monthYear(o.date)}</small>
      </div>
      ${text ? `<p class="rrow__text">“${esc(L(text))}”</p>` : ""}
      ${dir === "client" && o.late ? `<span class="pill pill--warn order__flag"><span class="ms">warning</span>${t("warn.late")}</span>` : ""}
      <small class="muted"><button class="linkbtn" type="button" data-detail="${author.id}">${esc(author.name)}</button> · ${esc(L(o.title))}</small>
    </li>`;
}

function openDetail(id) {
  const dlg = $("#detail");
  const p = PROS.find((x) => x.id === id);
  const j = JOBS.find((x) => x.id === id);
  const cl = clientById(id);
  if (cl) return openClient(cl);
  const item = p || j;
  const c = catById(item.cat);
  const photos = item.photos.length ? item.photos : [c.img];

  let body;
  if (p) {
    const done = ORDERS.filter((o) => o.pro === p.id);
    const waText = encodeURIComponent(`Salam, ${p.name}! YourDeal-dan yazıram.`);
    body = `
      <div class="dlg__head">
        <span class="avatar avatar--lg">${initials(p.name)}</span>
        <div><h2 id="detailTitle">${esc(p.name)} ${p.verified ? '<span class="ms ms--fill verified">verified</span>' : ""}</h2>
        <p class="muted">${esc(L(p.title))}</p></div>
      </div>
      <span class="pill pill--brand" style="align-self:flex-start">${t("card.match", { n: p.match })}</span>
      <p>${esc(L(p.bio))}</p>
      <div class="dlg__facts">
        ${factLink(t("d.rating"), `★ ${p.rating.toFixed(1)} · ${t("card.reviews", { n: p.reviews })}`, "#secRev")}
        ${factLink(t("d.jobs"), p.jobs, "#secDone")}
        ${fact(t("d.since"), t("d.since.val", { n: 2026 - p.since }))}
        ${fact(t("d.region"), regionName(p.region))}
        ${fact(t("d.price"), `${money(p.price)} AZN${t("unit." + p.unit)}`)}
        ${p.today ? fact("✓", t("card.today")) : ""}
      </div>
      <div class="dlg__actions">
        <a class="btn btn--primary btn--lg" href="tel:${PHONE}"><span class="ms">call</span>${t("d.call")}</a>
        <a class="btn btn--soft btn--wa" href="${WA}?text=${waText}" target="_blank" rel="noopener">${WA_ICON}${t("d.wa")}</a>
        <button class="btn btn--soft" type="button" data-toast="toast.msg"><span class="ms">mail</span>${t("d.msg")}</button>
      </div>
      <section class="orders" id="secRev"><h3>${t("d.reviews")} <span class="muted">· ${done.length}</span></h3>
        <ul>${done.map((o) => reviewRow(o, "pro")).join("")}</ul></section>
      <section class="orders" id="secDone"><h3>${t("d.done")} <span class="muted">· ${done.length}</span></h3>
        <ul>${done.map((o, k) => orderRow(o, "client", k)).join("")}</ul></section>`;
  } else {
    const who = clientById(j.client);
    const past = ORDERS.filter((o) => o.client === j.client);
    body = `
      <div class="job__top"><span class="pill pill--plain"><span class="ms">${c.icon}</span>${L(c.name)}</span>
        ${j.urgent ? `<span class="pill pill--warn"><span class="ms">bolt</span>${t("card.urgent")}</span>` : ""}<time>${ago(j.mins)}</time></div>
      <h2 id="detailTitle">${esc(L(j.title))}</h2>
      <p>${esc(L(j.desc))}</p>
      <div class="dlg__facts">
        ${fact(t("d.budget"), `${money(j.budget)} AZN`)}
        ${fact(t("d.deadline"), j.days <= 1 ? t("deadline.today") : t("deadline", { n: j.days }))}
        ${fact(t("d.region"), regionName(j.region))}
        ${fact(t("d.offers"), j.offers)}
      </div>
      <div class="whobox">
        <span class="avatar">${initials(who.name)}</span>
        <div><span class="muted">${t("d.client")}</span><br><button class="linkbtn" type="button" data-detail="${who.id}"><b>${esc(who.name)}</b></button>
          ${who.verified ? '<span class="ms ms--fill verified" style="font-size:18px">verified</span>' : ""}
          <br><small class="muted">${t(j.verified ? "d.client.ok" : "d.client.no")} · ${t("d.member", { n: who.since })}</small>
          <div class="whobox__rate">${clientRating(who)} ${clientWarn(who)}</div></div>
      </div>
      ${past.length ? `<section class="orders"><h3>${t("d.history")} <span class="muted">· ${past.length}</span></h3><ul>${past.map((o) => orderRow(o, "pro")).join("")}</ul></section>` : ""}
      <div class="matchbar"><span>${t("d.match", { n: j.match })}</span><span class="matchbar__track"><span class="matchbar__fill" style="display:block;width:${j.match}%"></span></span></div>
      <form class="form" id="offerForm" novalidate>
        <div class="form__row">
          <label class="label"><span>${t("d.yourprice")}</span><input class="input" name="price" type="number" min="1" required value="${j.budget}"></label>
          <label class="label"><span>${t("form.phone")}</span><input class="input" name="phone" type="tel" required placeholder="+994 __ ___ __ __"></label>
        </div>
        <label class="label"><span>${t("d.note")}</span><textarea class="input" name="note" style="min-height:80px" placeholder="${t("d.note.ph")}"></textarea></label>
        <button class="btn btn--primary btn--lg" type="submit"><span class="ms">send</span>${t("d.send")}</button>
      </form>`;
  }

  showDetail(body, photos.map((ph) => ({ src: photo(ph, 900), alt: L(item.title) })));

  $("#offerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(e.target)) return;
    dlg.close();
    toast(t("toast.offer"));
  });
}

/** Pəncərəni doldurur; artıq açıqdırsa, məzmunu yerində dəyişir (profildən profilə keçid) */
function showDetail(body, slides) {
  const dlg = $("#detail");
  dlg.innerHTML = `${closeBtn()}<div class="dlg"><div class="dlg__media"><div class="slider" id="dSlider"></div></div><div class="dlg__body">${body}</div></div>`;
  createSlider($("#dSlider"), slides);
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0; $(".dlg__body", dlg).scrollTop = 0;
}

/** Sifarişçi profili: əvvəlki sifarişləri (kim tamamlayıb) + açıq elanları */
function openClient(cl) {
  const past = ORDERS.filter((o) => o.client === cl.id);
  const open = JOBS.filter((j) => j.client === cl.id);
  const body = `
    <div class="dlg__head">
      <span class="avatar avatar--lg">${initials(cl.name)}</span>
      <div><h2 id="detailTitle">${esc(cl.name)} ${cl.verified ? '<span class="ms ms--fill verified">verified</span>' : ""}</h2>
      <p class="muted">${t("d.client")} · ${regionName(cl.region)} · ${t("d.member", { n: cl.since })}</p></div>
    </div>
    <div class="dlg__facts">
      ${cl.reviews ? factLink(t("c.rating"), `★ ${cl.rating.toFixed(1)} · ${t("card.reviews", { n: cl.reviews })}`, "#secRev") : fact(t("c.rating"), t("c.none"))}
      ${factLink(t("d.orders"), past.length, "#secPast")}
    </div>
    ${clientWarn(cl) ? `<div>${clientWarn(cl)}</div>` : ""}
    ${past.length ? `<section class="orders" id="secRev"><h3>${t("d.reviews.client")} <span class="muted">· ${past.length}</span></h3>
      <ul>${past.map((o) => reviewRow(o, "client")).join("")}</ul></section>` : ""}
    <section class="orders" id="secPast"><h3>${t("d.history")} <span class="muted">· ${past.length}</span></h3>
      <ul>${past.map((o) => orderRow(o, "pro")).join("")}</ul></section>
    ${open.length ? `<section class="orders"><h3>${t("d.openjobs")}</h3><ul>${open.map((j) => `
      <li class="order"><div class="order__body"><b>${esc(L(j.title))}</b><span class="muted">${money(j.budget)} AZN · ${regionName(j.region)}</span></div>
      <button class="btn btn--soft" type="button" data-detail="${j.id}">${t("card.view")}</button></li>`).join("")}</ul></section>` : ""}`;
  showDetail(body, past.map((o) => ({ src: photo(o.photo, 900), alt: L(o.title) })));
}

/* ---------- 7. "Elan yerləşdir" / "Usta kimi qoşul" ---------- */
function openPost(role) {
  const dlg = $("#post");
  const catOpts = CATEGORIES.map((c) => `<option value="${c.id}">${L(c.name)}</option>`).join("");
  const regOpts = REGIONS.filter((r) => r.id !== "all").map((r) => `<option value="${r.id}">${L(r.name)}</option>`).join("");
  const isClient = role === "client";
  dlg.innerHTML = `${closeBtn()}
    <div class="dlg__simple">
      <div><h2 id="postTitle">${t(`post.title.${role}`)}</h2><p class="muted" style="margin-top:.35rem">${t(`post.sub.${role}`)}</p></div>
      <form class="form" id="postForm" novalidate>
        ${isClient ? `<label class="label"><span>${t("post.what")}</span><input class="input" name="what" required placeholder="${t("post.what.ph")}"></label>` : ""}
        <div class="form__row">
          <label class="label"><span>${t("f.category")}</span><select class="select" name="cat">${catOpts}</select></label>
          <label class="label"><span>${t("f.region")}</span><select class="select" name="region">${regOpts}</select></label>
        </div>
        <div class="form__row">
          <label class="label"><span>${t("form.name")}</span><input class="input" name="name" required placeholder="${t("form.name.ph")}"></label>
          <label class="label"><span>${t("form.phone")}</span><input class="input" name="phone" type="tel" required placeholder="+994 __ ___ __ __"></label>
        </div>
        ${isClient
          ? `<label class="label"><span>${t("post.budget")}</span><input class="input" name="budget" type="number" min="1" placeholder="100"></label>`
          : `<label class="label"><span>${t("post.exp")}</span><input class="input" name="exp" type="number" min="0" placeholder="3"></label>`}
        <button class="btn btn--primary btn--lg" type="submit"><span class="ms">${isClient ? "campaign" : "how_to_reg"}</span>${t(`post.submit.${role}`)}</button>
      </form>
    </div>`;
  dlg.showModal();
  $("#postForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(e.target)) return;
    dlg.close();
    toast(t(isClient ? "toast.post" : "toast.join"));
  });
}

/* ---------- 8. Forma yoxlaması və bildiriş ---------- */
function validate(form) {
  const req = $$("[required]", form);
  const bad = req.filter((f) => !f.value.trim());
  req.forEach((f) => { f.classList.toggle("is-bad", bad.includes(f)); f.setAttribute("aria-invalid", bad.includes(f)); });
  if (bad.length) { bad[0].focus(); toast(t("toast.fill"), true); return false; }
  return true;
}

let toastTimer;
function toast(msg, warn = false) {
  const el = $("#toast");
  $("#toastText").textContent = msg;
  $(".ms", el).textContent = warn ? "error" : "check_circle";
  el.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-on"), 3200);
}

/* ---------- 9. Ağıllı axtarış təklifləri ---------- */
let hl = -1;
function renderSuggest() {
  const box = $("#suggest");
  const q = norm($("#q").value.trim());
  if (!q) { box.hidden = true; return; }

  const cats = CATEGORIES.filter((c) => norm(Object.values(c.name).join(" ") + " " + c.keys).includes(q)).slice(0, 3);
  const pool = state.role === "client" ? PROS : JOBS;
  const items = pool.filter((x) => haystack(x).includes(q)).slice(0, 4);
  const mark = (s) => {
    const i = norm(s).indexOf(q);
    return i < 0 ? esc(s) : esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + q.length)) + "</mark>" + esc(s.slice(i + q.length));
  };

  let html = "";
  if (cats.length) html += `<div class="suggest__label">${t("search.sugg.cats")}</div>` +
    cats.map((c) => `<button type="button" role="option" data-cat-go="${c.id}"><span class="ms">${c.icon}</span><span>${mark(L(c.name))}</span><span>${t("f.category")}</span></button>`).join("");
  if (items.length) html += `<div class="suggest__label">${t("search.sugg.items")}</div>` +
    items.map((x) => `<button type="button" role="option" data-detail="${x.id}"><span class="ms">${catById(x.cat).icon}</span><span>${mark(x.name ? `${x.name} — ${L(x.title)}` : L(x.title))}</span><span>${x.price ? money(x.price) : money(x.budget)} AZN</span></button>`).join("");
  if (!html) html = `<div class="suggest__label" style="text-transform:none;letter-spacing:0">${t("search.sugg.none")}</div>`;

  box.innerHTML = html;
  box.hidden = false;
  hl = -1;
}

function runSearch() {
  const q = $("#q").value.trim();
  const tab = state.role === "client" ? "pros" : "jobs";
  if (PAGE !== "list") { location.href = `elanlar.html?tab=${tab}${q ? "&q=" + encodeURIComponent(q) : ""}`; return; }
  state.q = q;
  $("#suggest").hidden = true;
  renderFilters();
  renderResults();
  $("#results").scrollIntoView();
}

/* ---------- 10. Hadisələr ---------- */
function setRole(role) {
  state.role = role;
  localStorage.setItem("yd-role", role);
  state.how = role;
  state.tab = role === "client" ? "pros" : "jobs";
  state.price = null;
  renderHero();
  renderMenus();
  if ($("#storySteps")) renderStory();
  if ($("#steps")) renderSteps();
}

function goCategory(id) {
  if (PAGE !== "list") { location.href = `elanlar.html?cat=${id}&tab=${state.role === "client" ? "pros" : "jobs"}`; return; }
  state.cats = new Set([id]);
  state.q = "";
  $("#q").value = "";
  $("#suggest").hidden = true;
  renderFilters();
  renderResults();
  $("#results").scrollIntoView();
}

function toggleSheet(open) {
  if (!$("#filters")) return;
  $("#filters").classList.toggle("is-open", open);
  $("#sheetOverlay").hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
}

function resetFilters() {
  Object.assign(state, { q: "", cats: new Set(), region: "all", price: null, rating: 0, verified: false, urgent: false });
  $("#q").value = "";
  renderFilters();
  renderResults();
}

function bind() {
  // Rol seçimi
  $$(".role__opt").forEach((b) => b.addEventListener("click", () => setRole(b.dataset.role)));

  // Axtarış
  const q = $("#q");
  q?.addEventListener("input", renderSuggest);
  q?.addEventListener("focus", renderSuggest);
  q?.addEventListener("keydown", (e) => {
    const opts = $$("#suggest button");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      hl = (hl + (e.key === "ArrowDown" ? 1 : -1) + opts.length) % opts.length;
      opts.forEach((o, k) => o.classList.toggle("is-hl", k === hl));
    } else if (e.key === "Enter" && hl >= 0 && opts[hl]) {
      e.preventDefault(); opts[hl].click();
    } else if (e.key === "Escape") {
      $("#suggest").hidden = true;
    }
  });
  $("#heroSearch")?.addEventListener("submit", (e) => { e.preventDefault(); runSearch(); });

  // Tablar
  $$("[data-tab]").forEach((b) => b.addEventListener("click", () => {
    state.tab = b.dataset.tab; state.price = null;
    renderFilters(); renderResults();
  }));
  $$("[data-how]").forEach((b) => b.addEventListener("click", () => { state.how = b.dataset.how; renderSteps(); }));

  // Filtrlər
  $("#fCats")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-fcat]"); if (!b) return;
    const id = b.dataset.fcat;
    if (!id) state.cats.clear();
    else state.cats.has(id) ? state.cats.delete(id) : state.cats.add(id);
    renderFilters(); renderResults();
  });
  $("#fRating")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-rating]"); if (!b) return;
    state.rating = +b.dataset.rating; renderFilters(); renderResults();
  });
  $("#fRegion")?.addEventListener("change", (e) => { state.region = e.target.value; renderResults(); });
  $("#fPrice")?.addEventListener("input", (e) => { state.price = +e.target.value; renderFilters(); renderResults(); });
  $("#fVerified")?.addEventListener("change", (e) => { state.verified = e.target.checked; renderResults(); });
  $("#fUrgent")?.addEventListener("change", (e) => { state.urgent = e.target.checked; renderResults(); });
  $("#sort")?.addEventListener("change", (e) => { state.sort = e.target.value; renderResults(); });
  $("#fReset")?.addEventListener("click", resetFilters);
  $("#emptyReset")?.addEventListener("click", resetFilters);
  $("#openFilters")?.addEventListener("click", () => toggleSheet(true));
  $("#closeFilters")?.addEventListener("click", () => toggleSheet(false));
  $("#fApply")?.addEventListener("click", () => toggleSheet(false));
  $("#sheetOverlay")?.addEventListener("click", () => toggleSheet(false));
  $("#activeChips")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-unset]"); if (!b) return;
    const k = b.dataset.unset;
    if (k === "q") { state.q = ""; $("#q").value = ""; }
    else if (k.startsWith("cat:")) state.cats.delete(k.slice(4));
    else if (k === "region") state.region = "all";
    else if (k === "price") state.price = null;
    else if (k === "rating") state.rating = 0;
    else state[k] = false;
    renderFilters(); renderResults();
  });

  // Ümumi klik idarəsi (event delegation)
  document.addEventListener("click", (e) => {
    const catGo = e.target.closest("[data-cat-go]");
    if (catGo) return goCategory(catGo.dataset.catGo);

    const det = e.target.closest("[data-detail]");
    if (det && (!e.target.closest("dialog") || e.target.closest("#detail"))) { if ($("#suggest")) $("#suggest").hidden = true; return openDetail(det.dataset.detail); }

    const jump = e.target.closest("[data-jump]");
    if (jump) {
      const sec = $(jump.dataset.jump, $("#detail"));
      if (!sec) return;
      sec.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      sec.classList.remove("is-flash"); void sec.offsetWidth; sec.classList.add("is-flash");
      clearTimeout(sec._flash); sec._flash = setTimeout(() => sec.classList.remove("is-flash"), 1500);
      return;
    }

    const sl = e.target.closest("[data-slide]");
    if (sl) return $("#dSlider")?._slider?.go(+sl.dataset.slide);

    const op = e.target.closest("[data-open='post']");
    if (op) { e.preventDefault(); $("#drawer").hidden = true; return openPost(op.dataset.roleSet || state.role); }

    const ts = e.target.closest("[data-toast]");
    if (ts) return toast(t(ts.dataset.toast));

    // Açıq menyuları bağla
    if (!e.target.closest("#langBtn") && !e.target.closest("#langMenu")) { $("#langMenu").hidden = true; $("#langBtn").setAttribute("aria-expanded", false); }
    if (!e.target.closest("#fontBtn") && !e.target.closest("#fontMenu")) { $("#fontMenu").hidden = true; $("#fontBtn").setAttribute("aria-expanded", false); }
    if (!e.target.closest(".fab") || e.target.closest("[data-fab-close]")) { $("#fabMenu").hidden = true; $("#fabBtn").setAttribute("aria-expanded", false); }
    if (!e.target.closest(".search") && $("#suggest")) $("#suggest").hidden = true;
  });

  // Dialoqu fona klikləyəndə bağla
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

  // Dil
  $("#langBtn")?.addEventListener("click", () => {
    const m = $("#langMenu"); m.hidden = !m.hidden;
    $("#langBtn").setAttribute("aria-expanded", !m.hidden);
  });
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    state.lang = b.dataset.lang;
    localStorage.setItem("yd-lang", state.lang);
    $("#langMenu").hidden = true;
    renderAll();
  }));

  // Rəylər karuseli
  $("#revPrev")?.addEventListener("click", () => revLoop?.by(-1));
  $("#revNext")?.addEventListener("click", () => revLoop?.by(1));

  // Şrift menyusu
  $("#fontBtn")?.addEventListener("click", () => {
    const m = $("#fontMenu"); m.hidden = !m.hidden;
    $("#fontBtn").setAttribute("aria-expanded", !m.hidden);
  });

  // Tema
  $("#themeBtn")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("yd-theme", next);
    renderTheme();
  });

  // Mobil menyu
  $("#menuBtn")?.addEventListener("click", () => ($("#drawer").hidden = false));
  $("#drawer")?.addEventListener("click", (e) => {
    if (e.target.id === "drawer" || e.target.closest("[data-close='drawer']") || e.target.closest("nav a")) $("#drawer").hidden = true;
  });

  // Header: sürüşdürəndə incə xətt görünsün
  addEventListener("scroll", () => $("#header").classList.toggle("is-scrolled", scrollY > 8), { passive: true });

  // Şrift cütü (prototip aləti)
  // Diqqət: <html data-font> də var — ona görə yalnız düymələr seçilir,
  // əks halda səhifədəki hər klik hər şeyi yenidən qurur (slayder sıfırlanırdı)
  $$("button[data-font]").forEach((b) => b.addEventListener("click", () => {
    document.documentElement.dataset.font = b.dataset.font;
    localStorage.setItem("yd-font", b.dataset.font);
    $("#fontMenu").hidden = true;
    renderFontPick();
  }));

  // Sürüşdürmə: parallaks
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { parallax(); ticking = false; });
  }, { passive: true });

  // Kömək düyməsi
  $("#fabBtn")?.addEventListener("click", () => {
    const m = $("#fabMenu"); m.hidden = !m.hidden;
    $("#fabBtn").setAttribute("aria-expanded", !m.hidden);
  });

  // Əlaqə — mövzuya görə yönləndirmə
  $$(".route").forEach((b) => b.addEventListener("click", () => { state.topic = b.dataset.topic; renderContact(); }));
  $("#contactTopic")?.addEventListener("change", (e) => { state.topic = e.target.value; renderContact(); });
  $("#contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(e.target)) return;
    e.target.reset(); renderContact();
    toast(t("toast.contact"));
  });

  // Escape — açıq olan hər şeyi bağla
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    $("#drawer").hidden = true; $("#langMenu").hidden = true; $("#fontMenu").hidden = true; $("#fabMenu").hidden = true;
    toggleSheet(false);
  });
}

/* ---------- 11. Başlanğıc ---------- */
bind();
renderAll();
parallax();
