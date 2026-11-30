# Research — jak-google-vybira-zdroje-ai-odpovedi (run 7 série 2, 30. 11. 2026)

Řádek plánu `google atribuce a faktickost ai funkci` (zapsán v runu 6 téže série z changelogu dokumentace Googlu). Dva
řádky nad ním mají ⏰ s podmínkou, která ještě neplatí (Seznam AI po 1. 1. 2027, SeLLMa API po zpřístupnění), proto je
tohle první splnitelný volný řádek. Kategorie `analysis`.

## Co je ověřeno a čím (Z16)

| Vrstva | Čím | Datum |
|---|---|---|
| **Dokumentace** | Google Search Central, *Attribution and factuality in Search generative AI features* (developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality, „Last updated 2026-11-24“, jen anglicky — `hl=cs` vrací tentýž text): výběr a odkazování zdrojů (čtyři kroky), kontroly před zobrazením, průběžné hodnocení, opravy, doporučení pro weby, řešení problémů. *Control how your content is used for generative AI at Google* (…/fundamentals/gen-ai-controls, „Last updated 2026-11-24“): trénink × ukotvení, ovládací prvky (Search generative AI control, Google-Extended, GoogleOther, nosnippet / data-nosnippet / max-snippet, noindex), sdílený signál `__usage_ai-training` „in early 2027“. *AI features and your website* (…/appearance/ai-features, „Last updated 2025-12-10“): technické podmínky, žádná zvláštní strukturovaná data, zobrazení není zaručené. Nápověda Search Console *Ovládání generativní AI ve Vyhledávání* (support.google.com/webmasters/answer/16908024, `hl=cs` i `hl=en`): od 31. 8. 2026 pro všechny weby, Nastavení > Generativní AI ve Vyhledávání, tři volby (zahrnout — výchozí, vyloučit, zdědit), vyloučení do 1–2 dnů, někdy déle; není signálem pro hodnocení. Nápověda *Přehled výkonu v generativní AI (Vyhledávání)* (answer/16984139, `hl=cs`): zobrazení v Přehledech od AI a režimu AI, pro všechny weby od 31. 8. 2026. Changelog dokumentace (developers.google.com/search/updates): 24. 11. 2026 obě nové stránky, důvod „how Search generative AI features select and link to sources“. | 30. 11. 2026 |
| **Rozhraní** | — (Search Console ani výsledky Vyhledávání jsem neověřoval; odkaz „Feedback“ pod odpovědí AI a názvy v nastavení přebírám z dokumentace a nápovědy) | — |
| **Měření** | GSC aiseo-optimalizace.cz 1. 9.–28. 11. 2026: „přehled od ai“ 170 zobrazení (pozice 5,7, 1 klik), „co je přehled od ai“ 157 (pozice 10,3); dotazy na výběr zdrojů nebo chybné citace web nezobrazuje. Marketing Miner 30. 11. 2026 (cs): „režim ai google“ 1 200/měs (+4 921 % meziročně, vrchol 5/2026), „ai overview“ i „ai overviews“ 390/měs (+24 %, vrchol 7/2026), „přehled od ai“ 120/měs (+43 %, vrchol 5/2026); 21 dalších variant (např. „přehled od ai zdroje“, „přehled od ai chyba“, „jak google vybírá zdroje“, „režim ai zdroje“) bez dat — to není nulová poptávka. | 30. 11. 2026 |
| **Nelze ověřit** | (1) váhy signálů, podle kterých Google odkazy vybírá — dokumentace jmenuje druhy signálů (relevance, kvalita, rozvržení, různorodost), ne jejich poměr; (2) jak často odpovědi obsahují chybu nebo chybnou atribuci — dokumentace žádné číslo neuvádí a sekundární studie (např. 4 326 dotazů, 85 % / 91 %) Google zpochybnil, do článku je nedávám; (3) jestli režim AI dostává jako první krok úryvky z výsledků stejně jako Přehled od AI — dokumentace ten krok výslovně popisuje jen u Přehledu od AI při vyhledávání na webu; (4) česká podoba odkazu „Feedback“ ve výsledcích. | — |

## Teze z plánu proti zdrojům

