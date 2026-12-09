/* =========================================================
   Nümunə data (prototip üçün). Real layihədə bu, API-dən gələcək.
   Hər mətn sahəsi { az, en, ru } obyektidir.
   ========================================================= */

/** Unsplash şəkil linki — eni (w) dəyişərək yüngül versiya alırıq */
function photo(id, w = 800) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;
}

/* bg — sahənin fon şəkli: təmir → kərpic divar, təmizlik → təmiz hamam və s. */
const CATEGORIES = [
  { id: "repair",   icon: "construction",      bg: "1607472586893-edb57bdc0e39", img: "1504307651254-35680f356dfd",
    name: { az: "Təmir və tikinti", en: "Repair & building", ru: "Ремонт и стройка" },
    tag: { az: "Divardan döşəməyə — evinizə yeni nəfəs.", en: "From walls to floors — a fresh start for your home.", ru: "От стен до пола — новая жизнь вашему дому." },
    keys: "temir tikinti usta kafel boya suvaq repair renovation builder ремонт строитель мастер плитка" },
  { id: "cleaning", icon: "cleaning_services", bg: "1620626011761-996317b8d101", img: "1581578731548-c64695cc6952",
    name: { az: "Təmizlik", en: "Cleaning", ru: "Уборка" },
    tag: { az: "Parıldayan hamam, təmiz nəfəs.", en: "A sparkling bathroom, a fresh breath.", ru: "Сияющая ванная, свежий воздух." },
    keys: "temizlik xadime ev ofis xalca cleaning cleaner housekeeping уборка клининг" },
  { id: "electric", icon: "bolt",              bg: "1660330589693-99889d60181e", img: "1660330589693-99889d60181e",
    name: { az: "Elektrik", en: "Electrician", ru: "Электрика" },
    tag: { az: "İşıq yanır, rozetka işləyir, ürək rahatdır.", en: "Lights on, sockets safe, mind at ease.", ru: "Свет горит, розетки в порядке, на душе спокойно." },
    keys: "elektrik isiq rozetka kabel electrician wiring light электрик проводка розетка" },
  { id: "plumbing", icon: "plumbing",          bg: "1585704032915-c3400ca199e7", img: "1584622650111-993a426fbf0a",
    name: { az: "Santexnika", en: "Plumbing", ru: "Сантехника" },
    tag: { az: "Axan kran, tıxanmış boru — tez həll.", en: "Leaky tap or clogged pipe — fixed fast.", ru: "Течёт кран, засор — решим быстро." },
    keys: "santexnik kran su boru kombi plumber pipe leak сантехник кран труба" },
  { id: "interior", icon: "chair",             bg: "1584622781564-1d987f7333c1", img: "1524758631624-e2822e304c36",
    name: { az: "İnteryer dizayn", en: "Interior design", ru: "Дизайн интерьера" },
    tag: { az: "Yaşamaq istədiyiniz evi birlikdə qurun.", en: "Design the home you want to live in.", ru: "Создайте дом, в котором хочется жить." },
    keys: "interyer dizayn layihe mebel interior designer decor дизайн интерьер" },
  { id: "events",   icon: "photo_camera",      bg: "1519741497674-611481863552", img: "1519741497674-611481863552",
    name: { az: "Foto və tədbir", en: "Photo & events", ru: "Фото и события" },
    tag: { az: "Ən xoş anlarınız — ən gözəl kadrlarda.", en: "Your happiest moments, beautifully captured.", ru: "Ваши лучшие моменты — в лучших кадрах." },
    keys: "foto fotoqraf toy video nisan tedbir photographer wedding video фотограф свадьба" },
  { id: "tutoring", icon: "school",            bg: "1513475382585-d06e58bcb0e0", img: "1513475382585-d06e58bcb0e0",
    name: { az: "Repetitor", en: "Tutoring", ru: "Репетиторы" },
    tag: { az: "Bilik yaxın gəlir — evdə və ya onlayn.", en: "Learning comes closer — at home or online.", ru: "Знания ближе — дома или онлайн." },
    keys: "repetitor muellim ingilis riyaziyyat dil tutor teacher english math репетитор учитель английский" },
  { id: "it",       icon: "code",              bg: "1460925895917-afdab827c52f", img: "1460925895917-afdab827c52f",
    name: { az: "IT və veb", en: "IT & web", ru: "IT и веб" },
    tag: { az: "Saytınız, loqonuz, rəqəmsal üzünüz.", en: "Your website, your logo, your digital face.", ru: "Ваш сайт, логотип и цифровое лицо." },
    keys: "sayt proqram veb dizayn logo smm it website developer designer сайт программист дизайнер" },
];

const REGIONS = [
  { id: "all",       name: { az: "Bütün ərazilər", en: "All areas",  ru: "Все районы" } },
  { id: "nasimi",    name: { az: "Bakı, Nəsimi",    en: "Baku, Nasimi",    ru: "Баку, Насими" } },
  { id: "yasamal",   name: { az: "Bakı, Yasamal",   en: "Baku, Yasamal",   ru: "Баку, Ясамал" } },
  { id: "narimanov", name: { az: "Bakı, Nərimanov", en: "Baku, Narimanov", ru: "Баку, Нариманов" } },
  { id: "khatai",    name: { az: "Bakı, Xətai",     en: "Baku, Khatai",    ru: "Баку, Хатаи" } },
  { id: "sumgait",   name: { az: "Sumqayıt",        en: "Sumgait",         ru: "Сумгаит" } },
  { id: "ganja",     name: { az: "Gəncə",           en: "Ganja",           ru: "Гянджа" } },
  { id: "online",    name: { az: "Onlayn",          en: "Online",          ru: "Онлайн" } },
];

