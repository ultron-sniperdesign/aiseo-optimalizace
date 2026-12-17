# Parametry nabídek pro Zboží.cz · 18. 12. 2026

| Druh dokladu | Ověření a mez |
|---|---|
| Dokumentace | Seznam, dokumentace Skliku a Shoptet k 18. 12. 2026. Administrativní kroky vycházejí z nápovědy. |
| Veřejná data | Oficiální JSON katalogu parametrů, stažený 18. 12. 2026, 14 294 071 bajtů, SHA-256 706603c2b47cf3ead01a6515e363be53eb67b8f82c4efd2f6ee16c9ccdea8981. Soubor v Data Drive/data. |
| Rozhraní | Veřejný filtr šířky v kategorii pneumatik. Bez přihlášení do Centra prodejce a bez zásahu do cizího feedu. |
| Model a meze | Model pracuje jen s rozpoznanou šířkou a filtrem 205 mm, ostatní předpoklady zobrazení drží stejné. Žádné měření pořadí, inzerce ani vlivu na Seznam AI. |

## Volba tématu a kolize

HEAD a origin/main 77e644f. Řádky 290, 291 a 293 čekají na termín nebo zveřejnění. Předchozí auto-review zablokoval získání měsíčních soukromých řádků pro 301. Jeho stav a data zůstávají beze změny. Vybrán 303. Sken 207 článků a 11 ostatních souborů obsahu včetně sekcí a pilíře. Článek o Zboží.cz pro AI popisuje podmínky zapojení, strukturu feedu a párování, nemá návod k prioritám, exportu diagnostiky ani k ověření rozpoznaného parametru. Článek o tabulce parametrů a otevřené téma jednotek se týkají produktové stránky a srozumitelného zápisu. Nový článek řeší data pro konkrétní kategorii a dvoufázovou kontrolu na straně e-shopu a Seznamu.

## Hledanost

Marketing Miner 15 výrazů za 45 kreditů, 2 s měsíční hledaností (zboží.cz 800 a xml feed 120), 13 bez záznamu. Český Trends pro pět odborných variant bez použitelných rostoucích souvisejících dotazů. Suggest nevygeneroval použitelnou otázku. FAQ vycházejí z doložených praktických nejasností v nápovědě k kategoriím, povinnosti PARAM, Shoptetu a přesunu statistiky. Doplňkové komerční zdroje řeší hlavně nasazení feedu, párování a úpravy generátoru. Seznam je přímý zdroj pravidel pro diagnostiku.

## Ověřené podmínky

