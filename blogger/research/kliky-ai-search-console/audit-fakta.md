# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

**C2 — nezávislý audit faktů, ověřeno 13. 12. 2026.**

**Nálezy: 1 zásadní [BLOCKER], 0 drobných [WARNING], 0 [TIP].** Oba modelové příklady jsou aritmeticky správné. Prosincová rozšíření Search Console, společné vykazování AI funkcí, historie API i závěr o mezích GA4 jsou doložené. Před publikací doplň jednu chybějící hranici rozsahu měření.

Auditor: aiseo-blogger / OpenAI Codex. Přečten celý `tmp/kliky-ai-search-console/clanek.mdx`, celý `research.md` a celý `auditor-system.md`. Audit zahrnuje frontmatter, FAQ, tabulky, vložené komponenty a CTA. Posuzovaná verze článku má SHA-256 `5fc93f9261c11fd70191a77e3fda1f4d033413c68ecaa8d80d9da41847f3a6f1`.

## F1 — [BLOCKER] Zásadní: chybí výslovné vyloučení experimentů v Search Labs

**Citované pasáže:**

> „Tady se věnujeme **Vyhledávání**, tedy Přehledu od AI a režimu AI.“

Tělo článku, řádek 43.

> „Pro český web tak přibyl přímý údaj o proklicích z AI funkcí Googlu.“

`answer`, řádek 5. Stejnou hranici rozsahu potřebuje i první FAQ, které popisuje metriky za Přehled od AI a režim AI dohromady.

**Problém:** Vymezení na Vyhledávání samo nepokrývá výjimku pro experimenty v Search Labs. Čtenář může správně rozpoznat režim AI, ale pracovat s jeho experimentálním prostředím, jehož data tento report nezahrnuje. V článku není tato výjimka uvedena ani jednou. Širší formulace „AI funkce Googlu“ v samostatně vykresleném `answer` navíc nevymezuje produkty mimo Vyhledávání. V podkladech je přitom výjimka správně zapsaná: řádek S1 výslovně uvádí Search Labs a aplikaci Gemini mimo rozsah.

