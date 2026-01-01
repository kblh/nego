# Úkoly - Webová aplikace pro real-time negativní náhled kamery

## Hlavní úkol

Vytvořit jednoduchou, responzivní single-page webovou aplikaci (PWA) v čistém JavaScriptu, HTML5 a CSS3 pro zobrazení streamu z kamery s negativním filtrem.

## Detailní postup implementace

### 1. Základní struktura projektu

- [x] Vytvořit `index.html` - hlavní HTML soubor s PWA manifestem
- [x] Vytvořit `styles.css` - CSS soubor pro styling a full-screen layout
- [x] Vytvořit `app.js` - JavaScript soubor pro logiku přístupu ke kameře
- [x] Vytvořit `manifest.json` - PWA manifest pro instalaci jako aplikace
- [x] Vytvořit `service-worker.js` - Service Worker pro PWA funkcionalitu (volitelné, ale doporučené)

### 2. HTML struktura (index.html)

- [x] Vytvořit základní HTML5 strukturu s meta tagy pro responzivitu
- [x] Přidat `<video>` element s atributy:
  - `autoplay` - automatické přehrávání
  - `playsinline` - přehrávání inline na iOS
  - `muted` - ztlumení pro automatické přehrávání
- [x] Přidat element pro zobrazení chybových zpráv
- [x] Přidat link na manifest.json
- [x] Přidat meta tagy pro PWA (theme-color, viewport, atd.)

### 3. CSS styling (styles.css)

- [x] Nastavit full-screen layout (width: 100vw, height: 100vh)
- [x] Odstranit všechny defaultní marginy a paddingy (reset)
- [x] Nastavit tmavý režim (dark background)
- [x] Stylovat `<video>` element:
  - `object-fit: cover` - pokrytí celé obrazovky
  - `width: 100%` a `height: 100%`
  - Centrování pomocí flexbox nebo absolutního pozicování
- [x] Aplikovat CSS filtr `filter: invert(100%)` na video element
- [x] Stylovat chybové zprávy (centrované, čitelné)
- [x] Zajistit, že stránka není scrollovatelná (overflow: hidden)

### 4. JavaScript logika (app.js)

- [x] Implementovat funkci pro získání přístupu ke kameře:
  - Použít `navigator.mediaDevices.getUserMedia()`
  - Nastavit constraints: `{ video: { facingMode: 'environment' } }`
  - Pro starší prohlížeče použít fallback na `navigator.getUserMedia`
- [x] Připojit stream k `<video>` elementu pomocí `srcObject`
- [x] Implementovat error handling:
  - Zachytit chyby při odmítnutí přístupu ke kameře
  - Zobrazit uživatelsky přívětivou chybovou zprávu
  - Zobrazit chyby při nedostupnosti kamery
- [x] Přidat cleanup funkci pro uvolnění streamu při opuštění stránky
- [x] Zajistit, že kód běží až po načtení DOM (DOMContentLoaded)

### 5. PWA funkcionalita

- [x] Vytvořit `manifest.json`:
  - Nastavit name, short_name, description
  - Přidat ikony (minimálně 192x192 a 512x512)
  - Nastavit display: "standalone" nebo "fullscreen"
  - Nastavit theme_color a background_color
  - Nastavit start_url
- [x] Vytvořit základní `service-worker.js`:
  - Cache strategie pro offline funkcionalitu
  - Registrace service workera v app.js
- [x] Přidat favicon a ikony pro PWA (vytvořeny SVG ikona a generátory ikon)

### 6. Testování a optimalizace

- [ ] Otestovat na mobilním zařízení (Android Chrome)
- [ ] Otestovat na iOS Safari
- [ ] Ověřit full-screen zobrazení
- [ ] Ověřit funkčnost negativního filtru
- [ ] Otestovat error handling při odmítnutí přístupu
- [ ] Ověřit PWA instalaci
- [ ] Zkontrolovat responzivitu na různých velikostech obrazovek

### 7. Finální úpravy

- [x] Zkontrolovat kód pro případné chyby
- [x] Ověřit, že všechny požadavky z README.md jsou splněny
- [x] Přidat komentáře do kódu pro lepší čitelnost
- [x] Zajistit, že aplikace je připravena k nasazení

## Stav implementace

### Dokončené soubory:

- ✅ `index.html` - Hlavní HTML soubor s video elementem a PWA meta tagy
- ✅ `styles.css` - Full-screen layout s negativním filtrem a tmavým režimem
- ✅ `app.js` - Logika přístupu ke kameře s error handlingem
- ✅ `manifest.json` - PWA manifest pro instalaci aplikace
- ✅ `service-worker.js` - Service Worker pro offline funkcionalitu
- ✅ `icon.svg` - SVG ikona pro favicon
- ✅ `generate-icons.html` - HTML generátor PNG ikon
- ✅ `generate-icons.js` - Node.js skript pro generování PNG ikon
- ✅ `README-INSTALL.md` - Instrukce pro instalaci a spuštění

### Splněné požadavky z README.md:

- ✅ Přístup k zadní kameře (facingMode: 'environment')
- ✅ Full-screen zobrazení bez scrollování
- ✅ Negativní filtr (filter: invert(100%))
- ✅ Video element s autoplay, playsinline, muted
- ✅ object-fit: cover pro pokrytí celé obrazovky
- ✅ Error handling při odmítnutí přístupu ke kameře
- ✅ Minimalistický tmavý design bez zbytečných ovládacích prvků

### Poznámky:

- Pro PWA instalaci je potřeba vygenerovat PNG ikony (192x192 a 512x512) pomocí `generate-icons.html` nebo `generate-icons.js`
- Aplikace vyžaduje HTTP server pro fungování Service Workera (nelze spustit přes file://)
- Pro produkční nasazení je vyžadováno HTTPS (kromě localhost)

## Technické poznámky

- Použít čistý JavaScript (bez frameworků)
- Zajistit kompatibilitu s moderními prohlížeči
- Minimalistický design - žádné zbytečné ovládací prvky
- Tmavý režim pro lepší uživatelský zážitek
- Full-screen zobrazení bez možnosti scrollování

## Datum zahájení

2024-12-19

## Datum dokončení

2024-12-19

## IMPLEMENTOVÁNO:

Vytvořena kompletní PWA aplikace pro real-time negativní náhled kamery. Všechny soubory byly vytvořeny:

- `index.html` - HTML struktura s video elementem a PWA meta tagy
- `styles.css` - Full-screen CSS s negativním filtrem a tmavým režimem
- `app.js` - JavaScript logika pro přístup ke kameře s error handlingem
- `manifest.json` - PWA manifest pro instalaci
- `service-worker.js` - Service Worker pro offline funkcionalitu
- `icon.svg` - SVG ikona
- `generate-icons.html` a `generate-icons.js` - Nástroje pro generování PNG ikon
- `README-INSTALL.md` - Instrukce pro instalaci a spuštění

Všechny požadavky z README.md byly splněny. Aplikace je připravena k testování a nasazení.
