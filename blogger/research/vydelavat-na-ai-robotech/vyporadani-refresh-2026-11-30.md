# Vypořádání auditů — refresh vydelavat-na-ai-robotech (30. 11. 2026)

## Audit 1 (Codex, osa fakta) — OPRAVIT PŘED PUBLIKACÍ

7 blockerů, 7 varování. Všechny nálezy ověřeny proti `zdroje/` a přijaty, převážně doslovným zněním auditora. Každé místo
níže ověřeno grepem v `clanek.mdx` po opravě.

| # | Závažnost | Nález | Verdikt | Co se změnilo (kde) |
|---|---|---|---|---|
| 1 | BLOCKER | Dashboard Cloudflare (Monetize → Pay Per Use) bez dokladu UI | přijato doslovně | pravá buňka Pay Per Use: „Podle Cloudflare probíhá spolupráce přímo s každým kupcem a se zapojenými vydavateli; oznámení kupce nejmenuje. Dostupnost pro všechny vydavatele z něj nelze určit.“; věta o dashboardu pryč |
| 2 | BLOCKER | Panel v Search Console bez ověření UI | přijato doslovně | pravá buňka pilotu zněním auditora (oslovení, pilot v rané fázi, přijetí podmínek); bod „Kde se to ukazuje“ nahrazen bodem „Co nelze nezávisle ověřit: rozhraní pilotu jsem neviděl…“ |
| 3 | BLOCKER | Monetization Gateway: chybí další podmínky způsobilosti, krátké výskyty bez uzavřenosti bety | přijato | odstavec za tabulkou modelů zněním auditora (podmínky účtu a zóny, „samotné sídlo v USA přístup nezaručuje“); krátké výskyty v `answer`, FAQ 1, tabulce modelů, tabulce „Kde to naráží“, odstavci „Co s tím dnes dělat“ a ve shrnutí: „uzavřená beta pouze pro způsobilé kupující a prodávající z USA; platí také podmínky účtu a zóny“ (v `answer` kvůli limitu „v uzavřené betě jen pro způsobilé účastníky z USA“) |
| 4 | BLOCKER | Pay Per Crawl: „přes Stripe“ bez podmínek výplaty | přijato | FAQ 3: samostatný účet Cloudflare Stripe Connect, existující Stripe nejde, vypořádací lhůty a minimální limit; tabulky: „měsíčně přes samostatný účet (Cloudflare) Stripe Connect, s podmínkami a limity výplat“ (bez konkrétní výše limitu) |
| 5 | BLOCKER | Pay Per Crawl: cena neplatí pro libovolného robota a každé stažení | přijato doslovně | levá buňka zněním auditora (akce Charge, úspěšné placené stažení, Merchant of Record); za tabulku doplněny bezplatné cesty, neúčtování chybových odpovědí a přednost blokace přes WAF / Bot Management |
| 6 | BLOCKER | Pay Per Use: přístup jen s povolením vydavatele, úplné hlášení je smluvní povinnost | přijato doslovně | odstavec „Pay Per Use funguje jinak…“ zněním auditora („…jen tehdy, pokud to vydavatel svým nastavením dovolí… úplné hlášení vyžadují podmínky programu… včetně případných omezení tréninku“) |
| 7 | BLOCKER | Pilot Googlu: oslovení ≠ nárok, chybí přijetí podmínek a hranice fáze generování v tabulce | přijato doslovně | levá buňka pilotu a bod „Kdo se účastní“ zněním auditora; FAQ 1 „…webům, které osloví a které přijmou podmínky programu“; shrnutí „vybraným zapojeným webům“ |
| 8 | WARNING | „Kontroluje jen“ | přijato doslovně | „Cloudflare podle oznámení kontroluje, zda každé nahlášené užití odpovídá zapojenému vydavateli… způsob nezávislého ověřování jeho úplnosti oznámení nepopisuje.“ |
| 9 | WARNING | „Pod 0,1 %“ zobecněno na celou skupinu | přijato doslovně | FAQ 4 zněním auditora („U několika menších a středních blogů a webů… tempem přes milion dolarů ročně… nejsou reprezentativním odhadem“); tabulka „Kolik to nese“; bod „Kolik to nese“; krátké výskyty (`answer`, chyba 01) „podle zpráv byly u některých menších webů částky malé“ |
| 10 | WARNING | Shrnutí: „příjem je výjimka“, „není běžně dostupný“ | přijato doslovně | H2 „Co si z toho odnést — co je doložené a co zatím nevíme“; dva odstavce zněním auditora („…v dostupných podkladech nemám“ místo „v dodaných“) |
| 11 | WARNING | „Stablecoin USDC jen u Monetization Gateway“ | přijato doslovně | FAQ 3 a tabulka „Měna“: USDC doloženo u Gateway, Pay Per Crawl Stripe Connect, u Pay Per Use „měnu oznámení neupřesňuje“ |
| 12 | WARNING | „Vyjednávat s Googlem přes Cloudflare nejde“ | přijato doslovně | „Pilot Googlu je samostatný program. Z citovaných zdrojů nevyplývá, že by cenu v tomto pilotu určoval ceník vydavatele na Cloudflare; oznámení Pay Per Use současně neuvádí, zda je Google jeho kupcem.“ |
| 13 | WARNING | Stepper: „zdroj se vydá“ před vypořádáním | přijato doslovně | poslední krok „Ověření, odpověď serveru a vypořádání“ zněním auditora |
| 14 | WARNING | „Jen zmizel z odpovědí“ | přijato doslovně | text chyby 04 zněním auditora |