**Konkrétní důkaz:** [Česká nápověda přehledu, oddíl „Co je zahrnuto“](https://support.google.com/webmasters/answer/16984139?hl=cs) říká: „Search Console nezahrnuje data z experimentů v Search Labs“. Dále vylučuje aplikaci Gemini a ostatní produkty Google mimo Vyhledávání. Totéž potvrzuje [anglická verze téhož oddílu](https://support.google.com/webmasters/answer/16984139?hl=en). Mezi českou a anglickou verzí jsem v této podmínce rozpor nenašel.

**Konkrétní návrh opravy:** Za větu vymezující Vyhledávání vlož:

> „Přehled nezahrnuje experimenty v Search Labs, aplikaci Gemini ani jiné produkty Googlu mimo Vyhledávání.“

V `answer` nahraď formulaci „o proklicích z AI funkcí Googlu“ formulací „o proklicích z Přehledu od AI a režimu AI mimo experimenty v Search Labs“. V první odpovědi FAQ připoj po výčtu vykazovaných funkcí stručné vymezení „mimo experimenty v Search Labs; aplikaci Gemini nepokrývá“. Jádro zprávy o nových kliknutích a CTR ponech.

**Důvod závažnosti:** Jde o doloženou podmínku toho, které události statistika zahrnuje. Podle kritéria věcné správnosti v `auditor-system.md` je vynechaná podmínka měření [BLOCKER]. Nález nevyžaduje doplňování žádných nedoložených čísel ani měření konkrétního účtu.

## Ověřená tvrzení bez dalšího nálezu

| Oblast | Výsledek nezávislého ověření a důkaz |
|---|---|
| Změna 1. prosince | Google skutečně oznámil přidání kliknutí a průměrného CTR do obou generativních přehledů, pro Search i Discover. [Oznámení z 1. 12. 2026](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), oddíl „Clicks and CTR in the generative AI performance reports“. |
| Celosvětová dostupnost | Datum 31. 8. 2026 se vztahuje k rozšíření původního přehledu. Podmínka dostatečných zobrazení a možné vyloučení webu jsou v článku zachycené. [Původní oznámení s datovanou aktualizací](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports). Článek správně přiznává, že český přihlášený účet nekontroloval. |
| Význam metrik | Kliknutí, zobrazení a CTR odpovídají definicím v nápovědě. [Nápověda přehledu](https://support.google.com/webmasters/answer/16984139?hl=en), „Choosing metrics“. Počet kliknutí se nezaměňuje s jedinečnými uživateli ani objednávkami. |
| Slučování a dimenze | Detailní přehled zahrnuje Přehledy od AI a režim AI společně; dokumentace nabízí stránku, zemi, datum a zařízení. Nenabízí samostatnou dimenzi jednotlivých AI funkcí. [Nápověda přehledu](https://support.google.com/webmasters/answer/16984139?hl=en), „What's included“ a „Choosing dimensions“. |
| Jednotlivé dotazy a pozice | Oznámení API výslovně uvádí, že dotazy po jednotlivých položkách ani průměrná pozice pro generativní data nejsou součástí výstupu. [Oznámení z 9. 12. 2026](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms). |
| Tematické skupiny | Skupiny dotazů jsou samostatná karta v Insights, zaváděná postupně pro globální podmnožinu služeb. Článek je správně nezaměňuje s úplným seznamem dotazů ani s obecnou dostupností kliknutí. [Oznámení z 1. 12.](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), „Search generative AI query groups and impression share“. |
| Historie API | Datum 18. 5. 2026 potvrzuje vedle autorova blogového zdroje i [aktuální reference `searchanalytics.query`](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), parametr `scope`. Generativní rozsah je podporován pro `web`, `webMultimodal` a `discover`. Článek správně neoznačuje 1. prosinec za počátek historie. |
| Dvojí započítání | V referenci API má výchozí `scope=overall` zahrnuté i výsledky generativních AI funkcí. [Reference API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), `scope`. Doporučení nepřičítat AI kliknutí ještě jednou k odpovídajícímu celku Webu platí. |
| Součet stránek a graf | Agregace podle služby se liší od agregace podle stránky; tabulka má limit řádků. Článek správně odděluje výpočet ze dvou modelových řádků od celku služby. [Nápověda k nesrovnalostem](https://support.google.com/webmasters/answer/17010575?hl=en), „Discrepancies between chart and table totals“. |
| Kliknutí a relace | Google popisuje odlišný vznik kliknutí a relací i vliv souhlasů, nastavení a dalších technických okolností. [Společné použití Search Console a Analytics](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console), „Comparing data“ a „Understanding data discrepancies“. |
| Nový přehled v GA4 | Novinku potvrzují i [release notes GA4 z 10. 12. 2026](https://support.google.com/analytics/answer/9164320?hl=en), „Google Search Generative AI metrics in Google Analytics“. Jde o skutečnou aktuální funkci. |
| Meze spojení s GA4 | Samostatná [nápověda Generative AI report](https://support.google.com/analytics/answer/19061024?hl=en), „Data availability and limitations“, výslovně odděluje AI metriky od aktivních uživatelů, relací a klíčových událostí GA4. Podporuje tak článek ještě přímočařeji než obecná nápověda propojení. |
| Podmínky propojení GA4 | [Nápověda propojení](https://support.google.com/analytics/answer/10737381?hl=en) vyžaduje webový datový stream, odpovídající webovou službu a práva pro vytvoření vazby; kolekce může být nezveřejněná. Článek neobsahuje návod, který by sliboval automaticky viditelnou položku menu každému uživateli, a dostupnost popisuje jako dokumentovanou funkci po propojení. Proto z této zkratky nevzniká další nález. |
| Doporučení Googlu | Analýzu stránek s vyšším CTR a rozlišení soustavné návštěvnosti od výkyvů skutečně doporučuje [průvodce pro generativní funkce](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide#measure-visibility-in-generative-ai-features-with-search-console). Článek z něj nedělá důkaz příčiny ani univerzální recept. |
| CTA | Ověřeno proti `../src/content/pages/audit.ts`: název, cena 3 600 Kč bez DPH, prioritní seznam, online konzultace na 30 minut i termín do pěti pracovních dní od předání přístupů do Search Console a Analytics souhlasí. CTA nabízí jednorázovou kontrolu připravenosti. Nastavení analytiky, průběžné měření ani realizaci změn neslibuje. |

## Aktivní hledání protidůkazů

1. **Možnost rozlišovat příchozí AI návštěvy mimo samotný report:** Prověřil jsem také [oficiální dokumentaci `googsrc=ai-uk`](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic/), kterou autor v podkladech neuvádí. Google tento parametr přidává k organickým AI odkazům pro uživatele ve Spojeném království. Při zachování parametru lze takovou návštěvnost rozlišit vlastní analytikou či logy. To je skutečná územní výjimka pro identifikaci návštěv, ale nevyvrací článek: ten netvrdí, že není možné příchozí AI návštěvy měřit žádnou jinou cestou. Výslovně posuzuje, co samo dokládá zobrazení metrik Search Console v GA4. Nepožaduji proto rozšiřovat článek pro české publikum o samostatný britský implementační návod.

2. **Tvrzení, že AI metriky stále nejsou v API:** Dohledal jsem i [nezávislý článek Tin datovaný 1. 12. 2026](https://tin.computer/blog/google-search-console-generative-ai-clicks), který API popisuje jako tehdy nepodporované a výslovně datuje kontrolu schématu. Pro datum auditu toto tvrzení přebíjí novější primární oznámení z 9. 12. a aktuální reference API. Autor správně používá nový stav. Starší text není platným protidůkazem proti dostupnosti API k 13. 12.

3. **Záměna GA4 reportu za měření objednávek:** Novou [samostatnou nápovědu GA4](https://support.google.com/analytics/answer/19061024?hl=en) jsem četl i v omezeních. Metriky jsou oddělené od GA4 relací a klíčových událostí. Nevzniká tím automatické spojení jednotlivého AI kliknutí s nákupem. Hlavní opatrný závěr článku obstál.

4. **Historie před oznámením kliknutí:** Reference API potvrzuje počátek dostupnosti 18. 5. 2026; tvrzení, že kvůli prosincovému oznámení existují pouze prosincová data, by bylo chybné. Posuzovaný článek tuto chybu nedělá. Bez kontroly přihlášeného účtu nelze potvrdit konkrétní rozsah historie vybrané služby a článek tuto mez přiznává.

## Nezávislý přepočet modelů

Výpočty provedeny znovu přímo z čísel v článku, bez převzetí výsledku z `research.md`.

| Kontrola | Výpočet | Výsledek |
|---|---|---:|
| První model, období A | `200 / 10 000 × 100` | 2 % |
| První model, období B | `150 / 5 000 × 100` | 3 % |
| Absolutní změna CTR | `3 % − 2 %` | +1 procentní bod |
| Relativní změna CTR | `(3 / 2 − 1) × 100` | +50 % |
| Změna počtu kliknutí | `(150 / 200 − 1) × 100` | −25 % |
| Změna zobrazení | `(5 000 / 10 000 − 1) × 100` | −50 % |
| Druhý model, menší návod | `5 / 100 × 100` | 5 % |
| Druhý model, velká kategorie | `90 / 9 000 × 100` | 1 % |
| Prostý průměr dvou CTR | `(5 + 1) / 2` | 3 %; nepoužitelný jako souhrn těchto počtů |
| Souhrn modelových řádků | `(5 + 90) / (100 + 9 000) × 100` | 1,043956043956… %, po zaokrouhlení 1,04 % |
| Další kliknutí při stejných 100 zobrazeních | `1 / 100 × 100` | +1 procentní bod |

**Výsledek:** V obou modelech sedí hodnoty, zaokrouhlení i slovní interpretace. Článek výslovně uvádí, že nejde o vlastní ani klientská výkonová data. Správně varuje před záměnou součtu vybraných stránek za údaj za celou službu.

## Další kontrolované náležitosti a meze auditu

- `seoTitle` má 50 znaků, klíčové slovo Search Console je na začátku. Délku `title` nehodnotím.
- Popis má 140 znaků; `answer` má 48 slov. Splňují zde stanovené rozsahy.
- Jádro článku neobsahuje doložený chybný benchmark ani slib garantovaného růstu. Modelové výpočty se nevydávají za studii nebo měření.
- Přihlášené rozhraní Search Console ani GA4 konkrétního účtu nebylo součástí auditu. Závěry vycházejí z aktuálních veřejných primárních zdrojů, porovnání české a anglické nápovědy a nezávislého vyhledávání. Neověřuji dosažené výsledky žádného cizího webu.
- Článek ani jiné soubory jsem neupravil. Výstup tohoto auditu je pouze tento soubor.
