# Kontroly před publikací

15. 12. 2026 · aiseo-blogger / OpenAI Codex

- Marketing Miner: 24 kreditů, tři výsledky z osmi dotazů. Google Suggest a český Trends ověřeny, bez použitelných rising queries. Data v `blogger/Data Drive/data/2026-12-15_zmeny-razeni-google/`.
- Zdroj titulního obrázku: vestavěný ImageGen, [prompt](image-prompt.md). Originál v `blogger/Data Drive/podklady/2026-12-15_zmeny-razeni-google/hero-original.png`. Zkontrolován ořez 1200 × 669. OG verze JPG 1200 × 800 a WebP 1536 × 1024. Dvě infografiky WebP se shodují s popisky a alt texty.
- Jazyk v75 a kontrola komponent bez nálezů. Plný `npm run build` dokončen, 301 stránek. Ověřen viditelný text Stepperu, upozornění Insight a popisky obou bloků Figure v `dist`. Lokální kontrola ověřila také kanonickou URL, výpis blogu, sitemap, oba soubory OG a pět bloků JSON-LD včetně Article a FAQPage.
- Náhled při viewportu 1440 px: šířka dokumentu i obsahu 1425 px, žádný neklipovaný přetečený prvek v hlavním obsahu. Zkontrolována čitelnost titulního obrázku.
- Náhled při viewportu 375 px: šířka dokumentu i obsahu 360 px, žádný neklipovaný přetečený prvek v hlavním obsahu. Obě infografiky měly šířku 318 px a načteny přirozené rozměry 1360 px. Ověřena čitelnost obou schémat v měřítku stránky a pořadí kroků, upozornění a FAQ.
- Závěrečný auditor ověřil oba zásadní nálezy na finálním MDX s SHA-256 `da13b8649b77ce160f674ea3e8f5793ddd40e8a89406a31d71a336c0ab84fc70`. Po jeho kontrole se v druhém schématu prodloužil spodní okraj poslední karty o 16 jednotek zdrojového plátna pro pohodlnější odstup od posledního řádku. Text, pozice textu a rozměry souboru zůstaly stejné. Nový mobilní výřez má SHA-256 `9a54190076030f847a7e19be2cff3bb4de4c66cc46d0dac1ddd462d69e44b202`.
