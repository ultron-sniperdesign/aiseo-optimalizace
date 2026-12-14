# Verdikt – OPRAVIT PŘED PUBLIKACÍ

**14. 12. 2026 · aiseo-blogger / OpenAI Codex**

Dvě opravy podmiňují publikaci. Návod vynechává nutnou aktivaci ladění GA4 a tvrzení o tom, kde lze zobrazit kliknutí, přehlíží změnu z 10. prosince. Obě mobilní schémata mají vlastní úlohu a nabídka popisuje obsah odkazovaného návodu věrně.

Samostatný průchod nad `tmp/google-referer/clanek-rev.mdx`, SHA-256 `1ee06fdd393efa578ea1fb8e25dfa093318be24c1772e8ad9c8f258bbf8cc395`, dodanými mobilními PNG a rešerší `research.md`. Předchozí posudky ani vypořádání jsem při tomto průchodu nečetl. Čísla řádků se vztahují k uvedené verzi MDX.

## Nálezy

### B1 [BLOCKER] DebugView vyžaduje předem zapnutý režim ladění

**Místo (ř. 77)** „V testovací službě ověřte v DebugView, zda má první zaznamenané zobrazení stránky v relaci (`page_view`) v adrese `page_location` hodnotu `googsrc=ai-uk`.“

