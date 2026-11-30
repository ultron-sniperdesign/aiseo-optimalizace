# Research — refresh blokovat-ai-odpovedi-gsc (run 9 série 2, 30. 11. 2026)

Refresh 4 z revize plánu 30. 10. 2026 (`REFRESH_QUEUE.md`, další v pořadí po Refreshi 3), posílený nálezem z runu 7
(audit 2 článku `jak-google-vybira-zdroje-ai-odpovedi`: FAQ „Můžu odhlásit jen část webu? Zatím ne… všechno nebo nic“
odporuje nápovědě). Poslední refresh 31. 7. 2026. „Druhý zásah po 3. 12. 2026“ (účinnost britského rozhodnutí) zůstává
ve frontě.

## Co je ověřeno a čím (Z16)

| Vrstva | Čím | Datum |
|---|---|---|
| **Dokumentace** | Nápověda Search Console *Search generative AI control* / *Ovládání generativní AI ve Vyhledávání* (support.google.com/webmasters/answer/16908024, `hl=en` i `hl=cs`; cs může obsahovat překlad AI): od 31. 8. 2026 pro všechny weby; funkce Přehledy od AI, režim AI, generativní funkce ve feedu Objevit; Nastavení > Generativní AI ve Vyhledávání; tři volby — zahrnout (výchozí pro všechny služby), vyloučit, zdědit z nadřazené služby (výchozí, pokud služba nadřazenou má); vyloučení = odkazy ani obsah se nezobrazí, obsah nebude vstupem pro AI odpovědi ani náhledy v těchto funkcích, žádná návštěvnost ani zobrazení; obsah jiných webů může vypadat podobně; není signálem pro hodnocení ani zahrnutí jinde ve Vyhledávání; nepřepisuje účast v Merchant Center a Google Ads; obsah může dál pomáhat Vyhledávání jako celku (porozumění jazyku); trénink neřeší — na omezení tréninku modelů pro tyto funkce Google-Extended; úplné vyloučení noindex; projev obvykle za několik dní, 1–2 dny po aktivaci, část obsahu později; dědění z nejbližší nadřazené služby s ručně změněným nastavením, jinak z doménové služby nejvyšší úrovně; vlastník podřízené služby může nastavení změnit pro ni a její podstránky; vlastník doménové služby uvidí upozornění. *Control how your content is used for generative AI at Google* (developers.google.com/search/docs/fundamentals/gen-ai-controls, 2026-11-24): trénink × ukotvení; ovládání nemá vliv na trénink a není signálem pro hodnocení; Google-Extended omezuje trénink a ukotvení „certain commercially available generative AI products and services“, není signálem ani nemění zahrnutí ve Vyhledávání; nosnippet a max-snippet umožní vyloučit obsah jako přímý vstup pro Přehled od AI a režim AI; čtyři kombinace ovládání; sdílený signál `__usage_ai-training` „in early 2027“ (záměr). *Control what you share with Google Search* (crawling-indexing/control-what-you-share, 2026-10-21): ovládání mezi metodami, „Applicable: site-wide“; changelog 21. 10. 2026 „existing options … Search generative AI control“. *Preferred sources* (appearance/preferred-sources, 2026-09-18): pro preferované zdroje v režimu AI a Přehledech od AI musí být web zahrnutý v ovládání v Search Console; způsobilé jen domény a subdomény. Nápověda *Přehled výkonu v generativní AI* (answer/16984139, `hl=cs`): zobrazení odkazů na web v Přehledech od AI a režimu AI; dimenze stránky, země, data, zařízení; bez Search Labs; bez dost zobrazení se nemusí zobrazit (např. vyloučený web). Blog Googlu *New opportunities, control and insights for website owners* (3. 6. 2026, „Updated: August 31, 2026“): test u části britských webů, „As of August 31, 2026, we've rolled out these features to all websites worldwide.“ **CMA** *Notice under section 19(1) of the DMCC Act 2024 — Publisher Conduct Requirement* (3. 6. 2026, PDF přečten celý, 5 stran): bod 2 rozsah (body 3–8 pro výstupy uživatelům ve Spojeném království); bod 3 ovládání tréninku i ukotvení pro širší AI služby (Gemini AI Assistant, Vertex AI API) i AI funkce ve vyhledávání (Přehled od AI, režim AI); bod 4 ovládání ukotvení po adresářích (a) a stránkách (b); bod 7 metriky zapojení; bod 8 atribuce a vysvětlení k faktické přesnosti; bod 9 zákaz penalizace (downranking, znevýhodnění v ostatním vyhledávání); účinnost 6 měsíců od oznámení (3. 12. 2026), bod 4.b za 9 měsíců (3. 3. 2027); platnost do 10. 10. 2030. | 30. 11. 2026 |
| **Rozhraní** | — (Search Console jsem neotevíral; cesta Nastavení > Generativní AI ve Vyhledávání a názvy voleb připisuji nápovědě) | — |
| **Měření** | GSC aiseo-optimalizace.cz 1. 9.–28. 11. 2026: stránka 4 zobrazení (pozice 9,2), 0 kliků, jediný dotaz s 1 zobrazením. Marketing Miner 30. 11. 2026 (cs): 12 variant („google-extended“, „nosnippet“, „odhlásit web z ai“, „zakázat ai přehled“, „search console generativní ai“, „ai overviews opt out“ …) bez dat — to není nulová poptávka. Vlastní příklad MEGA DETAIL beze změny z case study (stav k jejímu poslednímu `updated` 13. 9. 2026). | 30. 11. 2026 |
| **Nelze ověřit** | (1) podoba ovládání a přehledu v rozhraní Search Console (cesta v nastavení, upozornění, nabídka metrik); (2) samostatné ovládání pro jednu URL — nápověda popisuje rozsah služeb a podstránek, ovládání po jednotlivých stránkách mimo Spojené království dodané zdroje neslibují (přepsání u podřízených služeb je celosvětové); (3) dopad odhlášení na návštěvnost a tržby — nápověda přehledu popisuje zobrazení, kliky ani tržby nepopisuje (to neznamená, že je přehled nemá); (4) osud historických dat po vyloučení; (5) územní dosah bodu 9 CMA. | — |

