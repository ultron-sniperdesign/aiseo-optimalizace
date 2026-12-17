# VERDIKT — OPRAVIT PŘED PUBLIKACÍ

Stav k 17. 12. 2026. Posouzený návrh `tmp/openai-pixel-souhlas/draft.mdx` a jeho `research.md`. Doklady tvoří veřejné primární zdroje a kontrola návrhu. Rozhraní účtu, chování doplňku a přenos skutečných událostí zůstávají bez přímého ověření.

## 1. Pořadí souhlasu v instalačním kódu

- **Citace** · Návrh ř. 143–150: „Po vložení instalačního kódu OpenAI a před inicializací použijte tento postup.“
- **Problém** · Úplná instalační ukázka OpenAI už na konci volá `init`. Vložení dalšího bloku za ni by umožnilo první inicializaci s výchozím `true`, pokud Pixel nenajde uložené odmítnutí. Použití ukázkového `false` při každém načtení i po uloženém souhlasu by navíc mazalo měřicí cookies.
- **Doložení** · OpenAI uvádí původní `init` uvnitř snippetu, nastavení `false` před `init` i odstranění obou cookies voláním `false`. [Instalace](https://developers.openai.com/ads/measurement-pixel#install-the-measurement-pixel) · [Souhlas](https://developers.openai.com/ads/measurement-pixel#control-measurement-consent) · [Cookies](https://developers.openai.com/ads/measurement-pixel#what-the-sdk-handles-automatically)
- **Přesná úprava** · „V instalačním kódu ponechte část, která vytvoří `oaiq` a načte knihovnu. Původní volání `init` nahraďte dvojicí níže. Příklad s `false` platí při neznámé nebo odmítnuté volbě. Na každé stránce před prvním `init` předejte stav z lišty. `true` použijte jen při potvrzeném souhlasu s reklamním měřením. Změnu volby na otevřené stránce předejte voláním `consent`.“
- **Závažnost** · Zásadní [BLOCKER]

## 2. Inicializace a měření nákupu

- **Citace** · Návrh ř. 133 a 145–148, 165: „e-shop spouští událost až po dokončení objednávky“ a „ověřte přijetí události order_created“.
- **Problém** · U vlastní instalace článek ukazuje pouze inicializaci a řízení souhlasu. Chybí podmínka, že při skutečném dokončení nákupu musí e-shop vyvolat podporovanou měřicí událost se správnou strukturou. Čtenář, který provede jen ukázané kroky vlastní instalace, nemusí mít co testovat.
- **Doložení** · Pixel pro web přijímá `measure` s názvem události a objektem dat. Nákup má název `order_created` a typ `contents`. Částka je volitelná a při odeslání musí být celé číslo v nejmenší jednotce měny s uvedenou měnou. [Odesílání událostí Pixelem](https://developers.openai.com/ads/measurement-pixel#send-events) · [Formát událostí](https://developers.openai.com/ads/supported-events#event-data-shapes)
- **Přesná úprava** · Za pořadí volání přidej „Při vlastní instalaci vyvolejte `oaiq("measure", "order_created", { type: "contents" })` až při potvrzeném dokončení nákupu a povoleném měření. Pokud předáváte i hodnotu nákupu, pošlete `amount` jako celé číslo v nejmenší jednotce měny a připojte `currency`.“ U doplňku stejnou událost nejprve ověř, ať nevznikne druhé odeslání z vlastního kódu.
- **Závažnost** · Zásadní [BLOCKER]

## 3. Zkouška odmítnutí a odvolání

- **Citace** · Návrh ř. 164–166, 170–172: „Hledejte měřicí požadavky na bzr.openai.com ještě před volbou a po odmítnutí.“ „Obnovte stránku a zkontrolujte, že další událost z prohlížeče neodejde.“
- **Problém** · Zkušební nákup je uveden pouze ve stavu povoleno. Při odmítnutí ani odvolání postup nevyvolá konkrétní akci, která má událost poslat. Prázdný záznam může vzniknout při chybějícím spouštěči nebo nefunkční instalaci. Test odvolání až po obnovení také mine případ, kdy lišta změnu předá teprve při dalším načtení. Rozlišení síťového stažení a měření je správné, ale návod nedává čtenáři rozpoznávací znaky.
- **Doložení** · OpenAI pro knihovnu a konfiguraci uvádí `bzrcdn.openai.com`, pro události `bzr.openai.com` včetně náhradního přenosu obrázkem. V DevTools lze zaznamenat provoz přes přechody a zkontrolovat tělo či parametry požadavku. [Cíle požadavků Pixelu](https://developers.openai.com/ads/measurement-pixel#configure-a-content-security-policy) · [Záznam a payload v Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference#payload) · [Cookies v Chrome DevTools](https://developer.chrome.com/docs/devtools/application/cookies)
- **Přesná úprava** · Zapni záznam před první návštěvou a u přímé integrace kontroluj událost na `bzr.openai.com` podle obsahu nebo parametrů požadavku. `bzrcdn.openai.com` popiš jako zdroj SDK a konfigurace. V každém stavu vyvolej stejnou předem ověřenou akci, která při souhlasu událost skutečně posílá. Pro ověření objednávky použij oddělené zkušební objednávky. Stav po odvolání ověř ještě v otevřené stránce a podruhé po obnovení. V úložišti e-shopu zkontroluj, že před souhlasem nepřibyly měřicí cookies Pixelu a po odvolání dříve uložené cookies zmizely. `__oppref` při povoleném měření očekávej jen tehdy, měl-li Pixel k dispozici identifikátor prokliku a prohlížeč umožnil uložení. Stejné podmínky přenes do kontrolního seznamu. [Uložení `oppref` a životnost cookies](https://developers.openai.com/ads/measurement-pixel#what-the-sdk-handles-automatically)
- **Závažnost** · Zásadní [BLOCKER]

## 4. Rozhraní a omezení testu Pixelu

- **Citace** · Návrh ř. 24, 165, 176: „Pixel ID vytvoříte ve správci reklam … v části pro měření konverzí“ a „Oficiální test spustíte … přes **Conversions → Data Source → Test**“. Rešerše ř. 6 řadí názvy menu pod „Rozhraní“.
- **Problém** · Cesta k prvku rozhraní vychází výhradně z dokumentace. Současně návod vynechává výběr testovací adresy a podmínky platnosti označení testu. I správně doručená událost může v testovacím proudu chybět při jiném původu stránky, jiné kartě, vypršení testu, vzorkování nebo zpoždění. Přesná cesta v živém účtu a zobrazená pole nemají přímý doklad.
- **Doložení** · Dokumentace popisuje test webového Pixelu pro vybraný zdroj, spuštění na zadané adrese a označení událostí nejvýše po 30 minut pro vybraný Pixel v otevřené kartě na stejném původu. Původ určuje schéma, hostitel a port, takže i jiná subdoména může znamenat jiný původ. Test používá stávající volbu souhlasu a označené události vstupují do běžné analytiky. [Test Pixelu](https://developers.openai.com/ads/measurement-pixel#test-your-pixel-in-ads-manager) · [Původ stránky](https://developer.mozilla.org/en-US/docs/Glossary/Origin)
- **Přesná úprava** · Nahraď pevnou cestu v UI odkazem „Spusťte test webového Pixelu podle návodu OpenAI pro zvolený zdroj dat a stránku, kde je nasazený.“ Doplň otevřenou kartu, stejný původ i časový limit. Při chybějícím záznamu ověř síťový požadavek a čas, zohledni vzorkování a zpoždění. Ponech informaci o běžné analytice a pro izolovaný test doporuč zkušební zdroj či prostředí. Ve FAQ popiš úlohu Pixel ID a odkaž na dokumentaci k založení webového zdroje. V rešerši uveď „Rozhraní bez přímého ověření“ a názvy ovládacích prvků eviduj pod dokumentací.
- **Závažnost** · Zásadní [BLOCKER]

## 5. Odlišit návštěvu, příjem události a přiřazenou konverzi

- **Citace** · Návrh ř. 5, 28, 76–85, 93: „aby návštěvu kampaně rozpoznala i analytika webu“, „Pixel ho po povolení měření může uložit“ a „v přehledu kampaně projeví, pokud ji OpenAI přiřadí k reklamě podle nastaveného typu konverze a pravidel přiřazení“.
- **Problém** · Podmínky přiřazení z rešerše jsou v článku skryté v obecných „pravidlech“. Kontrola adresy po přesměrování je uvedená pouze u UTM, přestože OpenAI potřebuje zachovat dostupný `oppref` pro přímé spárování prokliku. Samotné UTM jsou značky kampaně. Jejich hodnoty v URL ještě nezaručují zachycení relace ani konkrétní výchozí kanál GA4. Chybějící `oppref` sám o sobě neprokazuje, že událost nelze přiřadit.
- **Doložení** · OpenAI uvádí příjem události ze zdroje propojeného s účtem, shodu nastavovaného typu konverze, časové okno a dostupné signály pro spojení se způsobilým proklikem. Upozorňuje také na zachování `oppref` při přesměrování. Google potvrzuje ruční UTM a samostatná pravidla výchozích kanálů GA4. [Podmínky přiřazení a `oppref`](https://help.openai.com/en/articles/20001409-measuring-conversions-for-chatgpt-ads) · [Ruční UTM](https://support.google.com/analytics/answer/10917952?hl=cs) · [Kanály GA4](https://support.google.com/analytics/answer/9756891?hl=en)
- **Přesná úprava** · „Po prokliku zkontrolujte, že přesměrování zachovalo vaše UTM a případný `oppref` přidaný OpenAI. UTM popisují kampaň u relací zachycených vlastní analytikou. Konkrétní kanál zkontrolujte v GA4. Pro vykázání nákupu po prokliku musí OpenAI přijmout odpovídající událost ze zdroje propojeného s reklamním účtem, událost musí odpovídat konverzi nastavené u kampaně a OpenAI ji musí v příslušném časovém okně spojit se způsobilým proklikem pomocí dostupných signálů.“ U FAQ o UTM připomeň nastavení konverze v kampani.
- **Závažnost** · Zásadní [BLOCKER]

## 6. Meze dokladů pro Upgates

- **Citace** · Návrh ř. 154: „Verze 37 zavedla podporu OpenAI Pixelu. U doplňku proveďte všechny tři testy vlastní cookie lišty.“ FAQ ř. 24: „použijte jeho ID v nastavení doplňku, pokud ho vyžaduje“.
- **Problém** · Podpora ve verzi 37 je potvrzená. Údaj o aktivním reklamním účtu a přístupu k funkcím je jen v rešerši. Popis doplňku potvrzuje konverzní události a postup k produktovému kanálu, rozsah konfigurace Pixel ID a zpracování volby lišty však zůstávají neověřené. Obecná dokumentace vlastních konverzních kódů Upgates nedokládá vnitřní chování tohoto doplňku.
- **Doložení** · Veřejná stránka doplňku uvádí aktivní účet a dostupnost podle země, typu účtu a podmínek OpenAI. Původní URL přesměrovává na aktuální detail. OpenAI uvádí Česko v seznamu zemí se samoobslužným přístupem, což je podmínka pro účet a ne ověření funkce u jednotlivého účtu nebo zobrazení reklam českému publiku. [Verze 37](https://www.upgates.cz/a/aktualizace-systemu-verze-37) · [Detail doplňku](https://doplnky.upgates.cz/detail/openai-gpt-ads) · [Vlastní konverzní kódy Upgates](https://www.upgates.cz/a/princip-konverznich-kodu) · [Dostupnost Správce reklam](https://help.openai.com/cs-cz/articles/20001245-ads-manager-availability-by-country)
- **Přesná úprava** · „Doplněk vyžaduje aktivní účet ChatGPT Ads s přístupem k použitým funkcím. Upgates veřejně popisuje podporu konverzních událostí. Chování doplňku před volbou, po odmítnutí, po povolení a po odvolání ověřte ve své konfiguraci, včetně ověření případného serverového přenosu.“ Aktualizuj adresu doplňku a FAQ o ID omez na vlastní instalaci. Ponech kontrolu před přidáním druhé kopie.
- **Závažnost** · Zásadní [BLOCKER]

## 7. Serverový přenos potřebuje vlastní ověření

- **Citace** · Návrh ř. 171, 178: „Po souhlasu správce reklam přijal zkušební objednávku.“ „Pokud objednávky posíláte i serverem, ověřte souhlas také v této větvi.“
- **Problém** · Přijatá událost ve společném zdroji sama o sobě neurčí úspěch obou způsobů doručení. Pozorování v Chrome nepokrývá serverovou větev. Odvolání v liště a odstranění cookies potvrzují jinou část toku než zastavení serverových odeslání a pokusů o opakování. Pravidlo o první přijaté události je správné, přesné názvy identifikačních polí zůstaly v rešerši.
- **Doložení** · CAPI posílá události přímo ze serveru. `validate_only: true` je kontrola platnosti bez uložení. Pro stejnou objednávku mají oba způsoby použít stejné Pixel ID, stejný název a shodnou hodnotu v `event_id` u Pixelu a `id` u CAPI. U vlastní události se porovnává vlastní název `custom_event_name`. [CAPI](https://developers.openai.com/ads/conversions-api#send-events) · [Deduplikace](https://developers.openai.com/ads/conversions-api#deduplicate-browser-and-server-events) · [Kvalita událostí](https://help.openai.com/en/articles/20001513-improving-conversion-event-quality-in-ads-manager)
- **Přesná úprava** · „Pokud měříte i přes CAPI, ověřte na serveru, zda každému povolenému přenosu odpovídá správná volba návštěvníka. Zkontrolujte i případné další odesílání z fronty nebo při opakovaném pokusu. V prohlížeči ověřte odchozí událost Pixelu, na serveru rozhodnutí a odpověď CAPI, u webového zdroje příjem. Pro stejnou objednávku použijte na obou stranách stejné Pixel ID a `order_created` a hodnotu z Pixel `event_id` pošlete jako API `id`.“
- **Závažnost** · Zásadní [BLOCKER]

## 8. Rozpor mezi zdroji o vykazování po zobrazení

- **Citace** · Rešerše ř. 27: „podmíněné měření po zobrazení je vykazované zvlášť“.
- **Problém** · Technická dokumentace Pixelu popisuje samostatnou metriku mimo `Conversions`. Aktuální nápověda pro inzerenty popisuje zahrnutí způsobilých konverzí po zobrazení do `Conversions` při povoleném okně v reportu. Článek rozsah schématu omezuje na proklik, takže se s rozporem zatím nestřetává.
- **Doložení** · Podmíněné měření po zobrazení uvádějí oba zdroje. Odlišně popisují zahrnutí do celkového ukazatele. [Technická dokumentace Pixelu](https://developers.openai.com/ads/measurement-pixel#attribution-reporting) · [Nápověda k reportování](https://help.openai.com/en/articles/20001214-measuring-campaign-performance-in-ads-manager)
- **Přesná úprava** · V rešerši zapiš rozdíl mezi zdroji a u článku ponech výklad omezený na zvolený případ po prokliku. Význam metriky `Conversions` tu nemusí být součástí výkladu.
- **Závažnost** · Drobná [WARNING]

## 9. Data spojená s událostí a význam formulace „odeslání objednávky“

- **Citace** · Návrh ř. 4–5, 117, 159: „odeslání objednávky“, „měřicí skript, který předává události“ a „objednávka se Pixelem neodešle“.
- **Problém** · Formulace střídá obchodní objednávku a reklamní událost o jejím dokončení. V technické části o souhlasu čtenář navíc nedostane informaci, že webový Pixel může k události přidat hashované údaje z rozpoznaných formulářů.
- **Doložení** · `order_created` je měřicí událost dokončení nákupu. OpenAI popisuje automatické rozšířené párování, které u webových Pixelů uvádí jako výchozí mimo Japonsko. Podporované identifikátory se při zapnuté funkci normalizují a hashují v prohlížeči před připojením k události. [Událost `order_created`](https://developers.openai.com/ads/supported-events#supported-event-names) · [Automatické rozšířené párování](https://help.openai.com/en/articles/20001409-measuring-conversions-for-chatgpt-ads)
- **Přesná úprava** · V popisu, přepínači a nadpisu testu používej „měřicí událost o nákupu“. K vysvětlení přenášených dat připoj „Při zapnutém automatickém rozšířeném párování může Pixel k události přidat hashované identifikátory z rozpoznaných formulářů.“
- **Závažnost** · Drobná [WARNING]

## Potvrzené kontroly

- `seoTitle` má 52 znaků a začíná výrazem OpenAI Pixel. `description` má 126 znaků.
- `false` blokuje měřicí události. `true` povolí budoucí události a Pixel zablokované události nepřehraje. Výslovné `false` odstraní `__oppref` a `__obref`. [Souhlas](https://developers.openai.com/ads/measurement-pixel#control-measurement-consent) · [Cookies](https://developers.openai.com/ads/measurement-pixel#what-the-sdk-handles-automatically)
- CTA odpovídá `../src/content/pages/pack.ts`, oddílům `structureHead` a `sampleSteps`. Název AI SEO Wireframe Pack, odkaz `/pack/` a ukázka struktury produktového detailu jsou doložené. Doplnění statistiky není potřeba.