/* Peşə sahibləri — sifarişçinin gördüyü siyahı */
const PROS = [
  { id: "p1", name: "Rəşad Məmmədov", cat: "repair", region: "yasamal", price: 25, unit: "hour",
    verified: true, today: true, match: 96, since: 2014, isNew: false,
    title: { az: "Mənzil təmiri ustası", en: "Apartment renovation", ru: "Мастер по ремонту квартир" },
    bio: { az: "Açar təhvil təmir, kafel, suvaq və boya işləri. Hər iş üçün 1 il zəmanət.", en: "Turnkey renovation, tiling, plastering and painting. 1-year warranty on every job.", ru: "Ремонт под ключ, плитка, штукатурка и покраска. Гарантия 1 год на каждую работу." } },
  { id: "p2", name: "Aysel Həsənova", cat: "interior", region: "nasimi", price: 15, unit: "sqm",
    verified: true, today: false, match: 93, since: 2017, isNew: false,
    title: { az: "İnteryer dizayneri", en: "Interior designer", ru: "Дизайнер интерьера" },
    bio: { az: "Skandinav və minimal üslubda layihələr. 3D vizual + smeta bir paketdə.", en: "Scandinavian and minimal style projects. 3D visuals + estimate in one package.", ru: "Проекты в скандинавском и минималистичном стиле. 3D-визуализация и смета в одном пакете." } },
  { id: "p3", name: "Elvin Quliyev", cat: "electric", region: "narimanov", price: 20, unit: "hour",
    verified: true, today: true, match: 91, since: 2012, isNew: false,
    title: { az: "Elektrik ustası", en: "Electrician", ru: "Электрик" },
    bio: { az: "Ev və ofis elektrik xətləri, işıqlandırma, avtomat şit quraşdırılması.", en: "Home and office wiring, lighting, breaker panel installation.", ru: "Проводка в квартирах и офисах, освещение, монтаж щитков." } },
  { id: "p4", name: "Təmiz Ev MMC", cat: "cleaning", region: "khatai", price: 60, unit: "job",
    verified: true, today: true, match: 88, since: 2016, isNew: false,
    title: { az: "Ev və ofis təmizliyi", en: "Home & office cleaning", ru: "Уборка домов и офисов" },
    bio: { az: "Təmir sonrası, ümumi və həftəlik təmizlik. Öz avadanlığımızla gəlirik.", en: "Post-renovation, deep and weekly cleaning. We bring our own equipment.", ru: "Уборка после ремонта, генеральная и еженедельная. Приезжаем со своим оборудованием." } },
  { id: "p5", name: "Orxan Babayev", cat: "plumbing", region: "sumgait", price: 18, unit: "hour",
    verified: false, today: true, match: 84, since: 2019, isNew: false,
    title: { az: "Santexnik", en: "Plumber", ru: "Сантехник" },
    bio: { az: "Kran, unitaz, kombi və su boruları. Təcili çağırışa 1 saata çatıram.", en: "Taps, toilets, boilers and pipes. I arrive within 1 hour for urgent calls.", ru: "Краны, унитазы, котлы и трубы. На срочный вызов приезжаю за 1 час." } },
  { id: "p6", name: "Nigar Əliyeva", cat: "events", region: "nasimi", price: 250, unit: "job",
    verified: true, today: false, match: 90, since: 2015, isNew: false,
    title: { az: "Toy və tədbir fotoqrafı", en: "Wedding & event photographer", ru: "Свадебный фотограф" },
    bio: { az: "Toy, nişan və korporativ tədbirlər. Şəkillər 7 gün ərzində təhvil.", en: "Weddings, engagements and corporate events. Photos delivered within 7 days.", ru: "Свадьбы, помолвки, корпоративы. Готовые фото через 7 дней." } },
  { id: "p7", name: "Günay İsmayılova", cat: "tutoring", region: "online", price: 20, unit: "lesson",
    verified: true, today: true, match: 95, since: 2018, isNew: false,
    title: { az: "İngilis dili müəllimi (IELTS)", en: "English teacher (IELTS)", ru: "Преподаватель английского (IELTS)" },
    bio: { az: "IELTS 8.0. Fərdi və qrup dərsləri, onlayn və ya əyani.", en: "IELTS 8.0. Private and group lessons, online or in person.", ru: "IELTS 8.0. Индивидуальные и групповые занятия, онлайн или очно." } },
  { id: "p8", name: "Murad Səfərov", cat: "it", region: "online", price: 300, unit: "job",
    verified: true, today: false, match: 89, since: 2020, isNew: true,
    title: { az: "Veb sayt hazırlayan", en: "Website developer", ru: "Веб-разработчик" },
    bio: { az: "Kiçik biznes üçün sürətli, mobil uyğun saytlar. Domen və hostinq daxil.", en: "Fast, mobile-friendly websites for small businesses. Domain and hosting included.", ru: "Быстрые адаптивные сайты для малого бизнеса. Домен и хостинг включены." } },
  { id: "p9", name: "Leyla Cəfərova", cat: "cleaning", region: "yasamal", price: 8, unit: "hour",
    verified: true, today: true, match: 86, since: 2021, isNew: true,
    title: { az: "Xadimə (həftəlik)", en: "Housekeeper (weekly)", ru: "Домработница (еженедельно)" },
    bio: { az: "Səliqəli, vaxtında. Ütü və pəncərə təmizliyi də edirəm.", en: "Tidy and punctual. Ironing and window cleaning too.", ru: "Аккуратно и вовремя. Также глажка и мытьё окон." } },
  { id: "p10", name: "Fərid Nəbiyev", cat: "repair", region: "ganja", price: 15, unit: "hour",
    verified: false, today: false, match: 78, since: 2020, isNew: true,
    title: { az: "Qaynaq və metal işləri", en: "Welding & metalwork", ru: "Сварка и металлоконструкции" },
    bio: { az: "Darvaza, məhəccər, metal konstruksiyalar sifarişlə.", en: "Gates, railings and custom metal structures.", ru: "Ворота, перила и металлоконструкции на заказ." } },
  { id: "p11", name: "Səbinə Rzayeva", cat: "it", region: "nasimi", price: 120, unit: "job",
    verified: true, today: true, match: 87, since: 2019, isNew: false,
    title: { az: "Loqo və brend dizayneri", en: "Logo & brand designer", ru: "Дизайнер логотипов и бренда" },
    bio: { az: "Loqo, vizit kart, sosial media dizaynı. 3 variant + 2 düzəliş.", en: "Logos, business cards, social media design. 3 concepts + 2 revisions.", ru: "Логотипы, визитки, дизайн для соцсетей. 3 варианта + 2 правки." } },
  { id: "p12", name: "Tural Hüseynov", cat: "tutoring", region: "narimanov", price: 15, unit: "lesson",
    verified: true, today: false, match: 82, since: 2016, isNew: false,
    title: { az: "Riyaziyyat repetitoru (buraxılış)", en: "Math tutor (school exams)", ru: "Репетитор по математике" },
    bio: { az: "9 və 11-ci siniflər üçün imtahana hazırlıq. Orta nəticə 600+.", en: "Exam prep for 9th and 11th grade. Average score 600+.", ru: "Подготовка к экзаменам 9 и 11 классов. Средний балл 600+." } },
];