## Teze z fronty proti zdrojům

| Teze (fronta / revize plánu) | Zjištění | Co píšu |
|---|---|---|
| „Nasazuje se po dávkách“ neplatí | potvrzeno: blog (aktualizace 31. 8.) i nápověda — všechny weby od 31. 8. 2026 | oprava lead, FAQ 2, hranice, závěr |
| Ovládání po službách, podřízená služba může zvolit jinak | potvrzeno (nápověda: dědění, ruční přepsání, upozornění vlastníka domény) | nová sekce, FAQ 4 opravena („Zatím ne… všechno nebo nic“ bylo chybně) |
| Nemění účast v Merchant Center a Ads | potvrzeno | do sekce o ovládání |
| Vyřazený web nemůže být preferovaným zdrojem v Přehledu od AI a režimu AI (ne v Top Stories) | potvrzeno dokumentací preferovaných zdrojů (podmínka zahrnutí; Top Stories bez této podmínky) | do sekce o datech před odhlášením |
| Přehled výkonu jen zobrazení, bez Search Labs, bez dost zobrazení se neukáže | **zpřesněno (audit 1, nález 7):** nápověda 16984139 dokumentuje zobrazení odkazů, bez Search Labs, při nedostatku zobrazení se přehled nemusí ukázat; kliky ani tržby nepopisuje, nabídku metrik v rozhraní jsem neověřoval — „jen zobrazení“ jako vlastnost rozhraní potvrzené není | sekce o datech |
| 21. 10. doplněno do „Control what you share“ jako „existing option“ | potvrzeno changelogem; stránka uvádí „Applicable: site-wide“ | zmínka u srovnání nástrojů |
| CMA: zákaz penalizace (bod 9) | potvrzeno plným zněním | nahradit větu „v tiskové zprávě to není“ |
| CMA: 3. 12. 2026 a 3. 3. 2027 „po adresářích a stránkách“ | **zpřesněno:** po adresářích (4.a) spadá pod šestiměsíční lhůtu 3. 12. 2026; 3. 3. 2027 jen po stránkách (4.b) | dvě data správně rozdělit |
| CMA požaduje trénink i ukotvení; „dolaďování modelů“ opravit | potvrzeno bodem 3 (training and grounding) | „dolaďování“ nahrazeno tréninkem a ukotvením |
| Francouzská stížnost Alliance de la presse (volitelně) | neověřováno | vynecháno |

## Podmínky

