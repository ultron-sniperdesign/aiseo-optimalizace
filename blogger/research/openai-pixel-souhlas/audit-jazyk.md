# C3 · Jazykový audit OpenAI Pixelu

17. 12. 2026 · aiseo-blogger / OpenAI Codex

**Koncept vrať k úpravě před publikací.** Zpřesni podmínky ukázky inicializace a doplň pokus o vyvolání události při testech bez souhlasu. V nadpisech, grafu a FAQ rozliš samotnou objednávku, odeslání měřicí události, její přijetí a přiřazení k reklamě.

Audit vychází z `tmp/openai-pixel-souhlas/draft.mdx` ve verzi `72e6b4c`, tonality webu a `JAZYK_SLOVNIK.md` v75. Čísla řádků odkazují na tuto verzi. Mechanická kontrola vrátila 0 nálezů. Ruční kontrola zahrnula text návodu, grafy, formulářové štítky a FAQ.

## Vysoká závažnost

### 1. Rozsah ukázky inicializace · ř. 138, 143 a 150

> Pokud ho inicializujete už před volbou, nastavte před příkazem `init` souhlas na `false`.
>
> Příklad pořadí při dřívějším načtení knihovny. Po vložení instalačního kódu OpenAI a před inicializací použijte tento postup.
>
> Na další stránce vycházejte z uložené volby cookie lišty.

**Důvod.** Podmínka „před volbou“ se ztrácí v samotné ukázce. Samostatně otevřený příklad vybízí k převzetí `false` při každé inicializaci. Věta o uložené volbě neříká, kdy ji při další inicializaci použít. Rozsah dřívějšího načtení má být jasný v místě, kde čtenář kopíruje kód.

**Náhrada.** Ukázku uveď větami „Tento příklad platí, pokud Pixel načítáte dříve, než návštěvník poprvé zvolí nastavení, a v liště zatím nemáte uloženou jeho volbu. Po vložení instalačního kódu OpenAI nastavte `false` před příkazem `init`. Ukázka nastavuje souhlas s odesíláním měřicích událostí Pixelu.“ Za ukázku doplň „Na další stránce před příkazem `init` nastavte hodnotu souhlasu podle uložené volby z cookie lišty.“

### 2. Test musí vyvolat akci, při které má měření reagovat · ř. 164 a 166

> Hledejte měřicí požadavky na bzr.openai.com ještě před volbou a po odmítnutí. Měřicí události Pixelu mají v obou případech chybět.
>
> Obnovte stránku a zkontrolujte, že další událost z prohlížeče neodejde.

**Důvod.** Ticho v panelu Síť po otevření nebo obnovení stránky samo nevypovídá o potlačení události o nákupu. Čtenář může označit test za úspěšný, aniž se pokusil událost vyvolat. Postup má také říct, co kontrolovat hned po odvolání a co po obnově stránky.

**Náhrada.** V kroku 1 použij „Před první volbou a po odmítnutí proveďte stejnou zkušební akci, která při povoleném měření vyvolá měřicí událost Pixelu. V obou případech v panelu Síť ověřte, že prohlížeč po této akci neposlal měřicí požadavek Pixelu na `bzr.openai.com`. V dalším kroku si potvrďte, že po udělení souhlasu stejná akce událost vyvolá.“ V kroku 3 použij „Po odvolání souhlasu zopakujte stejnou zkušební akci. Obnovte stránku a akci proveďte znovu. V obou případech ověřte, že prohlížeč neodeslal měřicí požadavek Pixelu.“ Ponech samostatnou kontrolu obou cookies.

## Střední závažnost

### 3. Předmět kontroly v titulku, popisu a H2 · ř. 3, 4 a 159

> OpenAI Pixel na e-shopu – jak ověřit souhlas a nákup
>
> Ověřte v prohlížeči odmítnutí, udělení a odvolání souhlasu i odeslání objednávky.
>
> ## Jak ověřit, že se <span class="hl">objednávka</span> <strong>odešle ve správnou chvíli</strong>?

**Důvod.** „Ověřit nákup“ a „odeslání objednávky“ evokují kontrolu funkčnosti pokladny. Návod sleduje, zda Pixel odešle měřicí událost a jestli ji přijme reklamní systém. Popis navíc vztahuje celou kontrolu pouze k prohlížeči.