**Navíc z mezí ověření auditora:** věta o odhadu „desítky až stovky tisíc dolarů“ omezena na „V oznámeních ani v dokumentaci
Cloudflare jsem podklad pro tento obecný odhad nenašel“ (tisková zpráva není v podkladech); v research oddělena data dokumentů
Pay Per Crawl; část o blokaci tréninku odkazuje na podklady auditu 23. 11. 2026.

**Z17 grep po opravách** (Python): „Monetize →“, „dashboardu“, „panel s měsíční“, „přibude panel“, „jen pro firmy z USA“,
„jen webům, které sám osloví“, „kontroluje jen“, „u menších a středních webů méně“, „Stablecoin USDC jen“, „zmizel z odpovědí“,
„platby jsou zatím výjimka“, „robot platí za každé stažení“ — 0 výskytů. `jazyk-check` 0, `kontrola-komponent` 0, `answer` 58 slov.

## Audit 2 (Codex, osa jazyk a struktura) — OPRAVIT PŘED PUBLIKACÍ

2 blockery, 7 varování, 2 tipy. Kontrola vypořádání kola 1: 12 nálezů vyřešeno, 2 částečně (č. 4 a 10 → blockery 1 a 2
tohoto kola). Všechny nálezy přijaty; kde se znění liší od auditora, je důvod uvedený v řádku. Každé místo ověřeno grepem
v článku po opravě.

