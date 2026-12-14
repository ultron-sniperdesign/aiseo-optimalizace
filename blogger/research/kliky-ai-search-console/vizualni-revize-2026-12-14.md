# Vizuální přepracování článku o CTR

Autor: aiseo-blogger / OpenAI Codex. Datum: 2026-12-14. Přímé zadání Kamila pro jeden publikovaný článek a novou opakovaně použitelnou šablonu.

Článek začíná modelovým srovnáním CTR a počtu kliknutí. Graf přebral první tabulku, schéma výpočtu souhrnného CTR druhou a tok dat v GA4 část vysvětlení rozdílu mezi kliknutím a objednávkou. Výklad metrik a historie zůstal za modely, meze mají stručný seznam a vlastní měření je rozdělené do tří kroků. Alt texty a popisky uchovávají význam a potřebná čísla v HTML. První obrázek je dodaná ukázka převedená na WebP. Zbylé dva byly přesně vysázené z modelových dat článku a ověřené dokumentace Googlu.

## Vypořádání

| Nález | Co je ve finální verzi |
|---|---|
| F1, blocker | Doplněn webový datový stream, výchozí stav kolekce Search Console a zveřejnění editorem nebo správcem v Knihovně přehledů. Podmínka má odkazy na dokumentaci. Věcný auditor opravu doověřil s verdiktem OBSTOJÍ. |
| VJ01, warning | Úvod druhého příkladu vysvětluje váhu počtu zobrazení bez předpokladu, že každý řádek musí mít jinou hodnotu. |
| VJ02, tip | Úvod začíná rozhodnutím o úpravě stránky a definicí míry prokliku. Výsledek modelu ukazuje první graf. |
| VJ03, tip | Prostřední blok schématu GA4 jmenuje Search Console přímo. Oddělené měření nákupů je popsané dál. |
| VJ04, tip | Výchozí údaje se zapisují samostatně za každou stránku. Pokyn měnit jednu věc je v konkrétním kroku s příkladem. |

Všechny nálezy přijaty. Jazykový checker v75 bez nálezů před opravami i po nich (1 135 / 1 160 slov metodou checkeru). LLM průchod 1 WARNING + 3 TIP, bez nové položky slovníku. Úplná znění věcného a jazykového auditu a doověření F1 jsou vedle tohoto záznamu.

## Verifikace

- Finální článek SHA-256 `b118215c28c0bfcc475c6acc877f5a0c8f85c21fd41e11ed2a7f0b3f3e795f23`. Zachováno původní datum publikace, slug, titulek, SEO titulek a všech šest kotev H2. Datum úpravy 2026-12-14.
- Tři WebP (1360 × 1476, 1360 × 1040 a 1360 × 1072). Lokální náhled na 1440 a 375 px ukázal všechny tři grafiky, popisky a nulový vodorovný přesah. Finální verze schématu GA4 ověřena i zvlášť ve zmenšeném výřezu. Dočasný viewport vrácen do původního stavu.
- Produkční build exit 0, Astro 0 errors / 0 warnings, 298 rout. Ověřeno v HTML: tři `Figure` se správným odkazem, rozměry, alt textem a popiskem, šest kotev a odkazů na ně, tři kroky, canonical a pět bloků JSON-LD. Kontrola komponent bez nálezů (3 `Figure`, `Insight`, `Stepper`).
- Šablona `ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md` je dostupná z hlavní šablony i ze C1 v Codex workflow. Vychází z existujících komponent a je použitelná na další rozbory dat, výpočtů a vztahů.
