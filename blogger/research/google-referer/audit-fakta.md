# VERDIKT — OPRAVIT PŘED PUBLIKACÍ

Nezávislý audit faktů C2 k 14. 12. 2026 · aiseo-blogger / OpenAI Codex

Prověřené podklady `tmp/google-referer/clanek.mdx` (95 řádků), `research/google-referer/research.md` a obě mobilní infografiky ve skutečné šířce 335 px. Čísla řádků níže patří k auditu vstupního článku. Google dokumentuje, že britská značka patří do cílové URL a že ji přidává u organických kliknutí z generativních funkcí včetně Discoveru. Před publikací je potřeba doplnit podmínky, za nichž čtenář může správně vyložit hlavičku, obrázky a výsledky měření.

## Nálezy

### [BLOCKER] B1 — Krátká odpověď zobecňuje webovou podobu hlavičky i na aplikaci

**Místo (ř. 5, související FAQ ř. 24)** „Google ve Vyhledávání předává jen původ odkazující stránky, například google.com.“

**Důkaz.** Dokumentace Google uvádí pro webové vyhledávání např. `https://www.google.com/`, pro aplikaci Google na Androidu při otevření v kartě také dokumentovanou hodnotu začínající `android-app://com.google.android.googlequicksearchbox/`. Pro některá nastavení ochrany soukromí popisuje vynechání hlavičky. Pravidlo `origin` nastavuje Google, faktickou hodnotu posílá klient. V těle na ř. 51 už příklad výjimky je, samostatná krátká odpověď ho nemá zahrnutý do rozsahu své věty. FAQ věcně správně připouští absenci hlavičky, může však stejně přesně omezit příklad `origin` na webové vyhledávání. [Google Search Central, tabulka podle zdrojů a důvody prázdné hlavičky](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#how-google-search-sets-the-referer-header)

**Oprava.** V krátké odpovědi „Z webového Vyhledávání Google může prohlížeč poslat původ odkazující stránky, například `https://www.google.com/`.“ V FAQ ukázku uveď jako hodnotu z webového Vyhledávání, pokud klient hlavičku pošle. V ř. 51 lze zachovat stávající Android výjimku. Pokud se mění celá krátká odpověď, ponech v ní 40–60 slov a krátce připomeň i přenos značky sdílením.

### [BLOCKER] B2 — Infografika rozšiřuje značení na obecná kliknutí z AI v UK

**Místo (mobilní `jak-cist-signaly-mobil.png`, druhá karta a `alt` ř. 45)** „Značka pro kliknutí z AI v UK.“ V alternativním textu „označuje část kliknutí z AI ve Spojeném království“.

**Důkaz.** Přidání se podle Google vztahuje na organické odkazy v jeho generativních funkcích, například v Přehledech od AI, režimu AI a generativních funkcích v Discoveru. Google výslovně vylučuje odkazy Google Ads. Značka má ve všech těchto plochách stejnou hodnotu. Ruční otevření, přeposlání nebo jiné převzetí již označené adresy může parametr přenést i mimo Spojené království. Tělo na ř. 55–61 má tyto meze správně, samostatná karta vysvětluje sdílení, ale vynechává organiku a konkrétního poskytovatele. [Google Search Central, podmínky britského značení](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#identify-uk-traffic-coming-from-generative-ai-features-in-google-search) · [Doložený veřejný příklad souběhu sdílení a parametru](https://www.searchenginejournal.com/google-uk-ai-click-tag-shared-links/600178/)

**Oprava.** Na druhé kartě použij např. dvě krátké věty „Google ho přidává k organickým kliknutím ze své generativní AI v UK. Zůstává i v některých sdílených odkazech.“ Přizpůsob tomu `alt`, kde lze dopsat „včetně generativních funkcí v Discoveru“. V poslední větě `alt` zachovej přesné omezení, které už je v obrázku, např. „Pokud chybějí oba údaje, z těchto dvou stop původ neurčíte.“

### [BLOCKER] B3 — Kontrola GA4 potřebuje první zachycené zobrazení stránky v relaci

**Místo (ř. 69–77 a mobilní `cesta-parametru-mobil.png`, třetí karta)** „V GA4 můžete porovnat zdroj relace a rozměr vstupní stránky včetně parametrů.“ Na obrázku „Vidíte ji, pokud se měření spustilo?“

**Důkaz.** `Landing page + query string` obsahuje cestu a parametry prvního zobrazení stránky v relaci. GA4 nezakládá novou relaci jen kvůli nové kampani nebo zdroji. Čtenář může nejprve otevřít neoznačenou stránku a pak v téže relaci otevřít testovací URL s parametrem. Druhé zobrazení může přijít s označenou `page_location`, rozměr vstupní stránky relace ale zůstane stejný. Parametr může chybět i při spuštěném měření a správné adrese v prohlížeči, pokud konfigurace mění `page_location`, je vypnuté nebo posunuté výchozí odeslání `page_view`, případně je v GA4 nastavené odstranění daného parametru. Obecná zmínka o souhlasu a blokování skriptů v článku je správná a tyto případy nepokrývá. Rešerše v S3 první zaznamenané zobrazení uvádí. [Google Analytics, definice rozměru](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema) · [Google Analytics, zdroje a kampaně v aktivní relaci](https://support.google.com/analytics/answer/11242841?hl=en) · [Google Analytics, konfigurace zobrazení stránky](https://developers.google.com/analytics/devguides/collection/ga4/views?hl=en) · [Google Analytics, odstranění parametrů před sběrem](https://support.google.com/analytics/answer/13544947?hl=en)

**Oprava.** U rozměru „Vstupní stránka + řetězec dotazu“ uveď, že parametr musí být součástí prvního zaznamenaného `page_view` dané relace. Pro ověření otevři testovací URL jako první stránku nové relace. V testovací službě ověř např. v DebugView, zda `page_view` skutečně obsahuje `googsrc=ai-uk` v `page_location`. Pro kontrolu zpracovaných dat nápověda popisuje přehled „Akvizice návštěvnosti“ s primární dimenzí „Relace – zdroj / médium“ a sekundární dimenzí „Vstupní stránka + řetězec dotazu“. Zpracování přehledu může přijít se zpožděním. Souhlas a blokování skriptů ovlivňují i test. V grafice a alternativním textu použij otázku „Obsahuje značku první zaznamenané zobrazení stránky?“ [Google Analytics, DebugView](https://support.google.com/analytics/answer/7201382?hl=en) · [Google Analytics, přímo doložená kombinace dimenzí](https://support.google.com/analytics/answer/12931766?hl=cs) · [Google Analytics, aktuálnost dat](https://support.google.com/analytics/answer/11198161?hl=en)

### [BLOCKER] B4 — Samotné testovací prostředí záznam od produkčního GA4 neoddělí

**Místo (ř. 75)** „Proveďte test v testovacím prostředí, aby záznam nevstoupil do běžného vyhodnocení.“

**Důkaz.** Google tag posílá data do cíle určeného identifikátorem. Testovací kopie stránek se stejnou měřicí konfigurací tedy může poslat událost do produkční služby. Google popisuje samostatné nastavení, které vyloučí vývojářský provoz. Pouhé zapnutí režimu ladění záznam z běžných přehledů neodfiltruje. [Google tag, příkaz `config` a cíl sběru](https://developers.google.com/tag-platform/gtagjs/reference#config) · [Google Analytics, vyloučení vývojářského provozu](https://support.google.com/analytics/answer/13296662?hl=en)

**Oprava.** „Test proveďte v prostředí, které odesílá měření do samostatné testovací služby GA4.“ Takové nastavení umožní ověřit i poslední kartu schématu. Pro kontrolu samotného přesměrování stačí test, který neodesílá data do produkční analytiky.

### [BLOCKER] B5 — Přehledy Search Console závisejí na dostupnosti pro danou službu

**Místo (FAQ ř. 26, hlavní návod ř. 81 a shrnutí ř. 90)** „Kliknutí z generativních funkcí Vyhledávání sledujte společně v příslušném přehledu Search Console.“ „Pokud vyhodnocujete Discover, použijte jeho samostatný přehled.“

**Důkaz.** Google uvádí globální zpřístupnění, zároveň v obou nápovědách popisuje nedostatek zobrazení a možné vyloučení služby z generativních funkcí jako důvody, proč konkrétní přehled chybí. Přehled Vyhledávání slučuje podporované Přehledy od AI a režim AI. Nezahrnuje experimenty v Search Labs ani aplikaci Gemini. Generativní funkce v Discoveru mají vlastní přehled, odlišný od obecného přehledu Discoveru. Samotné sdílení karty Discover se do jeho kliknutí nezapočítá. Článek pro Vyhledávání správně odkazuje na souhrnný AI přehled. S4 už popisuje podmínky a obě plochy, v textu se dostupnost vytratila. [Search Console, přehled výkonu v generativní AI (Vyhledávání)](https://support.google.com/webmasters/answer/16984139?hl=cs) · [Search Console, přehled výkonu generativní AI (feed Objevit)](https://support.google.com/webmasters/answer/16983858?hl=cs)

**Oprava.** Doplnit „Pokud se vaší službě zobrazuje přehled výkonu v generativní AI ve Vyhledávání, najdete v něm společná data Přehledů od AI a režimu AI. Pro generativní funkce v Discoveru použijte jejich vlastní přehled. Chybějící přehled může znamenat málo zobrazení nebo vyloučení služby z funkcí.“ Odkázat přímo na obě české nápovědy. V FAQ zachovat podmínku „pokud je pro vaši službu dostupný“. V pasáži o rozsahu stačí jednou vymezit Search Labs a aplikaci Gemini.

### [WARNING] W1 — Zdroj relace nestačí k rozlišení placené a organické návštěvy

**Místo (H2 ř. 41, ř. 55 a 77)** „Z hlavičky Referer poznáte zdroj“ a praktická instrukce „porovnat zdroj relace“. Pozdější FAQ odlišný rozsah placené a organické návštěvnosti už zmiňuje.

**Důkaz.** Doména Google je vodítko k odkazující službě. Stejná hodnota hlavičky se používá pro více ploch. Samotná hodnota `google` v rozměru zdroje relace také neobsahuje médium. Google uvádí konkrétní protiargument k automatickému ztotožnění hlášené organiky se skutečnou organikou. Pokud Ads chybí automatické i ruční značkování, GA4 může placené návštěvy připsat organice. Zdroj relace může při přímém návratu vycházet z dřívějšího nepřímého kliknutí. Správná věta, že Google parametr do Ads nepřidává, řeší přidání, nikoli všechny důvody jeho přítomnosti v URL konkrétní návštěvy. [Google Search Central, shodné hodnoty napříč plochami](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#how-google-search-sets-the-referer-header) · [Google Analytics, placené příchody při chybějícím značení](https://support.google.com/analytics/answer/14452452?hl=en) · [Google Analytics, atribuce relací](https://support.google.com/analytics/answer/9191807?hl=en)

**Oprava.** V GA4 používej „zdroj / médium relace“. Ke společnému výkladu s URL přidej „Doména Google v hlavičce sama neurčí, zda šlo o organický výsledek nebo reklamu. Zdroj a médium v GA4 závisejí na údajích, které analytika získala, a na atribuci.“ Formulace „Vodítko ke zdroji z Googlu“ na první kartě obrázku už má správnou míru jistoty. Pokud se v článku přidá název výchozího kanálu, Google řadí organická kliknutí z Přehledů od AI a režimu AI do Organic Search. Kanál AI Assistant má vlastní rozsah. [Google Analytics, výchozí kanály](https://support.google.com/analytics/answer/9756891?hl=en)

### [WARNING] W2 — Pro britské porovnání potřebuje čtenář shodnou zemi a mapování adres

**Místo (FAQ ř. 32, tělo ř. 81–83, Stepper ř. 88–90)** „Porovnávejte stejné období a odpovídající skupiny stránek a zdrojů.“

**Důkaz.** Přehled AI ve Vyhledávání lze členit podle země vyhledávání. Počty pro všechny země nezodpovídají otázku srovnatelnou s britským filtrem URL. Search Console připisuje data převážně kanonické adrese, zatímco GA4 zachycuje adresu s měřicí značkou. Stejný textový filtr URL tedy nemusí porovnávat stejnou skupinu stránek. Search Console dále používá pacifický čas a GA4 časové pásmo nastavené u služby. Závěr, že prostý rozdíl neukazuje počet chybějících příchodů z AI, je správný. [Search Console, dimenze země a stránky](https://support.google.com/webmasters/answer/16984139?hl=cs) · [Google Search Central, příčiny rozdílů](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console#main-reasons-for-a-big-discrepancy-in-clicks-and-sessions)

**Oprava.** Uveď, že při srovnání britského vzorku lze přiblížit rozsah filtrem Spojeného království ve správném AI přehledu a přiřazením kanonických URL k měřeným vstupním adresám. Země tvoří filtr souhrnu. Původ jednotlivých sdílených adres z něj zjistit nelze. Při denním porovnání doplň časová pásma.

### [WARNING] W3 — Kontrola přesměrování vyžaduje stejný parametr i při změně cílové adresy

**Místo (Stepper ř. 89)** „Zda do měření dorazila stejná adresa včetně parametru.“

**Důkaz.** Přesměrování může změnit cestu a přitom parametr zachovat. Modelově `/produkt?googsrc=ai-uk` → `/produkt/?googsrc=ai-uk` vyhovuje cíli testu. Google doporučuje kontrolovat právě dvojici klíč–hodnota v URL zaznamenaného zobrazení. Připomíná také, že pravidlo přesměrování může odstranit parametry a že klientské přesměrování může přepsat hlavičku adresou vlastního webu. Grafika na druhé kartě správně zkoumá, jestli značka v cíli zůstala. [Google Search Central, zachování parametru a rizika přesměrování](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#why-your-data-might-not-match-search-console)

**Oprava.** „Po přesměrování zkontrolujte `googsrc=ai-uk` v cílové adrese a v prvním zaznamenaném zobrazení stránky v relaci.“ Pokud se porovnává i původ příchodu, v prvním požadavku čti hlavičku samostatně.

### [TIP] T1 — FAQ může zpřesnit rozsah odkazující adresy

**Místo (ř. 24)** „Může obsahovat celou adresu, jen její původ nebo vůbec nepřijít.“

**Důkaz.** Úplnost závisí na pravidle předávání a klientovi. IETF § 10.1.3 výslovně vylučuje fragment a údaje pro přihlášení v URI. Věta jako obecný výčet možností funguje pro adresu bez těchto částí. [RFC 9110, § 10.1.3 Referer](https://www.rfc-editor.org/rfc/rfc9110.html#name-referer)

**Oprava.** „Hlavička může podle nastavení obsahovat i cestu a parametry odkazující adresy, jen její původ, nebo může chybět.“

### [TIP] T2 — Úvod může zodpovědět modelovou situaci dřív než obrázek

**Místo (ř. 39–46)** „Nejdřív se podívejte na dva různé údaje“ uvede postup. Odpověď na modelový případ je až v H2 a grafice.

**Důkaz.** Pravidlo `auditor-system.md` pro prvních přibližně 100 slov vyžaduje samostatnou odpověď. Úvod odděluje hlavičku od parametrů, ale neurčuje, jak vyhodnotit `https://www.google.com/` v hlavičce. Dokumentace tuto hodnotu přisuzuje více plochám. [Google Search Central, hodnoty podle zdroje](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#how-google-search-sets-the-referer-header)

**Oprava.** Do úvodního odstavce přidej jednu větu „Doména Google v hlavičce vám napoví, odkud požadavek přišel, a přesnou funkci z ní neurčíte.“

## Ověřené části a meze

| Rozsah | Výsledek kontroly |
|---|---|
| Titulky, popis, data a struktura (ř. 2–21, 41–85, 95) | `seoTitle` má 46 znaků a začíná hlavním termínem, popis má 140 znaků a krátká odpověď 50 slov počítaných po mezerách. H1 se do limitu SERP nepočítá. Všechny čtyři H2 mají zvýrazněný pojem a pointu, slug odpovídá tématu. Data a uvedené datum ověření odpovídají 14. 12. 2026. |
| FAQ, úvod a původ hlavičky (ř. 23–32 a 39–51) | Název `Referer`, oddělení od cílové URL a absence vyhledávacího dotazu u webového Googlu potvrzeny. Discover sdílí hodnoty podle plochy, na níž byl otevřen, Obrázky mohou sdílet stejný původ a Android má doloženou odlišnou hodnotu. Prázdná hlavička sama neurčuje přímý příchod. Aktuální technická nápověda stále jmenuje i místní domény. Google zároveň oznámil postupné přesměrování místních domén pro Vyhledávání na `google.com`, proto je `https://www.google.com/` vhodný hlavní příklad i pro český článek. Místní doména není měřítko země. [Google Search Central](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#how-google-search-sets-the-referer-header) · [Google, přechod místních domén na google.com](https://blog.google/products-and-platforms/products/search/country-code-top-level-domains/) · [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#name-referer) |
| Datum, UK, organika a český web (ř. 27–28, 53–61) | Oznámení z 1. 12. říká, že Google doplnil dokumentaci. Článek správně nezaměňuje datum doplnění dokumentace s přesným začátkem používání značky. Podmínka se týká uživatele ve Spojeném království. Pravidlo nevymezuje příponu či sídlo cílového webu ani nepopisuje mechanismus určování polohy. Označený příchod na český web je tedy možný, zatímco režim AI je dostupný i uživatelům v Česku bez britského značení. [Záznam změn Google](https://developers.google.com/search/updates#december-2026) · [Rozsah značky](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#identify-uk-traffic-coming-from-generative-ai-features-in-google-search) · [Dostupnost režimu AI](https://support.google.com/websearch/answer/16011537?hl=cs) |
| Sdílení (ř. 28, 57–61 a druhá karta prvního schématu) | Mechanismus je správný. Uvedený zdroj popisuje a obrazově dokládá konkrétní prosincové pozorování převzetí označené adresy. Přímý příspěvek na X nebylo možné otevřít. Podíl takových příchodů nelze z jediného příkladu odvodit a článek ho neodhaduje. Značka spolu s chybějící hlavičkou může odpovídat přímému kliknutí z AI s potlačenou hlavičkou i otevření sdílené URL. [Search Engine Journal, dokumentace pozorování](https://www.searchenginejournal.com/google-uk-ai-click-tag-shared-links/600178/) · [Google Search Central, vynechávání hlavičky](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#why-the-referer-is-sometimes-blank) |
| Obě infografiky (ř. 43–49 a 67–73) | První karta prvního schématu uvádí doménu jako vodítko. Třetí karta správně říká, že pokud oba údaje chybějí, původ z nich nelze určit. Druhé schéma správně odděluje požadavek, cíl přesměrování a analytiku. Úpravy jsou potřeba u prostřední karty prvního schématu a třetí karty druhého. Na dodaných mobilních PNG jsou všechny tři karty obou obrázků čitelné. Deklarované rozměry odpovídají dodaným WebP. |
| Test a jednotky měření (ř. 63–90) | Ručně přidaný parametr je vhodný pro test průchodu, skutečný původ kliknutí tím neověříš. Filtrace požadavků na samotnou stránku je správná. Načtení obrázků, stylů a skriptů může vytvářet další požadavky s vnitřní hlavičkou. Kliknutí v Search Console může existovat bez relace v GA4, například pokud se sledování nespustilo před zavřením stránky. Shoda 1:1 není očekávaná. [Google Search Central, práce s logy a odchylky](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#match-the-referer-header-in-your-analytics-or-logs) |
| Interní odkazy a nabídka (ř. 81 a 93) | Odkaz na kliknutí a CTR má odpovídající lokální článek se shodným slugem. Jeho veřejnou odpověď se v tomto auditu nepodařilo potvrdit. Veřejný návod zdarma i datový modul potvrzují anotované rozvržení hlavní stránky, hlavní nadpis, krátkou odpověď a otázky. Výzva odpovídá reálné nabídce a neslibuje analytickou službu. [Návod zdarma](https://aiseo-optimalizace.cz/navod-zdarma/) |

Audit vychází z aktuální dokumentace, otevřených veřejných podkladů a dodaných vizuálů. Žádné tvrzení v auditu se neopírá o přístup k přihlášené analytice ani o skutečná návštěvnická data. Článek nepoužívá nepodložené počty návštěv. Údaj o četnosti výpadků, sdílení nebo podílu AI návštěv není k výkladu těchto signálů potřeba.
