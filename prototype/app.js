/* =========================================================
   YourDeal — prototip məntiqi (vanilla JS, framework yoxdur)
   Bölmələr: köməkçilər → vəziyyət → tərcümə → render → hadisələr
   ========================================================= */

/* ---------- 1. Köməkçilər ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const PHONE = "+994500000000";
const WA = "https://wa.me/994500000000";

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
const state = {
  lang: localStorage.getItem("yd-lang") || "az",
  role: "client",   // client = usta axtarır, pro = iş axtarır
  tab: "pros",      // pros | jobs
  q: "",
  cats: new Set(),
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
 * createSlider(el, slides, { autoplay })
 * slides: [{ src, alt, caption }]  — caption istəyə bağlı HTML-dir
 */
function createSlider(el, slides, opts = {}) {
  if (el._slider) el._slider.destroy();
  let i = 0, timer = null;
  el.innerHTML = `
    <div class="slider__track">
      ${slides.map((s, n) => `
        <div class="slider__slide" role="group" aria-roledescription="slide" aria-label="${n + 1} / ${slides.length}">
          <img src="${s.src}" alt="${esc(s.alt || "")}" ${n ? 'loading="lazy"' : ""}>
          ${s.caption || ""}
        </div>`).join("")}
    </div>
    ${slides.length > 1 ? `
      <button class="slider__nav slider__nav--prev" type="button" aria-label="${t("slider.prev")}"><span class="ms">chevron_left</span></button>
      <button class="slider__nav slider__nav--next" type="button" aria-label="${t("slider.next")}"><span class="ms">chevron_right</span></button>
      <div class="slider__dots">${slides.map((_, n) => `<button type="button" aria-label="${t("slider.goto", { n: n + 1 })}"></button>`).join("")}</div>` : ""}
  `;
  const track = $(".slider__track", el);
  const dots = $$(".slider__dots button", el);

  function go(n) {
    i = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, k) => d.setAttribute("aria-current", k === i));
  }
  const next = () => go(i + 1);
  const prev = () => go(i - 1);
  const start = () => { if (opts.autoplay && slides.length > 1) { stop(); timer = setInterval(next, opts.autoplay); } };
  const stop = () => clearInterval(timer);

  $(".slider__nav--next", el)?.addEventListener("click", next);
  $(".slider__nav--prev", el)?.addEventListener("click", prev);
  dots.forEach((d, k) => d.addEventListener("click", () => go(k)));

  // Barmaqla sürüşdürmə
  let x0 = null;
  const down = (e) => { x0 = e.clientX; };
  const up = (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
  };
  track.addEventListener("pointerdown", down);
  track.addEventListener("pointerup", up);
  el.addEventListener("mouseenter", stop);
  el.addEventListener("mouseleave", start);
  el.tabIndex = 0;
  el.onkeydown = (e) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };

  go(0); start();
  el._slider = { destroy: stop };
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
  $$("[data-lang]").forEach((b) => b.setAttribute("aria-selected", b.dataset.lang === state.lang));
}

function renderHero() {
  $("#heroTitle").innerHTML = t(`hero.title.${state.role}`);
  $("#heroLead").textContent = t(`hero.lead.${state.role}`);
  $("#q").placeholder = t(`search.ph.${state.role}`);
  $$(".role__opt").forEach((b) => {
    const on = b.dataset.role === state.role;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on);
  });
  const ctaKey = state.role === "client" ? "cta.post.client" : "cta.post.pro";
  ["#headerCta", "#drawerCta"].forEach((s) => { $(s).dataset.i18n = ctaKey; $(s).textContent = t(ctaKey); });

  const quick = state.role === "client" ? ["plumbing", "events", "tutoring", "cleaning"] : ["repair", "it", "electric", "interior"];
  $("#quick").innerHTML = `<span>${t("search.popular")}</span>` + quick.map((id) => {
    const c = catById(id);
    return `<button class="chip" type="button" data-cat-go="${id}"><span class="ms">${c.icon}</span>${L(c.name)}</button>`;
  }).join("");
}