| Bod | Podmínky | Konzistence | Výjimky | Zdroj |
|---|---|---|---|---|
| Tři úrovně priority | Platí podle kategorie u rozpoznaných i chybějících parametrů, které uvádí Seznam. Kritické souvisejí se zvoleným filtrem, důležité se zařazením a porovnáním, doplňkové s informacemi v detailu. | Vždy použít správnou kategorii. | Důležitost sama nedokládá pořadí ani automatické spárování. | [Seznam, 1. 10.](https://blog.seznam.cz/2026/10/novinky-v-seznam-nakupech-prehlednejsi-statistiky-elektronicke-doruceni-a-chytrejsi-parametry/), [parametry](https://napoveda.sklik.cz/inzerce-nakupy/parovani-nabidek/parametry/) |
| Veřejný katalog | Pro každou položku parameters projít categories a filtrovat přesnou cestu categoryText. Pro letní osobní pneu 14 položek, z toho 4 kritické, 8 důležitých a 2 doplňkové. | Používat name, filterGroup, defaultUnit pro danou kategorii. | Výpis je snímek ke dni stažení, ne počet chybějících údajů konkrétní nabídky. | [Oficiální JSON](https://www.zbozi.cz/static/parametry_kategorii.json), [specifikace](https://napoveda.sklik.cz/reklamy/xml-feed/specifikace/) |
| Šířka | Kategorie Auto-moto, Pneumatiky, Osobní pneu, Letní osobní pneu. Název šířka pneu, formát integer, výchozí jednotka mm, povolené jednotky také cm a palec. | V modelu odpovídá 205 skutečné hodnotě a příslušnému filtru. Nejde o praktický test nabídky. | Šířka je jen jeden předpoklad pro vyhovění stejnému filtru. | [JSON](https://www.zbozi.cz/static/parametry_kategorii.json), [veřejný filtr](https://www.zbozi.cz/auto-moto/pneumatiky/osobni-pneu/letni-osobni-pneu/?sirka-pneu=205mm), [příklad Seznamu](https://napoveda.sklik.cz/inzerce-nakupy/parovani-nabidek/parametry/) |
| Zápis a diagnostika | PARAM lze opakovat, PARAM_NAME a VAL povinné uvnitř, UNIT nepovinná podle specifikace. ITEM_ID stabilní identifikátor. | Stejná varianta na webu, v exportu a u zpracované nabídky. CSV diagnostiky není totéž co katalog CSV. | Samotný PARAM je doporučený s kategoriální výjimkou u zbraní a střeliva. Článek se soustředí na běžný sortiment. | [Specifikace](https://napoveda.sklik.cz/reklamy/xml-feed/specifikace/), [diagnostika](https://napoveda.sklik.cz/reklamy/xml-feed/nejcastejsi-chyby-v-diagnostice-xml-feedu/) |
| Export | Shoptet popisuje samostatné volby pro popisné a filtrační parametry. Upgates popisuje tvorbu parametrů a aktivaci exportu pro Zboží.cz. | Kontrola v hotovém exportu, který je přiřazený provozovně. | Žádná obecná záruka automatického mapování názvu a hodnoty oběma platformami. | [Shoptet](https://podpora.shoptet.cz/seznam-nakupy-zbozicz/), [Upgates](https://www.upgates.cz/a/export-produktu-do-zbozi-cz) |
| Kde kontrolovat výkon | Oznámení uvádí přesun statistik inzerce při zrušení duplicity od 9. 10. 2026 do Skliku. | K práci s nabídkou slouží Centrum prodejce, k výkonu inzerce Sklik. | Z absence v konkrétním filtru neodvozovat změnu výkonu kampaně. | [Oznámení](https://blog.seznam.cz/2026/10/novinky-v-seznam-nakupech-prehlednejsi-statistiky-elektronicke-doruceni-a-chytrejsi-parametry/) |

Srovnání stejného názvu mezi kategoriemi ověřeno také na frekvenci procesoru. Kritická v kategorii Počítače | Notebooky a doplňková v kategorii Telefony, navigace | Mobilní telefony, v obou výchozí GHz. Navazující téma pro plán má řešit automatickou kontrolu rozdílů mezi dvěma vydáními veřejného katalogu podle categoryText a name, bez odvozování změn z jediného snímku. V korpusu a frontě nebyl takový postup nalezen.

## Vizuální výklad

- **Pruhový graf 4/8/2** v první kapitole ukazuje rozložení 14 položek. Nahrazuje slovní výčet počtů a příkladů. Šířka segmentu odpovídá počtu v katalogu z 18. 12. 2026 a legenda je v HTML i s datovaným zdrojem.
- **Model filtru 205 mm** v druhé kapitole ukazuje vztah mezi rozpoznanou hodnotou a výsledkem jedné podmínky. Přepínač využívá nativní volby v HTML. Krátký doprovodný výklad zachovává oba výsledky a kladný stav uvádí mez. Celý zápis XML je v samostatném rozbalovacím bloku.
- **Postup a kontrolní seznam pro jednu nabídku** v třetí kapitole dělí ověření na katalog, zapsané XML a jeho zpracování. Popis se opírá o nápovědu k Diagnostice, skladbě zdroje dat a zařazení do kategorie. [Registrace provozovny](https://napoveda.sklik.cz/inzerce-nakupy/registrace-provozovny/), [Kategorie](https://napoveda.sklik.cz/inzerce-nakupy/parovani-nabidek/kategorie/), [Ukázka PARAM se seznamem chybějících údajů](https://napoveda.sklik.cz/wp-content/uploads/2026/09/param.png)

Stažený CSV report obsahuje i úrovně důležitosti chybějících parametrů. Upgates dokumentuje vlastní pole pro parametry s jednotkou oddělenou dvojtečkou. Shoptet rozlišuje obnovení XML od jeho načtení Seznamem. [CSV v diagnostice Skliku](https://napoveda.sklik.cz/reklamy/xml-feed/nejcastejsi-chyby-v-diagnostice-xml-feedu/#chybi-parametry), [vlastní pole Upgates](https://www.upgates.cz/a/aktualizace-systemu-verze-35#vlastni-pole), [nastavení feedu Shoptet](https://podpora.shoptet.cz/seznam-nakupy-zbozicz/#nastaveni-xml-feedu)
