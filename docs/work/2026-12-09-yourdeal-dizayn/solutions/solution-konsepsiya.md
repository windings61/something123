# YourDeal — ideya analizi və dizayn konsepsiyası (v1)

> Kursun final layihəsi üçün təməl. Məqsəd "mükəmməl məhsul" yox, öyrədici, genişlənə bilən, müştərini (münsifi) ilk baxışdan alan bir MVP.

## 1. İdeya bir cümlədə
**Peşə sahibi öz sahəsinə uyğun iş elanlarını görür, dəyərləndirir və təklif verir; sifarişçi isə axtardığı işə ən uyğun peşə sahibi ilə görüşür.**

## 2. Bazar və fərqlilik
Azərbaycanda oxşar xidmətlər var (Tap.az "Xidmətlər" bölməsi, usta saytları, Instagram səhifələri). Onların ümumi zəifliyi:

| Problem (bazarda) | YourDeal-in cavabı (fərqlilik) |
|---|---|
| Elan lövhəsi — hamı hər şeyi görür, səs-küy çoxdur | **Peşəyə görə iş lenti**: usta yalnız öz sahəsinə uyğun işləri görür |
| Sifarişçi kimə zəng edəcəyini bilmir | **Uyğunluq faizi** (məs. "92% uyğun") — sahə, ərazi, büdcə, reytinq əsasında |
| Portfolio Instagram-da dağınıqdır | Hər profildə **iş şəkilləri slayderi** |
| Sayt mürəkkəbdir, yaşlı istifadəçi itir | **Bir sual ilə başlanğıc**: "İş axtarıram / Usta axtarıram" — iki böyük düymə |
| Yalnız bir dil | AZ / EN / RU (xaricilər və rusdilli auditoriya) |

**Əsas fərqlilik (pitch üçün):** iki tərəfli platforma — eyni sayt sifarişçi üçün "usta tap", peşə sahibi üçün "iş tap" rejiminə bir kliklə keçir. Elan lövhəsi deyil, **uyğunlaşdırma (matching)** xidmətidir.

### İstiqamət dəyişə bilər — niş variantları
Platforma ümumi qurulub, kateqoriyalar datadan gəlir. Lazım olsa bir nişə daraltmaq asandır:
1. **Ev xidmətləri** (təmir, təmizlik, santexnik) — tələb böyük, rəqabət də böyük.
2. **Tədbir peşəkarları** (fotoqraf, makiyaj, musiqiçi) — Instagram-da dağınıq, portfolio slayderi burada ən güclüdür. *Az toxunulmuş mövzu.*
3. **Repetitor və mikro-frilans** (dizayn, IT, tərcümə) — gənc auditoriya, onlayn iş.

Tövsiyə: v1-də ümumi qalsın (münsifə genişlik göstərilir), müdafiədə 2-ci variantı "növbəti addım" kimi təqdim etmək.

## 3. İstifadəçi axını

```mermaid
flowchart TD
    A[Saytı açır] --> B{Kimsiniz?}
    B -->|Sifarişçi| C[Usta axtarışı + ağıllı filtr]
    B -->|Peşə sahibi| D[Öz sahəsinə uyğun iş lenti]
    C --> E[Profil: şəkil slayderi, reytinq, uyğunluq %]
    D --> F[İş elanı: büdcə, ərazi, müddət]
    E --> G[Əlaqə: Zəng / WhatsApp / Mesaj]
    F --> H[Təklif ver]
    G --> I((Razılaşma — Deal))
    H --> I
```

## 4. Səhifə strukturu (prototip v1)

```mermaid
graph LR
    H[Header: logo · menyu · dil · tema] --> R[Hero + rol seçimi]
    R --> S[Ağıllı axtarış + filtrlər]
    S --> L[Nəticələr: İşlər / Peşə sahibləri]
    L --> M[Detal pəncərəsi + slayder]
    S --> K[Kateqoriyalar]
    K --> HW[Necə işləyir — rola görə]
    HW --> T[Rəylər]
    T --> C[Əlaqə bölməsi — mövzuya görə yönləndirmə]
    C --> F[Footer]
```

## 5. Dizayn qərarları
- **Dizayn sistemi:** mövcud `DESIGN.md` (Nordic Warmth — yumşaq kətan fon, şam-yaşıl əsas rəng). Yeni sistem yaradılmadı, Stitch-də qurulmuş dil davam etdirildi.
- **Dark rejim:** eyni tokenlər CSS dəyişənləri ilə; sistem seçiminə uyğun açılır, istifadəçi dəyişə bilər, yadda saxlanılır.
- **Dil:** `data-i18n` atributları + bir lüğət faylı. Seçim yadda saxlanılır.
- **"Ən sadə istifadəçi" qaydaları:** böyük düymələr (min 44px), hər ikonun yanında söz, bir ekranda bir əsas əməliyyat, filtrlər çip şəklində (yazmaq lazım deyil), mobil-də filtrlər alt pəncərədə.
- **Texnologiya:** təmiz HTML + CSS + JavaScript, framework və build yoxdur — kurs üçün oxunaqlı və öyrədici. Data hələlik JS massivindədir (backend sonrakı mərhələ).

## 6. Bu versiyada olmayanlar (bilərəkdən)
Qeydiyyat/giriş, real backend, ödəniş, real mesajlaşma. Düymələr var, axın göstərilir, amma məlumat saxlanmır.

## 7. Fayllar
| Fayl | Rolu |
|---|---|
| `prototype/index.html` | Səhifə strukturu |
| `prototype/styles.css` | Tokenlər, light/dark, responsive |
| `prototype/i18n.js` | AZ / EN / RU lüğəti |
| `prototype/data.js` | Nümunə işlər və peşə sahibləri |
| `prototype/app.js` | Rol keçidi, axtarış, filtr, slayder, modal, tema, dil |
