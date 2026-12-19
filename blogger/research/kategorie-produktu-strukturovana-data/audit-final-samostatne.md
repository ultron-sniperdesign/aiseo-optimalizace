# VERDIKT · OPRAVIT PŘED PUBLIKACÍ

Samostatný audit C5 k 19. 12. 2026. Posouzený soubor `tmp/kategorie-produktu-strukturovana-data/c4.mdx`, SHA-256 `ed843939ee5e03d3565964e2bb6c3e9953f557ad11017b0bf1734110db6b97e2`. Předchozí posudky a vypořádání zůstaly při tomto průchodu zavřené.

## Nálezy

### 1. [BLOCKER] zásadní · Nulová cena telefonu závisí na cílové zemi a podmínkách nabídky

**Místo.** FAQ, ř. 25–26, „Příkladem je telefon se smlouvou, u kterého ve feedu uvádíte nulovou cenu.“

**Důkaz.** Dokumentace k atributu potvrzuje, že pro mobilní telefon se smlouvou a hodnotou `price` 0 musí být zadána kategorie 267. Samostatná pravidla pro bezdrátová zařízení ovšem uvádějí podmínky podle cílové země. Například pro Austrálii je `price` celková minimální částka, která zahrnuje i tarif a poplatky. Pro země pod nadpisem „Všechny ostatní země“ Google požaduje nenulovou cenu zaplacenou předem. Sebestačné FAQ neukotvuje, že jde o zvláštní cenový režim, a vedle příkladu dárkových karet je pro návod na samotné zařazení zbytečně složité. [Kategorie produktu Google](https://support.google.com/merchants/answer/6324436?hl=cs) · [Pravidla pro bezdrátové produkty podle zemí](https://support.google.com/merchants/answer/7390163?hl=en)

**Oprava.** Vypusť větu o telefonu a použij samostatný doložený příklad. „U nabídek obchodníků Google vlastnost `Product.category` doporučuje. V Merchant Center Google kategorii obvykle přiřazuje automaticky. U některých druhů zboží vyžaduje konkrétní zařazení. U dárkových karet zadejte do `google_product_category` kategorii s ID 53.“ [Specifikace produktových dat, oddíl Kategorie produktu](https://support.google.com/merchants/answer/7052112?hl=cs)

### 2. [WARNING] drobný · Ve výchozím kroku chybí ověření dat doplněných JavaScriptem

**Místo.** Kontrolní postup, ř. 185–187 a 191. První krok říká „Ve zdrojovém HTML vyhledejte Product“. Vykreslování skripty se sice později zmiňuje, konkrétní postup chybí a Test rozšířených výsledků je až po úpravě.

**Důkaz.** Google ve vlastním návodu pro JSON-LD přidané JavaScriptem doporučuje použít test s URL. Průzkumník výsledku pracuje s vykresleným kódem. Kontrola samotné odpovědi serveru u výchozího stavu může ukázat, že `Product` chybí, i když ho skript doplní. [Google Search Central, testování dat generovaných JavaScriptem](https://developers.google.com/search/docs/appearance/structured-data/generate-structured-data-with-javascript#test-your-implementation) · [Nápověda Testu rozšířených výsledků](https://support.google.com/webmasters/answer/7445569?hl=cs)

**Oprava.** Do prvního kroku po kontrole zdroje doplň „Pokud ve zdrojovém HTML objekt `Product` chybí, zadejte adresu výrobku do Testu rozšířených výsledků a vyhledejte ho ve vykresleném HTML.“

### 3. [WARNING] drobný · První odstavec těla neodpovídá na otázku z titulku

**Místo.** Ř. 63, „Vyberte výrobek, který ve feedu snadno najdete podle identifikátoru nebo adresy.“ Odstavec spouští kontrolní postup bez pojmenování pole, které má čtenář hledat. Po první stovce slov souvislého textu se čtenář ještě nedostal k mapování atributů feedu.

**Důkaz.** `answer` oba zápisy popíše, tělo je spojí až v dalším oddílu. `auditor-system.md` bod 3 vyžaduje samostatnou odpověď i na začátku těla. Současný úvod také opakuje výběr výrobku podle ID či adresy ze Stepperu na ř. 186.

**Oprava.** Nahraď úvod konkrétní kontrolní otázkou, např. „Na produktové stránce hledejte vlastnost `Product.category`. U stejného výrobku pak porovnejte vlastní členění s hodnotou `product_type` a kategorii z číselníku Googlu s hodnotou `google_product_category`.“ Volbu výrobku podle ID či adresy ponech v příslušném kroku.

### 4. [TIP] drobný · Poslední odpověď FAQ začíná bez pojmenování platforem a rozsahu nastavení

**Místo.** Ř. 27–28, „Nápovědy obou platforem popisují nastavení feedu pro Google Nákupy.“

**Důkaz.** Při samostatném čtení otázka žádné platformy nejmenuje. Nápověda Shoptetu popisuje mapování výchozí kategorie a výrobku pro Google Nákupy. Nápověda Upgates popisuje generování údajů pro dva atributy feedu. Ani jedna z těchto pasáží nepodkládá změnu `Product.category` v HTML. [Shoptet, Kategorie](https://podpora.shoptet.cz/google-nakupy/#kategorie) · [Upgates, Google Nákupy](https://www.upgates.cz/a/google-nakupy-nastaveni)

**Oprava.** První dvě věty nahraď větou „Shoptet i Upgates popisují toto nastavení pro Google Nákupy ve feedu. Změnu `Product.category` ověřte samostatně na produktové stránce.“ Zachovej následné rozlišení atributů.

### 5. [TIP] drobný · V přehledu čtyř kontrol chybí označení jednotlivých ukázek

**Místo.** Ř. 176–182, „Product ve zdrojovém HTML“. Dva sloupce hodnot nemají hlavičky. Dvě totožné buňky Shoptetu rozliší až poznámka pod přehledem jako dvě ukázky.

**Důkaz.** Struktura vizuálu obsahuje pouze dva řádky se značkou a dvojicí popisů. U Upgates text na ř. 191 mluví o „druhém detailu“, k této položce však v grafice není popisek. Druhá větev prvního schématu a oba stavy přepínače pojmenované jsou.

**Oprava.** Přidej viditelné popisky „Ukázka 1“ a „Ukázka 2“ jako hlavičky dvou sloupců. Při ponechání mřížky pojmenuj ukázky i ve čtecím pořadí HTML, například pomocí jednoduché tabulky s hlavičkami.

## Ověřené části

- Aktualizace dokumentace proběhla 7. července 2026. Google doporučuje `Product.category` u nabídek obchodníků a připouští pole kombinující vlastní text a objekty `CategoryCode`. Doporučení pod 750 znaků pro text na stránce, limit 750 znaků u `product_type`, jednotlivé ID nebo plná cesta ve feedu i podmínky pro zápis cesty v `codeValue` odpovídají aktuálním zdrojům. [Aktualizace dokumentace](https://developers.google.com/search/updates#july-2026) · [Data pro nabídky obchodníků](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) · [Typ produktu](https://support.google.com/merchants/answer/6324406?hl=cs) · [Kategorie produktu Google](https://support.google.com/merchants/answer/6324436?hl=cs)
- Ukázky prošly parsováním JSON a XML. ID 2271 odpovídá kategorii Šaty v českém číselníku, anglická URL v `inCodeSet` odpovídá vzoru Googlu a význam dvojice hodnot je stejný ve dvou ukázkách i v přepínači. Obě ukázky jsou označeny jako části širšího zápisu. [Český číselník Googlu](https://www.google.com/basepages/producttype/taxonomy-with-ids.cs-CZ.txt) · [Schema.org, category](https://schema.org/category)
- Nápovědy potvrzují přednost párování na úrovni výrobku u Shoptetu a standardní generování hlavní kategorie do obou atributů u Upgates. Vývojářská dokumentace Shoptetu nezávisle ukazuje `category` jako text v mikrodatech produktového detailu. Čtyři anonymní pozorované stránky nelze z údajů v této verzi individuálně identifikovat a stejný vzorek zopakovat. Graf a související text popisují výsledek omezený na čtyři ukázky, uvedené datum a zdrojové HTML. [Shoptet, Google Nákupy](https://podpora.shoptet.cz/google-nakupy/) · [Shoptet Developers, Structured data](https://developers.shoptet.com/templates/structured-data/) · [Upgates, Google Nákupy](https://www.upgates.cz/a/google-nakupy-nastaveni)
- Frontmatter prošel parsováním. `seoTitle` má 44 znaků a začíná cílovým pojmem. Popis má 124 znaků, `answer` začíná definicí a má 49 slov. Data odpovídají dni běhu. Tři H2 mají předepsané formátování, `/pack/` je tematicky relevantní a produktová kapitola skutečně ukazuje `Product`, `Offer` a `AggregateRating`. Tón je věcný a jazyková kontrola i kontrola komponent vrátily 0 nálezů.
- MDX tělo prošlo kompilací. První infografika označuje šaty jako modelový výrobek a odkazuje na číselník. Přepínač sestává z nativních radiobuttonů s textovými popisky a obě zobrazení mají v HTML vysvětlující popisek. Posouzení vizuálu vychází z MDX a připojených stylů, bez kontroly vykreslení v prohlížeči.