function renderHeroSlider() {
  createSlider($("#heroSlider"), HERO_SLIDES.map((s) => ({
    src: photo(s.img, 900),
    alt: L(s.t),
    caption: `<div class="slider__caption"><span class="ms">${s.icon}</span><span><b>${L(s.t)}</b><small>${L(s.s)}</small></span></div>`,
  })), { autoplay: +$("#heroSlider").dataset.autoplay });
}

function renderRegions() {
  const opts = REGIONS.map((r) => `<option value="${r.id}">${L(r.name)}</option>`).join("");
  ["#heroRegion", "#fRegion"].forEach((s) => { $(s).innerHTML = opts; $(s).value = state.region; });
}

function renderCats() {
  const counts = (id) => (state.role === "client" ? PROS : JOBS).filter((x) => x.cat === id).length;
  const key = state.role === "client" ? "cats.count.pros" : "cats.count.jobs";
  $("#cats").innerHTML = CATEGORIES.map((c) => `
    <button class="cat" type="button" data-cat-go="${c.id}">
      <img src="${photo(c.img, 160)}" alt="" loading="lazy">
      <span><b>${L(c.name)}</b><small>${t(key, { n: counts(c.id) * 37 + 12 })}</small></span>
      <span class="ms">arrow_forward</span>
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

function proCard(p) {
  const c = catById(p.cat);
  return `
  <article class="card" data-detail="${p.id}">
    <div class="card__media">
      <img src="${photo(p.photos[0], 600)}" alt="${esc(L(p.title))}" loading="lazy">
      <span class="pill pill--green match"><span class="ms ms--fill">auto_awesome</span>${t("card.match", { n: p.match })}</span>
      ${p.today ? `<span class="pill pill--teal tl"><span class="ms">event_available</span>${t("card.today")}</span>` : ""}
      <span class="pill pill--plain card__photos"><span class="ms">photo_library</span>${p.photos.length}</span>
    </div>
    <div class="card__body">
      <div class="card__title-row">
        <h3>${esc(p.name)}</h3>
        ${p.verified ? `<span class="ms ms--fill verified" title="${t("card.verified")}">verified</span>` : ""}
        ${p.isNew ? `<span class="pill pill--teal">${t("card.new")}</span>` : ""}
      </div>
      <p class="muted" style="font-size:.9rem;margin-top:-.35rem"><span class="ms" style="font-size:16px;vertical-align:-3px">${c.icon}</span> ${esc(L(p.title))}</p>
      <div class="meta">
        <span><span class="ms ms--fill star">star</span><b style="color:var(--text)">${p.rating.toFixed(1)}</b> (${p.reviews})</span>
        <span><span class="ms">location_on</span>${regionName(p.region)}</span>
        <span><span class="ms">task_alt</span>${t("card.jobs", { n: p.jobs })}</span>
      </div>
      <div class="card__foot">
        <span class="price">${money(p.price)} AZN<small>${t("unit." + p.unit)}</small></span>
        <button class="btn btn--primary" type="button" data-detail="${p.id}">${t("card.view")}</button>
      </div>
    </div>
  </article>`;
}

function jobCard(j) {
  const c = catById(j.cat);
  const hasImg = j.photos.length > 0;
  return `
  <article class="card" data-detail="${j.id}">
    ${hasImg ? `
    <div class="card__media">
      <img src="${photo(j.photos[0], 600)}" alt="" loading="lazy">
      <span class="pill pill--green match"><span class="ms ms--fill">auto_awesome</span>${t("card.match", { n: j.match })}</span>
      ${j.urgent ? `<span class="pill pill--warn tl"><span class="ms">bolt</span>${t("card.urgent")}</span>` : ""}
    </div>` : ""}
    <div class="card__body">
      <div class="job__top">
        <span class="pill pill--teal"><span class="ms">${c.icon}</span>${L(c.name)}</span>
        ${!hasImg && j.urgent ? `<span class="pill pill--warn"><span class="ms">bolt</span>${t("card.urgent")}</span>` : ""}
        <time>${ago(j.mins)}</time>
      </div>
      <h3>${esc(L(j.title))}</h3>
      <p class="card__desc">${esc(L(j.desc))}</p>
      <div class="meta">
        <span><span class="ms">location_on</span>${regionName(j.region)}</span>
        <span><span class="ms">event</span>${j.days <= 1 ? t("deadline.today") : t("deadline", { n: j.days })}</span>
        <span><span class="ms">forum</span>${t("card.offers", { n: j.offers })}</span>
      </div>
      <div class="matchbar"><span>${t("card.match.you")}</span><span class="matchbar__track"><span class="matchbar__fill" style="display:block;width:${j.match}%"></span></span><b>${j.match}%</b></div>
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
    `<button class="chip chip--x" type="button" data-unset="${k}">${label}<span class="ms">close</span></button>`).join("");
}