| Teze (sloupec C) | Zjištění | Co píšu |
|---|---|---|
| Nová dokumentace 24. 11. 2026 popisuje, jak AI funkce vybírají a odkazují zdroje | potvrzeno: sekce *How sources are selected and linked* (čtyři kroky) | jádro článku |
| „přečíst celé, česky shrnout, nic nepřidávat“ | obě stránky přečtené celé; článek zůstává u dokumentace, sekundární studie o přesnosti vynechány | shrnutí s odkazem na primární zdroj, žádná čísla mimo dokumentaci |
| Kolize s `jak-ai-cituje-zdroje`, `jak-se-dostat-do-ai-odpovedi`, `ai-citace-atribuce-napric-modely` | `jak-ai-cituje-zdroje` srovnává platformy podle analýz, oficiální postup Googlu ani řešení chybné citace nemá; `ai-citace-atribuce-napric-modely` je v plánu sloučený do téhož článku; `jak-se-dostat-do-ai-odpovedi` je rozcestník | nový článek: oficiální popis Googlu + co dělat při chybné citaci; na srovnání platforem jen odkaz |
| Stránku o ovládání řeší fronta refreshů | potvrzeno (kandidát 30. 11. ve `REFRESH_QUEUE.md`) | v článku jen řádek „část stránky se nemá zobrazovat“ a odkaz na `co-vypne-ktery-opt-out` |

## Podmínky

| Tvrzení | Podmínky | Konzistence | Výjimky | Primární zdroj |
|---|---|---|---|---|
| Stránka může být podpůrným odkazem v Přehledu od AI nebo v režimu AI | indexovaná · způsobilá k zobrazení ve Vyhledávání s úryvkem · splňuje technické požadavky · **web účinně zahrnutý** v ovládání generativní AI v Search Console | služba s nadřazenou službou má ve výchozím stavu „zdědit“ — rozhoduje nejbližší nadřazená služba s ručně změněným nastavením, jinak doménová služba nejvyšší úrovně; zdědit lze i vyloučení; platí i pro vnořené předpony a subdomény | splnění podmínek zobrazení nezaručuje | gen-ai-attribution-factuality; ai-features; answer/16908024 (en má přednost) |
| Vyloučení webu v Search Console | volba „Vyloučit odkazy a obsah…“: obsah se nezobrazí, nebude odkazovaný ani použitý k ukotvení; žádná návštěvnost ani zobrazení z těchto funkcí | podřízená služba může zděděné nastavení přepsat | obvykle několik dní, 1–2 dny po aktivaci, část obsahu později (mezipaměť); není signálem pro hodnocení ani zahrnutí jinde ve Vyhledávání; netýká se tréninku; nepřepisuje účast v Merchant Center a Google Ads | answer/16908024 (en) |
| U Přehledu od AI model nejdřív dostane úryvky z výsledků | jen **Přehled od AI při vyhledávání na webu**: systém zkontroluje relevanci vrácených výsledků a úryvky z nich dá modelu jako základ | — | Discover: obsah pomáhá najít čerstvé, relevantní informace podle zájmů uživatele | gen-ai-attribution-factuality |
| Model může spustit další vyhledávání (query fan-out) | „may“ — jedno nebo víc souvisejících vyhledávání k dílčím částem dotazu | — | ne vždy | gen-ai-attribution-factuality |
| Odkazuje na stránky, které tvrzení odpovědi podporují | odpověď syntetizuje z nalezených výsledků (ukotvení), cituje a odkazuje stránky podporující informace (corroboration) | — | — | gen-ai-attribution-factuality |
| Které odkazy a jak se zobrazí | rovnováha signálů relevance a kvality z řazení, přehledného rozvržení na počítači i mobilu a různorodé sady zdrojů | — | formy podle dokumentace: ikony odkazů v textu, seskupené karty zdrojů, rozbalovací karusely — **jen dokumentace, rozhraní neověřeno** (v článku připsáno dokumentaci) | gen-ai-attribution-factuality |
| Google odpověď neukáže | citlivá témata s vyšší laťkou: riziko pro bezpečnost, porušení pravidel, chybějící spolehlivá shoda (příklady: YMYL, čerstvé zprávy s malým pokrytím) | — | — | gen-ai-attribution-factuality |
| Odpověď se ověřuje proti zdrojům | webové výsledky, datové zdroje (data feeds), Knowledge Graph | — | — | gen-ai-attribution-factuality |
| Nahlášení chybné atribuce | doporučení Googlu: zpětná vazba k dané odpovědi; umístění (odkaz Feedback přímo pod odpovědí) **jen podle dokumentace**, český název a poloha prvku neověřené | — | Google zpětnou vazbu posoudí, jestli je zásah potřeba a proveditelný | gen-ai-attribution-factuality |
| Oprava vlastní stránky | upravit stránku; Google změnu převezme při dalším procházení; lze požádat o opětovné procházení | — | — | gen-ai-attribution-factuality |
| Naléhavý případ | nástroj Odstranění: stránka zmizí z Vyhledávání asi na 6 měsíců | platí pro **celé Vyhledávání**, ne jen pro AI funkce | — | gen-ai-attribution-factuality |
| Obsah připsaný jinému webu | syndikace: požádat partnery o zablokování indexace jejich kopie; kopírování bez svolení: případně žádost podle DMCA | — | „may be able to“ — DMCA jen jako možnost | gen-ai-attribution-factuality |
| Omezení části stránky | konkrétní pasáž: data-nosnippet · délka úryvku: max-snippet · celá stránka bez úryvku: nosnippet; nosnippet a max-snippet umožní vyloučit obsah jako přímý vstup pro Přehled od AI a režim AI | platí pro celé Vyhledávání (úryvky) | projeví se až po novém procházení a zpracování (dny až měsíce, lze požádat o procházení) | gen-ai-attribution-factuality; gen-ai-controls; ai-features |
| Datum stránky | neměnit datum, pokud se obsah podstatně nezměnil | — | — | gen-ai-attribution-factuality |
| Sledování | Přehled výkonu v generativní AI ukazuje zobrazení v Přehledech od AI a režimu AI | — | přehled se obvykle nezobrazí při nedostatku zobrazení, příčinou může být vyloučení webu; nezahrnuje experimenty Search Labs; Objevit má samostatný přehled; kliky ani dotazy nápověda neuvádí (nehodnotit jako „nemá“) | gen-ai-attribution-factuality; answer/16984139 (jen cs, možný překlad AI) |