/* İş elanları — peşə sahibinin gördüyü lent */
const JOBS = [
  { id: "j1", cat: "repair", region: "yasamal", budget: 4200, mins: 14, urgent: false, offers: 3, match: 94, days: 30, verified: true,
    client: "c1", photos: ["1581858726788-75bc0f6a952d"],
    title: { az: "3 otaqlı mənzilin tam təmiri (85 m²)", en: "Full renovation of a 3-room flat (85 m²)", ru: "Полный ремонт 3-комнатной квартиры (85 м²)" },
    desc: { az: "Köhnə tikili. Döşəmə, divarlar, hamam və mətbəx. Materialı birlikdə seçmək istəyirik.", en: "Old building. Floors, walls, bathroom and kitchen. We'd like to choose materials together.", ru: "Старый фонд. Полы, стены, ванная и кухня. Материалы хотим выбрать вместе." } },
  { id: "j2", cat: "plumbing", region: "nasimi", budget: 60, mins: 35, urgent: true, offers: 1, match: 90, days: 1, verified: true,
    client: "c2", photos: ["1600566752355-35792bedcfea"],
    title: { az: "Hamamda kran axıdır — bu gün lazımdır", en: "Leaking bathroom tap — needed today", ru: "Течёт кран в ванной — нужно сегодня" },
    desc: { az: "Qarışdırıcı kranı dəyişmək lazımdır. Kranı özüm almışam.", en: "Need the mixer tap replaced. I already bought the new tap.", ru: "Нужно заменить смеситель. Новый кран уже купил." } },
  { id: "j3", cat: "events", region: "narimanov", budget: 400, mins: 120, urgent: false, offers: 6, match: 88, days: 21, verified: true,
    client: "c3", photos: ["1530103862676-de8c9debad1d"],
    title: { az: "Nişan mərasimi üçün fotoqraf (4 saat)", en: "Photographer for an engagement party (4 h)", ru: "Фотограф на помолвку (4 часа)" },
    desc: { az: "Restoranda, 80 qonaq. Redaktə olunmuş 150+ şəkil istəyirik.", en: "At a restaurant, 80 guests. We want 150+ edited photos.", ru: "В ресторане, 80 гостей. Нужно 150+ обработанных фото." } },
  { id: "j4", cat: "it", region: "online", budget: 500, mins: 180, urgent: false, offers: 9, match: 92, days: 14, verified: false,
    client: "c4", photos: ["1461749280684-dccba630e2f6"],
    title: { az: "Çiçək mağazası üçün sayt", en: "Website for a flower shop", ru: "Сайт для цветочного магазина" },
    desc: { az: "Kataloq, WhatsApp ilə sifariş, 3 dil. Hazır loqomuz var.", en: "Catalogue, ordering via WhatsApp, 3 languages. We have a logo.", ru: "Каталог, заказ через WhatsApp, 3 языка. Логотип уже есть." } },
  { id: "j5", cat: "cleaning", region: "khatai", budget: 120, mins: 50, urgent: true, offers: 4, match: 86, days: 2, verified: true,
    client: "c5", photos: ["1585421514738-01798e348b17"],
    title: { az: "Təmirdən sonra 2 otaqlı mənzilin təmizliyi", en: "Post-renovation cleaning, 2-room flat", ru: "Уборка 2-комнатной квартиры после ремонта" },
    desc: { az: "Toz, pəncərələr, döşəmə. Avadanlıq sizdən olsun.", en: "Dust, windows, floors. Please bring your equipment.", ru: "Пыль, окна, полы. Инвентарь ваш." } },
  { id: "j6", cat: "tutoring", region: "online", budget: 160, mins: 300, urgent: false, offers: 5, match: 91, days: 7, verified: true,
    client: "c6", photos: ["1456513080510-7bf3a84b82f8"],
    title: { az: "IELTS hazırlığı — həftədə 2 dərs", en: "IELTS prep — 2 lessons a week", ru: "Подготовка к IELTS — 2 урока в неделю" },
    desc: { az: "Hədəf 7.0. Speaking və writing üzərində işləmək lazımdır. Aylıq büdcə.", en: "Target 7.0. Need to work on speaking and writing. Monthly budget.", ru: "Цель 7.0. Нужно подтянуть speaking и writing. Бюджет на месяц." } },
  { id: "j7", cat: "electric", region: "sumgait", budget: 250, mins: 90, urgent: false, offers: 2, match: 83, days: 5, verified: true,
    client: "c7", photos: ["1544724569-5f546fd6f2b5"],
    title: { az: "Həyət evində elektrik xəttinin yenilənməsi", en: "Rewiring a private house", ru: "Замена проводки в частном доме" },
    desc: { az: "4 otaq, yeni avtomat şit. Materialı usta alsın.", en: "4 rooms, new breaker panel. Electrician buys materials.", ru: "4 комнаты, новый щиток. Материалы закупает мастер." } },
  { id: "j8", cat: "interior", region: "nasimi", budget: 1800, mins: 600, urgent: false, offers: 7, match: 89, days: 20, verified: true,
    client: "c8", photos: ["1600210492486-724fe5c67fb0"],
    title: { az: "Kafe üçün interyer layihəsi (60 m²)", en: "Interior concept for a café (60 m²)", ru: "Дизайн-проект кафе (60 м²)" },
    desc: { az: "Rahat, isti tonlarda. 3D vizual və mebel siyahısı lazımdır.", en: "Cosy, warm tones. Need 3D visuals and a furniture list.", ru: "Уютно, в тёплых тонах. Нужны 3D-визуализация и список мебели." } },
  { id: "j9", cat: "repair", region: "ganja", budget: 700, mins: 1440, urgent: false, offers: 2, match: 76, days: 15, verified: false,
    client: "c9", photos: ["1504148455328-c376907d081c"],
    title: { az: "Metal darvaza və məhəccər", en: "Metal gate and railings", ru: "Металлические ворота и перила" },
    desc: { az: "Darvaza 3.5 m, pilləkən məhəccəri 6 m. Boyası ilə birlikdə.", en: "3.5 m gate, 6 m staircase railing. Including painting.", ru: "Ворота 3,5 м, перила 6 м. С покраской." } },
  { id: "j10", cat: "it", region: "online", budget: 90, mins: 25, urgent: true, offers: 11, match: 87, days: 3, verified: true,
    client: "c10", photos: ["1504639725590-34d0984388bd"],
    title: { az: "Kofe şopu üçün loqo", en: "Logo for a coffee shop", ru: "Логотип для кофейни" },
    desc: { az: "Minimal, yaşıl tonlarda. 3 gün ərzində.", en: "Minimal, in green tones. Within 3 days.", ru: "Минималистичный, в зелёных тонах. За 3 дня." } },
];

