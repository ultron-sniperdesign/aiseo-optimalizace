# Kontroly článku · 19. 12. 2026

Kandidát pro publikaci má SHA-256 `20e7785613eff5f9b7b0e1b8a35467c18b7d185e910947125bb64c15228f8b2a`.

- `npm run build` dokončil kontrolu Astro s 0 chybami a 0 varováními a sestavil 306 stránek. Jazykový checker v75 hlásí 0 nálezů při 1 121 slovech. `kontrola-komponent.py` hlásí 0 nálezů u `DataBars` a `Stepper`. Text všech tří kroků a údaje 15, 20 a 30 jsou v sestaveném HTML.
- HTML obsahuje očekávaný kanonický odkaz, 41 znaků v SEO titulku, 117 v popisu, jeden H1, 53 slov v krátké odpovědi a všechna čtyři FAQ. Schémata zahrnují `Article`, `FAQPage` a `BreadcrumbList`. Ověřen výpis blogu, sitemap, interní odkazy a kotvy obsahu. Obě shodné odvozeniny titulní ilustrace mají 1 200 × 800 px, JPG 67 022 B a WebP 37 300 B.
- Z devíti externích adres včetně přímé kotvy nápovědy vrátilo osm HTTP 200. Přímý automatický požadavek na produktovou ukázku Heureky vrátil 403. Obsah této stránky samostatně potvrzuje aktuální výpis webového indexu. Odkazovaný vzor zásad soukromí vede na existující kotvu `uprava-zasad-ochrany-soukromi`.
- Chrome ověřil oba stavy přepínače myší a šipkami, navigaci přes kotvy, rozbalení tabulky, nápovědy k adrese a části o Heurece klávesou Enter. Délky pruhů odpovídají 15/30, 20/30 a 30/30. Čísla, texty a nativní stavy jsou ve stromu přístupnosti. Graf i přepínač fungují bez načtených bitmap a bez JavaScriptu.
- V čitelné velikosti zkontrolovány obě viditelné varianty přepínače, pruhy, popisky, pořadí při skládání do jednoho sloupce a ořez ilustrace v úvodu i ve výpisu. Po úpravě mají všechny pruhy jednotnou barvu a při 375 px jsou možnosti vložení pod sebou.

| Rozměr okna | Prostor pod navigací | Graf se zdrojem | Přepínač i výklad v delším stavu | Rozcestník se zdrojem |
|---|---:|---:|---:|---:|
| 1 366 × 768 | 627 px | 313 px | 281 px | 266 px |
| 375 × 667 | 598 px | 318 px | 428 px | 329 px |
| 320 × 568 | 499 px | 342 px | 436 px | 409 px |
| 768 × 1 024 | 955 px | 297 px | 347 px | 208 px |
| 1 024 × 768 | 627 px | 308 px | 259 px | 278 px |
| 1 440 × 900 | 759 px | 313 px | 285 px | 268 px |

Na šesti velikostech přeteklo vodorovně 0 prvků a stránka neměla vodorovný posuv. Tabulka uvádí místní měření, každý vizuál samostatně. Postup v Centru prodejce stojí na veřejné dokumentaci a potvrzených podmínkách Seznamu.

aiseo-blogger / OpenAI Codex
