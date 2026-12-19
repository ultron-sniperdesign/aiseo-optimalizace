# Jazykový audit C3 · Recenze za odměnu ve strukturovaných datech

Vstup `tmp/recenze-za-odmenu/audit-input.mdx`, SHA-256 `f5ef4f2f047b8a8c73d7884f771f60643a0efff98891b41c40daa13288ea8a1c`. Čísla řádků odkazují na tuto verzi.

Lokální `python3 jazyk-check.py tmp/recenze-za-odmenu/audit-input.mdx --slovnik JAZYK_SLOVNIK.md` se slovníkem v75 prošel s 0 nálezy (276 pravidel, 1 223 slov). Ruční průchod pokryl oba titulky, popis, krátkou odpověď, všechna čtyři FAQ, hlavní text, nadpisy, popisky včetně textu pro čtečku, názvy stavů, kroky a závěr. Podle `marketing/05-messaging-a-tonalita.md` vyhovuje věcný a vzdělávací tón. Zásadní nálezy níže mění rozhodnutí čtenáře, hodnoty v souhrnu nebo způsob kontroly opravy.

## Zásadní

### 1. Krátká odpověď má říct, kterou recenzi a jak označit

**Citace, ř. 5.** „Odměna [musí být] jasně a výrazně přiznaná u skutečné recenze. Falešné a neoznačené odměněné recenze na stránku ani do strukturovaných dat nepatří. Po vyřazení recenze zkontrolujte viditelný průměr a počet hodnocení i jejich hodnoty v kódu.“

**Problém.** „U skutečné recenze“ zaměňuje podmínku pravosti za příznak odměny. „Neoznačené odměněné“ neříká, co má čtenář udělat s pravou recenzí, jejíž odměnu zatím nezveřejnil. Poslední věta má zachovat podmínku započítané známky a říct, že se čísla mají po přepočtu shodovat. [Pokyny Googlu k úryvkům s recenzemi](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines)

**Přepis.** „Recenze za odměnu vzniká výměnou třeba za slevu nebo výrobek zdarma. Podle pokynů Googlu pro úryvky s recenzemi odměnu výrazně uveďte přímo u recenze na produktové stránce. Falešné recenze a recenze s nepřiznanou odměnou vyřaďte ze stránky i ze strukturovaných dat. Pokud se vyřazená známka započítávala, přepočítejte průměr i počet hodnocení na stránce a v datech.“

### 2. Viditelné přiznání odměny musí být zřejmé jako pokyn i jako ukázka

**Citace, ř. 22, 78, 155–161 a 164.** „Vedle známky nebo na začátku textu.“ „U skutečné zkušenosti s odměnou má být výhoda na stránce jasná a snadno viditelná.“ „Ukázka označení na stránce produktu.“ „Vedle známky nebo před text recenze, kde je vidět i na telefonu.“

**Problém.** „Na začátku textu“ může znamenat vložení věty do zákazníkova vlastního textu. „Na stránce“ v hlavním odstavci připouští i vzdálenou souhrnnou poznámku, u které čtenář nespojí odměnu s recenzí. Ukázka přitom předvádí použitelný vzor samostatného popisku pod známkou. Google požaduje jasné a výrazné přiznání odměny. Přesné místo u známky uveďte jako příklad provedení. [Pokyny Googlu k úryvkům s recenzemi](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines)

**Přepis.**

- FAQ, ř. 22 → „Odměnu uveďte ve výrazném popisku přímo u recenze na produktové stránce, třeba mezi hvězdičkami a textem recenze. Napište, co zákazník dostal. Údaj v administraci nebo jen ve strukturovaných datech zákazník na stránce neuvidí.“
- Hlavní text, ř. 78 → „Pokud recenze vychází ze skutečné zkušenosti a zákazník za ni dostal odměnu, uveďte ji jasně a viditelně přímo u této recenze.“
- Popisek obrázku, ř. 155 → „Kde u recenze uvést odměnu“. Samotný vzor popisku „Za recenzi zákazník dostal slevový poukaz.“ ukazuje konkrétní odměnu a dává smysl i bez okolního textu.
- První krok, ř. 164 → „Napište, co zákazník za recenzi dostal. Zobrazte to ve výrazném popisku přímo u recenze, třeba mezi hvězdičkami a textem recenze. Na telefonu ověřte, že je popisek vidět i před rozkliknutím celého textu.“