/* Rəylər: who = real sifarişçi (c*) və ya usta (p*) id-si — ad, ərazi oradan gəlir.
   Sifarişçi rəyinin ulduzu bağlı sifarişdən (ORDERS.stars) oxunur. */
const REVIEWS = [
  { who: "c1", order: "o1",
    text: { az: "Mənzilin təmirini Rəşad usta etdi. Vaxtında bitirdi, smetadan bir manat da çıxmadı.", en: "Rashad renovated our flat. Finished on time and didn't go a manat over the estimate.", ru: "Ремонт квартиры делал Рашад. Закончил вовремя и не вышел за смету ни на манат." } },
  { who: "p2", stars: 5,
    text: { az: "Əvvəl Instagram-da müştəri gözləyirdim. İndi yalnız öz sahəmə uyğun elanlar gəlir, vaxtım boşa getmir.", en: "I used to wait for clients on Instagram. Now I only see jobs in my field — no wasted time.", ru: "Раньше ждала клиентов в Instagram. Теперь вижу только заказы по своей специальности." } },
  { who: "c2", order: "o12",
    text: { az: "Santexnik axtarırdım, 20 dəqiqəyə 3 təklif gəldi. Orxan ustanı seçdim — peşman olmadım.", en: "I needed a plumber and got 3 offers in 20 minutes. I chose Orkhan — no regrets.", ru: "Искала сантехника — за 20 минут пришло 3 предложения. Выбрала Орхана — не пожалела." } },
  { who: "c6", order: "o17",
    text: { az: "Anam da rahat istifadə edir: iki düymə, böyük yazılar. Qızım üçün müəllimi elə buradan tapdıq.", en: "Even my mum uses it easily: two buttons, big text. We found my daughter's tutor right here.", ru: "Даже мама пользуется легко: две кнопки, крупный текст. Репетитора для дочки нашли здесь же." } },
  { who: "p3", stars: 5,
    text: { az: "Hər tamamladığım iş profilimdə görünür. Yeni müştəri əvvəlki işlərimə baxıb zəng edir.", en: "Every job I finish shows on my profile. New clients look at past work and just call.", ru: "Каждая выполненная работа видна в профиле. Новые клиенты смотрят и сразу звонят." } },
  { who: "c7", order: "o7",
    text: { az: "Elektrik şitini bir günə dəyişdilər. Ustanın əvvəlki işlərini görmək çox inam verdi.", en: "They replaced our electrical panel in a day. Seeing the pro's past jobs gave real confidence.", ru: "Электрощит заменили за день. Видеть прошлые работы мастера — это доверие." } },
  { who: "p6", stars: 5,
    text: { az: "Toy mövsümündə təqvimim bir həftəyə doldu. Komissiya yoxdur — hamısı mənimdir.", en: "My wedding-season calendar filled in a week. No commission — it's all mine.", ru: "Свадебный сезон расписан за неделю. Комиссии нет — всё моё." } },
  { who: "c9", order: "o23",
    text: { az: "Gəncədə qaynaqçı tapmaq çətin idi. Fərid usta darvazanı sözə uyğun düzəltdi.", en: "Finding a welder in Ganja was hard. Farid made our gate exactly as promised.", ru: "Найти сварщика в Гяндже было непросто. Фарид сделал ворота как обещал." } },
  { who: "c10", order: "o25",
    text: { az: "Kiçik biznesim üçün loqo sifariş etdim. Səbinə xanım 3 variant təklif etdi, seçmək asan oldu.", en: "I ordered a logo for my small business. Sabina offered 3 options — easy to choose.", ru: "Заказала логотип для бизнеса. Сабина предложила 3 варианта — выбрать было легко." } },
];