## Interní odkazy (přečtené před odkazem, B2)

- `query-fan-out-ai-mode` — odpověď a úvod souhlasí s novou dokumentací (související vyhledávání = query fan-out) → odkaz u kroku 2.
- `blokovat-ai-odpovedi-gsc` — **odkaz vypuštěn po auditu 2:** ř. 28 a 62 „všechno nebo nic“ odporují nápovědě 16908024 (podřízená služba může nastavení přepsat), ř. 42 mluví o nasazování po dávkách (od 31. 8. 2026 pro všechny weby) → místo něj nápověda; nález zapsán do fronty.
- `co-vypne-ktery-opt-out` — rozdíly mezi ovládacími prvky souhlasí s gen-ai-controls → odkaz u omezení části stránky.
- `jak-ai-cituje-zdroje` — srovnání platforem (opraveno blokem FAQ/HowTo 30. 11.) → odkaz v sekci hranic.
- Sekce `/prehled-od-ai/` a `/ai-mode/` (admin) — rozcestníky funkcí.
- **Bez odkazu:** `gsc-ai-segmenty-mereni` (otevřený kandidát fronty: nápověda dnes uvádí jiné důvody chybějících dat) — místo něj přímo nápověda Search Console.

## CTA

Analysis → Audit AI viditelnosti (3 600 Kč bez DPH, cena jen v textu). Uzavřený výčet podle `src/content/pages/audit.ts`
(30. 11. 2026): co o značce říkají ChatGPT, Perplexity a Přehled od AI (Přehled od AI přes Marketing Miner), přístup AI
robotů, indexace a robots.txt, strukturovaná data, citovatelné odpovědi a obsahové mezery. Nastavení Search Console
audit nekontroluje (bez přístupu do účtu klienta) → v CTA nezmiňovat.

## Klíčová slova

Hlavní: „jak google vybírá zdroje pro přehled od ai“ (bez dat, popisné). Podpůrná s daty: „přehled od ai“, „režim ai google“,
„ai overview“. Long-tail pro FAQ: chybná citace, nahlášení, obsah připsaný jinému webu, datum stránky, zvláštní
strukturovaná data, omezení části stránky.
