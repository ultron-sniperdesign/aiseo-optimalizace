# Research — navstevy-ze-seznam-ai-v-ga4 (run 4 série 2, 30. 11. 2026)

Řádek plánu `navstevy-ze-seznam-ai-v-ga4` (první volný po přeskočení `seznam ai nove sluzby do konce roku`, který má podmínku
„psát až po 1. 1. 2027“). Kategorie analysis, tag `mereni`. Vlastní data: GA4 e-shopu MEGA DETAIL (čísla smí ven).

## Co je ověřeno a čím (Z16)

| Vrstva | Čím | Datum |
|---|---|---|
| **Dokumentace** | Nápověda GA4 „Výchozí skupina kanálů“ (support.google.com/analytics/answer/9756891, en i cs): **AI Assistant** = uživatelé ze zdrojů „jako ChatGPT, Gemini, Deepseek, Copilot nebo Grok“, bez Přehledu od AI a režimu AI; pravidlo: médium přesně „ai-assistant“, médium „ai-assistant“ a kampaň „(ai-assistant)“ GA4 nastaví, když se odkazující zdroj shoduje se seznamem AI asistentů. **Organic Search** = zdroj ze seznamu vyhledávačů (SOURCE_CATEGORY_SEARCH) NEBO médium přesně organic; zahrnuje Přehled od AI a režim AI. Seznam zdrojů je ke stažení jako tabulka (nestahoval jsem). Nápověda GA4 „Vlastní skupiny kanálů“ (13051316, en i cs): pole pro pravidla — ID kampaně, název kampaně, výchozí skupina kanálů, ruční obsah reklamy, médium, zdroj, platforma zdroje; použití zpětně; relace patří do prvního kanálu, kterému odpovídá, podle pořadí; zakládá Editor nebo vyšší role; definice nerozlišují velikost písmen; nejde použít v přehledu cest ke klíčovým událostem. Nápověda Firmy.cz „Pokročilé sledování výkonnosti“ (napoveda.firmy.cz): šablonovatelná URL pro odkazy z Firmy.cz, Sreality.cz, Mapy.com a Sauto.cz; nastavuje se v administraci (Profil → pobočka → „www adresa“ → „pokročilé nastavení URL“), schvalují ji administrátoři Firmy.cz; proměnné ##TYP## (kategorie / hledani / hledani-v-kategorii), ##NAZEV## (kategorie nebo hledaná fráze), ##ZDROJ## (firmy.cz, mapy.com, search.seznam.cz, seznam.cz, sreality.cz, sauto.cz), ##ID## (číslo provozovny); výchozí hodnota „nic“; **příklad pro Google Analytics: `?utm_source=##ZDROJ##&utm_medium=ppd&utm_content=##TYP##&utm_term=##NAZEV##&utm_campaign=firmy.cz-##ID##`**; v detailu firmy se URL zobrazí bez proměnných; změna se na Firmy.cz a search.seznam.cz propíše během desítek minut, na Sreality.cz a Sauto.cz dvakrát denně; doporučení první dny testovat. Nápověda Seznam Partner „Identifikace zdroje návštěvy“ (partner.seznam.cz): pro weby partnerů služby Newsfeed a dalších služeb (Novinky – denní tisk, HP boxy, Trending Topics, Asistent, AI funkce, Lidé.cz) parametry `utm_source=www.seznam.cz&utm_medium=seznam_distribuce&utm_campaign=` + hp_feed / hp_box / novinky / sbrowser / trending_topics / **asistent** / **aifunkce** / lide; staré hodnoty (sekce-z-internetu, z-boxiku, sbrowser, denni-tisk) platily do 31. 5. 2026; UTM je nutné při první návštěvě zachovat; těmto návštěvníkům se smí zobrazovat jen reklama Seznamu. Nápověda Seznam Partner „Seznam AI“: návštěvnost ze tří míst — Seznam Asistent, Trendující témata, AI sumarizace v Seznam vyhledávání; technické úpravy do 1. 6. 2026; zákaz přes `User-agent: Seznam-Extended` / `Disallow: /`. | 30. 11. 2026 |
| **Sekundární** | Lupa.cz (leden 2025): Seznam nasadil do webového vyhledávání sumarizaci s připojenými zdroji, primárně u neinzertních informačních dotazů — jen pro časový kontext, ne jako doklad významu média `sum`. | 30. 11. 2026 |
| **Rozhraní** | — (vyhledávání Seznamu má v robots.txt `Disallow: /` pro všechny roboty; souhrny jsem netestoval a URL odkazů z nich neviděl) | — |
| **Měření** | GA4 MEGA DETAIL (property 383481674), 1. 9.–29. 11. 2026, zdroje obsahující „seznam“: `seznam / organic` 3 267 relací (Organic Search, 2 569 zapojených, 5 nákupů), `seznam / cpc` 297 (Paid Search, 186 zapojených, 10 nákupů), `email.seznam.cz / referral` 196 (**Organic Search**, 125 zapojených, 6 nákupů), `search.seznam.cz / ppd` 15 (Organic Search, 8 zapojených, 1 nákup), `search.seznam.cz / sum` 3 (Organic Search, 3 zapojené, 0 nákupů); jiný zdroj se „seznam“ v tomto období nebyl. Kanál AI Assistant ve stejném období: chatgpt.com 987 relací (27 nákupů), gemini.google.com 57 (1), claude.ai 3, copilot.com 1, gemini 1. **`ppd`**: kampaň `firmy.cz-<ID provozovny>`, obsah `hledani` nebo (not set), klíčové slovo = hledaná fráze (většinou název firmy) → šablona Firmy.cz. **`sum`**: kampaň `(organic)`, obsah (not set), klíčové slovo (utm_term) = celé informační dotazy („benzín optimal 95 složení“, „ztrácí se voda v autě“, „závady ford kuga“, „1,2 tce puretech motor závady“). `seznam / organic` má klíčové slovo „(not provided)“. Časová řada `search.seznam.cz / sum` (relace po měsících): 7/2025 17, 8 18, 9 9, 10 12, 11 6, 12 9, 1/2026 6, 2 10, 3 20, 4 12, 5 5, 6 6, 7 3, 8 3, 9 0, 10 1, 11 2 (do 29. 11.) — celkem 139; před 7/2025 žádné. `ppd` v datech od 1/2025 po celé období (41 v 1/2025, 86 v 3/2026, 1 v 11/2026). GA4 aiseo-optimalizace.cz (535270442) 2026: `seznam / organic` 3, `sos.seznam.cz / referral` 1 (Organic Search) — vzorek příliš malý, v článku nepoužito. Marketing Miner 30. 11. 2026: „seznam ga4“, „návštěvnost ze seznamu“, „seznam organic“, „utm parametry seznam“, „seznam ai“, „ai assistant ga4“, „firmy.cz utm“, „seznam ai návštěvnost“ — bez dat (to není nulová poptávka). | 30. 11. 2026 |
| **Nelze ověřit** | (1) význam média `sum` — v nápovědě Seznam Vyhledávání, Seznam Partner ani Firmy.cz jsem ho nenašel; (2) zda `sum` označuje odkazy ze souhrnů ve vyhledávání (časově nesedí: souhrny podle Lupy od 1/2025, `sum` u nás od 7/2025); (3) jak GA4 zařadí `www.seznam.cz / seznam_distribuce` — v našich datech takové relace nejsou; (4) úplný seznam vyhledávačů GA4 (tabulku jsem nestahoval) a tedy přesný důvod, proč je `email.seznam.cz / referral` v Organic Search; (5) jestli chat Seznam AI posílá odkazujícího zdroje bez parametrů. | — |

