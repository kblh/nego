Předmět: Webová aplikace pro real-time negativní náhled kamery

Vytvoř jednoduchou, responzivní single-page webovou aplikaci (PWA) v čistém JavaScriptu, HTML5 a CSS3, která bude plnit následující funkci:

Přístup k hardware: Po načtení stránky požádá uživatele o přístup k zadní kameře telefonu (facingMode: environment).

Zobrazení: Stream z kamery se bude zobrazovat přes celý displej telefonu (full-screen layout bez skrolování).

Vizuální efekt: Na video stream aplikuj filtr "negativ" (invert) přímo pomocí CSS vlastnosti filter: invert(100%);.

Technické detaily:

Použij prvek <video> s atributy autoplay, playsinline a muted pro zajištění funkčnosti v mobilním prohlížeči Chrome a iOS Safari.

Zajisti, aby se video centrovalo a pokrývalo celou obrazovku (object-fit: cover).

Přidej jednoduché ošetření chyb (např. pokud uživatel nepovolí kameru, zobraz zprávu).

Design: Minimalistický, tmavý režim, žádné zbytečné ovládací prvky, pouze čistý obraz z kamery v negativu.
