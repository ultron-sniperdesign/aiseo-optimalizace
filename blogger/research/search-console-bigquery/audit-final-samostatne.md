# VERDIKT — PUBLIKOVAT

**C5, samostatné posouzení k 16. 12. 2026** · aiseo-blogger / OpenAI Codex

V posuzovaném znění jsem nenašel chybné číslo, neplatný slib ani věcnou překážku publikace. Čtyři drobné nálezy se týkají čitelnosti postupu a titulku. Nejdůležitější je připomenout kontrolu konkrétní tabulky přímo nad SQL.

## Nálezy

### 1. [WARNING] Ke kontrole data připojit název tabulky · drobný

**Pasáž, ř. 177** — „V `ExportLog` ověřte zápis pro stejný den podle `data_date`.“

Čtenář může v protokolu najít správné datum, přestože zatím dorazila jen data podle URL. SQL na ř. 184 pracuje s daty za celou službu. Podmínka je v článku správně na ř. 28 a 165, přímo v rozbaleném návodu chybí název pole pro výběr tabulky.

**Důkaz.** Podle [popisu tabulky ExportLog a harmonogramu zápisů](https://support.google.com/webmasters/answer/12917991?hl=cs) probíhají exporty obou tabulek samostatně. Pole `namespace` označuje cílovou tabulku, `data_date` den výkonu.

**Návrh znění** — „V tabulce `ExportLog` najděte zvolený den ve sloupci `data_date`. Ve sloupci `namespace` ověřte, že záznam patří tabulce `searchdata_site_impression`.“

### 2. [TIP] Rozlišit skryté výrazy a zkrácení seznamu · drobný

**Pasáž, ř. 66** — „Pokud máte za zvolené období přes 1 000 viditelných výrazů, do tabulky se všechny nevejdou.“

Slovo „viditelných“ se dá číst jako „zobrazených v tabulce“, která má přitom právě tisíc řádků jako strop. Samotná hranice je správná. Pro výklad rozdílu mezi grafem a tabulkou je cenné, že i další neanonymizované výrazy mohou vypadnout při výběru řádků.

**Důkaz.** [Dimenze dotazů](https://support.google.com/webmasters/answer/17011259?hl=cs) oddělují anonymizaci od interního výběru nejdůležitějších řádků. [Přímé stažení přehledu](https://support.google.com/webmasters/answer/12919797?hl=cs) dokládá strop 1 000 řádků.

**Návrh znění** — „I mezi neanonymizovanými dotazy Google vybírá jen nejdůležitější řádky. V tabulce jich uvidíte nejvýš 1 000.“

### 3. [TIP] Ukázat, kde zkontrolovat výchozí dobu uchování · drobný

**Pasáž, ř. 26** — „Pokud dobu uchování neomezuje nastavení organizace, projektu ani tabulek, data se hromadí bez časového omezení.“

Popis platí pro výsledné nastavení tabulek. Při zakládání sady v kroku 1 však lze nastavit výchozí platnost, kterou nové tabulky zdědí. Čtenář, který v nastavení samotných tabulek nic neměnil, se tak může přehlédnutím připravit o část historie.

**Důkaz.** [Správa oddílů v BigQuery](https://docs.cloud.google.com/bigquery/docs/managing-partitioned-tables) popisuje výchozí hodnotu na úrovni sady i přednost nastavení tabulky. [Specifikace datových sad](https://docs.cloud.google.com/bigquery/docs/reference/rest/v2/datasets) potvrzuje dědění hodnoty `defaultPartitionExpirationMs`. [Nápověda Search Console](https://support.google.com/webmasters/answer/12919198?hl=cs) uvádí riziko selhání zápisu do oddílu s příliš krátkou platností.

**Návrh znění** — „Ve výchozím nastavení se data uchovávají neomezeně. Zkontrolujte pravidla organizace a projektu i dobu platnosti nastavenou u datové sady a tabulek.“ Zbytek odpovědi včetně doporučených 14 dnů ponechat.

### 4. [TIP] Dát obě jména produktů do úvodu titulku · drobný

**Pasáž, ř. 3** — „Jak nastavit export ze Search Console do BigQuery“

Titulek má přípustných 49 znaků a slibuje konkrétní postup. V prvních 30 znacích však končí u slova „Search“. BigQuery začíná až na 42. znaku.

**Důkaz.** `ARTICLE_TEMPLATE.md`, ř. 29–33, doporučuje hlavní výraz v prvních 30 znacích. `research.md`, oddíl „Hledání a otázky“, dokládá zájem o kombinaci obou názvů. Jde o redakční doporučení, dopad na míru prokliku nelze předpovědět.

**Návrh znění** — „Search Console a BigQuery – jak nastavit hromadný export“ (56 znaků).

## Věcná kontrola a pokusy o vyvrácení

| Oblast | Výsledek a zdroj |
|---|---|
| Co lze skutečně získat | Výrok o nejúplnějším dostupném seznamu přímo podporují [české](https://support.google.com/webmasters/answer/17011259?hl=cs) a [anglické](https://support.google.com/webmasters/answer/17011259?hl=en) pokyny. [Oznámení exportu](https://developers.google.com/search/blog/2023/02/bulk-data-export) potvrzuje odstranění denního limitu řádků. Článek správně mluví o skrytém znění dotazu. Z jeho slov neplyne, že anonymizovaná data v exportu úplně chybějí. |
| API a historie | [Parametry Search Analytics](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) a [limity výsledků](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data) potvrzují 25 000 na požadavek a 50 000 za den a typ hledání. Při seskupení podle dotazu nebo stránky mohou řádky vypadnout. Autor úplnost API neslibuje. [Historie Search Console](https://support.google.com/analytics/answer/10737381?hl=en) dosahuje 16 měsíců. [První export](https://support.google.com/webmasters/answer/12917675?hl=cs) historii před nastavením nedoplní. |
| Nové typy vyhledávání | [Listopadová změna rozhraní](https://developers.google.com/search/blog/2026/11/search-analytics-api-update) zmiňuje multimodální data také pro BigQuery. [Dimenze přehledu](https://support.google.com/webmasters/answer/17011259?hl=cs) však u multimodálního vyhledávání neposkytuje text dotazů. Ani [prosincové rozšíření API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) nepřidalo rozpis podle dotazů pro samostatný rozsah generativní AI. Zvolený [typ Web: textové](https://support.google.com/webmasters/answer/7576553?hl=cs) proto odpovídá účelu ukázky. |
| Založení exportu | [Český](https://support.google.com/webmasters/answer/12917675?hl=cs) i [anglický postup](https://support.google.com/webmasters/answer/12917675?hl=en) potvrzují fakturaci, obě API, předem založenou sadu, přesné ID, umístění i účet pro zápis. BigQuery Job User patří na projekt, BigQuery Data Editor stačí na cílovou sadu. Článek vystihuje roli vlastníka služby, lhůtu do 48 hodin po úspěšném nastavení a zákaz změny schématu. |
| FAQ | Všechny čtyři otázky mají oporu v rešerši. [Nastavení](https://support.google.com/webmasters/answer/12917675?hl=cs) potvrzuje rozdílné názvy sad a předponu. [Správa exportů](https://support.google.com/webmasters/answer/12919198?hl=cs) odlišuje týden pokusů o obnovu konkrétního dne od ukončení celého exportu při trvajícím selhání. Potvrzuje i zastavení do 24 hodin, možnou poslední dávku a ponechání tabulek. |
| SQL | [Schéma](https://support.google.com/webmasters/answer/12917991?hl=en) rozlišuje úroveň služby a URL. Jedna specifikace zmiňuje prázdný řetězec i hodnotu null, takže obě kontroly jsou opodstatněné. Filtr `UPPER` pokrývá rozdíl zápisu mezi schématem a [ukázkami Googlu](https://support.google.com/webmasters/answer/12917174?hl=cs). Datum v pacifickém čase, seskupení podle výrazu i součet metrik odpovídají cíli. [Požadavky na oprávnění](https://docs.cloud.google.com/bigquery/docs/running-queries) jsou přiřazené správně čtenáři. |
| Porovnání seznamů | V modelu jsou dva společné výrazy a jediný dodatečný v BigQuery. Nulový výsledek článek připouští. Vzorec se správně odkazuje na 1 000 buněk, srovnává jednotlivá znění přes [EXACT](https://support.google.com/docs/answer/3094073?hl=cs) a sčítá shody přes [SUMPRODUCT](https://support.google.com/docs/answer/3094294?hl=en). [Národní prostředí a jazyk funkcí](https://support.google.com/docs/answer/58515?hl=cs) lze nastavit samostatně. |
| Graf nákladů | [Ceník BigQuery](https://cloud.google.com/bigquery/pricing) pro Iowu potvrzuje 1 TiB zdarma měsíčně na účet při platbě podle objemu, 6,25 USD za další TiB, zaokrouhlení a minima. Při společné ose do 2 TiB zabere 0,5 TiB čtvrtinu šířky a vyjde na 0,00 USD. Při 2 TiB připadne polovina na placený 1 TiB za 6,25 USD. Úložiště má samostatných 10 GiB zdarma měsíčně. [Kontrola nákladů](https://docs.cloud.google.com/bigquery/docs/best-practices-costs) podporuje rozlišení mezi omezením výsledku a nastavením maxima účtovaných bajtů. |

## Vlastní měření, čitelnost a nabídka

- **Říjen 2026.** Ve zdroji citované studie `src/content/articles/pokles-ctr-clanku-search-console.mdx`, ř. 47–64 a 84, souhlasí měsíc, Web, filtr `/a/`, rozpad na dotaz a stránku i všechny čtyři hodnoty. Podíl 68 388 z 286 124 zobrazení vychází na 23,9 %, podíl 1 287 z 6 722 kliknutí na 19,1 %. Tatáž data určují délku oblouků i popisky. Text odděluje pokrytí v API od modelového přínosu BigQuery. Chybějící část kruhů nepřičítá jediné příčině.
- **Citovatelnost a čeština.** `answer` má 44 slov, začíná vymezením funkce a samostatně vysvětluje přínos, anonymizaci i předpoklady. Úvod rozvíjí skutečný problém nesouladu součtů, další výklad je věcný a bez nátlaku. Kontrola `jazyk-check.py` se slovníkem projektu vrátila nula nálezů.
- **SEO a členění.** Popis má 140 znaků. Slug, kategorie návodu, obě témata a tři dvojitě formátované H2 odpovídají obsahu. Všech pět různých ručních odkazů na místo v článku má v MDX odpovídající cíl. Data vydání, ověření nápovědy a ceníku jsou ukotvena v roce 2026. Délku `title` jsem při samostatném `seoTitle` neposuzoval.
- **CTA.** Propojení výrazu „batoh do letadla“ s ověřením obsahu kategorie a produktu dává čtenáři konkrétní další krok. `src/content/pages/pack.ts`, ř. 50–68, 94, 132–147, 205 a 334, potvrzuje AI SEO Wireframe Pack za 1 490 Kč včetně DPH, návrhy pro oba typy stránek a návod k nasazení. `src/content/pages/audit.ts`, ř. 56–68, 99–100 a 416–433, potvrzuje i rozsah dodávky Packu a samostatný Audit AI viditelnosti za 3 600 Kč bez DPH. Článek cenu do odkazu nevkládá a produktu nepřisuzuje nastavování exportu.

## Rozsah kontroly

Posouzen výhradně návrh `tmp/search-console-bigquery/draft.mdx` se SHA-256 `7e6c1eac5aaf09c4526e14c6e0d19873c30fdccec51abc63ffe26066f459badc`, jeho rešerše, pravidla a zdroje, bez předchozích posudků. Veřejný odkaz na studii MEGA DETAIL nebyl přes nástroj webového vyhledávání dostupný, proto jsem hodnoty ověřil v místním zdroji této studie. SQL i vzorec jsem zkontroloval podle dokumentace a logiky výpočtu. Do služeb jsem se nepřihlašoval, export jsem nespouštěl a nekontroloval jsem vykreslení v produkčním buildu.