### 3. Rozcestník má rozlišit původ recenze a důvod odměny

**Citace, ř. 68–72.** „Bez skutečné zkušenosti → Vyřadit ze stránky i z dat“, „Skutečná zkušenost za odměnu → Uvést odměnu u recenze“, „Skutečná zkušenost bez odměny → Ověřit shodu stránky a dat“.

**Problém.** Popisky čtené samostatně říkají, že odměnu zákazník dostal za zkušenost s výrobkem. Rozdíl mezi vyzkoušením výrobku a napsáním recenze je rozhodující pro výběr větve. „Z dat“ je méně konkrétní než název dat, která má čtenář upravit. [Pokyny Googlu k úryvkům s recenzemi](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines)

**Přepis.**

| Situace | Akce |
|---|---|
| Recenze bez skutečné zkušenosti | Odstranit ze stránky i ze strukturovaných dat |
| Vlastní zkušenost, odměna za recenzi | Uvést odměnu přímo u recenze |
| Vlastní zkušenost, recenze bez odměny | Ověřit shodu stránky a strukturovaných dat |

### 4. Přepočet má vycházet ze započítaných známek a příslušného počtu

**Citace, ř. 24, 101–117, 123 a 128.** „Přepočítejte i průměr a počet a porovnejte je s údaji, které vidí zákazník.“ „Co změní jedna vyřazená známka?“ „Po vyřazení recenze musí z výpočtu zmizet její známka i jeden hlas.“ „`ratingCount` počítá hodnocení, `reviewCount` recenze.“

**Problém.** „Hlas“ zavádí třetí název pro číselné hodnocení. Výpočet ve správném modelovém příkladu se v návodu mění na pokyn odečíst známku i jednotku vždy. Vyřazená recenze může být bez známky nebo její známka nemusela být v průměru. Navíc Google v `reviewCount` popisuje počet lidí, kteří recenzi poskytli, a to i bez známky. FAQ má dodat, která čísla se mají po opravě shodovat. Stav „Po opravě“ a popisek seznamu „Známky po opravě“ nevysvětlují, proč zůstává čtvrtá hodnota vidět ani do čeho patří. [Definice vlastností `AggregateRating` podle Googlu](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating)

**Přepis.**

- FAQ, ř. 24 → „Falešnou recenzi odstraňte z produktové stránky i ze strukturovaných dat. Pokud se její známka započítávala, přepočítejte průměr i počet hodnocení. Upravte hodnoty na stránce i ve strukturovaných datech, aby se shodovaly.“
- H3, ř. 101 → „Co se změní po vyřazení falešné recenze?“ Štítky stavů → „S falešnou recenzí“ a „Bez falešné recenze“. Popisek seznamu ve druhém stavu → „Tři započítané známky a jedna vyřazená, na stupnici od jedné do pěti“. Viditelný popisek téhož stavu → „Pětka označená křížkem se do průměru nezapočítává. Výsledek je zaokrouhlený na jedno desetinné místo.“
- Odstavec, ř. 123 → „Pokud se známka vyřazené recenze započítávala, spočítejte průměr z těch, které zůstaly, a aktualizujte počet hodnocení. Přepočtený průměr a počet zobrazte na produktové stránce a uveďte je také ve strukturovaných datech, pokud je používáte.“
- Výklad vlastností, ř. 128 → „`ratingValue` je průměr známek. `ratingCount` udává počet číselných hodnocení. `reviewCount` udává počet lidí, kteří napsali recenzi, včetně těch, kteří známku nedali. Pokud používáte obě počítadla, aktualizujte každé podle toho, co počítá.“

### 5. Kontrolní kroky musí ukázat, co otevřít a co porovnat