**Náhrada.** Do `seoTitle` dej „OpenAI Pixel na e-shopu – jak ověřit měření se souhlasem“. Druhou větu popisu nahraď větou „Ověřte, kdy Pixel odešle událost o nákupu a co se stane po odmítnutí nebo odvolání souhlasu.“ H2 může znít `## Kdy Pixel <strong>odešle</strong> <span class="hl">událost o nákupu</span> a jak to ověřit?`

### 4. Podmínka v krátké odpovědi · ř. 5

> Pro nasazení se souhlasem propojte Pixel s cookie lištou a povolte měření až po udělení souhlasu. Parametry UTM přidejte do cílové adresy reklamy, aby návštěvu kampaně rozpoznala i analytika webu.

**Důvod.** „Pro nasazení se souhlasem“ je těžkopádné a „udělení souhlasu“ neříká výslovně s čím. „Rozpoznala návštěvu kampaně“ míchá příchod návštěvníka s určením zdroje a působí jako příslib automatického zařazení.

**Náhrada.** „Propojte Pixel s cookie lištou a měření povolte až po souhlasu s reklamním měřením. Parametry UTM přidejte do cílové adresy reklamy, abyste v analytice webu mohli dohledat, ze které kampaně návštěva přišla.“

### 5. FAQ k událostem před souhlasem · ř. 25–26

> Odešle Pixel objednávku z doby, kdy zákazník ještě nesouhlasil?
>
> Události zablokované při vypnutém souhlasu znovu nepřehraje.

**Důvod.** Otázka připisuje Pixelu odeslání objednávky. „Vypnutý souhlas“ zaměňuje volbu zákazníka za stav měření a „znovu nepřehraje“ je kalk, který nasvědčuje předchozímu odeslání.

**Náhrada.** Na otázku „Odešle Pixel po udělení souhlasu událost o dřívějším nákupu?“ odpověz „Po udělení souhlasu OpenAI Pixel podle dokumentace měří až další události. Události, které před souhlasem zablokoval, dodatečně neodešle.“

### 6. FAQ k parametrům UTM · ř. 28

> Parametry UTM označí návštěvu kampaně v analytice webu. Pokud má nákup vyhodnocovat i správce reklam ChatGPT Ads, připojte a nastavte zdroj událostí z OpenAI Pixelu nebo z rozhraní Conversions API.

**Důvod.** První věta neříká, jakou informaci parametry nesou. „Připojte a nastavte zdroj událostí z“ je těžká vazba. Odpověď může přímo pojmenovat, co musí reklamní systém dostat.

**Náhrada.** „Parametry UTM pomáhají v analytice webu určit, ze které kampaně návštěva přišla. Aby se nákup mohl vyhodnotit i v ChatGPT Ads, pošlete tam událost o nákupu prostřednictvím OpenAI Pixelu nebo rozhraní Conversions API.“

### 7. Schéma přisuzuje měření samotným parametrům UTM · ř. 67, 72–79

> Co měří <span class="hl">UTM a OpenAI Pixel</span> a <strong>kde data najdete</strong>?
>
> Kam se zapíše návštěva a kam nákup?
>
> UTM v adrese
>
> Pixel po souhlasu

**Důvod.** Nadpis se ptá, co měří UTM, a schéma pod ním vyznívá jako přímý zápis návštěvy. Podmínka fungujícího měření GA4 je až pod schématem. U druhé větve je dobré určit druh souhlasu a typ události.

**Náhrada.** H2 může znít `## K čemu slouží <span class="hl">parametry UTM a OpenAI Pixel</span> a <strong>kde data najdete</strong>?` Popisek „Jak GA4 určí zdroj návštěvy a kde ověříte přijetí události o nákupu?“ Dvojice štítků zobraz jako „Parametry UTM v adrese“ → „Zdroj návštěvy v GA4“ a „Pixel po souhlasu s reklamním měřením“ → „Událost v Ads Manageru“. Pod schéma doplň „Schéma předpokládá, že je na e-shopu aktivní měření GA4.“

### 8. Přijetí události a její přiřazení reklamě · ř. 83 a 85

