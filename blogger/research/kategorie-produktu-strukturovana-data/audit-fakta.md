# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Faktický audit C2 · 19. 12. 2026 · aiseo-blogger / OpenAI Codex

Vstup `tmp/kategorie-produktu-strukturovana-data/audit-input.mdx`, SHA-256 `28e95b6ffb2f9a4ee5b8c4285a82745dc6b1b4539863373e5dfa616fb8fe6e76`. Čísla řádků odkazují na tuto verzi.

## Nálezy

1. **[BLOCKER] Zásadní · Výjimky z volitelnosti `google_product_category`** (ř. 25–26)

   „V Merchant Center je atribut google_product_category volitelný.“ V odpovědi na dotaz, zda se kategorie musí doplnit u každého produktu, tato věta pomíjí výjimky. Souhrnná specifikace označuje atribut za volitelný a ve stejném oddílu vyžaduje konkrétní kategorii u některých typů produktů, například u dárkových karet nebo alkoholických nápojů. Podrobná nápověda výslovně vyžaduje příslušnou hodnotu atributu při odeslání ceny 0 za mobilní telefon se smlouvou. Oddíl o `product_type` obecně mluví o povinnosti pro kategorizaci v systému. Směrodatné pro otázku o vyplnění atributu jsou jeho vlastní specifikace a výjimky. [Specifikace produktových dat, oddíl Kategorie produktů](https://support.google.com/merchants/answer/7052112?hl=cs) · [Kategorie produktu Google, oddíl Dodatečné pokyny](https://support.google.com/merchants/answer/6324436?hl=cs) · [Typ produktu, srovnání obou atributů](https://support.google.com/merchants/answer/6324406?hl=cs)

   **Oprava.** V FAQ zachovej větu o doporučeném `Product.category`. Zbytek formuluj například takto. „Ve feedu pro Merchant Center je `google_product_category` obecně volitelný a Google kategorii přiřazuje automaticky. U některých položek vyžaduje konkrétní kategorii, například u dárkových karet nebo při odeslání ceny 0 za telefon se smlouvou. Automatické zařazení lze přepsat v případech uvedených v nápovědě.“

2. **[WARNING] Drobný · Popis nastavení kategorií obou platforem** (ř. 28)

   „Párování v nápovědě obou platforem řeší výstup pro Google Nákupy.“ Nápověda Shoptetu přímo popisuje přiřazení kategorií e-shopu ke kategoriím Googlu. Odkazovaný text Upgates popisuje výchozí export hlavní kategorie výrobku a obecně předdefinovaná vlastní pole. Společný termín „párování“ rozšiřuje popis v nápovědě Upgates. Ř. 188 a 190 mechanismy podle jejich dokumentace rozlišují. [Shoptet, oddíl Kategorie](https://podpora.shoptet.cz/google-nakupy/) · [Upgates, oddíly Typ produktu a výchozí kategorie a Přehled optimalizací](https://www.upgates.cz/a/google-nakupy-nastaveni)

   **Oprava.** Začni FAQ větou „Nápovědy obou platforem popisují nastavení feedu pro Google Nákupy.“ Pokyny ke kontrole stránky a feedu zachovej.

3. **[WARNING] Drobný · Oddělovač v přepínači se liší od ukázky zápisu** (ř. 104, 108 a 115)

   Přepínač slibuje „zápis stejného výrobku“, ale jako hodnotu v obou výstupech zobrazuje `Dámská móda › Letní šaty`. V příkladech na ř. 135 a 154 je oddělovačem `>` a v XML zdroji se zapisuje jako `&gt;`. Merchant Center doporučuje pro `product_type` znak `>` s mezerami, ve své XML ukázce používá právě `&gt;`. [Formát a doporučení pro `product_type`](https://support.google.com/merchants/answer/6324406?hl=en)

   **Oprava.** V obou přehledech přepínače vykresli `Dámská móda > Letní šaty` pomocí entity `&gt;` v HTML. V orientačním schématu na ř. 72 může vizuální šipka zůstat.

4. **[TIP] Drobný · Jednotka v popisku matice** (ř. 169–174)

   „Každá buňka je jeden detail.“ Každý řádek matice má záhlaví s platformou a dvě hodnoty. Doklad v [rešerši](research.md#kontrola-skutečného-výstupu) eviduje dvě stránky na platformu. Popisek může uvést počet a formát ověření rovnou.

   **Oprava.** „Každý řádek ukazuje dva produktové detaily. Zdrojové HTML ověřeno 19. 12. 2026.“

## Ověřená místa

| Řádky | Co ověření potvrdilo |
|---|---|
| 3, 12–13 | `seoTitle` má 44 znaků. Data vydání a aktualizace odpovídají datu běhu 2026-12-19. |
| 4–5, 21–24, 64–81, 103–105, 120, 129–143 | `category` patří k výrobku a v dokumentaci pro nabídky obchodníků je doporučená. Google eviduje od 7. 7. 2026 doplnění dokumentace pro `Text` a `CategoryCode`. Dokumentace připouští smíšené pole i více hodnot včetně více kódů. `inCodeSet` je URL taxonomie, `codeValue` je ID nebo celá cesta. Podmínka alespoň jednoho písmene v každé části a oddělovač `>` platí pro podobu cesty Googlu v `codeValue`. U vlastního textu jde o doporučení méně než 750 znaků. Obecný slovník Schema.org má širší výčet typů než pokyny Googlu k nabídkám obchodníků. [Aktualizace dokumentace](https://developers.google.com/search/updates#july-2026) · [Definice `Product` v pokynech Googlu](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing#product) · [Vlastnost `category` ve slovníku Schema.org](https://schema.org/category) |
| 24, 73–75, 104, 108, 139, 155 | Ve veřejných taxonomiích má položka Šaty ID `2271`. Česká cesta je „Oblečení a doplňky > Oblečení > Šaty“, anglická „Apparel & Accessories > Clothing > Dresses“. ID v ukázce je stejné v obou formátech. [Česká taxonomie](https://www.google.com/basepages/producttype/taxonomy-with-ids.cs-CZ.txt) · [Anglická taxonomie](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt) |
| 5, 22, 107–109, 122, 150–157 | Pro feed je `product_type` volitelný vlastní text v rozsahu 0–750 znaků. Je opakovatelný. `google_product_category` je samostatný neopakovatelný atribut s ID nebo celou oficiální cestou. Automatické přiřazení a omezené použití přepisu jsou doložené, včetně případu špatně přiřazených povinných atributů. [Typ produktu](https://support.google.com/merchants/answer/6324406?hl=en) · [Kategorie produktu Google](https://support.google.com/merchants/answer/6324436?hl=cs) · [Nápověda k chybějícím povinným atributům](https://support.google.com/merchants/answer/14916941?hl=en) |
| 79, 125–157 | JSON i XML výřez parser přijal. Po načtení hodnoty vlastní cesty i ID v obou ukázkách souhlasí. XML jmenný prostor `http://base.google.com/ns/1.0` a atributy s předponou `g:` odpovídají dokumentaci RSS. Google u nabídky obchodníka vyžaduje `name`, `image` a vnořený `Offer` s povinnými údaji včetně kladné ceny a měny. Způsobilost se týká stránek jednoho výrobku či jeho variant, kde lze přímo nakoupit. Článek příklad označuje jako výřez a neslibuje způsobilost po vložení vzoru. [Google Merchant Listing, technická pravidla](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing#technical-guidelines) · [Definice nabídky](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing#offer) · [Google Merchant Center, RSS 2.0](https://support.google.com/merchants/answer/14987622?hl=en) |
| 169–183 | Samostatná kontrola čtyř lokálně uložených HTML z 19. 12. 2026 potvrdila S1 a S2 po jednom objektu `Product` s textovým `category` v mikrodatech. U1 má po jednom `Product` v JSON-LD a mikrodatech, oba bez `category`. U2 nemá zjištěný `Product` v žádném z těchto dvou formátů. Ve vzorku se nenašel ani odpovídající typ `Product` v atributu RDFa `typeof` či `itemref` na nalezených mikrodatech typu `Product`. Test rozšířených výsledků je kontrola značení stránky. [Záznam vzorku](research.md#kontrola-skutečného-výstupu) · [Test rozšířených výsledků](https://search.google.com/test/rich-results) |
| 188–194 | Zdrojem nastavení Shoptetu a standardního exportu Upgates jsou jejich veřejné nápovědy. Odpovídají jim i přednost údaje konkrétního výrobku v Shoptetu a předdefinovaná exportní pole Upgates. CTA potvrzuje produktová stránka s návrhem struktury detailu a vzorem dat `Product`. [Shoptet](https://podpora.shoptet.cz/google-nakupy/) · [Upgates](https://www.upgates.cz/a/google-nakupy-nastaveni) · [Definice produktové stránky v Packu](../../../src/content/pages/pack.ts#L133) |

V rešerši je tabulka primárních zdrojů a zvlášť vzorek HTML. Specifické výjimky pro feed z nálezu 1 v tabulce zatím chybí. U řádku rešerše o Search Central se podmínka alespoň jednoho písmene vztahuje na cestu Googlu v `codeValue`. Podklady k administracím jsou veřejné. Výsledky kontroly vzorku se týkají uloženého zdrojového HTML, jehož značky byly ověřeny bez spuštění skriptů. Feedy vzorku a nastavení administrací zůstaly mimo měření.
