/* =========================================================
   Lüğət: AZ / EN / RU
   HTML-də:  data-i18n="açar"        → mətn
             data-i18n-ph="açar"     → placeholder
             data-i18n-aria="açar"   → aria-label
   JS-də:    t("açar", { n: 5 })     → "{n}" əvəz olunur
   ========================================================= */
const I18N = {
  az: {
    "skip": "Əsas məzmuna keç",
    "nav.browse": "Elanlar", "nav.categories": "Kateqoriyalar", "nav.how": "Necə işləyir?", "nav.contact": "Əlaqə", "nav.menu": "Menyu",
    "lang.label": "Dili dəyiş", "theme.toggle": "Gecə / gündüz rejimi", "common.close": "Bağla",
    "cta.post.client": "Elan yerləşdir", "cta.post.pro": "Usta kimi qoşul",

    "hero.eyebrow": "Peşə sahibləri və sifarişçilər bir yerdə",
    "hero.title.client": "İşinizi görəcək <em>doğru ustanı</em> bir neçə dəqiqəyə tapın",
    "hero.title.pro": "Peşənizə uyğun <em>sifarişlər</em> sizi gözləyir",
    "hero.lead.client": "Nə lazım olduğunu yazın — sahəyə, əraziyə və büdcəyə görə ən uyğun peşə sahiblərini göstərək.",
    "hero.lead.pro": "Yalnız öz sahənizə aid iş elanlarını görün, dəyərləndirin və bir kliklə təklif verin.",
    "hero.badge": "Ağıllı uyğunlaşma", "hero.badge.sub": "sahə · ərazi · büdcə · reytinq",
    "role.label": "Kimsiniz?", "role.client": "Usta axtarıram", "role.client.sub": "İşimi görəcək peşəkar lazımdır",
    "role.pro": "İş axtarıram", "role.pro.sub": "Peşəmə uyğun sifarişlər istəyirəm",

    "search.label": "Axtarış", "search.btn": "Axtar",
    "search.ph.client": "Kim lazımdır? Məs: santexnik, fotoqraf…",
    "search.ph.pro": "Peşəniz nədir? Məs: elektrik, dizayner…",
    "search.popular": "Tez-tez axtarılır:",
    "search.sugg.cats": "Sahələr", "search.sugg.items": "Nəticələr", "search.sugg.none": "Uyğun nəticə yoxdur — Enter basın, hamısında axtaraq",
    "trust.reviews": "12 000+ rəy", "trust.verified": "Yoxlanılmış profillər", "trust.free": "Qeydiyyat pulsuzdur",

    "cats.title": "Sahəni seçin", "cats.sub": "Bir kliklə uyğun elanlara keçin",
    "cats.count.pros": "{n} peşə sahibi", "cats.count.jobs": "{n} açıq iş",

    "results.title.client": "Sizin üçün peşə sahibləri", "results.sub.client": "Uyğunluq faizinə görə sıralanıb — ən uyğunu birinci",
    "results.title.pro": "Peşənizə uyğun iş elanları", "results.sub.pro": "Sahənizi seçin, yalnız sizə aid sifarişləri görün",
    "tab.pros": "Peşə sahibləri", "tab.jobs": "İş elanları",

    "f.title": "Filtrlər", "f.category": "Sahə", "f.all": "Hamısı", "f.region": "Ərazi",
    "f.price.pros": "Maksimum qiymət", "f.price.jobs": "Minimum büdcə", "f.rating": "Minimum reytinq", "f.any": "İstənilən",
    "f.verified": "Yalnız təsdiqlənmiş", "f.urgent.pros": "Bu gün boşdur", "f.urgent.jobs": "Yalnız təcili",
    "f.reset": "Sıfırla", "f.apply": "{n} nəticəni göstər", "result.count": "<b>{n}</b> nəticə",
    "sort.label": "Sırala:", "sort.match": "Ən uyğun", "sort.rating": "Reytinq", "sort.price": "Qiymət (ucuzdan)", "sort.new": "Ən yeni",
    "empty.title": "Heç nə tapılmadı", "empty.text": "Filtrləri bir az genişləndirin və ya başqa söz yazın.",

    "card.match": "{n}% uyğun", "card.today": "Bu gün boşdur", "card.verified": "Təsdiqlənib", "card.new": "Yeni",
    "card.view": "Profilə bax", "card.offer": "Təklif ver", "card.call": "Zəng et",
    "card.jobs": "{n} iş", "card.reviews": "{n} rəy", "card.offers": "{n} təklif", "card.urgent": "Təcili", "card.photos": "{n} şəkil",
    "card.match.you": "Sizə uyğunluq",
    "unit.hour": "/saat", "unit.job": "/iş", "unit.sqm": "/m²", "unit.lesson": "/dərs", "price.from": "-dən",
    "time.min": "{n} dəq əvvəl", "time.hour": "{n} saat əvvəl", "time.day": "{n} gün əvvəl",
    "deadline": "{n} gün ərzində", "deadline.today": "Bu gün",

    "d.since": "Təcrübə", "d.since.val": "{n} il", "d.jobs": "Tamamlanan iş", "d.rating": "Reytinq", "d.region": "Ərazi",
    "d.price": "Qiymət", "d.call": "Zəng et", "d.wa": "WhatsApp", "d.msg": "Mesaj yaz",
    "d.budget": "Büdcə", "d.deadline": "Müddət", "d.offers": "Təkliflər", "d.client": "Sifarişçi",
    "d.client.ok": "Telefonu təsdiqlənib", "d.client.no": "Hələ təsdiqlənməyib",
    "d.yourprice": "Sizin qiymətiniz (AZN)", "d.note": "Qısa qeyd", "d.note.ph": "Nə vaxt başlaya bilərsiniz, qiymətə nə daxildir…",
    "d.send": "Təklifi göndər", "d.match": "Profilinizə {n}% uyğundur",

    "toast.offer": "Təklifiniz göndərildi! Sifarişçi cavab verəndə xəbər verəcəyik.",
    "toast.contact": "Müraciətiniz qəbul edildi. Tezliklə sizinlə əlaqə saxlayacağıq.",
    "toast.post": "Elanınız qəbul edildi və uyğun peşə sahiblərinə göndərildi.",
    "toast.join": "Xoş gəldiniz! Profiliniz yoxlamaya göndərildi.",
    "toast.msg": "Daxili mesajlaşma növbəti versiyada açılacaq.",
    "toast.fill": "Zəhmət olmasa, bütün xanaları doldurun.",

    "post.title.client": "Elan yerləşdir", "post.sub.client": "1 dəqiqə çəkir. Uyğun peşə sahibləri özləri sizə yazacaq.",
    "post.what": "Nə lazımdır?", "post.what.ph": "Məs: Mətbəxdə kran axır",
    "post.budget": "Büdcə (AZN)", "post.submit.client": "Elanı yerləşdir",
    "post.title.pro": "Usta kimi qoşul", "post.sub.pro": "Sahənizi seçin — uyğun işlər özü sizə gəlsin.",
    "post.exp": "Təcrübə (il)", "post.submit.pro": "Qoşul",

    "form.name": "Adınız", "form.name.ph": "Məs: Aysel", "form.phone": "Telefon", "form.topic": "Mövzu",
    "form.msg": "Mesajınız", "form.msg.ph": "Qısa yazın, biz zəng edək…", "form.send": "Göndər",
    "form.privacy": "Məlumatlarınız üçüncü tərəfə ötürülmür.",

    "how.title": "Necə işləyir?", "how.sub": "Üç sadə addım — axtarışdan razılaşmaya qədər",
    "how.client.1.t": "Nə lazım olduğunu yazın", "how.client.1.d": "Axtarışa bir söz yazın və ya kateqoriyanı seçin. Qeydiyyat tələb olunmur.",
    "how.client.2.t": "Uyğun ustaları müqayisə edin", "how.client.2.d": "Uyğunluq faizi, reytinq, qiymət və iş şəkillərinə baxın.",
    "how.client.3.t": "Birbaşa əlaqə saxlayın", "how.client.3.d": "Zəng edin, WhatsApp-a yazın və razılaşın — vasitəçi yoxdur.",
    "how.pro.1.t": "Sahənizi seçin", "how.pro.1.d": "Profil yaradın, peşənizi, ərazinizi və qiymətinizi qeyd edin.",
    "how.pro.2.t": "Yalnız sizə aid işləri görün", "how.pro.2.d": "Lent sizin sahənizə görə süzülür — artıq elanlar sizi yormur.",
    "how.pro.3.t": "Təklif verin və qazanın", "how.pro.3.d": "Qiymətinizi yazın, sifarişçi seçəndə sizə xəbər gəlsin.",

    "reviews.title": "İstifadəçilər nə deyir?", "reviews.sub": "Həm sifarişçilər, həm peşə sahibləri",
    "review.role.client": "Sifarişçi", "review.role.pro": "Peşə sahibi",

    "cta.title": "Bacarığınız var? Sifarişlər sizi gözləyir.", "cta.sub": "Profil yaradın, sahənizi seçin — uyğun işlər özü gəlsin.",

    "contact.title": "Əlaqə", "contact.sub": "Sualınızın mövzusunu seçin — sizi doğru komandaya yönləndirək.", "contact.topic": "Mövzu",
    "contact.form.client": "Sifarişçi dəstəyinə yazın", "contact.form.pro": "Peşə sahibi dəstəyinə yazın", "contact.form.biz": "Tərəfdaşlıq komandasına yazın",
    "contact.form.sub": "Adətən 15 dəqiqə ərzində cavab veririk.",
    "route.client": "Sifarişçiyəm", "route.client.sub": "Elan, usta seçimi və razılaşma ilə bağlı kömək",
    "route.pro": "Peşə sahibiyəm", "route.pro.sub": "Profil, təsdiqlənmə və təkliflər haqqında",
    "route.biz": "Əməkdaşlıq", "route.biz.sub": "Şirkətlər, reklam və tərəfdaşlıq",
    "ch.call": "Zəng", "ch.mail": "E-poçt", "ch.wa.sub": "Ən sürətli cavab", "ch.hours": "İş saatları", "ch.hours.sub": "B.e. – Şənbə, 09:00 – 20:00",

    "footer.about": "Peşə sahibi ilə sifarişçini düzgün iş üzərində görüşdürən platforma.",
    "footer.clients": "Sifarişçilər üçün", "footer.find": "Usta tap", "footer.pros": "Peşə sahibləri üçün",
    "footer.jobs": "İş elanları", "footer.verify": "Təsdiqlənmə", "footer.city": "Bakı, Azərbaycan",
    "footer.rights": "Bütün hüquqlar qorunur.", "footer.proto": "Prototip v1 — kurs layihəsi",
    "fab.help": "Kömək lazımdır?", "fab.write": "Yazılı müraciət",
    "slider.prev": "Əvvəlki şəkil", "slider.next": "Növbəti şəkil", "slider.goto": "{n}-ci şəkil",
  },

  en: {
    "skip": "Skip to content",
    "nav.browse": "Listings", "nav.categories": "Categories", "nav.how": "How it works", "nav.contact": "Contact", "nav.menu": "Menu",
    "lang.label": "Change language", "theme.toggle": "Dark / light mode", "common.close": "Close",
    "cta.post.client": "Post a job", "cta.post.pro": "Join as a pro",

    "hero.eyebrow": "Professionals and clients in one place",
    "hero.title.client": "Find the <em>right professional</em> for your job in minutes",
    "hero.title.pro": "<em>Jobs</em> that match your skills are waiting",
    "hero.lead.client": "Tell us what you need — we'll show the best-matching pros by field, area and budget.",
    "hero.lead.pro": "See only the jobs in your field, evaluate them and send an offer in one click.",
    "hero.badge": "Smart matching", "hero.badge.sub": "field · area · budget · rating",
    "role.label": "Who are you?", "role.client": "I need a pro", "role.client.sub": "I need someone to do a job",
    "role.pro": "I'm looking for work", "role.pro.sub": "I want jobs that fit my skills",

    "search.label": "Search", "search.btn": "Search",
    "search.ph.client": "Who do you need? e.g. plumber, photographer…",
    "search.ph.pro": "What's your trade? e.g. electrician, designer…",
    "search.popular": "Popular:",
    "search.sugg.cats": "Categories", "search.sugg.items": "Results", "search.sugg.none": "No direct match — press Enter to search everything",
    "trust.reviews": "12,000+ reviews", "trust.verified": "Verified profiles", "trust.free": "Free to join",

    "cats.title": "Pick a field", "cats.sub": "Jump to matching listings in one click",
    "cats.count.pros": "{n} pros", "cats.count.jobs": "{n} open jobs",

    "results.title.client": "Professionals for you", "results.sub.client": "Sorted by match score — best fit first",
    "results.title.pro": "Jobs that match your trade", "results.sub.pro": "Choose your field and see only relevant jobs",
    "tab.pros": "Professionals", "tab.jobs": "Job posts",

    "f.title": "Filters", "f.category": "Field", "f.all": "All", "f.region": "Area",
    "f.price.pros": "Max price", "f.price.jobs": "Min budget", "f.rating": "Minimum rating", "f.any": "Any",
    "f.verified": "Verified only", "f.urgent.pros": "Available today", "f.urgent.jobs": "Urgent only",
    "f.reset": "Reset", "f.apply": "Show {n} results", "result.count": "<b>{n}</b> results",
    "sort.label": "Sort:", "sort.match": "Best match", "sort.rating": "Rating", "sort.price": "Price (low first)", "sort.new": "Newest",
    "empty.title": "Nothing found", "empty.text": "Try loosening the filters or a different word.",

    "card.match": "{n}% match", "card.today": "Available today", "card.verified": "Verified", "card.new": "New",
    "card.view": "View profile", "card.offer": "Send offer", "card.call": "Call",
    "card.jobs": "{n} jobs", "card.reviews": "{n} reviews", "card.offers": "{n} offers", "card.urgent": "Urgent", "card.photos": "{n} photos",
    "card.match.you": "Match for you",
    "unit.hour": "/hour", "unit.job": "/job", "unit.sqm": "/m²", "unit.lesson": "/lesson", "price.from": "from",
    "time.min": "{n} min ago", "time.hour": "{n} h ago", "time.day": "{n} d ago",
    "deadline": "within {n} days", "deadline.today": "Today",

    "d.since": "Experience", "d.since.val": "{n} yrs", "d.jobs": "Jobs done", "d.rating": "Rating", "d.region": "Area",
    "d.price": "Price", "d.call": "Call", "d.wa": "WhatsApp", "d.msg": "Message",
    "d.budget": "Budget", "d.deadline": "Timeline", "d.offers": "Offers", "d.client": "Client",
    "d.client.ok": "Phone verified", "d.client.no": "Not verified yet",
    "d.yourprice": "Your price (AZN)", "d.note": "Short note", "d.note.ph": "When can you start, what's included…",
    "d.send": "Send offer", "d.match": "{n}% match with your profile",

    "toast.offer": "Offer sent! We'll let you know when the client replies.",
    "toast.contact": "Request received. We'll get back to you shortly.",
    "toast.post": "Your job is posted and sent to matching pros.",
    "toast.join": "Welcome! Your profile is under review.",
    "toast.msg": "In-app messaging arrives in the next version.",
    "toast.fill": "Please fill in all fields.",

    "post.title.client": "Post a job", "post.sub.client": "Takes a minute. Matching pros will contact you.",
    "post.what": "What do you need?", "post.what.ph": "e.g. Kitchen tap is leaking",
    "post.budget": "Budget (AZN)", "post.submit.client": "Post the job",
    "post.title.pro": "Join as a pro", "post.sub.pro": "Pick your field — matching jobs come to you.",
    "post.exp": "Experience (years)", "post.submit.pro": "Join",

    "form.name": "Your name", "form.name.ph": "e.g. Aysel", "form.phone": "Phone", "form.topic": "Topic",
    "form.msg": "Message", "form.msg.ph": "Write briefly, we'll call you…", "form.send": "Send",
    "form.privacy": "Your data is never shared with third parties.",

    "how.title": "How it works", "how.sub": "Three simple steps — from search to deal",
    "how.client.1.t": "Say what you need", "how.client.1.d": "Type a word or pick a category. No sign-up required.",
    "how.client.2.t": "Compare matching pros", "how.client.2.d": "Check match score, rating, price and work photos.",
    "how.client.3.t": "Contact directly", "how.client.3.d": "Call or WhatsApp and agree — no middleman.",
    "how.pro.1.t": "Choose your field", "how.pro.1.d": "Create a profile with your trade, area and rates.",
    "how.pro.2.t": "See only your jobs", "how.pro.2.d": "The feed is filtered by your field — no noise.",
    "how.pro.3.t": "Offer and earn", "how.pro.3.d": "Send your price and get notified when you're chosen.",

    "reviews.title": "What people say", "reviews.sub": "Clients and professionals alike",
    "review.role.client": "Client", "review.role.pro": "Professional",

    "cta.title": "Got a skill? Jobs are waiting.", "cta.sub": "Create a profile, choose your field — matching jobs come to you.",

    "contact.title": "Contact", "contact.sub": "Pick a topic — we'll route you to the right team.", "contact.topic": "Topic",
    "contact.form.client": "Write to client support", "contact.form.pro": "Write to pro support", "contact.form.biz": "Write to the partnerships team",
    "contact.form.sub": "We usually reply within 15 minutes.",
    "route.client": "I'm a client", "route.client.sub": "Help with posting, choosing a pro and agreeing",
    "route.pro": "I'm a professional", "route.pro.sub": "Profile, verification and offers",
    "route.biz": "Partnership", "route.biz.sub": "Companies, ads and partnerships",
    "ch.call": "Call", "ch.mail": "Email", "ch.wa.sub": "Fastest reply", "ch.hours": "Working hours", "ch.hours.sub": "Mon – Sat, 09:00 – 20:00",

    "footer.about": "The platform that brings professionals and clients together over the right job.",
    "footer.clients": "For clients", "footer.find": "Find a pro", "footer.pros": "For professionals",
    "footer.jobs": "Job posts", "footer.verify": "Verification", "footer.city": "Baku, Azerbaijan",
    "footer.rights": "All rights reserved.", "footer.proto": "Prototype v1 — course project",
    "fab.help": "Need help?", "fab.write": "Write to us",
    "slider.prev": "Previous image", "slider.next": "Next image", "slider.goto": "Image {n}",
  },

  ru: {
    "skip": "Перейти к содержимому",
    "nav.browse": "Объявления", "nav.categories": "Категории", "nav.how": "Как это работает", "nav.contact": "Контакты", "nav.menu": "Меню",
    "lang.label": "Сменить язык", "theme.toggle": "Тёмная / светлая тема", "common.close": "Закрыть",
    "cta.post.client": "Разместить заказ", "cta.post.pro": "Стать исполнителем",

    "hero.eyebrow": "Специалисты и заказчики в одном месте",
    "hero.title.client": "Найдите <em>нужного мастера</em> за несколько минут",
    "hero.title.pro": "<em>Заказы</em> по вашей профессии уже ждут",
    "hero.lead.client": "Опишите задачу — покажем самых подходящих специалистов по сфере, району и бюджету.",
    "hero.lead.pro": "Смотрите только заказы своей сферы, оценивайте и откликайтесь в один клик.",
    "hero.badge": "Умный подбор", "hero.badge.sub": "сфера · район · бюджет · рейтинг",
    "role.label": "Кто вы?", "role.client": "Ищу мастера", "role.client.sub": "Нужен специалист для задачи",
    "role.pro": "Ищу работу", "role.pro.sub": "Хочу заказы по своей профессии",

    "search.label": "Поиск", "search.btn": "Найти",
    "search.ph.client": "Кто нужен? Напр.: сантехник, фотограф…",
    "search.ph.pro": "Ваша профессия? Напр.: электрик, дизайнер…",
    "search.popular": "Часто ищут:",
    "search.sugg.cats": "Категории", "search.sugg.items": "Результаты", "search.sugg.none": "Точных совпадений нет — нажмите Enter для поиска по всем",
    "trust.reviews": "12 000+ отзывов", "trust.verified": "Проверенные профили", "trust.free": "Регистрация бесплатна",

    "cats.title": "Выберите сферу", "cats.sub": "Переходите к подходящим объявлениям в один клик",
    "cats.count.pros": "{n} специалистов", "cats.count.jobs": "{n} открытых заказов",

    "results.title.client": "Специалисты для вас", "results.sub.client": "Отсортировано по совпадению — лучшие первыми",
    "results.title.pro": "Заказы по вашей профессии", "results.sub.pro": "Выберите сферу и смотрите только свои заказы",
    "tab.pros": "Специалисты", "tab.jobs": "Заказы",

    "f.title": "Фильтры", "f.category": "Сфера", "f.all": "Все", "f.region": "Район",
    "f.price.pros": "Макс. цена", "f.price.jobs": "Мин. бюджет", "f.rating": "Минимальный рейтинг", "f.any": "Любой",
    "f.verified": "Только проверенные", "f.urgent.pros": "Свободен сегодня", "f.urgent.jobs": "Только срочные",
    "f.reset": "Сбросить", "f.apply": "Показать {n}", "result.count": "Найдено: <b>{n}</b>",
    "sort.label": "Сортировка:", "sort.match": "По совпадению", "sort.rating": "По рейтингу", "sort.price": "Сначала дешёвые", "sort.new": "Сначала новые",
    "empty.title": "Ничего не найдено", "empty.text": "Ослабьте фильтры или попробуйте другое слово.",

    "card.match": "{n}% совпадение", "card.today": "Свободен сегодня", "card.verified": "Проверен", "card.new": "Новый",
    "card.view": "Профиль", "card.offer": "Откликнуться", "card.call": "Позвонить",
    "card.jobs": "{n} работ", "card.reviews": "{n} отзывов", "card.offers": "{n} откликов", "card.urgent": "Срочно", "card.photos": "{n} фото",
    "card.match.you": "Совпадение с вами",
    "unit.hour": "/час", "unit.job": "/работа", "unit.sqm": "/м²", "unit.lesson": "/урок", "price.from": "от",
    "time.min": "{n} мин назад", "time.hour": "{n} ч назад", "time.day": "{n} дн назад",
    "deadline": "в течение {n} дн", "deadline.today": "Сегодня",

    "d.since": "Опыт", "d.since.val": "{n} лет", "d.jobs": "Выполнено", "d.rating": "Рейтинг", "d.region": "Район",
    "d.price": "Цена", "d.call": "Позвонить", "d.wa": "WhatsApp", "d.msg": "Написать",
    "d.budget": "Бюджет", "d.deadline": "Срок", "d.offers": "Отклики", "d.client": "Заказчик",
    "d.client.ok": "Телефон подтверждён", "d.client.no": "Пока не подтверждён",
    "d.yourprice": "Ваша цена (AZN)", "d.note": "Короткий комментарий", "d.note.ph": "Когда можете начать, что входит в цену…",
    "d.send": "Отправить отклик", "d.match": "Совпадение с вашим профилем: {n}%",

    "toast.offer": "Отклик отправлен! Сообщим, когда заказчик ответит.",
    "toast.contact": "Заявка принята. Скоро свяжемся с вами.",
    "toast.post": "Заказ размещён и отправлен подходящим специалистам.",
    "toast.join": "Добро пожаловать! Профиль отправлен на проверку.",
    "toast.msg": "Внутренний чат появится в следующей версии.",
    "toast.fill": "Пожалуйста, заполните все поля.",

    "post.title.client": "Разместить заказ", "post.sub.client": "Займёт минуту. Подходящие специалисты сами напишут вам.",
    "post.what": "Что нужно сделать?", "post.what.ph": "Напр.: течёт кран на кухне",
    "post.budget": "Бюджет (AZN)", "post.submit.client": "Разместить",
    "post.title.pro": "Стать исполнителем", "post.sub.pro": "Выберите сферу — подходящие заказы придут сами.",
    "post.exp": "Опыт (лет)", "post.submit.pro": "Присоединиться",

    "form.name": "Ваше имя", "form.name.ph": "Напр.: Айсель", "form.phone": "Телефон", "form.topic": "Тема",
    "form.msg": "Сообщение", "form.msg.ph": "Коротко опишите, мы перезвоним…", "form.send": "Отправить",
    "form.privacy": "Ваши данные не передаются третьим лицам.",

    "how.title": "Как это работает", "how.sub": "Три простых шага — от поиска до сделки",
    "how.client.1.t": "Опишите задачу", "how.client.1.d": "Введите слово или выберите категорию. Регистрация не нужна.",
    "how.client.2.t": "Сравните специалистов", "how.client.2.d": "Смотрите совпадение, рейтинг, цену и фото работ.",
    "how.client.3.t": "Свяжитесь напрямую", "how.client.3.d": "Позвоните или напишите в WhatsApp — без посредников.",
    "how.pro.1.t": "Выберите сферу", "how.pro.1.d": "Создайте профиль: профессия, район и цены.",
    "how.pro.2.t": "Только ваши заказы", "how.pro.2.d": "Лента фильтруется по вашей сфере — без лишнего шума.",
    "how.pro.3.t": "Откликайтесь и зарабатывайте", "how.pro.3.d": "Укажите цену — получите уведомление, когда вас выберут.",

    "reviews.title": "Что говорят пользователи", "reviews.sub": "И заказчики, и специалисты",
    "review.role.client": "Заказчик", "review.role.pro": "Специалист",

    "cta.title": "Есть навык? Заказы уже ждут.", "cta.sub": "Создайте профиль и выберите сферу — подходящие заказы придут сами.",

    "contact.title": "Контакты", "contact.sub": "Выберите тему — направим вас в нужную команду.", "contact.topic": "Тема",
    "contact.form.client": "Поддержка заказчиков", "contact.form.pro": "Поддержка специалистов", "contact.form.biz": "Команда партнёрств",
    "contact.form.sub": "Обычно отвечаем в течение 15 минут.",
    "route.client": "Я заказчик", "route.client.sub": "Помощь с заказом, выбором мастера и договорённостью",
    "route.pro": "Я специалист", "route.pro.sub": "Профиль, проверка и отклики",
    "route.biz": "Сотрудничество", "route.biz.sub": "Компании, реклама и партнёрство",
    "ch.call": "Звонок", "ch.mail": "Почта", "ch.wa.sub": "Самый быстрый ответ", "ch.hours": "Часы работы", "ch.hours.sub": "Пн – Сб, 09:00 – 20:00",

    "footer.about": "Платформа, которая сводит специалиста и заказчика на правильной задаче.",
    "footer.clients": "Заказчикам", "footer.find": "Найти мастера", "footer.pros": "Специалистам",
    "footer.jobs": "Заказы", "footer.verify": "Проверка", "footer.city": "Баку, Азербайджан",
    "footer.rights": "Все права защищены.", "footer.proto": "Прототип v1 — учебный проект",
    "fab.help": "Нужна помощь?", "fab.write": "Написать нам",
    "slider.prev": "Предыдущее фото", "slider.next": "Следующее фото", "slider.goto": "Фото {n}",
  },
};
