/* =========================================================
   Ümumi şablon: header (hover menyular), mobil menyu, footer,
   kömək düyməsi, dialoqlar. Hər səhifədə eyni olduğu üçün
   bir yerdə yazılır və <div id="site-header|site-footer"> yerinə qoyulur.
   ========================================================= */
/* Loqo — palitranın rəngləri ilə; light/dark-da rəngi CSS dəyişənlərindən alır */
function logo() {
  return `<svg class="logo" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="50" class="logo__bg"/>
    <circle cx="50" cy="50" r="37" fill="none" class="logo__ring" stroke-width="3.2"/>
    <text x="49" y="63" text-anchor="middle" class="logo__txt">yd</text>
  </svg>`;
}
window.logo = logo;

/* Bayraqlar — SVG (emoji bayraqlar Windows-da görünmür) */
let flagSeq = 0;
function flag(code) {
  const id = "f" + flagSeq++;
  if (code === "az") {
    // Səkkizguşəli ulduz
    const pts = Array.from({ length: 16 }, (_, i) => {
      const r = i % 2 ? 0.62 : 1.45, a = (Math.PI / 8) * i;
      return (18.2 + r * Math.cos(a)).toFixed(2) + "," + (10 + r * Math.sin(a)).toFixed(2);
    }).join(" ");
    return `<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#00b5e2"/><rect y="6.67" width="30" height="6.67" fill="#ef3340"/><rect y="13.33" width="30" height="6.67" fill="#509e2f"/><circle cx="14.2" cy="10" r="2.7" fill="#fff"/><circle cx="14.9" cy="10" r="2.2" fill="#ef3340"/><polygon points="${pts}" fill="#fff"/></svg>`;
  }
  if (code === "ru") return '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039a6"/><rect y="13.33" width="30" height="6.67" fill="#d52b1e"/></svg>';
  return `<svg viewBox="0 0 60 40" aria-hidden="true"><clipPath id="${id}"><path d="M30,20h30v20zv20h-30zh-30v-20zv-20h30z"/></clipPath><rect width="60" height="40" fill="#012169"/><path d="M0,0 60,40M60,0 0,40" stroke="#fff" stroke-width="8"/><path d="M0,0 60,40M60,0 0,40" clip-path="url(#${id})" stroke="#c8102e" stroke-width="5"/><path d="M30,0v40M0,20h60" stroke="#fff" stroke-width="12"/><path d="M30,0v40M0,20h60" stroke="#c8102e" stroke-width="7"/></svg>`;
}
window.flag = flag;