**Důvod a ověření.** Samostatná testovací služba režim ladění sama nezapne. Čtenář, který provede popsané kroky, může mít správně odeslaný `page_view`, ale v DebugView událost neuvidí a bude řešit souhlas či blokování skriptů. Česká i anglická nápověda požaduje aktivaci ladění před sledováním událostí. Česká nápověda potvrzuje i cestu k nástroji a výběr zařízení. [DebugView v češtině](https://support.google.com/analytics/answer/7201382?hl=cs) · [Anglická nápověda](https://support.google.com/analytics/answer/7201382?hl=en)

**Přesná oprava.** Na ř. 65 vložit před první návštěvu „Na testovacím zařízení zapněte režim ladění, například přes Google Tag Assistant.“ Na ř. 77 změnit první větu na „V testovací službě otevřete Administrátor → Zobrazení dat → DebugView a vyberte testovací zařízení. Otevřete první událost `page_view` v relaci a v parametru `page_location` ověřte dvojici `googsrc=ai-uk`.“ Poslední větu nahradit „Pokud událost chybí, ověřte režim ladění, vybrané zařízení, zapisování do testovací služby, souhlas s měřením a případné blokování skriptů.“

### B2 [BLOCKER] Kliknutí ze Search Console lze zobrazit také v GA4

**Místo (ř. 85)** „Když člověk klikne a stránku zavře před spuštěním měření, může být kliknutí vidět jen v Search Console.“

**Důvod a ověření.** Rozdíl mezi zdrojovým kliknutím a zaznamenanou relací je správný. Tvrzení o zobrazení „jen v Search Console“ přestalo platit 10. prosince. Po propojení služby Search Console s webovým datovým streamem GA4 nabízí GA4 přehled Generative AI z dat Search Console pro Přehledy od AI a režim AI. Kolekce Search Console musí být v GA4 zveřejněná. Kliknutí v přehledu patří k datům Search Console, i když je člověk vidí v GA4 a webová značka pro tento příchod relaci nezaznamenala. FAQ na ř. 32 rozlišuje metriky a žádnou výlučnost netvrdí. [Novinky Google Analytics z 10. 12.](https://support.google.com/analytics/answer/9164320?hl=en) · [Podmínky a rozsah přehledu Generative AI](https://support.google.com/analytics/answer/19061024?hl=en) · [Propojení obou služeb](https://support.google.com/analytics/answer/10737381?hl=en)

**Přesná oprava.** Nahradit první větu na ř. 85 tímto zněním a připojit odkaz na nápovědu k přehledu Generative AI. „Když člověk klikne a stránku zavře před spuštěním měření, Search Console může kliknutí započítat i bez zaznamenané relace. Po propojení Search Console s webovým datovým streamem GA4 můžete kliknutí z Přehledů od AI a režimu AI zobrazit také v přehledu Generativní AI v GA4, pokud máte zveřejněnou kolekci Search Console. Přehled tam zobrazuje data ze Search Console odděleně od relací měřených na webu.“

### W1 [WARNING] Test musí projít skutečným přesměrováním

**Místo (ř. 65, 69–70 a 90–91)** „Otevřete jako první stránku nové relace zkušební adresu, například `/produkt/?googsrc=ai-uk`.“ Schéma následně žádá kontrolu po přesměrování a Stepper odkazuje na serverový záznam.

**Důvod a ověření.** Pokud ukázková cesta na webu rovnou otevře konečnou stránku, kladný výsledek neprověří přesměrování. Přímý první příchod z čistého profilu brání záměně s relací, ve které už bylo zobrazení jiné stránky. U webů s CDN, omezeným logováním nebo testovacím prostředím nemusí první požadavek ležet v dostupném serverovém záznamu. Pro test lze použít zachovaný záznam sítě prohlížeče. Pokud parametr přežije v adrese, ale chybí v doručeném `page_view`, konkrétní místo kontroly je konfigurace `page_location` a odstranění parametrů v GA4. [Dokumentace Googlu k přesměrování a značce](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) · [Relace v GA4](https://support.google.com/analytics/answer/9191807?hl=en) · [Uchování požadavků v DevTools](https://developer.chrome.com/docs/devtools/network/reference/#preserve-log) · [Odstranění parametrů v GA4](https://support.google.com/analytics/answer/13544947?hl=en)

**Přesná oprava.** Na ř. 65 použít místo první věty „V čistém profilu prohlížeče otevřete zkušební adresu s `googsrc=ai-uk`, která skutečně prochází přesměrováním, například původní adresu přesunutého produktu. Použijte stejnou trasu jako při běžné návštěvě.“ Zachovat testovací službu a vložit pokyn k ladění z B1. Před ř. 75 doplnit „První a poslední požadavek na dokument můžete porovnat i v panelu Network po zapnutí Preserve log.“ Za ř. 77 přidat „Jestli značka v cílové adrese zůstane, ale chybí v `page_location`, zkontrolujte, jak značka GA4 sestavuje adresu stránky a zda služba parametr z měření neodstraňuje.“

### W2 [WARNING] Ve srovnání britského vzorku je třeba určit výběr relací a plochu kliknutí

**Místo (ř. 85 a 92)** „Pokud srovnáváte britský vzorek, v příslušném přehledu vyberte Spojené království…“ a „Požadavky se značkou vezměte ze serverových záznamů, relace z GA4 a kliknutí z dostupného přehledu AI v Search Console.“

**Důvod a ověření.** V prohlížeči se značka může přenést i návštěvníkovi mimo Spojené království a běžný přehled GA4 bez filtru zahrne i relace bez značky. Na druhé straně se stejnou značkou označuje Google i generativní odkazy z Objevit, které chybějí ve vyhledávacím přehledu. Podmínka srovnatelného rozsahu, kterou uvádí už rešerše S4, se do závěrečného postupu nedostala. Filtr země a soulad adres zlepší porovnatelnost skupin. Sdílení značky i rozdílné metriky pořád brání přesnému párování. [Pokyny Googlu k výběru parametru](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#identify-uk-traffic-coming-from-generative-ai-features-in-google-search) · [Dimenze země v GA4](https://support.google.com/analytics/answer/12948931?hl=en) · [Přehled Vyhledávání](https://support.google.com/webmasters/answer/16984139?hl=cs) · [Přehled Objevit](https://support.google.com/webmasters/answer/16983858?hl=cs)

**Přesná oprava.** Na ř. 85 za úvod z B2 vložit „Pro britský vzorek vyberte v GA4 relace ze Spojeného království s parametrem `googsrc=ai-uk` ve vstupní adrese. V Search Console nastavte stejnou zemi v dostupných přehledech generativní AI pro Vyhledávání a Objevit a výsledky obou přehledů označte zvlášť. Vstupní adresy přiřaďte ke kanonickým adresám v Search Console.“ Zachovat shodné období, časová pásma a zákaz vykládat rozdíl jako chybějící návštěvy. V kroku na ř. 92 nahradit první větu textem „Ze serverových záznamů vezměte požadavky na vstupní stránky se značkou, z GA4 relace se značkou ve vstupní adrese a ze Search Console kliknutí podle jednotlivých přehledů.“

### W3 [WARNING] Česká i anglická nápověda k Objevit uvádějí dvě různá sdělení o dostupnosti

**Místo (ř. 83)** „U feedu Objevit nápověda zmiňuje i postupné zpřístupňování.“

**Důvod a ověření.** Odstavec nápovědy opravdu zachoval větu o postupném nasazování, ale nahoře tatáž stránka datuje celosvětovou dostupnost k 31. srpnu 2026. Totéž datum uvádí aktualizace oficiálního oznámení obou přehledů. Text teď cituje jen starší vysvětlení a čtenář může pár měsíců po nasazení neprávem čekat na zpřístupnění. Malý počet zobrazení a vyloučení webu jsou doložená vysvětlení. [Česká nápověda k Objevit](https://support.google.com/webmasters/answer/16983858?hl=cs) · [Anglická nápověda k Objevit](https://support.google.com/webmasters/answer/16983858?hl=en) · [Aktualizované oznámení přehledů](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)

**Přesná oprava.** Poslední větu o postupném zpřístupňování vypustit. Předcházející větu o nízkém počtu zobrazení a vyloučení webu ponechat. Pro tuto diagnostiku stačí.

### T1 [TIP] Pojmenovat rozsah značky přímo v krátké odpovědi a ve schématu

**Místo (ř. 5, 45 a druhá karta prvního schématu)** „organický odkaz z funkce AI“ a „organická kliknutí z funkcí AI“.

**Důvod a ověření.** Krátká odpověď má 52 slov, začíná definicí, pokrývá organické kliknutí, území i sdílení a obstojí formálně. Samostatně vytržený blok i karta však ponechávají „funkci AI“ bez hranice. Dokumentace spojuje značku s generativními funkcemi Vyhledávání Google včetně Objevit. Rozsah vymezený na ř. 55 má význam i pro čtenáře, který skončí u prvního obrázku nebo dostane jen citaci krátké odpovědi. [Rozsah značky v dokumentaci Googlu](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#identify-uk-traffic-coming-from-generative-ai-features-in-google-search)

**Přesná oprava.** Navržená krátká odpověď má 53 slov. „Referer je hlavička HTTP s údajem o odkazující stránce. U webového Vyhledávání Google může obsahovat jen původ, například https://www.google.com/. Z něj typ výsledku nepoznáte. Google přidává googsrc=ai-uk při kliknutí ve Spojeném království na organický odkaz v Přehledu od AI, režimu AI nebo generativní funkci feedu Objevit. Značka může zůstat i ve sdíleném odkazu.“ Na druhé kartě použít „Google ji přidává k organickým kliknutím z generativních funkcí Vyhledávání a Objevit ve Spojeném království.“ V `alt` na ř. 45 vymezit stejné dvě plochy.

### T2 [TIP] Dvě FAQ lze zkrátit podle šablony a zpřesnit jejich účel

**Místo (ř. 23–26)** První odpověď končí větou „Název HTTP hlavičky se píše Referer.“ Druhá k otázce na jednotlivou návštěvu pokračuje „Pokud je přehled generativní AI ve Vyhledávání pro váš web dostupný, Search Console v něm ukazuje kliknutí z Přehledu od AI a režimu AI společně.“

**Důvod a ověření.** První dvě odpovědi mají pět a čtyři věty. Šablona `ARTICLE_TEMPLATE.md` doporučuje 1–3 věty. První odpověď znovu vysloví název hlavičky, druhá může přehled souhrnných dat zřetelněji odlišit od rozpoznání jediné návštěvy. Ostatní tři odpovědi se vejdou do rozsahu a dávají smysl samostatně. [MDN k hlavičce HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referer) · [Rozsah a agregace přehledu](https://support.google.com/webmasters/answer/16984139?hl=cs)

**Přesná oprava.** Ř. 24 „Hlavička Referer uvádí údaje o odkazující stránce a může chybět. Podle nastavení může obsahovat i cestu a parametry odkazující adresy. U webového Vyhledávání Google pravidlo origin ponechá jen původ, například https://www.google.com/.“ Ř. 26 „Samotná doména google.com typ výsledku u jednotlivé návštěvy nerozlišuje. Pokud máte přístup k přehledu výkonu v generativní AI ve Vyhledávání, Search Console v něm uvádí souhrnná organická kliknutí z Přehledů od AI a režimu AI. Experimenty v Search Labs přehled vynechává.“

## Co při kontrole obstálo

- **První mobilní vizuál `jak-cist-signaly-rev-mobil.png`**, rozměr 335 × 269 px. Otevřený obrázkový náhled ukázal tři čitelné karty bez ztracené diakritiky nebo ořezu. Obrázek přebírá rychlé rozhodnutí podle domény, značky a chybějících údajů. Popisek určuje, kde kterou hodnotu najít, a hlavní text přidává přesná omezení a příklad aplikace Google pro Android. Značka zůstávající ve sdílené adrese je doložená, žádný podíl sdílených návštěv článek nevyvozuje. [Dokumentace k hlavičce a parametru](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) · [Veřejně zaznamenané sdílení označených adres](https://www.searchenginejournal.com/google-uk-ai-click-tag-shared-links/600178/)
- **Druhý mobilní vizuál `cesta-parametru-rev-mobil.png`**, rozměr 335 × 227 px. Otevřený obrázkový náhled ukázal čitelné tři uzly a pořadí vyznačené šipkami. Schéma přebírá mapu kontrolních míst od prvního požadavku přes konečnou adresu až po GA4. Text vedle něj poskytuje podmínky výběru požadavků a analytického ověření. `alt` přenáší tatáž tři místa. Případná úprava Stepperu má vyšší hodnotu než přidávání dalších grafických instrukcí. [Definice vstupní stránky GA4](https://support.google.com/analytics/answer/12931766?hl=en)
- **Jazyk a SEO.** Titulek pro výsledky vyhledávání má 46 znaků a začíná klíčovým spojením. Popis má 140 znaků a obě slíbená schémata jsou v článku. Pět H2 kombinuje zvýrazněný pojem a pointu, úvod otevírá příklad z logu a FAQ má pět skutečných otázek. `jazyk-check.py` i `kontrola-komponent.py` doběhly s nulou nálezů. Návazný článek o kliknutích a CTR odpovídá odkazovanému lokálnímu slugu. Živou odpověď této konkrétní adresy se při průchodu nepodařilo ověřit.
- **Nabídka na ř. 95.** Podmínka „Pokud po kontrole měření upravujete i hlavní stránku…“ přesně určuje, komu odkaz pomůže. Živá stránka i `src/content/pages/navod-zdarma.ts` potvrzují anotovaný vzor a tři uvedené části. Znění nepřisuzuje PDF pomoc s konfigurací měření. Workflow pro tutoriál Návod zdarma výslovně připouští. [Živá nabídka Návod zdarma](https://aiseo-optimalizace.cz/navod-zdarma/)

Kontrola se vztahuje na zadanou verzi a dodané mobilní výřezy. Zobrazení finální stránky při 375 px a chování v přihlášeném GA4 nebylo součástí ověření. Pro praktický postup byly použity primární zdroje, nikoli data návštěvníků.