/* Sifarişçilər */
const CLIENTS = [
  { id: "c1", name: "Kənan Məmmədov", region: "yasamal", verified: true, since: 2023 },
  { id: "c2", name: "Ülviyyə Həsənli", region: "nasimi", verified: true, since: 2024 },
  { id: "c3", name: "Rauf İbrahimov", region: "narimanov", verified: true, since: 2022 },
  { id: "c4", name: "Nərmin Abbasova", region: "online", verified: false, since: 2025 },
  { id: "c5", name: "Elçin Vəliyev", region: "khatai", verified: true, since: 2023 },
  { id: "c6", name: "Lalə Səmədova", region: "narimanov", verified: true, since: 2024 },
  { id: "c7", name: "Tofiq Rüstəmov", region: "sumgait", verified: true, since: 2022 },
  { id: "c8", name: "Aynur Qasımova", region: "nasimi", verified: true, since: 2024 },
  { id: "c9", name: "Samir Kərimov", region: "ganja", verified: false, since: 2025 },
  { id: "c10", name: "Gülnar Paşayeva", region: "online", verified: true, since: 2023 },
];

/* Tamamlanmış sifarişlər — usta ilə sifarişçini birləşdirən TƏK mənbə.
   Ustanın "Tamamladığı işlər"i və sifarişçinin "Əvvəlki sifarişləri" buradan oxunur.
   Hər şəkil yalnız bir sifarişə aiddir — elanlar arasında qarışmır. */