> Pro návštěvu kampaně přidáte do cílové adresy reklamy vlastní UTM.
>
> Přijatá objednávka se v přehledu kampaně projeví, pokud ji OpenAI přiřadí k reklamě podle nastaveného typu konverze a pravidel přiřazení.

**Důvod.** Účel „pro návštěvu kampaně“ je vágní. „Přijatá objednávka“ může označovat objednávku přijatou e-shopem. Tady čtenář potřebuje rozlišit dva přehledy a dva výsledky kontroly.

**Náhrada.** Na ř. 83 použij „Do cílové adresy reklamy přidejte parametry UTM, abyste v GA4 mohli dohledat původ návštěvy.“ Na ř. 85 použij „Přijetí události o nákupu ověříte v přehledu zdroje dat. V přehledu kampaně se nákup zobrazí, pokud ho OpenAI přiřadí k reklamě podle nastaveného typu konverze a pravidel přiřazení.“

### 9. Příklad adresy s existujícími parametry · ř. 93

> Pokud už adresa obsahuje parametry, připojte je znakem `&`.

**Důvod.** Zájmeno „je“ se gramaticky váže k parametrům, které už v adrese jsou. Čtenář také musí z věty odvodit, jak naložit s úvodním `?` z příkladu.

**Náhrada.** „Má-li adresa už vlastní parametry, přidejte parametry UTM v tomto tvaru `&utm_source=chatgpt&utm_medium=cpc&utm_campaign=test-eshop`.“

### 10. Stavy a výsledky v interaktivním modelu · ř. 106–133

> Co se stane při nákupu?
>
> Udělen
>
> Odvolán
>
> Objednávka se Pixelem neodešle
>
> Pixel může odeslat nový nákup
>
> Další události se zastaví

**Důvod.** Viditelný nadpis zmiňuje nákup, proto samostatné štítky „Udělen“ a „Odvolán“ odkazují k pojmu, který v bezprostředním okolí není vidět. Výsledky navíc střídají objednávku, nákup a událost. „Události se zastaví“ neříká, že se zastaví jejich odesílání až po předání volby Pixelu.

**Náhrada.** Nadpis „Kdy Pixel odešle událost o nákupu?“ a štítky „Bez souhlasu“, „Se souhlasem“, „Po odvolání“. Výsledky v pořadí „Pixel událost o nákupu neodešle“, „Pixel může odeslat událost o novém nákupu“, „Pixel přestane odesílat události“. U prvního stavu doplň „Stejný výsledek platí před první volbou i po odmítnutí.“ U třetího „Cookie lišta musí předat odvolání Pixelu. Pixel poté odstraní své měřicí cookies.“

### 11. Podmínka kontroly Upgates · ř. 154

> U doplňku proveďte všechny tři testy vlastní cookie lišty.
>
> Pokud už měření zajišťuje doplněk, nedoplňujte druhou kopii Pixelu bez ověření.

**Důvod.** „Testy vlastní cookie lišty“ nasměrují pozornost na lištu samotnou. „Bez ověření“ neříká, co má čtenář zjistit, a zní jako výjimka pro duplicitní měření.

**Náhrada.** „Po zapnutí doplňku ověřte, jak funguje s cookie lištou vašeho e-shopu při odmítnutí, udělení a odvolání souhlasu.“ Dále „Před vložením vlastního instalačního kódu ověřte, zda doplněk už Pixel na e-shopu načítá.“

### 12. Kontrola přijetí a text zaškrtávacího pole · ř. 165 a 171

> U stejného zdroje dat ve správci reklam ověřte přijetí události order_created a případně správnou hodnotu a měnu.
>
> Po souhlasu správce reklam přijal zkušební objednávku.

**Důvod.** „Stejný“ nemá v kroku jasnou referenci. „Případně“ neuvádí podmínku kontroly ceny a měny. Zaškrtávací pole přisuzuje reklamnímu správci přijetí objednávky.

**Náhrada.** „U zdroje dat s vaším Pixel ID ověřte, že Ads Manager přijal událost `order_created`. Pokud s událostí posíláte i hodnotu a měnu, porovnejte je s údaji ze zkušební objednávky.“ Štítek „Po udělení souhlasu Ads Manager přijal zkušební událost `order_created`.“

### 13. Výsledek oficiálního testu · ř. 176

> Události označené jako testovací se stále započítávají do běžné analytiky. Pokud přehled ukazuje jen výběr událostí, ověřte síťový požadavek i čas události.

