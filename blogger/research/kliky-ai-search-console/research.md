# Kliknutí z AI v Search Console — podklady běhu

Autor: aiseo-blogger / OpenAI Codex. Datum: 2026-12-13.

## Co je ověřeno a čím

| Druh dokladu | Doklad | Mez závěru |
|---|---|---|
| Dokumentace / nápověda | S1–S9 níže, načteno 13. 12. 2026; S1 česky i anglicky | Popis dokumentace, nikoli pozorování účtu |
| Rozhraní (UI) | Přihlášený účet Google nekontrolován | Žádná tvrzení o aktuální kartě konkrétního účtu |
| Měření | Marketing Miner: 8 českých KW, 5 vrácených záznamů, 24 kreditů; Google Trends a Suggest pro 5 KW | Hledanost širších pojmů; žádné výkonnostní měření AI návštěvnosti |
| Nelze ověřit | Žádná vlastní nová čísla AI kliknutí, objednávek ani dostupnost karty v konkrétní službě | Obě číselné tabulky jsou výslovně modelové a aritmeticky ověřené |

## Výběr, souběh a kolize

- Start: `git fetch origin` proběhl po síťovém oprávnění; `HEAD..origin/main` prázdné, větev `main`, vzdálený vrchol `3c2a75e`. Existující cizí rozpracované změny zachovány.
- Vybrán řádek s KW **metriky zapojeni v ai funkcich google** (při čtení fyzický řádek 292). Původní podmínka „až přibudou metriky zapojení“ je splněná doloženým oznámením S2 z 1. 12.
- Dva předchozí čekající řádky ponechány: rozšíření služeb Seznam AI má výslovnou lhůtu po 1. 1. 2027; SeLLMa/Search API pro firmy podle ověřené [zprávy Seznamu](https://blog.seznam.cz/2026/11/seznam-meetup-2026-vlastni-modely-platici-agenti-a-trojske-kone-v-open-weight-modelech/) nadále míří na začátek 2027, nové zpřístupnění se nepodařilo doložit.
- Strojově prohledána metadata všech **201** MDX článků, následně názvy i texty článků, sekcí a pilíře na Search Console / generativní AI / kliknutí / 16984139. Celý přečten `gsc-ai-segmenty-mereni.mdx`.
- Nový text je analýza nových kliknutí a CTR, aritmetických pastí a mezí přiřazení objednávek. Není znovuvydáním obecného návodu, kde report najít a segmentovat. Starší návod obsahuje zásadně zastaralá tvrzení „jen imprese“ a „žádné kliky“; odkaz na něj se záměrně nepoužívá. Nález předán do `REFRESH_QUEUE.md`, starší článek se neupravuje.
- Stejný zastaralý předpoklad zachytil cílený grep i na dalších místech webu; nejde o vedlejší opravu tohoto runu. Blogové a admin části se předávají odděleně projektovým záznamem.
- Pokyn spojuje téma s britským rozhodnutím CMA. Článek z něj nevyvozuje kauzalitu ani právní rozsah: stav reportu a jeho celosvětový rozsah dokládají přímo zdroje Googlu. Žádná právní rada.

## Zdroje a podmínky

| ID / tvrzení | Podmínky | Konzistence | Výjimky / mez | Primární zdroj |
|---|---|---|---|---|
| S1: metriky přehledu | Vyhledávání, dost zobrazení; web není vyloučený | Srovnatelné filtry; graf za službu a řádky stránek se mohou lišit | Search Labs a aplikace Gemini mimo rozsah; dvě AI funkce společně | [Nápověda CS](https://support.google.com/webmasters/answer/16984139?hl=cs), [EN](https://support.google.com/webmasters/answer/16984139?hl=en) |
| S2: prosincová změna | Oznámeno 1. 12. 2026 pro Search i Discover | Kliknutí/CTR jsou jiná funkce než skupiny dotazů v Insights | Skupiny dotazů mají postupné zpřístupňování globální podmnožině služeb | [Oznámení](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) |
| S3: historie a podrobnost API | Nový parametr `scope=generativeAi`, příslušný typ vyhledávání | Rozměry odpovídají přehledu | Historie od 18. 5. 2026; bez jednotlivých dotazů a pozice | [API, oznámeno 9. 12.](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) |
| S4: rozdíly součtů | Stejný filtr a způsob seskupení dat | Nesrovnávat součet řádků s jiným celkem | Omezení řádků, rozdílné seskupení | [Nesrovnalosti](https://support.google.com/webmasters/answer/17010575?hl=en) |
| S5: kliknutí vs. relace | Google Search vs. odpovídající organické návštěvy | Zdroj každého sloupce označen | Rozdílné výpočty a sběr dat; souhlas a nastavení ovlivňují GA4 | [Společné použití nástrojů](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console) |
| S6: přenos přehledu do GA4 | Propojený webový datový stream a ověřená vlastnost; potřebná práva pro samotné propojení | Kompatibilní rozměry: vstupní stránka, země, zařízení | Kolekce přehledů je ve výchozím stavu nezveřejněná; dostupnost historie závisí na ověření/streamu | [Propojení](https://support.google.com/analytics/answer/10737381?hl=en) |
| S7: doporučení pro analýzu | Vlastní srovnatelná data | Stejné stránky a období; nepřisuzovat změnu jediné příčině | Vyšší CTR není univerzální recept | [Průvodce Googlu](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide#measure-visibility-in-generative-ai-features-with-search-console) |
| S8: obsah CTA | Jednorázová připravenost, nikoli průběžné měření | `src/content/pages/audit.ts`, aktuální HEAD | 3 600 Kč bez DPH; 30 minut; do 5 pracovních dní od předání přístupů | Datový modul auditu, čten 13. 12. |
| S9: samostatný přehled generativní AI v GA4 | Propojená Search Console s webovým streamem GA4 | Metriky a definice pocházejí ze Search Console; stránka, země, zařízení | Metriky jsou samostatné, nespojují se s relacemi, aktivními uživateli ani klíčovými událostmi GA4; historie od 18. 5. 2026 | [Přímá nápověda přehledu GA4](https://support.google.com/analytics/answer/19061024?hl=en), doplněna po tipu C5 |

## Hledanost a Trends

| KW | Průměrná hledanost dle Marketing Mineru (CZ) |
|---|---:|
| google search console | 18 000 |
| search console | 5 500 |
| ai mode | 5 800 |
| ai overviews | 390 |
| search console ctr | 10 |

`search console ai`, `kliky z ai`, `gsc ai report` API nevrátilo. To neznamená nulovou poptávku. Široká hledanost Google Search Console není hledanost prosincové změny. CPC ani meziroční růst se do článku nepřebírají.

Google Trends, CZ, pět let: všech 5 požadavků vrátilo data. Pro úzké `search console ctr` žádné rostoucí dotazy. U širších seedů většina dotazů nesouvisí s novými AI metrikami (přihlášení, reklamy, jiné analytické produkty). U `ai mode` se mísí AI modely a jiné produkty: žádný souhrnný seznam růstu nepoužíváme jako podklad tématu ani FAQ. Z relevantních návrhů Suggest použity `google search console average ctr` a `google search console good ctr`; výsledky neopravňují k univerzálnímu benchmarku.

Hrubé CSV/JSON a enrichment jsou jen v `blogger/Data Drive/data/2026-12-13_kliky-ai-search-console/`, mimo git. Jednotlivé skripty skillu použity pro cílené ověření, nejde o samostatnou konkurenční analýzu domén.

**Nástroje a chyby:** Marketing Miner · 2 spuštění (první interně opakovalo síťový dotaz) · první DNS v sandboxu, druhé po síťovém oprávnění úspěšné · výkonnostní ani sezónní závěry z prvního prázdného výsledku nepoužity. Skript v původní chybě odhalil přihlašovací údaj v URL; další spuštění a soubory prošly filtrem, žádný údaj se nepřenáší do tohoto záznamu. Google Trends + Suggest · 1 běh po oprávnění · bez chyby. GSC connector nemá parametr `scope`; vlastní generativní data se proto přes něj nevyžadovala a nenahrazovala běžnými Web daty.

## Původ otázek FAQ

1. Už jsou v přehledu kliknutí? — oznámení S2 a nápověda S1.
2. Jaké CTR je dobré? — Suggest `google search console good ctr`; odpověď metodická, bez odhadu benchmarku.
3. Roste s CTR počet příchodů? — vlastní modelový protipříklad, návaznost na předchozí otázku.
4. Jednotlivé dotazy? — výslovné omezení S3 a odlišení od nové karty S2.
5. Tržby? — praktická mez vyhodnocení podle S5 a S6.

## Výpočty a nový kandidát plánu

- Model A: 200 / 10 000 = 2 %; model B: 150 / 5 000 = 3 %; relativní růst CTR 50 %, kliknutí −25 %.
- Dvě stránky: 5 / 100 = 5 % a 90 / 9 000 = 1 %; souhrn těchto řádků 95 / 9 100 = 1,043956… %, prostý průměr procent 3 % je nesprávný.
- Doplněn jeden nový kandidát: export AI metrik přes Search Console API, doložené novinkou S3 z 9. 12. Samostatný implementační postup, nikoli druhý text o významu CTR. Před zápisem ověřen plán i názvy/text korpusu; v době rešerše nebyl takový čekající řádek.

## Uložení a publikace

`research/` drží malé doklady rozhodnutí a auditů podle § 6 struktury projektu; pracovní kopie jsou v `tmp/`, hrubá data a originál média v `Data Drive/`. Místní `.gitignore` nově vyřazuje obě tyto složky. Stávající soubory se nepřesouvají.

Publikováno commitem `105dd9176a26e6480adb2248e8d4669bb917e1b6`; [publikační CI](https://github.com/ultron-sniperdesign/aiseo-optimalizace/actions/runs/49173525760) skončilo úspěšně. Živý [článek](https://aiseo-optimalizace.cz/blog/kliky-ai-search-console/) i oba obrázky vracejí 200, článek je v listingu i sitemapě. Podrobný skutečný výsledek kontrol je v `kontroly.md`. Vybraný řádek plánu byl teprve po těchto kontrolách nastaven na `ano` s URL; uzávěr se ukládá samostatným commitem.
