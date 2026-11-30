# Research — pokles-ctr-clanku-search-console (run 8 série 2, 30. 11. 2026)

Řádek plánu `pokles ctr clanku search console` (zapsán 26. 11. 2026 při `propad-navstevnosti-eshopu-ai`). Dva řádky nad ním
mají ⏰ s nesplněnou podmínkou → první splnitelný volný řádek. Kategorie `tutorial` (sloupec D).

## Co je ověřeno a čím (Z16)

| Vrstva | Čím | Datum |
|---|---|---|
| **Dokumentace** | Nápověda Search Console *Performance report (Search results): Dimensions and data groupings* (support.google.com/webmasters/answer/17011259, `hl=en` i `hl=cs`): anonymizované dotazy se z přehledu vynechávají kvůli soukromí, v součtech grafu jsou, pokud není použit filtr dotazů; „Zkrácení dat“ — Search Console uchovává a zobrazuje jen nejdůležitější řádky, nejúplnější seznam dotazů dá hromadný export dat. *Troubleshooting data discrepancies* (answer/17010575): tabulka max. 1 000 řádků; při filtru stránky se mění agregace; součty „odpovídá“ a „neodpovídá“ nemusí dát celek kvůli anonymizovaným dotazům a zkrácení dat. *Advanced filtering and comparison* (answer/17011165): porovnání dvou období přes „Porovnat“, tabulka ukáže sloupec rozdílu; u porovnání období doporučuje týdenní nebo měsíční granularitu. *Overview and basic setup* (answer/7576553): graf agreguje podle služby; tabulka podle dotazů, zemí, zařízení a dat podle služby, podle stránek podle stránky. Search Console API *searchanalytics.query* (developers.google.com/webmaster-tools/v1/searchanalytics/query): `rowLimit` 1–25 000, stránkování `startRow`; při filtru nebo seskupení podle stránky agregace podle stránky. Google *AI features and your website* (ai-features, 2025-12-10): weby v AI funkcích se počítají do celkového provozu v Search Console, v přehledu výkonu v typu vyhledávání „Web“. Nápověda *Přehled výkonu v generativní AI (Vyhledávání)* (answer/16984139, `hl=cs`): zobrazení v Přehledech od AI a režimu AI; dimenze stránky, země, data, zařízení — **dotazy ne**; omezení na 1 000 řádků jako v přehledu výkonu. | 30. 11. 2026 |
| **Rozhraní** | — (Search Console jsem v prohlížeči neotevíral; limity tabulky a dimenze přehledu generativní AI v článku připisuji nápovědě s poznámkou o neověřeném rozhraní, postup stavím na exportech z API; postup „porovnání období v přehledu Výkon“ z článku po auditu 1 vypuštěn) | — |
| **Měření** | GSC MEGA DETAIL (`https://www.megadetail.cz/`, vlastní web, čísla smí ven), typ Web, URL obsahuje `/a/`, staženo přes API 30. 11. 2026. **Součty podle dnů:** 10/2025 237 996 zobrazení, 8 980 kliků, CTR 3,77 %; 10/2026 286 124 zobrazení, 6 722 kliků, CTR 2,35 %. **Řádky dotaz + stránka:** 10/2025 8 881 řádků, 82 391 zobrazení, 2 493 kliků (CTR 3,03 %); 10/2026 6 739 řádků, 68 388 zobrazení, 1 287 kliků (CTR 1,88 %) → viditelné dotazy pokrývají 34,6 % a 23,9 % zobrazení, 27,8 % a 19,1 % kliků. **Párování dvojic** (skript nad celými exporty, oba soubory zpracované celé): viz tabulka níž. Kontrola na jedné stránce (`kde-tankovat-100-oktanovy-benzin`, 10/2025): denní součet 19 068 zobrazení / 602 kliků, řádky s dotazy 12 033 / 249. Marketing Miner 30. 11. 2026 (cs): „ctr“ 890/měs (−21 %, vrchol 4/2026), „míra prokliku“ 120/měs (+73 %, vrchol 4/2026), „ctr search console“ a „search console ctr“ po 10/měs; „pokles ctr“, „anonymizované dotazy“, „search console porovnání“, „proklikovost“, „pokles návštěvnosti webu“, „proč klesá návštěvnost“ bez dat (to není nulová poptávka). | 30. 11. 2026 |
| **Nelze ověřit** | (1) příčina poklesu CTR u stejných dvojic — Přehled od AI ani jiné prvky stránky výsledků Search Console po dotazech neodděluje a přehled generativní AI dotazy nemá; (2) obsah anonymizovaných dotazů a jejich párování; (3) proč dotaz + stránka a součet podle zařízení (s filtrem stránky) dávají shodně 82 391, zatímco součet podle dnů 237 996 — dokumentace mluví o anonymizaci, zkrácení dat a agregaci, přesný podíl jednotlivých příčin neuvádí. | — |