| Tvrzení | Podmínky | Konzistence | Výjimky | Primární zdroj |
|---|---|---|---|---|
| Vyloučení odebere web z AI funkcí Googlu | volba „Vyloučit…“ u služby; funkce Přehledy od AI, režim AI, generativní funkce v Objevit | dědění: služba přebírá nastavení nejbližší nadřazené služby s ručním nastavením, jinak domény; podřízená služba může přepsat | projeví se obvykle za několik dní (1–2 dny, část později); podobný obsah jiných webů zůstává; nepřepisuje Merchant Center a Ads | answer/16908024 (en) |
| Nepoužije se jako signál hodnocení | ostatní části Vyhledávání | — | tvrzení Googlu; bod 9 CMA (od 3. 12. 2026) se na územní omezení bodu 2 výslovně neodkazuje, jeho dosah neposuzuji (C5b, poznámka k podkladům) | answer/16908024; CMA bod 9 |
| Trénink neřeší | na trénink Google-Extended (robots.txt) | Google-Extended neovlivní zahrnutí ve Vyhledávání | Google-Extended řeší i ukotvení v některých komerčních AI produktech | answer/16908024; gen-ai-controls |
| Preferované zdroje v AI funkcích | web musí být zahrnutý v ovládání | jen domény a subdomény | Top Stories bez podmínky | preferred-sources |
| Přehled výkonu v generativní AI | zobrazení odkazů na web v Přehledech od AI a režimu AI | — | bez Search Labs; nemusí se zobrazit při nedostatku zobrazení; kliky nápověda neuvádí | answer/16984139 |
| CMA povinnosti | výstupy pro uživatele ve Spojeném království (bod 2 pro body 3–8) | — | účinnost 3. 12. 2026, bod 4.b 3. 3. 2027 | CMA Notice 3. 6. 2026 |

### Doplnění tabulky podmínek po auditu 1

| Tvrzení | Podmínky | Konzistence | Výjimky | Primární zdroj |
|---|---|---|---|---|
| Dědění | dědí jen služba ponechaná v režimu dědění; ruční volba může být zahrnutí i vyloučení | předpona URL váže protokol, hostitele a cestu | rozsah služby ≠ vyloučení jediné URL | answer/16908024 (en) |
| Výchozí hodnoty | základní výchozí = zahrnout; služba s nadřazenou službou ve výchozím stavu dědí | děděné vyloučení ≠ zahrnutí | — | answer/16908024 (en) |
| Kombinace ovládání | obsah dostupný Googlebotu a indexovatelný; výsledné nastavení rozsahu v Search Console | u varianty se zakázaným Google-Extended a AI funkcemi nutné výsledné zahrnutí | povolení použití ≠ záruka zobrazení | gen-ai-controls |
| Google-Extended | trénink a ukotvení „certain commercially available“ AI produktů; pravidla v robots.txt | zahrnutí ve Vyhledávání nemění | rozsah cest pravidla podklady neurčují | gen-ai-controls |
| nosnippet / max-snippet / data-nosnippet | text, náhled, přímý vstup pro Přehled od AI a režim AI; data-nosnippet pasáž | — | ≠ vyloučení všech odkazů a obsahu služby | gen-ai-controls |
| Preferované zdroje | doména nebo subdoména; uživatel si zdroj vybere; jazyk a lokalita s dostupnou funkcí; zahrnutí v ovládání | — | Hlavní události bez podmínky zahrnutí | preferred-sources |
| CMA | definice Search Content (Googlebot / robot pro obecné vyhledávání); body 3–8 podle umístění příjemce výstupu, ne původu vydavatele; bod 7 jen AI funkce vyhledávání; bod 8 přiměřené kroky, přístup ke zdroji, uživatelský zážitek, vzhled, rozmanitost | bod 9 bez výslovného odkazu na bod 2 | platnost do 10. 10. 2030 s výhradou změny | CMA Notice |

## Interní odkazy (B2)

- Ponechány: `jak-vypnout-ai-overview` (refresh 31. 10., odpověď sedí), `ai-crawler-robots-txt`, `case-study-megadetail-ai-navstevnost`.
- Nově: `jak-google-vybira-zdroje-ai-odpovedi` (run 7, dva audity), `co-vypne-ktery-opt-out` (odpověď sedí s gen-ai-controls; kandidát
  fronty kvůli nové dokumentaci, ne kvůli nepravdě).
- **Odebrány:** `gsc-ai-segmenty-mereni` a `mereni-ai-mode-limity` (otevřené vady ve frontě) → místo nich nápověda.

## CTA

Ponechán závěrečný odstavec z bloku nabídek 30. 11. (Monitoring na poptávku, Audit AI viditelnosti 3 600 Kč bez DPH v rozsahu
`audit.ts`, Pack); obsah beze změny.
