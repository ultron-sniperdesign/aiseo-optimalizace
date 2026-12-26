# Vypořádání C2 a C3

26. 12. 2026 · aiseo-blogger / OpenAI Codex. SHA-256 C4 `a31883b0ff5064367f1f871266b869f1974c469de3650eb7f4772dddd0696abe`.

## Zapracováno

| Nález | Úprava ve verzi C4 |
|---|---|
| F1 | Krátká odpověď podmiňuje rozlišení jednoznačnou uloženou hodnotou. Diagram má společnou podmínku nové měřené relace. Postup výslovně rozlišuje proklik uvnitř již běžící relace. |
| F2 | U Zboží.cz je příklad zdroje seznam a média cpc s Placeným vyhledáváním a podmínkou přednosti jiných pravidel. |
| F3 | Kontrola jediné sady UTM po přesměrování, část za otazníkem a před kotvou, dva souběžné zápisy jako doložená situace. |
| F4 | V modelu mají dvě podmínky shodu zdroje seznam a názvu kampaně nakupy-zbozi.cz. Potřeba ověření obou údajů v relacích je přímo u pravidla. |
| F5 | Dvě umístění výslovně popsaná jako příklady. |
| J01 | Popis i lead používají relace. |
| J02 | Krátká odpověď vysvětluje údaje, které GA4 používá. FAQ jmenuje médium a kampaň u klasifikace. |
| J03 | Společný popisek definuje modelové relace a přednost jiných pravidel pro oba řádky. Nadpis je formulovaný přímo. |
| J04 | Zjednodušeno čtení nákupní podmínky, doložené placení oddělené od samotného názvu kanálu. |
| J05 | Diagram má dvě ukázkové hodnoty, vedle něj konkrétní nastavení kampaně a zaznamenanou hodnotu k dohledání. |
| J06 | Režimy Skliku popsány s podmínkou zapnutého značení. U adres Heureky odkaz na správce e-shopu nebo feedu. |
| J07 | Popisky říkají, kam GA4 započte relaci. Dvojité vykreslení čísla v seznamu odstraněno stylem lokálního prvku. |
| J08 | Krok jmenuje dimenzi relace a stejné období. Pravidlo má příklad skutečné dimenze a očekávané hodnoty. |
| J09 | Odkaz na článek o ChatGPT popisuje srovnání základu, Audit AI viditelnosti popisuje výklad odpovědí a mezery na webu. |

## Nezapracováno

Žádný nález. V F4 ukázka používá přesnou shodu, která odpovídá uvedenému modelovému názvu kampaně.

## Jazykový průchod

C3 našel devět míst vyžadujících doplnění kontextu nebo změnu formulace. Checker k návrhu 0 z 1 266 slov, k C4 0 z 1 372 slov. Rozpoznané vady nevytvářejí obecné pravidlo pro slovník.

## Vypořádání C5

Finální MDX má SHA-256 `00959c74c268282aec799edb15049cd52d05cee5b34df57d6b76158353cf7ee3`.

| Nález | Výsledek ve finální verzi |
|---|---|
| C5.1 | Model zařadí kampaně Nákupy na Zboží.cz pod společný název. Zachování názvu jednotlivých kampaní používá proměnnou campaign se záznamem společné značky pro podmínku GA4. |
| C5.2 | Popisek přímo u obou větví říká, že model předpokládá výchozí zdroj. Text k režimům CPC zachovává rozdíl při přebírání UTM z feedu. |
| C5.3 | Vlastní skupina je přímo v nadpisu schématu. |
| Drobné upřesnění | Výsledek Nepřiřazeno označuje případ, kdy relace nesplní žádné pravidlo. Podmínka je v samotném modelu. |