function renderSteps() {
  $$("[data-how]").forEach((b) => b.setAttribute("aria-selected", b.dataset.how === state.how));
  const icons = state.how === "client" ? ["edit_note", "compare", "call"] : ["badge", "filter_alt", "payments"];
  $("#steps").innerHTML = [1, 2, 3].map((n, k) => `
    <div class="step">
      <span class="ms">${icons[k]}</span>
      <span class="step__num">0${n}</span>
      <h3>${t(`how.${state.how}.${n}.t`)}</h3>
      <p>${t(`how.${state.how}.${n}.d`)}</p>
    </div>`).join("");
}

function renderReviews() {
  $("#reviews").innerHTML = REVIEWS.map((r) => `
    <figure class="review" style="margin:0">
      <div class="stars">${'<span class="ms ms--fill">star</span>'.repeat(r.stars)}</div>
      <blockquote>“${esc(L(r.text))}”</blockquote>
      <footer><span class="avatar">${initials(r.name)}</span><span><b>${esc(r.name)}</b><br><span class="muted">${t("review.role." + r.role)} · ${regionName(r.city)}</span></span></footer>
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
  renderHero();
  renderHeroSlider();
  renderRegions();
  renderCats();
  renderFilters();
  renderResults();
  renderSteps();
  renderReviews();
  renderContact();
  renderTheme();
}

/* ---------- 6. Detal pəncərəsi ---------- */
const closeBtn = () => `<form method="dialog"><button class="icon-btn dlg__close" aria-label="${t("common.close")}"><span class="ms">close</span></button></form>`;
const fact = (label, value) => `<div class="fact"><small>${label}</small><b>${value}</b></div>`;

function openDetail(id) {
  const dlg = $("#detail");
  const p = PROS.find((x) => x.id === id);
  const j = JOBS.find((x) => x.id === id);
  const item = p || j;
  const c = catById(item.cat);
  const photos = item.photos.length ? item.photos : [c.img];

  let body;
  if (p) {
    const waText = encodeURIComponent(`Salam, ${p.name}! YourDeal-dan yazıram.`);
    body = `
      <div class="dlg__head">
        <span class="avatar avatar--lg">${initials(p.name)}</span>
        <div><h2 id="detailTitle">${esc(p.name)} ${p.verified ? '<span class="ms ms--fill verified">verified</span>' : ""}</h2>
        <p class="muted">${esc(L(p.title))}</p></div>
      </div>
      <span class="pill pill--green" style="align-self:flex-start"><span class="ms ms--fill">auto_awesome</span>${t("card.match", { n: p.match })}</span>
      <p>${esc(L(p.bio))}</p>
      <div class="dlg__facts">
        ${fact(t("d.rating"), `★ ${p.rating.toFixed(1)} · ${t("card.reviews", { n: p.reviews })}`)}
        ${fact(t("d.jobs"), p.jobs)}
        ${fact(t("d.since"), t("d.since.val", { n: 2026 - p.since }))}
        ${fact(t("d.region"), regionName(p.region))}
        ${fact(t("d.price"), `${money(p.price)} AZN${t("unit." + p.unit)}`)}
        ${p.today ? fact("✓", t("card.today")) : ""}
      </div>
      <div class="dlg__actions">
        <a class="btn btn--primary btn--lg" href="tel:${PHONE}"><span class="ms">call</span>${t("d.call")}</a>
        <a class="btn btn--whatsapp" href="${WA}?text=${waText}" target="_blank" rel="noopener"><span class="ms">chat</span>${t("d.wa")}</a>
        <button class="btn btn--soft" type="button" data-toast="toast.msg"><span class="ms">mail</span>${t("d.msg")}</button>
      </div>`;
  } else {
    body = `
      <div class="job__top"><span class="pill pill--teal"><span class="ms">${c.icon}</span>${L(c.name)}</span>
        ${j.urgent ? `<span class="pill pill--warn"><span class="ms">bolt</span>${t("card.urgent")}</span>` : ""}<time>${ago(j.mins)}</time></div>
      <h2 id="detailTitle">${esc(L(j.title))}</h2>
      <p>${esc(L(j.desc))}</p>
      <div class="dlg__facts">
        ${fact(t("d.budget"), `${money(j.budget)} AZN`)}
        ${fact(t("d.deadline"), j.days <= 1 ? t("deadline.today") : t("deadline", { n: j.days }))}
        ${fact(t("d.region"), regionName(j.region))}
        ${fact(t("d.offers"), j.offers)}
      </div>
      <p class="meta"><span><span class="ms ${j.verified ? "ms--fill verified" : ""}">${j.verified ? "verified_user" : "help"}</span>${t("d.client")}: ${t(j.verified ? "d.client.ok" : "d.client.no")}</span></p>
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

  dlg.innerHTML = `${closeBtn()}<div class="dlg"><div class="dlg__media"><div class="slider" id="dSlider"></div></div><div class="dlg__body">${body}</div></div>`;
  createSlider($("#dSlider"), photos.map((ph) => ({ src: photo(ph, 900), alt: L(item.title) })));
  dlg.showModal();

  $("#offerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(e.target)) return;
    dlg.close();
    toast(t("toast.offer"));
  });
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
  const bad = $$("[required]", form).filter((f) => !f.value.trim());
  $$("[required]", form).forEach((f) => (f.style.borderColor = bad.includes(f) ? "#c0392b" : ""));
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
  state.q = $("#q").value.trim();
  state.region = $("#heroRegion").value;
  state.tab = state.role === "client" ? "pros" : "jobs";
  $("#suggest").hidden = true;
  renderFilters();
  renderResults();
  $("#results").scrollIntoView();
}