(function () {
  const page = document.body.dataset.page; // home | list | contact
  const on = (p) => (p === page ? ' aria-current="page"' : "");

  const header = `
  <a class="skip" href="#main" data-i18n="skip">Əsas məzmuna keç</a>
  <header class="header" id="header">
    <div class="container header__row">
      <a class="brand" href="index.html" aria-label="YourDeal">
        ${logo()}<span>Your<b>Deal</b></span>
      </a>

      <nav class="nav" aria-label="Main">
        <a href="index.html"${on("home")} data-i18n="nav.home">Ana səhifə</a>

        <div class="dd">
          <a class="dd__btn" href="elanlar.html" aria-haspopup="true"><span data-i18n="nav.categories">Kateqoriyalar</span><span class="ms">expand_more</span></a>
          <div class="dd__panel dd__panel--wide"><div class="mega" id="megaCats"></div></div>
        </div>

        <div class="dd">
          <a class="dd__btn" href="elanlar.html"${on("list")} aria-haspopup="true"><span data-i18n="nav.browse">Elanlar</span><span class="ms">expand_more</span></a>
          <div class="dd__panel">
            <a class="dd__item" href="elanlar.html?tab=pros"><span class="ms">engineering</span><span><b data-i18n="tab.pros">Peşə sahibləri</b><small data-i18n="nav.pros.sub">Reytinqli, yoxlanılmış ustalar</small></span></a>
            <a class="dd__item" href="elanlar.html?tab=jobs"><span class="ms">work</span><span><b data-i18n="tab.jobs">İş elanları</b><small data-i18n="nav.jobs.sub">Peşənizə uyğun açıq sifarişlər</small></span></a>
          </div>
        </div>

        <a href="index.html#how" data-i18n="nav.how">Necə işləyir?</a>
      </nav>

      <div class="header__tools">
        <a class="nav__link hide-sm" href="elaqe.html"${on("contact")} data-i18n="nav.contact">Əlaqə</a>

        <div class="pop">
          <button class="icon-btn" id="langBtn" type="button" aria-haspopup="listbox" aria-expanded="false" data-i18n-aria="lang.label">
            <span class="flag" id="langFlag"></span><span id="langLabel">AZ</span>
          </button>
          <div class="menu" id="langMenu" role="listbox" hidden>
            ${["az", "en", "ru"].map((l) => `<button role="option" data-lang="${l}"><span class="flag">${flag(l)}</span>${l.toUpperCase()}</button>`).join("")}
          </div>
        </div>

        <div class="pop">
          <button class="icon-btn" id="fontBtn" type="button" aria-haspopup="true" aria-expanded="false" data-i18n-aria="font.label"><span class="aa">Aa</span></button>
          <div class="menu menu--font" id="fontMenu" hidden>
            <button type="button" data-font="warm"><span style="font-family:Lora">Lora</span><small>+ Nunito</small></button>
            <button type="button" data-font="classic"><span style="font-family:'Playfair Display'">Playfair</span><small>+ Manrope</small></button>
            <button type="button" data-font="modern"><span style="font-family:Literata">Literata</span><small>+ Inter</small></button>
          </div>
        </div>

        <button class="icon-btn" id="themeBtn" type="button" data-i18n-aria="theme.toggle"><span class="ms" id="themeIcon">dark_mode</span></button>
        <!-- Sabit düymə: rol dəyişəndə yazısı dəyişmir (göz yormasın) -->
        <button class="btn btn--primary hide-sm" type="button" data-open="post" data-role-set="client" data-i18n="cta.post.client">Elan yerləşdir</button>
        <button class="icon-btn show-sm" id="menuBtn" type="button" data-i18n-aria="nav.menu"><span class="ms">menu</span></button>
      </div>
    </div>
  </header>

  <div class="drawer" id="drawer" hidden>
    <div class="drawer__panel" role="dialog" aria-modal="true">
      <div class="drawer__top">
        <a class="brand" href="index.html">${logo()}<span>Your<b>Deal</b></span></a>
        <button class="icon-btn" type="button" data-close="drawer" data-i18n-aria="common.close"><span class="ms">close</span></button>
      </div>
      <nav>
        <a href="index.html"><span class="ms">home</span><span data-i18n="nav.home">Ana səhifə</span></a>
        <a href="elanlar.html?tab=pros"><span class="ms">engineering</span><span data-i18n="tab.pros">Peşə sahibləri</span></a>
        <a href="elanlar.html?tab=jobs"><span class="ms">work</span><span data-i18n="tab.jobs">İş elanları</span></a>
        <a href="index.html#how"><span class="ms">help</span><span data-i18n="nav.how">Necə işləyir?</span></a>
        <a href="elaqe.html"><span class="ms">call</span><span data-i18n="nav.contact">Əlaqə</span></a>
      </nav>
      <div class="drawer__cats" id="drawerCats"></div>
      <div class="drawer__row">
        ${["az", "en", "ru"].map((l) => `<button class="icon-btn" type="button" data-lang="${l}"><span class="flag">${flag(l)}</span>${l.toUpperCase()}</button>`).join("")}
      </div>
      <button class="btn btn--primary btn--lg" type="button" data-open="post" data-role-set="client" data-i18n="cta.post.client">Elan yerləşdir</button>
    </div>
  </div>`;

  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div>
          <a class="brand" href="index.html">${logo()}<span>Your<b>Deal</b></span></a>
          <p class="footer__about" data-i18n="footer.about">Peşə sahibi ilə sifarişçini düzgün iş üzərində görüşdürən platforma.</p>
        </div>
        <div>
          <h4 data-i18n="footer.clients">Sifarişçilər üçün</h4>
          <ul>
            <li><a href="elanlar.html?tab=pros" data-i18n="footer.find">Usta tap</a></li>
            <li><a href="#" data-open="post" data-role-set="client" data-i18n="cta.post.client">Elan yerləşdir</a></li>
            <li><a href="index.html#how" data-i18n="nav.how">Necə işləyir?</a></li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="footer.pros">Peşə sahibləri üçün</h4>
          <ul>
            <li><a href="elanlar.html?tab=jobs" data-i18n="footer.jobs">İş elanları</a></li>
            <li><a href="#" data-open="post" data-role-set="pro" data-i18n="cta.post.pro">Usta kimi qoşul</a></li>
            <li><a href="elaqe.html" data-i18n="footer.verify">Təsdiqlənmə</a></li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="nav.contact">Əlaqə</h4>
          <ul>
            <li><a href="tel:+994500000000">+994 50 000 00 00</a></li>
            <li><a href="mailto:hello@yourdeal.az">hello@yourdeal.az</a></li>
            <li data-i18n="footer.city">Bakı, Azərbaycan</li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© 2026 YourDeal · <span data-i18n="footer.rights">Bütün hüquqlar qorunur.</span></span>
        <span data-i18n="footer.proto">Prototip v1 — kurs layihəsi</span>
      </div>
    </div>
  </footer>

  <div class="fab">
    <div class="menu" id="fabMenu" hidden>
      <a href="https://wa.me/994500000000" target="_blank" rel="noopener"><span class="ms">chat</span>WhatsApp</a>
      <a href="tel:+994500000000"><span class="ms">call</span><span data-i18n="ch.call">Zəng</span></a>
      <a href="elaqe.html" data-fab-close><span class="ms">edit_note</span><span data-i18n="fab.write">Yazılı müraciət</span></a>
    </div>
    <button class="btn btn--primary fab__btn" id="fabBtn" type="button" aria-expanded="false"><span class="ms">support_agent</span><span class="fab__label" data-i18n="fab.help">Kömək lazımdır?</span></button>
  </div>

  <dialog id="detail" aria-labelledby="detailTitle"></dialog>
  <dialog id="post" class="dlg--narrow" aria-labelledby="postTitle"></dialog>
  <div class="toast" id="toast" role="status"><span class="ms ms--fill">check_circle</span><span id="toastText"></span></div>`;

  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;
})();