## Výsledek párování (MEGA DETAIL, říjen 2025 × říjen 2026, jen řádky s dotazem)

| Skupina | Dvojic | Zobrazení 10/2025 | Kliky 10/2025 | CTR 10/2025 | Zobrazení 10/2026 | Kliky 10/2026 | CTR 10/2026 | Pozice (vážená) |
|---|---|---|---|---|---|---|---|---|
| Všechny řádky | 8 881 / 6 739 | 82 391 | 2 493 | 3,03 % | 68 388 | 1 287 | 1,88 % | 7,17 → 6,47 |
| Shodné dvojice | 1 314 | 58 282 | 1 746 | 3,00 % | 22 457 | 545 | 2,43 % | 6,63 → 6,40 |
| Shodné, posun pozice ≤ 1 | 410 | 13 015 | 1 029 | 7,91 % | 6 552 | 293 | 4,47 % | 4,22 → 4,21 |
| Shodné, posun pozice ≤ 0,5 | 260 | 8 654 | 808 | 9,34 % | 4 825 | 231 | 4,79 % | 3,40 → 3,68 |
| Jen 2025 (zmizelé) | 7 567 | 24 109 | 747 | 3,10 % | — | — | — | 8,47 |
| Jen 2026 (nové) | 5 425 | — | — | — | 45 931 | 742 | 1,62 % | 6,51 |
| Shoda jen podle dotazu | 1 536 | 60 897 | 1 801 | 2,96 % | 29 268 | 663 | 2,27 % | 6,83 → 6,77 |

Podíl dvojic zachycených jen v 10/2026 na zobrazeních vrácených řádků 2026: 45 931 / 68 388 = 67,2 %. Různých URL v exportech (filtr obsahuje `/a/`): 130 → 214 (jen `https://www.megadetail.cz/a/` 116 → 214; 14 URL `/ak/a/` a `/pl/a/` v roce 2025).

**Stálé váhy zobrazení (po auditu 1, skript `vahy.py`):** shodné dvojice souhrnně 3,00 → 2,43 % (−19 %), s váhami 2025 3,00 → 3,64 % (+21 %), s váhami 2026 3,46 → 2,43 % (−30 %) → závěr pro celou skupinu závisí na vahách. Posun pozice ≤ 1: souhrnně 7,91 → 4,47 % (−43 %), váhy 2025 7,91 → 5,19 % (−34 %), váhy 2026 7,34 → 4,47 % (−39 %) → pokles při každém vážení. Posun ≤ 1: 114 dvojic s nižším CTR, 37 s vyšším, 259 beze změny (většinou 0 kliků v obou letech).
Nejvíc zobrazení ztratil dotaz „benzín“ (`kde-tankovat-100-oktanovy-benzin` 8 449 → 55). Rozdíl mezi součtem a řádky
(„zbytek“): 10/2025 155 605 zobrazení / 6 487 kliků (CTR 4,17 %), 10/2026 217 736 / 5 435 (2,50 %).

**Rozdíl proti pokynu plánu:** pokyn (26. 11.) uváděl pro 10/2025 234 656 zobrazení a 8 922 kliků (součet po stránkách);
dnešní součet podle dnů dává 237 996 a 8 980. Pro 10/2026 sedí přesně (286 124 / 6 722). V článku používám dnešní čísla.

## Teze z plánu proti datům

