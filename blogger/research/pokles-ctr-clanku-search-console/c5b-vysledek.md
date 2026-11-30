# C5b — doověření oprav, 30. 11. 2026

**VERDIKT: PUBLIKOVAT z hlediska ověřovaných faktů a aktuálnosti.** Všech deset oprav **OBSTOJÍ**; v opraveném článku jsem nezjistil nový [BLOCKER].

Posouzen je `clanek-po-c5.mdx`, včetně částí přepsaných po druhém kole, proti původnímu auditu, rozdílu verzí, vypořádání, doplněnému research a dodaným zdrojům. Spustil jsem `python3 -I zdroje/analyza.py zdroje` a `python3 -I zdroje/vahy.py zdroje`; nové vážené výsledky jsem navíc nezávisle přepočítal přímo z obou JSON exportů. Web ani UI jsem neotevíral, stylistiku neposuzoval a vstupní soubory neměnil.

| Původní nález | Oprava | Důvod se zdrojem |
|---|---|---|
| **1 — Popis obrazovky** | **OBSTOJÍ** | Limit tabulky je nyní výslovně uveden jako obsah nápovědy s přiznáním neověřeného rozhraní, postup se sloupcem rozdílu zmizel a popis AI dimenzí je omezen na dokumentaci a skutečně použité exporty (`clanek-po-c5.mdx`, ř. 27, 31, 71, 84, 149–151 a 171). Text tak nepředkládá ověření současné obrazovky ani plošný důkaz neexistence funkce; rozlišení vrstev odpovídá `research-po-c5.md`, ř. 11, a dokumentovaným údajům v `zdroje/gsc-troubleshooting-discrepancies-en.txt`, ř. 31, a `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt`, ř. 37–43. |
| **2 — Podmínka bez filtru dotazů** | **OBSTOJÍ** | Podmínka je výslovně v hlavním výkladu i FAQ a článek odlišuje použitý filtr URL od filtru dotazů (`clanek-po-c5.mdx`, ř. 25 a 57). To odpovídá `zdroje/gsc-dimensions-and-data-groupings-en.txt`, ř. 28–29; metadata obou `zdroje/qp-*.json`, každý ř. 1, potvrzují filtr stránky obsahující `/a/` bez filtru dotazů. |
| **3 — Úplnost API** | **OBSTOJÍ** | FAQ i Insight uvádějí limit 25 000 na požadavek, stránkování přes `startRow` a výslovně nezaručenou úplnost; krok 2 zachovává stejnou službu, typ Web, filtr URL a absenci filtru dotazů (`clanek-po-c5.mdx`, ř. 27, 71 a 84). Souhlasí to s `zdroje/api-searchanalytics-query.txt`, ř. 80 a 266–271; neuvedení `aggregationType: auto` v článku zde opravu nevyvrací, protože jde o výchozí hodnotu a krok nenavádí k nepřípustné agregaci podle služby (tamtéž, ř. 243–257; podmínka je také v `research-po-c5.md`, ř. 50). |
| **4 — Váhy a příčina** | **OBSTOJÍ** | `answer`, úvod, FAQ 3, výpočet, výsledky, Mistake 01 i shrnutí již neslibují rozklad příčin; rozlišují původní souhrn, obě sady stálých vah a opačný směr výsledku u všech shodných dvojic s vahami 2025 (`clanek-po-c5.mdx`, ř. 5, 29, 41, 92, 97–145, 158–159 a 179–183). Metoda i čísla odpovídají `zdroje/vahy.py`, ř. 7–26, a přepočtu celých JSON exportů; tvrzení o poklesu ve všech třech porovnáních se vztahuje na skupinu 410 dvojic, nikoli na všech 1 314 ani na každou jednotlivou dvojici. |
| **5 — Přehled generativní AI** | **OBSTOJÍ** | FAQ 4 i AI sekce uvádějí zobrazení odkazů na vlastní web, vyloučení Search Labs a možnou nedostupnost při nedostatku zobrazení včetně vyloučeného webu; u MEGA DETAIL se dostupnost výslovně neprohlašuje za ověřenou (`clanek-po-c5.mdx`, ř. 31 a 149–150). Podmínky a dimenze odpovídají `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt`, ř. 25–43, a zahrnutí AI funkcí do typu Web má oporu v `zdroje/google-ai-features.txt`, ř. 407–412. |
| **6 — URL 130 → 214 a „nové“ dvojice** | **OBSTOJÍ** | Počet URL je opraven na 130 → 214 pro celé exporty; skupiny jsou vymezeny přítomností v exportech a text výslovně odmítá závěr o nově publikovaných článcích či nulových zobrazeních nezachycené dvojice (`clanek-po-c5.mdx`, ř. 88 a 135–145). Počty URL, dvojic 7 567 / 5 425, jejich zobrazení 24 109 / 45 931, CTR 3,10 % / 1,62 % i podíl 67 % odpovídají oběma `zdroje/qp-*.json`, každý ř. 1, a výpočtům v `zdroje/analyza.py`, ř. 11–17, a `zdroje/vahy.py`, ř. 34–35. |
| **7 — Zbytek do součtu** | **OBSTOJÍ** | Text vysvětluje jmenovatel podílů i odečtení kliků a zobrazení a výslovně označuje zbytek za neověřenou populaci s nevysvětleným rozdílem oproti součtům podle zařízení (`clanek-po-c5.mdx`, ř. 59 a 63–68). Hodnoty i kontrolní nesrovnalost odpovídají `zdroje/gsc-megadetail-soucty.txt`, ř. 3–8, a součtům řádků v `zdroje/analyza-vystup.txt`, ř. 2–3; anonymizaci již text nevydává za úplné vysvětlení rozdílu. |
| **8 — „Stejná pozice“** | **OBSTOJÍ** | Úvod, výsledkový H2, vymezení 410 dvojic, interpretace, AI sekce i shrnutí používají podobnou **průměrnou** pozici; u výsledku je výslovně uvedeno, že vážený průměr nezaručuje stejné rozložení pozic (`clanek-po-c5.mdx`, ř. 41, 109, 124, 133, 151 a 182). To odpovídá filtru absolutního rozdílu průměrných pozic ≤ 1 a vážení zobrazeními v `zdroje/analyza.py`, ř. 7–10 a 18–22, i definici metriky v `zdroje/gsc-performance-overview-en.txt`, ř. 38–40. |
| **9 — Rozdíl součtů 1,42 % / 0,65 %** | **OBSTOJÍ** | Odstavec nyní rozlišuje procentní změnu zobrazení a kliků, přiznává neznámý důvod rozdílu a omezuje závěr na zachovaný směr meziroční změny (`clanek-po-c5.mdx`, ř. 53). Výpočet proti historickým 234 656 zobrazením a 8 922 klikům dává +1,42336 % a +0,65008 % (`research-po-c5.md`, ř. 33–34; nynější součty v `zdroje/gsc-megadetail-soucty.txt`, ř. 3–6). |
| **10 — Sezónnost** | **OBSTOJÍ** | Krok 1, FAQ 5 a Mistake 03 nyní mluví o omezení sezónních rozdílů, nikoli jejich odstranění, a nezaručují stejné složení dnů ani stejnou poptávku (`clanek-po-c5.mdx`, ř. 33, 80 a 166–167). Doporučení zobrazovat časovou řadu po týdnech či měsících odpovídá `zdroje/gsc-advanced-filtering-comparison-en.txt`, ř. 115; není již vydáváno za důkaz odstranění příčinných vlivů. |