const T = (az, en, ru) => ({ az, en, ru });
const ORDERS = [
  { id: "o1",  pro: "p1",  client: "c1",  date: "2026-09", price: 3800, stars: 5, photo: "1541888946425-d81bb19240f5", title: T("2 otaqlı mənzilin təmiri", "2-room flat renovation", "Ремонт 2-комнатной квартиры") },
  { id: "o2",  pro: "p1",  client: "c9",  date: "2026-07", price: 650,  stars: 5, photo: "1589939705384-5185137a7f0f", title: T("Sifarişlə taxta rəflər", "Custom wooden shelves", "Деревянные полки на заказ") },
  { id: "o3",  pro: "p1",  client: "c5",  date: "2026-05", price: 1200, stars: 4, photo: "1517581177682-a085bb7ffb15", title: T("Divarların suvaq və boyası", "Wall plastering and painting", "Штукатурка и покраска стен") },
  { id: "o4",  pro: "p2",  client: "c8",  date: "2026-10", price: 1400, stars: 5, photo: "1618221195710-dd6b41faaea6", title: T("Qonaq otağı dizaynı (3D)", "Living room design (3D)", "Дизайн гостиной (3D)") },
  { id: "o5",  pro: "p2",  client: "c4",  date: "2026-08", price: 900,  stars: 5, photo: "1616486338812-3dadae4b4ace", title: T("Studiya mənzil üçün layihə", "Studio flat design", "Проект квартиры-студии") },
  { id: "o6",  pro: "p2",  client: "c6",  date: "2026-06", price: 1100, stars: 5, photo: "1617806118233-18e1de247200", title: T("Yemək otağının yenilənməsi", "Dining room makeover", "Обновление столовой") },
  { id: "o7",  pro: "p3",  client: "c7",  date: "2026-10", price: 320,  stars: 5, photo: "1758101755915-462eddc23f57", title: T("Elektrik şitinin dəyişdirilməsi", "Electrical panel replacement", "Замена электрощита") },
  { id: "o8",  pro: "p3",  client: "c1",  date: "2026-08", price: 180,  stars: 5, photo: "1565608438257-fac3c27beb36", title: T("Rozetka və açarların quraşdırılması", "Sockets and switches installation", "Установка розеток и выключателей") },
  { id: "o9",  pro: "p3",  client: "c10", date: "2026-06", price: 90,   stars: 4, photo: "1581092918056-0c4c3acd3789", title: T("Qısaqapanmanın aradan qaldırılması", "Short-circuit repair", "Устранение короткого замыкания") },
  { id: "o10", pro: "p4",  client: "c2",  date: "2026-10", price: 140,  stars: 5, photo: "1556911220-bff31c812dba",   title: T("Təmirdən sonra mətbəxin təmizliyi", "Post-renovation kitchen clean", "Уборка кухни после ремонта") },
  { id: "o11", pro: "p4",  client: "c5",  date: "2026-09", price: 90,   stars: 4, photo: "1563453392212-326f5e854473", title: T("Ümumi ev təmizliyi", "General house cleaning", "Генеральная уборка") },
  { id: "o12", pro: "p5",  client: "c2",  date: "2026-09", price: 70,   stars: 5, photo: "1552321554-5fefe8c9ef14",   title: T("Hamamda unitazın dəyişdirilməsi", "Toilet replacement", "Замена унитаза") },
  { id: "o13", pro: "p5",  client: "c9",  date: "2026-06", price: 45,   stars: 4, photo: "1534398079543-7ae6d016b86a", title: T("Mətbəx kranının təmiri", "Kitchen tap repair", "Ремонт кухонного крана") },
  { id: "o14", pro: "p6",  client: "c3",  date: "2026-09", price: 450,  stars: 5, photo: "1511285560929-80b456fea0bc", title: T("Toy fotosessiyası", "Wedding photoshoot", "Свадебная фотосессия") },
  { id: "o15", pro: "p6",  client: "c6",  date: "2026-07", price: 200,  stars: 5, photo: "1465495976277-4387d4b0b4c6", title: T("Nişan çəkilişi", "Engagement shoot", "Съёмка помолвки") },
  { id: "o16", pro: "p6",  client: "c8",  date: "2026-05", price: 300,  stars: 5, photo: "1469371670807-013ccf25f16a", title: T("Bağda mərasim çəkilişi", "Garden ceremony shoot", "Съёмка церемонии в саду") },
  { id: "o17", pro: "p7",  client: "c6",  date: "2026-10", price: 160,  stars: 5, photo: "1503676260728-1c00da094a0b", title: T("İngilis dili, 8 dərs", "English, 8 lessons", "Английский, 8 занятий") },
  { id: "o18", pro: "p7",  client: "c4",  date: "2026-07", price: 200,  stars: 5, photo: "1434030216411-0b793f4b4173", title: T("IELTS hazırlığı", "IELTS preparation", "Подготовка к IELTS") },
  { id: "o19", pro: "p8",  client: "c4",  date: "2026-09", price: 450,  stars: 5, photo: "1498050108023-c5249f4df085", title: T("Kiçik biznes üçün sayt", "Small business website", "Сайт для малого бизнеса") },
  { id: "o20", pro: "p8",  client: "c10", date: "2026-06", price: 300,  stars: 4, photo: "1551650975-87deedd944c3",   title: T("Mobil menyu tətbiqi", "Mobile menu app", "Мобильное приложение-меню") },
  { id: "o21", pro: "p9",  client: "c7",  date: "2026-10", price: 40,   stars: 5, photo: "1584820927498-cfe5211fd8bf", title: T("Mənzilin həftəlik təmizliyi", "Weekly flat cleaning", "Еженедельная уборка квартиры") },
  { id: "o22", pro: "p9",  client: "c3",  date: "2026-08", price: 60,   stars: 5, photo: "1528740561666-dc2479dc08ab", title: T("Pəncərə və şüşə təmizliyi", "Window and glass cleaning", "Мытьё окон и стёкол") },
  { id: "o23", pro: "p10", client: "c9",  date: "2026-08", price: 600,  stars: 4, photo: "1504328345606-18bbc8c9d7d1", title: T("Darvazanın qaynaqla hazırlanması", "Welded gate", "Сварные ворота") },
  { id: "o24", pro: "p10", client: "c1",  date: "2026-05", price: 350,  stars: 4, photo: "1572981779307-38b8cabb2407", title: T("Balkon məhəccəri", "Balcony railing", "Перила для балкона") },
  { id: "o25", pro: "p11", client: "c10", date: "2026-09", price: 150,  stars: 5, photo: "1531403009284-440f080d1e12", title: T("Loqo və brend dizaynı", "Logo and brand design", "Логотип и фирменный стиль") },
  { id: "o26", pro: "p11", client: "c8",  date: "2026-07", price: 120,  stars: 5, photo: "1559028012-481c04fa702d",   title: T("Onlayn mağaza üçün UI", "Online shop UI", "UI интернет-магазина") },
  { id: "o27", pro: "p12", client: "c5",  date: "2026-10", price: 120,  stars: 5, photo: "1509062522246-3755977927d7", title: T("Riyaziyyat, buraxılış imtahanı", "Maths, final exam prep", "Математика, выпускной экзамен") },
  { id: "o28", pro: "p12", client: "c7",  date: "2026-06", price: 90,   stars: 4, photo: "1497633762265-9d179a990aa6", title: T("Fizika, 6 dərs", "Physics, 6 lessons", "Физика, 6 занятий") },
];

/* İrad 19: iki tərəfli rəy.
   stars / note  = sifarişçi → usta
   cs / cnote    = usta → sifarişçi (default 5★)
   late          = usta ödəniş gecikməsindən şikayət edib */
