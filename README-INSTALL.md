# Instalace a spuštění aplikace

## Požadavky
- Moderní webový prohlížeč s podporou:
  - `getUserMedia()` API
  - Service Workers (pro PWA funkcionalitu)
  - CSS `filter` vlastnosti

## Spuštění aplikace

### Lokální vývoj

1. **Jednoduchý způsob (bez serveru):**
   - Otevřete `index.html` přímo v prohlížeči
   - **Poznámka:** Service Worker nebude fungovat bez HTTP serveru

2. **Doporučený způsob (s HTTP serverem):**

   **Python 3:**
   ```bash
   python3 -m http.server 8000
   ```
   Poté otevřete: `http://localhost:8000`

   **Node.js (http-server):**
   ```bash
   npx http-server -p 8000
   ```
   Poté otevřete: `http://localhost:8000`

   **PHP:**
   ```bash
   php -S localhost:8000
   ```
   Poté otevřete: `http://localhost:8000`

## Generování ikon pro PWA

Aplikace potřebuje PNG ikony pro PWA manifest. Máte dvě možnosti:

### Možnost 1: HTML generátor (doporučeno)
1. Otevřete `generate-icons.html` v prohlížeči
2. Klikněte na tlačítka pro vygenerování ikon
3. Ikony se automaticky stáhnou jako `icon-192.png` a `icon-512.png`
4. Uložte je do kořenového adresáře projektu

### Možnost 2: Node.js skript
1. Nainstalujte závislosti:
   ```bash
   npm install canvas
   ```
2. Spusťte skript:
   ```bash
   node generate-icons.js
   ```

**Poznámka:** Pokud ikony nejsou k dispozici, PWA instalace může selhat, ale základní funkcionalita aplikace bude fungovat.

## Testování na mobilním zařízení

1. Spusťte HTTP server na vašem počítači
2. Zjistěte IP adresu vašeho počítače v lokální síti
3. Na mobilním zařízení otevřete: `http://[IP_ADRESA]:8000`
4. Povolte přístup ke kameře, když prohlížeč požádá
5. Aplikace by měla zobrazit negativní náhled z kamery

## Instalace jako PWA

### Android (Chrome):
1. Otevřete aplikaci v Chrome
2. Klikněte na menu (3 tečky)
3. Vyberte "Přidat na domovskou obrazovku" nebo "Instalovat aplikaci"
4. Aplikace se nainstaluje jako samostatná aplikace

### iOS (Safari):
1. Otevřete aplikaci v Safari
2. Klikněte na tlačítko sdílení
3. Vyberte "Přidat na domovskou obrazovku"
4. Aplikace se přidá jako ikona na domovskou obrazovku

## Řešení problémů

### Kamera se nespustí
- Zkontrolujte oprávnění v nastavení prohlížeče
- Ujistěte se, že používáte HTTPS nebo localhost (některé prohlížeče vyžadují HTTPS pro přístup ke kameře)
- Zkontrolujte, zda není kameru používat jiná aplikace

### Service Worker se neregistruje
- Ujistěte se, že používáte HTTP server (ne file:// protokol)
- Zkontrolujte konzoli prohlížeče pro chybové zprávy
- Service Worker vyžaduje HTTPS v produkci (localhost je výjimka)

### Negativní filtr nefunguje
- Zkontrolujte, zda prohlížeč podporuje CSS `filter` vlastnost
- Ověřte v Developer Tools, zda je CSS správně aplikován

## Nasazení

Pro produkční nasazení:
1. Zajistěte HTTPS (vyžadováno pro Service Worker a kameru)
2. Vygenerujte PNG ikony (192x192 a 512x512)
3. Nahrajte všechny soubory na webový server
4. Ověřte, že všechny cesty jsou správné