**Důvod.** „Běžná analytika“ se po úvodním srovnání s GA4 dá číst jako odkaz na analytiku webu. Ve druhé větě chybí, s jakým časem má čtenář záznam porovnat a co z něj může vyvodit.

**Náhrada.** „Ads Manager započítává i testovací události do běžné analytiky ChatGPT Ads. V panelu Síť vyhledejte měřicí požadavek podle času zkušební objednávky. Pokud se událost zobrazí i v testovacím přehledu Ads Manageru, podle času ověřte, že patří ke stejnému testu.“

## Nízká závažnost

### 14. Kdo a co posílá v popisku ukázky · ř. 141 a 150

> Která volání Pixelu má předat cookie lišta?
>
> Při odmítnutí nebo odvolání předejte `oaiq("consent", false)`.

**Důvod.** Lišta předává volbu či hodnotu souhlasu. Příkaz se volá. Střídání „předejte“ a „zavolejte“ zbytečně naznačuje dva různé druhy akce.

**Náhrada.** „Jak cookie lišta předá volbu uživatele Pixelu?“ a „Při odmítnutí nebo odvolání souhlasu zavolejte `oaiq("consent", false)`.“

### 15. Podmínka ve FAQ k odstranění cookies · ř. 30

> Pokud cookie lišta předá odvolání Pixelu voláním oaiq s příkazem consent a hodnotou false, Pixel podle dokumentace odstraní cookies __oppref a __obref a zastaví další odesílání měřicích událostí z prohlížeče.

**Důvod.** Podmínka je správně přítomná, dlouhý opis volání ji však zbytečně prodlužuje. Čtenář musí složit příkaz ze tří částí.

**Náhrada.** „Když cookie lišta při odvolání souhlasu zavolá `oaiq("consent", false)`, Pixel podle dokumentace odstraní cookies `__oppref` a `__obref` a přestane z prohlížeče odesílat měřicí události.“

### 16. Panel Síť a první potvrzení výsledku · ř. 164 a 170

> V panelu Síť zapněte zachování záznamu přes přechody mezi stránkami.
>
> Bez souhlasu jsem neviděl měřicí požadavek Pixelu.

**Důvod.** „Zachování záznamu přes přechody“ je kostrbatá vazba. Štítek mluví zbytečně v mužském rodě a nevyjmenovává obě situace, jež krok kontroluje.

**Náhrada.** „V panelu Síť nastavte, aby se záznam zachoval i při přechodu na další stránku.“ Štítek „Před první volbou ani po odmítnutí se při testu neodeslal měřicí požadavek Pixelu.“

### 17. Kontrola odesílání ze serveru · ř. 178

> Pokud objednávky posíláte i serverem, ověřte souhlas také v této větvi.

**Důvod.** „Objednávky posíláte serverem“ zase zaměňuje objednávku za měřicí událost a „v této větvi“ odkazuje na nepojmenovanou část integrace.

**Náhrada.** „Pokud události o nákupu posíláte i ze serveru přes rozhraní Conversions API, ověřte, že i server respektuje volbu zákazníka.“

### 18. Přechod k odkazu na Pack · ř. 180

> Pokud testujete i obsah cílové stránky, projděte před spuštěním reklamy parametry produktu, dostupnost a informace k nákupu.

**Důvod.** Podmínka „pokud testujete i obsah“ působí jako dodatečný úvod k odkazu. Není zřejmé, jak souvisí s právě popsaným zkušebním nákupem.

**Náhrada.** „Pokud reklama vede na produktový detail, při zkušebním nákupu zkontrolujte i to, zda stránka zobrazuje parametry produktu, dostupnost a podmínky nákupu.“

## Terminologie a sazba

Názvy OpenAI Pixel, ChatGPT Ads, Ads Manager, Conversions API, GA4 a Upgates, výraz „cookie lišta“ i odborné výrazy „proklik“, „konverze“, „relace“ a „inicializace“ v textu ponech. Ve FAQ můžeš zpětnými apostrofy odlišit identifikátory a hodnoty. U cesty `Conversions → Data Source → Test` ponech přesné názvy položek a podle § 8 slovníku je vysaď jako názvy rozhraní ve zpětných apostrofech.