const FEEDBACK = {
  o1:  { note: T("Vaxtında bitirdi, smetadan bir manat da çıxmadı.", "Finished on time, not a manat over the estimate.", "Закончил вовремя, ни манат сверх сметы."),
         cnote: T("Materialları vaxtında aldı, ödəniş elə gün.", "Bought materials on time, paid the same day.", "Вовремя купил материалы, оплатил в тот же день.") },
  o2:  { cs: 3, late: true, cnote: T("Ödənişi hissə-hissə və gecikmə ilə etdi.", "Paid in parts and late.", "Оплатил частями и с задержкой.") },
  o3:  { stars: 3, note: T("Gec gəldi, işdən sonra zibili təmizləmədi.", "Came late and didn't clear the rubbish afterwards.", "Опоздал, после работы не убрал мусор.") },
  o7:  { cnote: T("Hər şeyi əvvəlcədən hazırlamışdı, rahat sifarişçi.", "Had everything ready in advance — easy client.", "Всё подготовил заранее — удобный заказчик.") },
  o9:  { note: T("İşi yaxşı gördü, amma 1 saat gecikdi.", "Good work, but an hour late.", "Сделал хорошо, но опоздал на час.") },
  o11: { stars: 3, note: T("Künclər və pəncərə altları təmizlənməmişdi.", "Corners and window sills were left dirty.", "Углы и подоконники остались грязными.") },
  o12: { note: T("20 dəqiqəyə gəldi, səliqəli işlədi.", "Arrived in 20 minutes, tidy work.", "Приехал за 20 минут, работал аккуратно.") },
  o13: { cs: 2, late: true, cnote: T("Pulu 2 həftə gecikdirdi, zənglərə cavab vermədi.", "Paid 2 weeks late and ignored calls.", "Задержал оплату на 2 недели, не отвечал на звонки.") },
  o20: { cs: 4, cnote: T("Tapşırığı bir neçə dəfə dəyişdi, amma ödəniş vaxtında oldu.", "Changed the brief several times, but paid on time.", "Несколько раз менял задание, но оплатил вовремя.") },
  o23: { cs: 4, note: T("Darvazanı sözə uyğun düzəltdi.", "Made the gate exactly as promised.", "Сделал ворота как обещал.") },
  o24: { stars: 4, note: T("Yaxşı alındı, bir gün gec təhvil verdi.", "Turned out well, delivered a day late.", "Получилось хорошо, сдал на день позже.") },
};
ORDERS.forEach((o) => Object.assign(o, { cs: 5 }, FEEDBACK[o.id]));

/* İrad 22: qalan sifarişlərin rəy mətnləri — [sifarişçi→usta, usta→sifarişçi].
   FEEDBACK-də artıq mətn varsa, o qalır. */
const TEXTS = {
  o2:  [T("Rəflər ölçüyə tam oturdu, səliqəli iş.", "The shelves fit perfectly — neat work.", "Полки встали точно по размеру, аккуратная работа."), null],
  o3:  [null, T("Şərtləri aydın izah etdi, ödəniş vaxtında oldu.", "Explained the scope clearly, paid on time.", "Чётко объяснил задачу, оплатил вовремя.")],
  o4:  [T("3D vizual real nəticə ilə eyni çıxdı.", "The 3D render matched the real result.", "3D-визуализация совпала с результатом."), T("Fikirlərini aydın deyirdi, işləmək rahat idi.", "Clear about what she wanted — easy to work with.", "Чётко формулировала пожелания, работать было легко.")],
  o5:  [T("Kiçik sahədən maksimum istifadə etdi.", "Made the most of a small space.", "Максимально использовала небольшую площадь."), T("Qərarları tez verdi, ödəniş vaxtında.", "Decided quickly, paid on time.", "Быстро принимала решения, оплатила вовремя.")],
  o6:  [T("Köhnə mebeldən də istifadə etdi, büdcəyə qənaət oldu.", "Reused our old furniture and saved budget.", "Использовала старую мебель — сэкономили бюджет."), T("Səmimi və dəqiq sifarişçi.", "Friendly and punctual client.", "Доброжелательная и пунктуальная заказчица.")],
  o7:  [T("Şiti bir günə dəyişdi, hər şeyi izah etdi.", "Replaced the panel in a day and explained everything.", "Заменил щит за день и всё объяснил."), null],
  o8:  [T("Tez və təmiz işlədi.", "Quick and clean work.", "Быстро и чисто."), T("Ünvan dəqiq, ödəniş elə gün.", "Exact address, paid the same day.", "Точный адрес, оплата в тот же день.")],
  o9:  [null, T("Rahat ünsiyyət, ödəniş vaxtında.", "Easy to talk to, paid on time.", "Приятное общение, оплата вовремя.")],
  o10: [T("Təmirdən sonrakı tozu tam təmizlədilər.", "They removed every bit of renovation dust.", "Полностью убрали строительную пыль."), T("Açarı vaxtında verdi, hər şey qaydasında idi.", "Handed over the keys on time, all in order.", "Вовремя передала ключи, всё было в порядке.")],
  o11: [null, T("Ödəniş vaxtında, amma iş elandakından böyük idi.", "Paid on time, but the job was bigger than posted.", "Оплатил вовремя, но объём был больше заявленного.")],
  o12: [null, T("Nəzakətli sifarişçi, tövsiyə edirəm.", "Polite client — recommended.", "Вежливая заказчица, рекомендую.")],
  o13: [T("Kran düzəldi, amma ehtiyat hissəni ayrıca ödədim.", "Tap fixed, but I paid for the part separately.", "Кран починил, но деталь оплачивал отдельно."), null],
  o14: [T("Şəkillər möhtəşəm çıxdı, vaxtında təhvil verdi.", "Stunning photos, delivered on time.", "Потрясающие фото, сдала вовремя."), T("Proqramı əvvəlcədən göndərdi, hər şey planlı idi.", "Sent the schedule in advance — well planned.", "Заранее прислал программу, всё по плану.")],
  o15: [T("Rahat atmosfer yaratdı, şəkillər çox təbii.", "Relaxed atmosphere, very natural photos.", "Создала лёгкую атмосферу, фото очень естественные."), T("Gözəl ünsiyyət, ödəniş vaxtında.", "Lovely to work with, paid on time.", "Приятное общение, оплата вовремя.")],
  o16: [T("Mərasimin hər anını tutdu.", "Captured every moment of the ceremony.", "Поймала каждый момент церемонии."), T("Hər şey razılaşdığımız kimi oldu.", "Everything went as agreed.", "Всё прошло, как договорились.")],
  o17: [T("Qızım dərsləri səbirsizliklə gözləyirdi.", "My daughter looked forward to every lesson.", "Дочка ждала каждого занятия."), T("Dərslərə vaxtında qoşulurdular.", "Always joined lessons on time.", "Всегда подключались вовремя.")],
  o18: [T("İmtahandan 7.0 aldım.", "I scored 7.0 on the exam.", "Сдала экзамен на 7.0."), T("Tapşırıqları vaxtında edirdi.", "Did homework on time.", "Вовремя выполняла задания.")],
  o19: [T("Sayt sürətlidir, telefonda da yaxşı görünür.", "Fast site, looks great on phones too.", "Сайт быстрый, отлично выглядит и на телефоне."), T("Mətnləri və şəkilləri vaxtında göndərdi.", "Sent texts and photos on time.", "Вовремя прислала тексты и фото.")],
  o20: [T("Tətbiq işləyir, amma bir həftə gec bitdi.", "The app works, but it was a week late.", "Приложение работает, но сдали на неделю позже."), null],
  o21: [T("Hər həftə eyni keyfiyyət.", "Same quality every week.", "Каждую неделю одинаково качественно."), T("Həmişə vaxtında evdə olur, ödəniş vaxtında.", "Always home on time, pays on time.", "Всегда дома вовремя, платит вовремя.")],
  o22: [T("Şüşələr parıldayır.", "The windows are sparkling.", "Окна сверкают."), T("Hər şeyi əvvəlcədən hazırlamışdı.", "Had everything ready in advance.", "Всё подготовил заранее.")],
  o23: [null, T("Ödəniş bir az gecikdi, amma əvvəlcədən xəbər vermişdi.", "Payment was a little late, but he warned me.", "Оплата немного задержалась, но предупредил заранее.")],
  o24: [null, T("Rahat sifarişçi, ödəniş vaxtında.", "Easy client, paid on time.", "Удобный заказчик, оплата вовремя.")],
  o25: [T("3 variant təklif etdi, seçmək asan oldu.", "Offered 3 options — easy to choose.", "Предложила 3 варианта — выбрать было легко."), T("Rəyini aydın bildirdi, tez qərar verdi.", "Clear feedback, quick decisions.", "Чёткая обратная связь, быстрые решения.")],
  o26: [T("Dizayn sadə və rahat alındı.", "Simple, easy-to-use design.", "Дизайн простой и удобный."), T("Əla əməkdaşlıq.", "Great collaboration.", "Отличное сотрудничество.")],
  o27: [T("Oğlum imtahandan yüksək bal topladı.", "My son got a high score on the exam.", "Сын сдал экзамен на высокий балл."), T("Dərs cədvəlinə əməl edirdilər.", "Kept to the lesson schedule.", "Соблюдали расписание занятий.")],
  o28: [T("Yaxşı izah edir, amma iki dərs təxirə salındı.", "Explains well, but two lessons were postponed.", "Хорошо объясняет, но два занятия перенёс."), T("Vaxtında ödəniş, səmimi ailə.", "Paid on time, friendly family.", "Оплата вовремя, приветливая семья.")],
};
ORDERS.forEach((o) => {
  const [n, c] = TEXTS[o.id] || [];
  if (n && !o.note) o.note = n;
  if (c && !o.cnote) o.cnote = c;
});

