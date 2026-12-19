# Kontroly článku · 19. 12. 2026

Kandidát pro publikaci má SHA-256 `74a656404118f7600c71ea7d79d75752174c79f6289f765c3968f8b046879e82`.

- `npm run build` dokončil kontrolu Astro s 0 chybami a 0 varováními a sestavil 307 stránek. Jazykový checker v75 hlásí 0 nálezů při 1 470 slovech a komponentová kontrola 0 nálezů pro `Stepper`. Text všech kroků a modelové údaje jsou v sestaveném HTML.
- HTML obsahuje očekávaný kanonický odkaz, 48 znaků v SEO titulku, 130 v popisu, jeden H1, 54 slov v krátké odpovědi a všechna čtyři FAQ. Schémata zahrnují `Article`, `FAQPage` a `BreadcrumbList`. Ověřen výpis blogu, sitemap, interní odkazy a kotvy. Všech 13 externích adres vrátilo HTTP 200. Přímé kotvy v dokumentaci úryvků mají odpovídající cíle.
- Výpočet ve výřezu JSON odpovídá druhému stavu modelu. Po odebrání poslední modelové pětky dává 13 / 3 zaokrouhleně 4,3. Stav před vyřazením dává 18 / 4 = 4,5. Modelové a referenční výpočty netvoří strukturovaná data stránky.
- Chrome ověřil oba stavy přepínače myší a šipkami, navigaci přes hlavní obsah i tři větve rozcestníku a rozbalení vysvětlení podle služeb a ukázky JSON klávesou Enter. Oba stavy i modelové údaje jsou dostupné v HTML a při ovládání v přístupnostním stromu. Rozcestník a přepínač fungují bez obrázků a bez JavaScriptu.
- V čitelné velikosti zkontrolovány rozcestník, oba stavy výpočtu, modelová recenze s popiskem, technický výřez, ořez ilustrace v úvodu i ve výpisu. Obě odvozeniny titulní ilustrace mají 1 200 × 800 px, JPG 49 806 B a WebP 27 900 B.

| Rozměr okna | Prostor pod navigací | Rozcestník se zdrojem | Přepínač i výklad v delším stavu | Ukázka označení |
|---|---:|---:|---:|---:|
| 1 366 × 768 | 627 px | 318 px | 282 px | 272 px |
| 375 × 667 | 598 px | 302 px | 445 px | 294 px |
| 320 × 568 | 499 px | 391 px | 419 px | 365 px |
| 768 × 1 024 | 955 px | 270 px | 349 px | 243 px |
| 1 024 × 768 | 627 px | 319 px | 260 px | 311 px |
| 1 440 × 900 | 759 px | 321 px | 287 px | 274 px |

Na šesti velikostech přeteklo vodorovně 0 prvků a stránka neměla vodorovný posuv. Tabulka uvádí místní měření, každý vizuál samostatně. Postupy v nástrojích Googlu jsou doložené veřejnou nápovědou.

aiseo-blogger / OpenAI Codex