## Teze z plánu proti zdrojům

| Teze | Zjištění | Co píšu |
|---|---|---|
| Seznam označuje odkazy ze sumarizací vlastním `utm_medium` (`sum`, `ppd`) | **`ppd` nepatří k sumarizacím**: je to doporučená šablona Firmy.cz (kampaň `firmy.cz-ID`, obsah `hledani`, klíčové slovo = hledaná fráze). `sum` nedokumentované | `ppd` = Firmy.cz; `sum` jako nedoložené, s daty a výslovně bez výkladu |
| Kanál AI Assistant Seznam AI mezi příklady nejmenuje | potvrzeno (příklady ChatGPT, Gemini, Deepseek, Copilot, Grok) | potvrzeno, plus naše data: žádná relace ze Seznamu v AI Assistant |
| Čísla 1. 10.–24. 11.: seznam / organic 2 039, cpc 192, sum 3, ppd 5, chatgpt 672 | přeměřeno na 1. 9.–29. 11. 2026 | nová čísla, malý vzorek u `sum` a `ppd` |
| Malý vzorek: ilustrace, ne benchmark | platí | výslovně v textu |

## Podmínky

| Tvrzení | Podmínky | Konzistence | Výjimky | Primární zdroj |
|---|---|---|---|---|
| Kanál AI Assistant | pravidlo: médium přesně „ai-assistant“; při shodě odkazujícího zdroje se seznamem AI asistentů GA4 médium a kampaň „(ai-assistant)“ nastaví sám | příklady (ChatGPT, Gemini, Deepseek, Copilot, Grok) nejsou úplný výčet | Přehled od AI a režim AI do kanálu nepatří | GA4 9756891 |
| Kanál Organic Search | zdroj ze seznamu vyhledávačů, nebo médium přesně organic (část o ručně označené návštěvnosti) | v našich datech je v něm i `email.seznam.cz / referral`; `seznam / cpc` je v Paid Search (zdroj ze seznamu vyhledávačů + placené médium) | zahrnuje Přehled od AI a režim AI; úplný seznam vyhledávačů ani pořadí výchozích pravidel z příkladů nevyvozovat; definice nerozlišují velikost písmen | GA4 9756891 |
| Šablona Firmy.cz | nastavení v administraci firmy, schválení administrátory Firmy.cz; proměnné se nahradí podle místa prokliku; ##NAZEV## = kategorie, fráze nebo kombinace „kategorie : hledaná fráze“; výchozí „nic“ (≠ `(not set)` v GA4) | shoda s příkladem UTM nedokládá ověřené nastavení profilu; v exportu 66 relací `ppd` bez obsahu i klíčového slova | `utm_medium=ppd` je jen v příkladu — hodnotu si firma volí sama; propsání na Sreality a Sauto dvakrát denně | napoveda.firmy.cz |
| Partnerské UTM Seznamu | weby partnerů využívajících Newsfeed a další distribuční služby; nové hodnoty (staré platily do 31. 5. 2026); UTM zachovat při první návštěvě; dostupný výdejový skript Seznam SSP v hlavičce | těmto návštěvníkům jen reklama Seznamu | standardní partner bez těchto služeb postupy neimplementuje; výchozí skript s jedním webem se upravil sám, více prolinkovaných webů nebo vlastní řešení vyžadovaly zásah do 1. 6. 2026 | partner.seznam.cz |
| Vlastní skupina kanálů | role Editor a vyšší na úrovni služby; vzniká kopií existující skupiny; pole: ID a název kampaně, výchozí skupina kanálů, ruční obsah reklamy, médium, zdroj, platforma zdroje; **první shoda napříč všemi předcházejícími kanály** | klíčové slovo (utm_term) mezi poli není | zpětně jen v podporovaných přehledech na dostupná data (segmenty, průzkumy, přehledy); publika jen dopředu; primární skupina podle nových kritérií dopředu; rozšířené datové sady zůstávají na staré definici; ne v přehledu cest ke klíčovým událostem; není v exportu do BigQuery; definice bez rozlišení velikosti písmen | GA4 13051316 |
| Souhrny ve vyhledávání Seznamu (historicky) | podle vyjádření Seznamu citovaného Lupou 23. 1. 2025: primárně neinzertní, vysoce informační dotazy bez jiné přímé odpovědi; postupné nasazování | — | neověřeno pro listopad 2026; nedokládá význam média `sum` | Lupa.cz 23. 1. 2025 (sekundární) |