## Ověření nových výpočtů a tabulek

Postup v H3 (`clanek-po-c5.mdx`, ř. 99–107) odpovídá `zdroje/vahy.py`, ř. 8–18: souhrnné CTR je součet kliků dělený součtem zobrazení; stálé váhy násobí CTR každé dvojice zobrazeními jednoho zvoleného roku a dělí stejným součtem těchto zobrazení v obou obdobích. Pracovat lze buď s podíly a výsledek převést na procenta, nebo přímo s procentními hodnotami CTR; při zachování stejné jednotky v obou letech dostaneme uvedené výsledky.

| Skupina a výpočet | Ověřené CTR 2025 → 2026 | Relativní změna z nezaokrouhlených hodnot | Místo v článku | Výsledek |
|---|---|---|---|---|
| 1 314 shodných dvojic, souhrn | 3,00 % → 2,43 % | −18,99 % | `clanek-po-c5.mdx`, ř. 118 | OBSTOJÍ |
| 1 314 shodných dvojic, váhy 2025 | 3,00 % → 3,64 % | +21,36 % | `clanek-po-c5.mdx`, ř. 119 | OBSTOJÍ |
| 1 314 shodných dvojic, váhy 2026 | 3,46 % → 2,43 % | −29,84 % | `clanek-po-c5.mdx`, ř. 120 | OBSTOJÍ |
| 410 dvojic s posunem průměrné pozice ≤ 1, souhrn | 7,91 % → 4,47 % | −43,44 % | `clanek-po-c5.mdx`, ř. 129 | OBSTOJÍ |
| 410 dvojic s posunem průměrné pozice ≤ 1, váhy 2025 | 7,91 % → 5,19 % | −34,38 % | `clanek-po-c5.mdx`, ř. 130 | OBSTOJÍ |
| 410 dvojic s posunem průměrné pozice ≤ 1, váhy 2026 | 7,34 % → 4,47 % | −39,09 % | `clanek-po-c5.mdx`, ř. 131 | OBSTOJÍ |

Zdroj všech šesti výpočtů: celé `zdroje/qp-2025-10.json` a `zdroje/qp-2026-10.json`, každý ř. 1; implementace `zdroje/vahy.py`, ř. 7–26. Zobrazení v nových tabulkách **58 282 → 22 457** a **13 015 → 6 552** také sedí (`clanek-po-c5.mdx`, ř. 117 a 128; `zdroje/analyza-vystup.txt`, ř. 4–5 a 12–13).

Formulace **„zhruba o 34 až 43 %“ OBSTOJÍ** jako rozsah tří konkrétních porovnání uvedených v tabulce a odstavci (`clanek-po-c5.mdx`, ř. 124–133): poklesy jsou 34,38 %, 39,09 % a 43,44 %. Shrnutí správně rozlišuje původní souhrn 7,91 % → 4,47 % a poklesy **se stálými vahami asi o 34 až 39 %** (ř. 182); nejde o pokles o procentní body, interval nejistoty ani tvrzení o všech možných sadách vah.

Rozdělení výsledků na tři tabulky nezměnilo definice skupin: 410 dvojic je podmnožinou 1 314 a sloupce „jen říjen 2025“ a „jen říjen 2026“ představují různé skupiny (`clanek-po-c5.mdx`, ř. 111 a 137). Omezení na vrácené řádky a neznámou příčinu zůstává i v novém `answer`, FAQ a shrnutí; přepis po kole 2 původní vadu nevrátil.

## Nové [BLOCKER]

**Žádné.** V rozsahu tohoto doověření není nutné navrhovat další nové znění. Doplněná tabulka podmínek (`research-po-c5.md`, ř. 48–54) zachycuje podmínky rozhodné pro posouzená tvrzení; přetrvávající nejistoty o součtech a dostupnosti UI článek přiznává a nevydává je za prokázanou nulu či neexistenci.
