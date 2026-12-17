# VERDIKT — OPRAVIT PŘED PUBLIKACÍ

Samostatný audit C5, krok 1 · 17. 12. 2026 · aiseo-blogger / OpenAI Codex

Posouzen `tmp/openai-pixel-souhlas/draft.mdx`, SHA-256 `ab11e1c209f7bf93dae75f61597a3f078673ceb531e420bc952f57f3f3a1fe29`, a jeho `research.md`. Funkce Ads Manageru a Upgates posuzuji podle veřejné dokumentace. Kontrola konceptu proběhla bez přihlášení a bez odeslání měřicích dat.

## Zásadní nálezy

### 1. [BLOCKER] Konverze musí být ke kampani připojená před měřenou návštěvou

> „…odpovídat konverzi nastavené u kampaně a OpenAI ji musí v příslušném časovém okně spojit s proklikem.“ (`draft.mdx`, ř. 88)
>
> „…ve správci reklam zvolte odpovídající konverzní událost pro kampaň.“ (FAQ, ř. 28)

Uvedené podmínky připouštějí výklad, že stačí ke kampani dodatečně připojit správnou událost. Příručka pro reporty vyžaduje nastavení před začátkem návštěvnosti a výslovně říká, že se po opravě chybné konfigurace starší události zpětně nedoplní. Příručka k řešení problémů rovněž rozlišuje libovolný a způsobilý proklik. Chybějící podmínka je i v `research.md`, ř. 27. [Přehled výkonu v Ads Manageru](https://help.openai.com/en/articles/20001214-measuring-campaign-performance-in-ads-manager), [řešení problémů s měřením, otázka 5](https://help.openai.com/en/articles/20001604-troubleshooting-conversion-tracking-for-chatgpt-ads)

**Oprava.** V odstavci i FAQ doplň připojení správné události ke kampani před spuštěním návštěvnosti. U řádku 88 uveď způsobilý proklik a po změně konfigurace doporuč ověřovat nové návštěvy. Zachovej vymezení na konverze po prokliku. Rešerše správně zaznamenává rozpor veřejných zdrojů o souhrnné metrice po zobrazení.

### 2. [BLOCKER] Výsledek souhlasového testu může zakrýt odeslání ze serveru

> „Pixel při zkušební akci před volbou ani po odmítnutí událost neposlal.“ (`draft.mdx`, ř. 177)
>
> „Pokud odesíláte nákupní události i přes Conversions API, ověřte, zda server respektuje souhlas. U povoleného přenosu ověřte odpověď služby. Zahrňte i odložené a opakované pokusy o odeslání.“ (ř. 187)

Závěrečný seznam lze celý odškrtnout i tehdy, když objednávka bez souhlasu odešla přes Conversions API. Úvod ke kontrole server zmiňuje, konkrétní důkaz pro odmítnutí a odvolání si ale čtenář musí domyslet. Prohlížeč síťové požadavky odeslané serverem neuvidí a deduplikace ponechá první kopii. Přijetí události u jednoho zdroje tak samo nepotvrdí chování obou cest. [Nápověda OpenAI k souhlasu a testování, otázky 5 a 9](https://help.openai.com/en/articles/20001604-troubleshooting-conversion-tracking-for-chatgpt-ads), [Conversions API a deduplikace](https://developers.openai.com/ads/conversions-api#deduplicate-browser-and-server-events)

**Oprava.** Do výsledku přidej podmíněnou položku pro serverový přenos. „Pokud používáte Conversions API, dohledal jsem každou zkušební objednávku podle času a ID v záznamech serveru i odesílací frontě. Před volbou, po odmítnutí a po odvolání souhlasu neodešel žádný požadavek ani opakovaný pokus. U objednávky se souhlasem jsem ověřil odpověď na požadavek.“ V odstavci doplň kontrolu aktuální volby těsně před odloženým odesláním. Pokud nabídneš `validate_only: true`, uveď, že ověří formát bez uložení události. [Odesílání událostí přes Conversions API](https://developers.openai.com/ads/conversions-api#send-events)

## Drobné nálezy

### 3. [WARNING] Spuštění testu ve správci reklam má přijít před samotným testem

> „Před otevřením e-shopu v čistém profilu spusťte záznam v panelu Síť…“ (`draft.mdx`, ř. 171)
>
> „Podle návodu OpenAI spusťte test pro vybraný webový zdroj a zadejte adresu s nasazeným Pixelem.“ (ř. 183)

V pořadí článku čtenář nejdřív provede nákup a ověření ve správci reklam. Teprve pod kontrolním seznamem se dozví o otevření testovací relace. OpenAI váže označení `Test` na vybraný Pixel, kartu otevřenou z Ads Manageru a shodný protokol, hostitele a port. Například `shop.example.cz` a `checkout.example.cz` označují dva různé hostitele. Funkce `Test` nemusí být pro zvolený Web Pixel dostupná. [Postup testu Pixelu](https://developers.openai.com/ads/measurement-pixel#test-your-pixel-in-ads-manager), [řešení problémů s měřením, otázka 2](https://help.openai.com/en/articles/20001604-troubleshooting-conversion-tracking-for-chatgpt-ads)

**Oprava.** Přesuň před kroky podmínku „Je-li u vašeho Web Pixelu dostupná volba Test, spusťte ji ve správci reklam před zkušebním nákupem. Testovací akci proveďte v kartě, kterou správce reklam otevře.“ Doporuč zadat adresu na hostiteli, kde se `order_created` vyvolá, a zkontrolovat finální adresu po přesměrování. U odlišného hostitele nebo bez `Test` nech potvrzení požadavku v panelu Síť a důkaz přijetí u správného zdroje podle času, názvu a případně ID. Při vzorkování nebo zpoždění ponech stav přijetí otevřený, dokud není potvrzený. Jsou-li Pixel a CAPI společně napojené na zdroj, příjem z prohlížeče ověř podle kanálu `pixel_sdk`, pokud je v diagnostice dostupný. [Sledování přijatých událostí](https://developers.openai.com/ads/conversion-tracking#monitoring-events)

### 4. [WARNING] Zkouška před souhlasem má pokrýt i cookies a vysvětlit rozsah `false`

> „Vypnutý souhlas zastaví měřicí události. Načtení knihovny a odeslání události kontrolujte zvlášť.“ (`draft.mdx`, ř. 141)
>
> „V obou případech má přenos chybět.“ (ř. 171)

Odstavec správně odlišuje načtení knihovny od odeslání události. Zkouška v čistém profilu ale požaduje jen kontrolu přenosu. Kontrola cookies přichází až po odvolání. OpenAI přitom samostatně popisuje ukládání `__oppref` a `__obref` po souhlasu a blokování měřicích požadavků pomocí `false`. ÚOOÚ vztahuje požadavek předchozího souhlasu na uložení a čtení netechnických cookies i obdobné technologie. Absence nákupního požadavku vyhodnocení těchto operací nepokrývá. [Souhlas a chování SDK](https://developers.openai.com/ads/measurement-pixel#control-measurement-consent), [cookies podle ÚOOÚ](https://uoou.gov.cz/verejnost/qa-otazky-a-odpovedi/cookies)

**Oprava.** Ke kroku bez souhlasu přidej ověření, že se reklamní cookies nově neuložily, a že sledovaný prohlížeč neodeslal ani jiné měřicí události. U druhé varianty instalace omez popis `false` na chování Pixelu doložené výrobcem. U automatického párování doplň, že informace pro návštěvníka mají pokrýt skutečně předávané údaje a účel reklamního měření. [Použití konverzních dat a automatické párování](https://help.openai.com/en/articles/20001409-measuring-conversions-for-chatgpt-ads)

### 5. [TIP] Krátká odpověď může samostatně odpovědět i na ověření souhlasu

> „Parametry UTM v cílové adrese reklamy označí kampaň u návštěv, které zachytí vaše analytika.“ (`answer`, ř. 5)

Krátká odpověď má 43 slov a začíná definicí. Závěrečná věta přesouvá pozornost k UTM. Praktickou odpověď na ověření, které slibuje `seoTitle`, čtenář najde až ve třetí části. [Pravidlo pro krátkou odpověď a začátek článku](../../auditor-system.md)

**Oprava.** Poslední větu krátké odpovědi nahraď větou „Zopakujte zkušební nákup před volbou, po odmítnutí, po udělení a po odvolání souhlasu. Přijetí povolené události potvrďte u webového zdroje ve správci reklam.“ UTM má v těle vlastní schéma a FAQ.

### 6. [TIP] Odpověď o UTM potřebuje užší vymezení na popisované měření

> „Pro vyhodnocení nákupu v ChatGPT Ads připojte zdroj událostí z OpenAI Pixelu nebo Conversions API…“ (FAQ, ř. 28)

Samotné UTM jsou značky kampaně. Pro nativní konverzní události je uvedený postup v pořádku. Široké „pro vyhodnocení nákupu v ChatGPT Ads“ vyznívá jako výčet všech cest. OpenAI už popisuje také samostatné propojení GA4 v betě, které importuje souhrnné přehledy a má vlastní sloupec kampaně. [Propojení GA4 s Ads Managerem](https://help.openai.com/en/articles/20001562-connecting-google-analytics-4-to-ads-manager), [měření konverzí v ChatGPT Ads](https://help.openai.com/en/articles/20001409-measuring-conversions-for-chatgpt-ads)

**Oprava.** Začni poslední větu „Pro vlastní sběr nákupních událostí do webového zdroje ChatGPT Ads propojte OpenAI Pixel nebo Conversions API…“. Postup pro import GA4 se do tohoto návodu doplňovat nemusí.

### 7. [TIP] Kontrolní seznam má říct, že se znovu načítá stránka

> „Po obnovení měření zůstalo vypnuté.“ (`draft.mdx`, ř. 179)

Věta se dá přečíst jako „po obnovení měření“. Poznámka v modelu a třetí krok potvrzují, že se obnovuje stránka. [Třetí krok a model odvolání v konceptu](../../tmp/openai-pixel-souhlas/draft.mdx#L127)

**Oprava.** „Po obnovení stránky zůstalo reklamní měření vypnuté.“ Ve zkoušce ihned po odvolání lze zachovat podmínku, že dodatečnou akci má smysl spustit jen tehdy, když ji otevřená stránka skutečně měří.

### 8. [TIP] Nadpis uvnitř vizualizace potřebuje vlastní kotvu

> `<h3>Kdy Pixel odešle událost o nákupu?</h3>` (`draft.mdx`, ř. 109)

Šablona Vizuální analýza u nadpisů H3 uvnitř sazby vyžaduje vlastní `id`. Tři nadpisy H2 jsou na nejvyšší úrovni a používají předepsaný formát. [Šablona Vizuální analýza](../../ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md)

**Oprava.** Přidej H3 vlastní `id`, například `kdy-pixel-odesle-udalost`. Model, pořadí stavů i text nadpisu lze zachovat.

## Ověřené části

- Výchozí `true` bez předem zadaného `false` nebo uloženého odmítnutí, první `consent` před `init`, budoucí události po udělení, odstranění dvou uvedených cookies a žádné opětovné odeslání dříve blokovaných událostí odpovídají dokumentaci. Zápis minimálního `order_created` i podmínka pro `amount` a `currency` sedí. [OpenAI Pixel](https://developers.openai.com/ads/measurement-pixel), [schéma událostí](https://developers.openai.com/ads/supported-events)
- Deduplikace podle Pixel ID, názvu události a shodné hodnoty `event_id` v Pixelu a `id` v CAPI odpovídá dokumentaci. Tvrzení o automatickém párování mimo Japonsko i výhrada k neověřenému chování doplňku jsou opřené o primární zdroje. [Deduplikace v Conversions API](https://developers.openai.com/ads/conversions-api#deduplicate-browser-and-server-events), [automatické párování OpenAI](https://help.openai.com/en/articles/20001409-measuring-conversions-for-chatgpt-ads), [Upgates verze 37](https://www.upgates.cz/a/aktualizace-systemu-verze-37), [popis doplňku](https://doplnky.upgates.cz/detail/openai-gpt-ads)
- `seoTitle` má 56 znaků a začíná klíčovým slovem. Popis má 137 znaků. Slug odpovídá tématu a interní odkaz vede na relevantní článek o reklamě v AI odpovědích. Krátká odpověď i FAQ jsou ve frontmatteru.
- CTA používá přesný název **AI SEO Wireframe Pack** a směřuje na `/pack/`. Návrh struktury produktového detailu, dostupnost a parametry mají oporu v kapitole o produktu a v ukázce modulu. Text zůstává u návrhu stránky. [Produktový modul](../../../src/content/pages/pack.ts#L297)
- `jazyk-check.py` a `kontrola-komponent.py` našly 0 nálezů. Izolovaná kompilace těla MDX prošla. Ověření sazby a ovládání v hotové stránce patří do kroku D3.