| Teze | Zjištění | Co píšu |
|---|---|---|
| Srovnání stejných dvojic ukáže, jestli CTR klesá u stejných dotazů, nebo se mění skladba | **obojí:** u 410 shodných dvojic s posunem pozice do 1 klesl CTR ze 7,91 na 4,47 %; nové dvojice (67 % viditelných zobrazení 2026) mají CTR 1,62 % | výsledek s tabulkou, bez příčiny |
| Data platí pro celé články | **ne:** řádky s dotazem pokrývají jen 34,6 % → 23,9 % zobrazení | samostatná sekce, každé číslo o dvojicích označit jako „viditelné dotazy“ |
| NESLIBOVAT oddělení Přehledu od AI | potvrzeno dokumentací (AI funkce v typu „Web“; přehled generativní AI bez dotazů) | sekce „co jde a co ne“ |

## Podmínky

| Tvrzení | Podmínky | Konzistence | Výjimky | Primární zdroj |
|---|---|---|---|---|
| Tabulka dotazů není úplná | anonymizované dotazy vynechané kvůli soukromí; zkrácení dat; tabulka max. 1 000 řádků | v grafu jsou anonymizované dotazy započítané, pokud není filtr dotazů | hromadný export dá nejúplnější seznam | answer/17011259, answer/17010575 |
| Porovnání dvou období v rozhraní | „Porovnat“ ve filtru; tabulka se sloupcem rozdílu | pro období doporučena týdenní / měsíční granularita | tabulka max. 1 000 řádků | answer/17011165, answer/17010575 |
| API vrátí víc řádků | `rowLimit` 1–25 000 (výchozí 1 000) na požadavek, stránkování přes `startRow` | při filtru nebo seskupení podle stránky `aggregationType: auto`, agregace podle služby nepovolená; data v PT, krajní dny zahrnuté | úplný seznam ani po stránkování nezaručí (interní limity); `has_more: false` neprokazuje úplnost | searchanalytics.query; answer/17011259 |
| Párování dvojic | skupiny jsou definované **přítomností v exportu**, ne vznikem či zánikem dotazu; souhrnné CTR i vážená pozice mají v každém roce jiné váhy | výkon přiřazený kanonické URL — změna kanonické URL rozpadne dvojici bez nového článku | limit posunu průměrné pozice nenahrazuje kontrolu zařízení, zemí ani rozložení pozic; příčinu neurčí | analyza.py, vahy.py; answer/17011259 |
| Porovnání období v rozhraní (jen dokumentace) | jedno porovnání současně; u vzácné hodnoty může chybět údaj; `~` a `–` se v exportu mění na nulu | — | v článku nepoužito (rozhraní neověřeno) | answer/17011165, answer/7576553 |
| Hromadný export | podle nápovědy nejúplnější seznam dotazů | — | nastavení, dostupnost historických měsíců a anonymizované údaje v exportu podklady nepopisují → v článku jen zmínka | answer/17011259 |
| AI funkce v Search Console | počítají se do celkového provozu, v přehledu výkonu v typu „Web“ | — | samostatný přehled generativní AI: zobrazení **odkazů na vlastní web** v Přehledech od AI a režimu AI podle stránek, zemí, dat, zařízení, bez dotazů a bez Search Labs; nemusí se zobrazit při nedostatku zobrazení (např. vyloučený web); dostupnost pro MEGA DETAIL neověřena | ai-features; answer/16984139 |

## Interní odkazy (B2 — přečteno)

- `propad-navstevnosti-eshopu-ai` — souhrn po stránkách, ze kterého řádek plánu vzešel → odkaz v úvodu (navazuje, neopakuje).
- `jak-google-vybira-zdroje-ai-odpovedi` (run 7, prošel dvěma audity) → odkaz v sekci o Přehledu od AI.
- **Bez odkazu:** `zero-click-ai`, `mereni-ai-mode-limity`, `gsc-ai-segmenty-mereni` (otevřené vady ve frontě).

## CTA

Tutorial → Pack (sloupec D, run-book). `src/content/pages/pack.ts` (30. 11. 2026): AI SEO Wireframe Pack, 1 490 Kč včetně
DPH, sedm typů stránek včetně blogového článku — anotovaný wireframe, šablony textů, ukázky strukturovaných dat; záruku
citace nedává. Free PDF (homepage) k článkům nesedí.