**Citace, ř. 80, 165–166.** „Značte recenze ke konkrétnímu výrobku.“ „Zákazník musí na označené stránce najít samotnou recenzi a její známku nebo zobrazené souhrnné hodnocení.“ „Porovnejte stránku se značkami.“ „Otestujte příklad po nasazení.“ „Prověřte stejnou adresu […] v Kontrole adresy URL.“

**Problém.** V návodu o označování odměny zní „značky“ a „označená recenze“ jako popisky pro zákazníka. „Nebo“ připouští čtení, že při vyznačení jednotlivé recenze v datech stačí viditelný souhrn. „Příklad“ může odkazovat na modelovou lahev a „Kontrola adresy URL“ bez upřesnění na údaje z indexu před opravou. [Pokyny k viditelnosti recenzí](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines) · [Nápověda ke kontrole publikované adresy](https://support.google.com/webmasters/answer/9012289?hl=cs)

**Přepis.**

- Výklad, ř. 80 → „Ve strukturovaných datech přiřaďte recenzi ke konkrétnímu výrobku. Pokud v datech uvádíte jednotlivou recenzi, zákazník musí na stránce najít její text a známku. Pokud v datech uvádíte souhrnné hodnocení, zobrazte souhrn i na stránce.“
- Druhý krok, ř. 165 → „Porovnejte stránku se strukturovanými daty“. Text → „Na stránce výrobku ověřte, že zákazník u odměněné recenze vidí popisek s odměnou. Pak porovnejte recenze, známky a souhrn na stránce s tím, co uvádíte ve strukturovaných datech. Pokud používáte doplněk pro recenze, zkontrolujte, jaké údaje do dat zapisuje.“
- Třetí krok, ř. 166 → „Ověřte upravenou stránku po nasazení“. Text → „Zadejte adresu upravené produktové stránky do Testu rozšířených výsledků. V Search Console v nástroji Kontrola adresy URL zvolte Otestovat publikovanou adresu URL. Na otevřené stránce ověřte, že je odměna vidět a souhrn se shoduje s údaji ve strukturovaných datech.“

## Drobné

| Místo a citace | Problém | Přepis |
|---|---|---|
| Titulky a popis, ř. 2–4 · „Recenze za odměnu ve strukturovaných datech“ a „Jak označit odměnu, přepočítat hodnocení a zkontrolovat strukturovaná data.“ | Spojení titulku a popisu může vyvolat očekávání pole pro přiznání odměny v kódu. „Přepočítat hodnocení“ může znamenat přepočet jednotlivých známek. | `title` a `seoTitle` „Recenze za odměnu a kontrola strukturovaných dat“. `description` „Kde u produktové recenze zveřejnit odměnu, kdy přepočítat průměr a jak ověřit, že strukturovaná data odpovídají údajům na stránce.“ |
| FAQ k testu, ř. 25–26 · „Zobrazí Google hvězdičky, když stránka projde testem?“ a „…zda mají potřebné vlastnosti.“ | Název testu v otázce pomůže při samostatném čtení FAQ. „Potřebné“ je obecné v místě, kde jde o technické náležitosti. | „Zobrazí Google hvězdičky, když stránka projde Testem rozšířených výsledků?“ Odpověď „O zobrazení hvězdiček rozhoduje Google. Test ověří, zda Google rozpozná strukturovaná data a zda obsahují povinné vlastnosti. Dodržení obsahových pravidel ověřte přímo na stránce.“ [Pokyny ke strukturovaným datům](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) |
| FAQ k Mapám, ř. 27–28 · „Platí stejné pravidlo pro Firemní profil Google?“ a „…vztahují k jiné ploše.“ | Otázka má nejasný odkaz a „jiná plocha“ je interní žargon. | „Mohu nabídnout odměnu za recenzi na Firemním profilu Google?“ Odpověď „Google v Mapách zakazuje nabízet odměnu za zveřejnění recenze i za změnu nebo odstranění negativní recenze.“ [Pravidla Map Google](https://support.google.com/contributionpolicy/answer/7400114?hl=en) |
| Úvod, ř. 59 · „Při úpravě produktové šablony si připravte dva podklady ke stejné stránce. Seznam recenzí, které vidí zákazník, a hodnoty…“ | Druhá věta je větný fragment. „Hodnoty“ evokují pouze čísla, i když jde i o recenze. | „Otevřete produktovou stránku se seznamem recenzí a ověřte, jaké údaje šablona zapisuje do `Review` a `AggregateRating`. Při odstranění recenze se může změnit i průměr nebo počet hodnocení nad seznamem.“ |
| H2, ř. 63 a 150 · „Jak posoudit recenzi za odměnu pro úryvek v Googlu?“ a „Jak na produktu označit odměnu a zkontrolovat opravu?“ | „Pro úryvek v Googlu“ je kostrbatá vazba a „na produktu“ přesouvá popisek na výrobek místo na jeho webovou stránku. | „Co Google požaduje u **recenzí za odměnu** na **produktové stránce**?“ a „Jak **uvést odměnu u recenze** a **ověřit opravu stránky**?“ V MDX použít stávající zvýraznění `<span class="hl">` a `<strong>`. |
| Rozbalovací část, ř. 86–88 · „Recenze na vlastním webu, v Mapách a Nákupech“ a „Google Merchant Center používá pro feed produktových recenzí vlastní pravidla.“ | Nadpis navozuje dojem, že odstavec řeší další místo ke zveřejnění recenze. Pokyn se týká přenosu recenzí do Merchant Center. | „Recenze v Mapách Google a v Google Merchant Center“. K Merchant Center „Pokud posíláte recenze do programu Hodnocení produktů v Google Merchant Center, u recenze za odměnu v souboru s recenzemi vyplňte `is_incentivized_review`. Odměnu i její výši určete nezávisle na tom, jak zákazník výrobek ohodnotí.“ [Pravidla hodnocení produktů v Merchant Center](https://support.google.com/merchants/answer/6098512?hl=en) |
| Rozbalovací část, ř. 131–133 · „Ukázka souhrnu po přepočtu“ a „Výřez níže patří do skutečných dat `Product`.“ | Věta se dá číst jako pokyn zkopírovat modelovou hodnotu do e-shopu. Popisek může označit formát a odstavec říct, kam patří konkrétní hodnoty. | „Ukázka souhrnu po přepočtu v JSON-LD“. Text „Ukázka používá čísla z modelového výpočtu. V datech `Product` upravte položku `aggregateRating` podle vlastního výrobku. V JSON-LD zapište desetinnou hodnotu s tečkou.“ |
| Závěr, ř. 170–172 · „Z toho, že proběhl bez chyb, neplyne splnění obsahových pravidel ani zobrazení hvězdiček.“ „Stránka dál [může] být ve Vyhledávání a její strukturovaná data se při zobrazení ignorují.“ „V přehledu Ruční zásahy.“ | Vazba „neplyne zobrazení“ je nepřirozená. Formulace „její strukturovaná data“ může čtenář chápat jako zneplatnění všech dat. V české nápovědě je úplný název přehledu „Ručně provedené zásahy“. | „Test rozšířených výsledků pomáhá odhalit technické chyby. Dodržení pravidel pro obsah ověřte přímo na stránce. O zobrazení hvězdiček rozhoduje Google. Při ručním zásahu kvůli strukturovaným datům může stránka přijít o možnost rozšířeného zobrazení. V běžných výsledcích se může zobrazovat dál. Pokud vám Search Console hlásí ruční zásah kvůli strukturovaným datům, po opravě otevřete přehled Ručně provedené zásahy a zvolte Požádat o kontrolu.“ [Obecné pokyny ke strukturovaným datům](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) · [Česká nápověda Search Console](https://support.google.com/webmasters/answer/9044175?hl=cs) |
| Závěrečný odkaz, ř. 174 · „Pokud upravujete celý detail produktu […] návrh produktové stránky a vzor produktových strukturovaných dat.“ | „Detail produktu“ a „produktová stránka“ ve stejné větě střídají označení jedné stránky. | „Pokud upravujete celou produktovou stránku, sada AI SEO Wireframe Pack obsahuje její návrh i vzor strukturovaných dat pro produkt.“ |

aiseo-blogger / OpenAI Codex
