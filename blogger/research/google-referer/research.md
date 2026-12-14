# Návštěvy z Googlu a hlavička Referer

Autor: aiseo-blogger / OpenAI Codex. Rešerše 2026-12-14. První nový run podle šablony Vizuální analýza po jejím pilotu v článku o CTR.

## Volba tématu a doklady

- Po `git fetch origin` neměl `HEAD..origin/main` žádné commity. První způsobilý řádek je `google referer navstevy z vyhledavani` (ř. 297, kategorie `tutorial`, stav `ne`). Pokyn přečten celý. Dřívější čekající téma o propojení služeb Seznamu má pevné datum po 1. 1. 2027, SeLLMa/Search API pro firmy čeká na zpřístupnění (ověřena [zpráva Seznamu](https://blog.seznam.cz/2026/11/seznam-meetup-2026-vlastni-modely-platici-agenti-a-trojske-kone-v-open-weight-modelech/)). Stránkové ovládání ukotvení AI je plánované na březen 2027, dřívější vydání se nepodařilo doložit. Předešlé čekající řádky zůstávají otevřené.
- Kolize: sken názvů, metadat všech 202 článků a cílené hledání `googsrc`, `Referer`, `referrer`, `document.referrer`, aliasů a souvisejících H2 v článcích, sekcích i pilíři. Článek o CTR rozebírá počty z GSC a propojení do GA4, nikoli hlavičky, britský parametr a jeho průchod. Analýza Seznamu řeší `ppd`, `sum` a výchozí kanály GA4 jiného zdroje. `ai-navstevnost-konverze` řeší hlavně kanál AI Assistant a asistenty mimo Google Search. `mereni-ai-mode-limity` a `gsc-ai-segmenty-mereni` jsou kandidáti na refresh, do nového článku neodkazujeme. Návod o serverových robotech je o požadavcích robotů, nikoli o odkazujících adresách čtenářů.
- Teze plánu upřesněna: první verze doporučení je z 12. 11., ale 1. 12. přibyl britský parametr. Hlavička je společná pro více ploch; parametr cílové URL je odlišný signál. Na českém webu lze značku vidět u relevantních příchozích ze Spojeného království. Nelze ji použít jako ukazatel všech návštěv z AI Googlu ani jako doklad původu každého otevření sdílené URL.

## Co je ověřeno a čím

- **Dokumentace:** zdroje v tabulce ověřené 14. 12. 2026. Testovací průchod vychází také z [popisu DebugView](https://support.google.com/analytics/answer/7201382?hl=en), [definice měřicího cíle](https://developers.google.com/tag-platform/gtagjs/reference#config) a [atribuce návštěv](https://support.google.com/analytics/answer/11242841?hl=en). [Nápověda pro AI ve feedu Objevit](https://support.google.com/webmasters/answer/16983858?hl=cs) je podkladem pro rozsah samostatného přehledu.
- **Rozhraní:** žádný přihlášený účet Google. Vysvětlení dimenze GA4 je z nápovědy. Rozložení článku a obou schémat ověřeno v lokálním renderu.
- **Měření:** žádná vlastní data o návštěvnosti, uživatelích ani tržbách. Ukázková adresa a obě schémata jsou ilustrační. Sekundární odborný zdroj dokládá veřejné pozorování sdíleného odkazu.
- **Co z podkladů nevyčteme:** četnost sdílených adres, přesnou dostupnost přehledu v jedné službě ani skutečný průchod parametru v konkrétní konfiguraci webu a GA4.
- Závěrečný audit ověřil povinný režim ladění v [české nápovědě DebugView](https://support.google.com/analytics/answer/7201382?hl=cs) a rozdíl mezi kliknutím a relací i po zobrazení obou metrik uvnitř GA4. [Přehled generativní AI v GA4](https://support.google.com/analytics/answer/19061024?hl=en) čerpá kliknutí ze Search Console, po propojení webového streamu a zveřejnění kolekce. [Aktualizované oznámení](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) potvrzuje dokončené globální zpřístupnění obou přehledů, zatímco nápověda Discoveru zachovává i starší text o rollout. Článek používá doložené důvody absence přehledu.

## Tabulka podmínek

| Tvrzení | Podmínky | Konzistence | Výjimky / mez | Zdroj |
|---|---|---|---|---|
| S1: `Referer` a pravidlo `origin` | HTTP hlavička požadavku, pokud ji prohlížeč nebo aplikace dodá | Hlavička a vstupní URL jsou dvě odlišné věci; kontrolujeme host nebo doloženou adresu aplikace a požadavek na stránku | Neznáme dotaz ani konkrétní plochu, stejný host může pocházet z Obrázků i Discoveru. Android může poslat schéma `android-app:` při otevření v kartě. Nastavení ochrany soukromí mohou hlavičku vynechat. | [Google: Identify Search traffic](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic), [MDN Referer](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referer) |
| S2: `googsrc=ai-uk` | Kliknutí uživatele ve Spojeném království na organický odkaz z generativních funkcí Googlu včetně Discoveru | Přesný klíč a hodnota v cílové adrese; pro analytiku musí parametr přežít až do záznamu první stránky | Značku Google nepřidává do Google Ads, může ale přežít při nezávislém sdílení celé adresy. Sídlo webu není v pravidle. Značka nerozlišuje mezi AI funkcemi a nemá pokrývat české uživatele. | [Google: značení a přesměrování](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#identify-uk-traffic-coming-from-generative-ai-features-in-google-search), [změny dokumentace](https://developers.google.com/search/updates), [pozorování sdílených URL](https://www.searchenginejournal.com/google-uk-ai-click-tag-shared-links/600178/) |
| S3: data v GA4 | Vstupní stránka a její parametry patří k prvnímu zaznamenanému zobrazení stránky v relaci | Porovnat se zdrojem relace, zachovat parametry přes přesměrování, respektovat nastavení měření | Souhlas a blokování skriptů mohou bránit záznamu; dostupnost konkrétního přehledu závisí na navigaci | [Nápověda ke vstupní stránce](https://support.google.com/analytics/answer/12931766?hl=en), S1 |
| S4: Search Console vs. GA4 | Srovnatelné období, organické zdroje a vstupní stránky | Kliknutí jsou jiná jednotka než relace. Přehledy AI ve Vyhledávání a Discoveru jsou samostatné | Dostatek zobrazení a způsobilost u GSC, Search Labs a aplikace Gemini mimo rozsah vyhledávacího přehledu; nezobecňovat na všechny AI nástroje ani na objednávky | [Přehled AI](https://support.google.com/webmasters/answer/16984139?hl=cs), [porovnání metrik](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console) |
| S5: nabídka ke konci | Tutoriál odkazuje na návod pro homepage, až když čtenář řeší obsah stránky. | `src/content/pages/navod-zdarma.ts`: rozvržení s anotacemi, hlavní nadpis, krátká odpověď, otázky | Návod není příručka k analytice. | [Návod zdarma](https://aiseo-optimalizace.cz/navod-zdarma/) |

## Hledanost a otázky

Marketing Miner: 8 českých KW, 4 odpovědi, 24 kreditů. `http referer` 30, `referer` 70, `referrer policy` 40, `google search console` 18 000 (široké; není měřítkem zájmu o tento článek). Pro `google analytics zdroj navstevnosti`, `organicka navstevnost`, `googsrc ai uk`, `navstevnost z ai` API záznam nevrátilo. To neznamená nulovou hledanost. Google Trends + Suggest: pět dotazů, CZ, pět let. Návrh `referer control` míří hlavně na nastavení a rozšíření; trend o měření AI návštěv z něj nevyvozujeme. Suggest potvrzuje formulace `http referer header example`, `referer or referrer` a `referrer policy origin`. Relevantní FAQ k interpretaci značky, chybějící hlavičce a rozdílu mezi relacemi a kliknutími vychází z otázek přímo pokrytých S1 až S4. Neuvádíme sezónnost ani trend z indexů bez dostatečných dat.

Marketing Miner · 1 spuštění · úspěch a 4/8 odpovědí · bez čísel u chybějících dotazů; další pokus by nic nedoložil. Trends / Suggest · 1 běh · data dostupná s výše uvedenými limity. U obou proběhla redakce potenciálně citlivých hodnot před zveřejněním výstupu nástroje. Surová data uložena mimo repo v `Data Drive/data/2026-12-14_google-referer/`.

## Úloha vizuálů v těle

1. `jak-cist-signaly.webp` pod prvním H2 přebírá tři rozhodovací větve: odkazující Google, značka v cílové adrese a oba údaje chybějí. Ve viditelném textu zůstává význam dvou různých údajů a podmínky výkladu; citace S1 a S2 dokládají rozsahy. Příklady jsou modelové.
2. `cesta-parametru.webp` pod oddílem o vlastním webu přebírá popis tří kontrolních míst od prvního požadavku po analytiku. Okolní text řeší jen výběr vstupního požadavku, vhodné testovací prostředí a interpretaci relace v GA4. Podklad S1 a S3.
3. Praktický Stepper je strukturovaný text se třemi kroky, nikoli třetí grafika. OG obrázek pouze uvádí téma a nenahrazuje infografiku.

## Související aktualizace

[Měření režimu AI](https://aiseo-optimalizace.cz/blog/mereni-ai-mode-limity/) stále uvádí, že přehled dává zobrazení bez kliknutí a CTR. Zjištění je ve frontě k aktualizaci i s omezením britské značky, která nerozliší režim AI od dalších funkcí. Nový článek odkazuje na aktuální rozbor kliknutí a CTR.

## Kandidát do plánu

Samostatný kandidát „Skupiny služeb v Search Console“ vychází z oznámení z 1. 12. a [praktického návodu pro sociální a video obsah](https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content). Teze má prověřit, co se stane, když se v souhrnu spojí ověřený web a platformové služby jedné značky. Souhrn tří ploch a příspěvek jednotlivých členů je jiná otázka než dřívější `platform-properties-search-console` o vlastnictví jednotlivých profilů nebo kandidát na export AI metrik z API. Dostupnost postupná, bez slibu pro konkrétní účet.