## Interní odkazy

`/blog/ai-navstevnost-konverze/` (kanál AI Assistant a obecný postup vlastní skupiny kanálů — přečteno, bez otevřené vady
ve frontě). `/blog/seo-pro-seznam-cz/` (Seznam-Extended a technické podmínky Seznamu — vyšlo 26. 11. 2026 po dvou auditech).
Neodkazuji: `seznam-cz-ai-vyhledavani` a `firmy-cz-pro-ai` mají otevřené kandidáty ve frontě refreshů.

## CTA

Analýza → Audit AI viditelnosti. Podle `audit.ts` (FAQ „Zahrnuje audit i Seznam Asistenta?“): kontroluje, jestli web pouští
robota Seznam-Extended a jestli sedí firemní údaje na Firmy.cz; viditelnost testuje ručně na vzorku dotazů. Měření jako
samostatná vrstva v auditu není — CTA měření neslibuje. Cena 3 600 Kč bez DPH mimo text odkazu.

## Meze měření (doplněno po auditu 1)

Každý výpis má své období: hlavní tabulka 1. 9.–29. 11. 2026; kampaň, obsah a klíčové slovo u `search.seznam.cz` 1. 1.–29. 11. 2026;
časová řada 1. 1. 2025–29. 11. 2026. Dimenze jsou v rozsahu relace (session*). „Žádná zaznamenaná relace se zdrojem obsahujícím
seznam v kanálu AI Assistant“ není totéž co „žádná skutečná návštěva ze Seznam AI“; nevysvětlené médium `sum` není důkaz
nulové ani nenulové AI návštěvnosti.

## Audit 1 (Codex, 30. 11. 2026)

OPRAVIT PŘED PUBLIKACÍ: 8 blockerů, 3 varování, 1 tip — vše přijato (vypořádání `vyporadani.md`, plné znění
`audit1-vysledek.md`). Tabulka podmínek doplněna podle auditora (AI Assistant, Organic Search a Paid Search, Firmy.cz,
partneři, vlastní skupiny, historické souhrny, meze měření).