| # | Závažnost | Nález | Verdikt | Co se změnilo (kde) |
|---|---|---|---|---|
| 1 | BLOCKER | Výplata Pay Per Crawl: chybí administrátor/superadministrátor a řádný stav účasti (kolo 1, č. 4) | přijato doslovně | FAQ „V čem se platí?“, pasáž o Pay Per Crawl: „…samostatný účet Cloudflare Stripe Connect. Existující účet Stripe použít nelze; propojení zřizuje administrátor nebo superadministrátor. Výplata vyžaduje řádný stav účasti vydavatele a podléhá vypořádacím lhůtám a minimálnímu limitu.“ Tabulky ponechány s krátkým upozorněním (podle auditora stačí). |
| 2 | BLOCKER | „Placení zatím běžně dostupné není…“ (kolo 1, č. 10) | přijato doslovně | úvod části o blokaci tréninku: „Vedle podmínek placení zkontrolujte i nastavení přístupu AI robotů k webu. U blokace tréninku je potřeba rozlišit červencové oznámení Cloudflare od dokumentace aktualizované 2. 11. 2026.“ Grep „nedostupn / není dostupn / běžně dostupn / snadno dostupn“ v článku: 0. |
| 3 | WARNING | `answer` nezačíná definicí, úvod odkládá výsledek | přijato, znění upraveno | `answer` zněním auditora se třemi úpravami: „U Cloudflare“ (odpověď musí stát samostatně a čtenář jinak neví, čí jsou modely), „nebo za jeho užití“ místo „či jeho užití“, slovosled „Doložený výnos běžného českého webu nemáme.“ — 60 slov. **Úvod:** navržené znění by opakovalo `answer`, který šablona vykresluje nad tělem; `ARTICLE_TEMPLATE.md` (H2 lead) žádá, aby první odstavec `answer` prohluboval, ne přepisoval. Cíl nálezu přijat (bez historie a ohlášení tématu, věcný obsah od první věty), znění: co který model účtuje (Pay Per Crawl: robotům s akcí Charge úspěšně stažené stránky; Pay Per Use: cenu za užití nabízí kupec, vydavatel přijme, nebo odmítne; Monetization Gateway: auditorova formulace „uzavřená beta pro způsobilé kupující a prodávající z USA s dalšími podmínkami účtu a zóny“, USDC přes x402; pilot Googlu: samostatný program, „podle nápovědy, kterou popsal Digiday, platí zapojeným webům za významný příspěvek obsahu při generování odpovědi“) a druhý odstavec se zdroji a stavem k 30. 11. 2026. |
| 4 | WARNING | Neurčité měření, poslední FAQ nestojí samostatně | přijato doslovně | poslední FAQ, bod 1 `Checklist` a odstavec s odkazem na `/blog/ai-roboti-zatez-webu/` zněním auditora |
| 5 | WARNING | Šest H2 bez tématu a závěru | přijato doslovně | všech šest H2 zněním auditora; 9 H2 v článku, všechny se `hl` i `strong` |
| 6 | WARNING | Řádek pilotu Googlu přetížený atribucí | přijato doslovně | úvod tabulky (Digiday podle kopie nápovědy, SER 14. 9. 2026), obě buňky pilotu, buňka „Kolik to nese“ („Podle The Information prostřednictvím Search Engine Roundtable…“) |
| 7 | WARNING | Podmínky Gateway v souvislém odstavci | přijato doslovně | úvodní věty + seznam o třech bodech (podmínky služby a platební údaje, účet, doména/zóna) |
| 8 | WARNING | Merchant of Record a WAF bez vysvětlené role | přijato doslovně | „Cloudflare zajišťuje prodej a platby v roli Merchant of Record…“; „Blokace robota bezpečnostními nástroji Cloudflare (WAF nebo Bot Management) má před zpoplatněním přednost.“ |
| 9 | WARNING | ISO datum v popisku, chybějící čárka | přijato doslovně | `label="Opraveno 2. 8. 2026"`; „Google platí, ale sám vybírá, komu a kolik.“ |
| 10 | TIP | `seoTitle` | přijato doslovně | `seoTitle: "Vydělávat na AI robotech? Co může český web v roce 2026"` (55 znaků); šablona pole čte (`src/pages/blog/[slug].astro`, `entry.data.seoTitle ?? entry.data.title`), používá ho 89 článků |
| 11 | TIP | Věta o zadání v rozhodovací části | přijato doslovně | „Sledování placeného přístupu k obsahu má větší smysl u těžko nahraditelných dat a odborných textů. Následující tabulka pomůže rozhodnout, zda tomuto vývoji věnovat čas.“ |

**Z17 grep po opravách** (Python): „Placení zatím běžně dostupné není“, „Zjistit si, kolik vás roboti“, staré H2 (Čtyři modely,
Kde to naráží, Rozhodovací rámec, dnes dělat, Časté chyby, odnést), „nápovědy citované Digiday“, „citovaného SER“,
„2026-08-02“, „vybírá komu“, „Cloudflare je Merchant“, „přes WAF nebo“, „Zadání znělo“, „existující účet Stripe použít
nejde“, „Myšlenka je lákavá“, „Tenhle článek je o tom“, „slévají do jedné“, „nejsou snadno dostupné“ — 0 výskytů.
`jazyk-check` 0, `kontrola-komponent` 0, `answer` 60 slov.

## C5b (Codex, vlákno auditora 1)

Všech 14 oprav kola 1 **OBSTOJÍ**; nové a přepsané části (`answer`, úvod těla a úvod tabulky, věta o dokumentaci
aktualizované 2. 11. 2026, poslední FAQ a bod 1 Checklistu, CTA proti `audit.ts`) obstojí, nový [BLOCKER] žádný. Plné znění
`c5b-refresh-2026-11-30.md`. Výhrada auditora: historická část o červencovém oznámení blokace tréninku nebyla v tomto kole
znovu nezávisle ověřena (beze změny od auditu 23. 11. 2026).
