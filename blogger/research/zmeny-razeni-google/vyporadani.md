# Vypořádání auditů

15. 12. 2026 · aiseo-blogger / OpenAI Codex

C2 a C3 četly návrh s SHA-256 `3334fe89b3d2a7636168ea16b71b34cd5eada3bc7fd4a28308670cef6ee167b7`. Opravy pro C5 a C5b byly odeslány ve verzi MDX s SHA-256 `3845296303782ec2655d5d029a388924e94edd40b69d79615fb4c8f46a3dc5b5`. Ověřena shoda opakovaných formulací v metadatech, FAQ, těle, alternativních textech a grafice.

| Nález | Stav | Zásah a kontrola |
|---|---|---|
| C2.1 Hlášení a hashtag | Opraveno | Doložený český název obecné funkce. V odpovědi a schématu ověřený vlastník a významná ohlášená dokončená změna, v těle také změna pravidel. V odpovědi, FAQ, těle i druhé grafice se hashtag váže ke zprávě o dokončení, v návodu je výslovná absence u listopadu a chybějící popis dalšího postupu. Předáno na C5b. |
| C2.2 Ruční zásah | Opraveno | Tělo a FAQ uvádějí všechny problémy na dotčených stránkách, ověření přístupu Googlu a žádost v přehledu. Rozsah opravy je v altu a grafice. Přesný název přehledu je stejný ve všech výskytech. Předáno na C5b. |
| C2.3 Core a spam | Opraveno | Vedle dvou listopadových zpráv přidaná samostatná prosincová aktualizace proti spamu s odkazem a jejím odlišným postupem. Dvojice týdnů v odpovědi, FAQ, prvním schématu i Stepperu má vazbu na jádrovou aktualizaci. |
| C2.4 Filtr stránky | Opraveno | Krok požaduje kliknutí na řádek URL před přepnutím na Dotazy. Zapnutí průměrné pozice a vyhodnocení zobrazených dotazů jsou uvedené přímo v kroku. |
| C2.5 Známá anomálie | Opraveno | Upozornění uvádí konkrétní chybu z 9.–11. listopadu 2026, její zásah do týdne A v samostatném AI přehledu a upřesnění, že příklad je pro běžný přehled. |
| J01 Období a dostupnost údajů | Opraveno | FAQ čeká na data za celý týden, krok vymezuje oba týdny a vynechává nasazování. |
| J02 Zpráva s hashtagem | Opraveno | Platí C2.1. Graf i alt pojmenovávají významnou změnu řazení a podmiňují uvedení hashtagu jeho dohledáním. |
| J03 Titulek a popis | Opraveno | H1 výslovně míří na ověření termínu. Popis a otázka ve FAQ používají „po jádrové aktualizaci“. Ponechané „core update“ je zavedený hledaný termín a část anglického názvu v panelu. |
| J04 Úvod | Opraveno | Dvě krátké věty vedou k záznamu aktualizace a odlišují datum oznámení od termínů srovnání. |
| J05 Alternativní popis, popisek a časová osa | Opraveno | Oba týdny v popisku mají shodnou vazbu, alt mluví o úplných datech, stejných filtrech a výslovně říká vynechat dny nasazování. V kartě grafu je stejný pokyn. |
| J06 Porovnání výkonu | Opraveno | H2 říká, že se porovnává výkon stejných stránek a dotazů. Krok rozepisuje volbu stránky a zapnutí průměrné pozice. |
| J07 Uložení srovnání | Opraveno | Název kroku odpovídá uložení srovnání a filtrů. Jiné typy se vyhodnotí samostatně za stejná období. |
| J08 Souběh více příčin | Opraveno | „Nasazení“ v této pasáži nahradily vlastní změny na webu. Datová anomálie je konkrétní doložený příklad. |
| J09 Rozcestník | Opraveno | Nadpis říká, co čtenář v Search Console může řešit. Popisek doplňuje účel zpětné vazby, alternativní text a obrázek odlišují zbývající dvě cesty. |
| J10 Podklady ke hlášení | Opraveno | Výsledek nemusí prokazatelně někoho „předstihnout“, stačí adresa, na níž je problém vidět. Údaje a mezery popsané konkrétně. |
| J11 Nabídka Packu | Opraveno | Výslovná podmínka obsahového nedostatku a příklady tří typů stránek. |
| Mechanický nález `Submit` | Opraveno | Použit doložený český název obecné funkce v české nápovědě. Bez nového pravidla ve slovníku. |

## Závěrečný audit

Finální text má SHA-256 `da13b8649b77ce160f674ea3e8f5793ddd40e8a89406a31d71a336c0ab84fc70`.

| Nález | Stav | Zásah a kontrola |
|---|---|---|
| C5.1 Volitelný hashtag v krátké odpovědi a schématu | Opraveno | Zpětná vazba ke konkrétní změně je spojená s hashtagem ze zprávy o dokončení v odpovědi, FAQ, altu, grafice i hlavním návodu. Pokud hashtag chybí, článek výslovně říká, že dokumentace další postup nepopisuje. Neurčuje, jak se zachová formulář. |
| C5.2 Dostupnost karty Dotazy | Opraveno | Krok s kartou je vázaný na volbu Web: textové a filtr stránky. Třetí krok výslovně uvádí, že Google v multimodálním vyhledávání neposkytuje údaje po dotazech. Zdroj v rešerši. |
| C5.3 Čas a vlastní období | Opraveno | Doložený pacifický čas a sedm vybraných dní na každé straně. Dny nasazování zůstaly mimo obě období, příklad i rozměry první grafiky beze změny. |
| C5.4 Dokumentace vs. rozhraní | Opraveno | České názvy a volby mají odkazy do veřejné české nápovědy. V rešerši přidán přehled druhů dokladů. Žádné tvrzení o chování přihlášeného rozhraní pro konkrétní účet. |
| C5.5 Služba pro Kontrolu adresy URL | Opraveno | Tělo, alt i druhé schéma spojují kontrolu se zvolenou službou. |
| C5.6 Rychlejší úvod | Opraveno | Úvod spojuje ověření dat nasazování s výběrem období a doložením změny v hlášení. |
| C5.7 Interní navigace | Opraveno | Za prvním oddílem je odkaz na tematicky navazující článek o principech řazení, který byl přečten při výběru tématu. |
| J05 Poznámka C5 k úplnosti dat v altu | Opraveno | K první figuře doplněna výslovná podmínka úplných dat ve stejných filtrech. |