/* ---------- 10. Hadisələr ---------- */
function setRole(role) {
  state.role = role;
  state.how = role;
  state.tab = role === "client" ? "pros" : "jobs";
  state.price = null;
  renderHero();
  renderCats();
  renderFilters();
  renderResults();
  renderSteps();
}

function goCategory(id) {
  state.cats = new Set([id]);
  state.q = "";
  $("#q").value = "";
  $("#suggest").hidden = true;
  renderFilters();
  renderResults();
  $("#results").scrollIntoView();
}

function toggleSheet(open) {
  $("#filters").classList.toggle("is-open", open);
  $("#sheetOverlay").hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
}

function resetFilters() {
  Object.assign(state, { q: "", cats: new Set(), region: "all", price: null, rating: 0, verified: false, urgent: false });
  $("#q").value = "";
  $("#heroRegion").value = "all";
  renderFilters();
  renderResults();
}

function bind() {
  // Rol seçimi
  $$(".role__opt").forEach((b) => b.addEventListener("click", () => setRole(b.dataset.role)));

  // Axtarış
  const q = $("#q");
  q.addEventListener("input", renderSuggest);
  q.addEventListener("focus", renderSuggest);
  q.addEventListener("keydown", (e) => {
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
  $("#heroSearch").addEventListener("submit", (e) => { e.preventDefault(); runSearch(); });

  // Tablar
  $$("[data-tab]").forEach((b) => b.addEventListener("click", () => {
    state.tab = b.dataset.tab; state.price = null;
    renderFilters(); renderResults();
  }));
  $$("[data-how]").forEach((b) => b.addEventListener("click", () => { state.how = b.dataset.how; renderSteps(); }));

  // Filtrlər
  $("#fCats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-fcat]"); if (!b) return;
    const id = b.dataset.fcat;
    if (!id) state.cats.clear();
    else state.cats.has(id) ? state.cats.delete(id) : state.cats.add(id);
    renderFilters(); renderResults();
  });
  $("#fRating").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rating]"); if (!b) return;
    state.rating = +b.dataset.rating; renderFilters(); renderResults();
  });
  $("#fRegion").addEventListener("change", (e) => { state.region = e.target.value; $("#heroRegion").value = state.region; renderResults(); });
  $("#fPrice").addEventListener("input", (e) => { state.price = +e.target.value; renderFilters(); renderResults(); });
  $("#fVerified").addEventListener("change", (e) => { state.verified = e.target.checked; renderResults(); });
  $("#fUrgent").addEventListener("change", (e) => { state.urgent = e.target.checked; renderResults(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderResults(); });
  $("#fReset").addEventListener("click", resetFilters);
  $("#emptyReset").addEventListener("click", resetFilters);
  $("#openFilters").addEventListener("click", () => toggleSheet(true));
  $("#closeFilters").addEventListener("click", () => toggleSheet(false));
  $("#fApply").addEventListener("click", () => toggleSheet(false));
  $("#sheetOverlay").addEventListener("click", () => toggleSheet(false));
  $("#activeChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-unset]"); if (!b) return;
    const k = b.dataset.unset;
    if (k === "q") { state.q = ""; $("#q").value = ""; }
    else if (k.startsWith("cat:")) state.cats.delete(k.slice(4));
    else if (k === "region") { state.region = "all"; $("#heroRegion").value = "all"; }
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
    if (det && !e.target.closest("dialog")) { $("#suggest").hidden = true; return openDetail(det.dataset.detail); }

    const op = e.target.closest("[data-open='post']");
    if (op) { e.preventDefault(); $("#drawer").hidden = true; return openPost(op.dataset.roleSet || state.role); }

    const ts = e.target.closest("[data-toast]");
    if (ts) return toast(t(ts.dataset.toast));

    // Açıq menyuları bağla
    if (!e.target.closest(".lang")) { $("#langMenu").hidden = true; $("#langBtn").setAttribute("aria-expanded", false); }
    if (!e.target.closest(".fab") || e.target.closest("[data-fab-close]")) { $("#fabMenu").hidden = true; $("#fabBtn").setAttribute("aria-expanded", false); }
    if (!e.target.closest(".search")) $("#suggest").hidden = true;
  });

  // Dialoqu fona klikləyəndə bağla
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

  // Dil
  $("#langBtn").addEventListener("click", () => {
    const m = $("#langMenu"); m.hidden = !m.hidden;
    $("#langBtn").setAttribute("aria-expanded", !m.hidden);
  });
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    state.lang = b.dataset.lang;
    localStorage.setItem("yd-lang", state.lang);
    $("#langMenu").hidden = true;
    renderAll();
  }));

  // Tema
  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("yd-theme", next);
    renderTheme();
  });

  // Mobil menyu
  $("#menuBtn").addEventListener("click", () => ($("#drawer").hidden = false));
  $("#drawer").addEventListener("click", (e) => {
    if (e.target.id === "drawer" || e.target.closest("[data-close='drawer']") || e.target.closest("nav a")) $("#drawer").hidden = true;
  });

  // Kömək düyməsi
  $("#fabBtn").addEventListener("click", () => {
    const m = $("#fabMenu"); m.hidden = !m.hidden;
    $("#fabBtn").setAttribute("aria-expanded", !m.hidden);
  });

  // Əlaqə — mövzuya görə yönləndirmə
  $$(".route").forEach((b) => b.addEventListener("click", () => { state.topic = b.dataset.topic; renderContact(); }));
  $("#contactTopic").addEventListener("change", (e) => { state.topic = e.target.value; renderContact(); });
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(e.target)) return;
    e.target.reset(); renderContact();
    toast(t("toast.contact"));
  });

  // Escape — açıq olan hər şeyi bağla
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    $("#drawer").hidden = true; $("#langMenu").hidden = true; $("#fabMenu").hidden = true;
    toggleSheet(false);
  });
}

/* ---------- 11. Başlanğıc ---------- */
bind();
renderAll();