/* Reytinqlər əl ilə yazılmır — sifarişlərdən hesablanır */
const avg = (a) => (a.length ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10 : 0);
PROS.forEach((p) => {
  const d = ORDERS.filter((o) => o.pro === p.id);
  Object.assign(p, { rating: avg(d.map((o) => o.stars)), reviews: d.length, jobs: d.length });
});
CLIENTS.forEach((c) => {
  const d = ORDERS.filter((o) => o.client === c.id);
  c.rating = avg(d.map((o) => o.cs));
  c.reviews = d.length;
  c.late = d.some((o) => o.late);
  c.warn = c.late || (d.length > 0 && c.rating < 4);
});

/* Ustanın şəkilləri = öz tamamladığı işlərin şəkilləri */
PROS.forEach((p) => { p.photos = ORDERS.filter((o) => o.pro === p.id).map((o) => o.photo); });

/* Komanda */
const TEAM = [
  { name: "Nəzrin Şərifli", role: T("Həmtəsisçi", "Co-founder", "Сооснователь") },
  { name: "Murad Əliyev", role: T("Həmtəsisçi", "Co-founder", "Сооснователь") },
];

const HERO_SLIDES = [
  { img: "1600880292203-757bb62b4baf", icon: "handshake",
    t: { az: "Razılaşma əldə olundu", en: "Deal closed", ru: "Сделка заключена" },
    s: { az: "IT · veb sayt · 2 gün əvvəl", en: "IT · website · 2 days ago", ru: "IT · сайт · 2 дня назад" } },
  { img: "1524758631624-e2822e304c36", icon: "chair",
    t: { az: "Ofis interyeri təhvil verildi", en: "Office interior delivered", ru: "Интерьер офиса сдан" },
    s: { az: "Aysel H. · ★ 5.0", en: "Aysel H. · ★ 5.0", ru: "Айсель Г. · ★ 5.0" } },
  { img: "1519741497674-611481863552", icon: "photo_camera",
    t: { az: "Toy fotosessiyası", en: "Wedding photoshoot", ru: "Свадебная фотосессия" },
    s: { az: "Nigar Ə. · ★ 5.0", en: "Nigar A. · ★ 5.0", ru: "Нигяр А. · ★ 5.0" } },
  { img: "1504307651254-35680f356dfd", icon: "construction",
    t: { az: "Təmir layihəsi başladı", en: "Renovation started", ru: "Ремонт начался" },
    s: { az: "Rəşad M. · 1 il zəmanət", en: "Rashad M. · 1-year warranty", ru: "Рашад М. · гарантия 1 год" } },
];
