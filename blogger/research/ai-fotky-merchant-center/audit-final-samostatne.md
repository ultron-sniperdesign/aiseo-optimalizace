# VERDIKT — OPRAVIT PŘED PUBLIKACÍ

Nezávislý audit C5 k 18. 12. 2026. Posuzovaná verze je `tmp/ai-fotky-merchant-center/c4.mdx`, SHA-256 `70079b6c805d2e081bb7ad62c4e1a1223077f7b25fa7d72550768a741bc0a44b`. Čísla řádků míří do této verze.

## Nálezy

### [BLOCKER] U částečně vygenerovaného obrázku chybí postup pro případ, kdy označení v souboru není

**Místo.** Ř. 5 a 84 doporučují u obrázku s prvky z AI zachovat „odpovídající vloženou značku“. FAQ na ř. 21–22 začíná obecně „U obrázku z Product Studia zachovejte vloženou značku původu.“ Postup pro chybějící údaj na ř. 101–106 řeší pouze plně vygenerovaný obrázek.

**Důkaz a dopad.** Google požaduje informaci o původu u obrázků vytvořených generativní AI a zachování vložených metadat, včetně výstupů z Product Studia. Samotné zachování je proveditelné jen tehdy, když zdroj nějaký údaj má. Místní test přímo ukazuje, že převod ho může odstranit. U vlastního produktu na vygenerovaném pozadí pak čtenář nedostane postup a může odeslat neoznačený soubor nebo zkopírovat značku pro jiný způsob vzniku. Product Studio vedle generování scény umí například odstranit pozadí a zvětšit rozlišení. Název nástroje proto sám o sobě neurčuje konkrétní hodnotu. IPTC rozlišuje složení s generovaným prvkem (`compositeSynthetic`) a úpravu generativním modelem, například doplnění obrazu (`compositeWithTrainedAlgorithmicMedia`). Google ve zkoumané nápovědě jmenuje první z těchto kódů. Jeho dokumentace nedokládá výsledek zpracování druhého kódu u nabídky. [Pravidla Merchant Center pro obrázky z AI](https://support.google.com/merchants/answer/14743464?hl=cs) · [Možnosti Product Studia](https://support.google.com/merchants/answer/13708167?hl=en) · [IPTC pro složený obrázek](https://cv.iptc.org/newscodes/digitalsourcetype/compositeSynthetic) · [IPTC pro generativní úpravu](https://cv.iptc.org/newscodes/digitalsourcetype/compositeWithTrainedAlgorithmicMedia) · [Záznam měření](../../Data%20Drive/data/2026-12-18_ai-fotky-merchant-center/http-xmp.json)

**Oprava.** Na ř. 84 nebo 101 doplň jednu větu. „Pokud u fotky s vygenerovaným prvkem značka chybí, vraťte se ke zdrojovému souboru a vyexportujte ho se zachovaným označením. Pokud údaj chybí i v originálu, zjistěte způsob vzniku a použijte označení odpovídající skutečnému původu.“ Za větu o kódu Google připoj odkaz na aktuální rozlišení IPTC. FAQ zúž na „Musím zachovat označení u obrázku vytvořeného v Product Studiu pomocí generativní AI?“ V odpovědi pokryj i generované pozadí a přidej podmínku „pokud obrázek dál posíláte ve feedu“ k pokynu o stažení z adresy, protože Product Studio umožňuje také vložit obrázek přímo do Merchant Center.

### [WARNING] Doporučení k nové URL přichází až po zjištění, že se zobrazuje stará verze

**Místo.** Ř. 178 a 188 „Pokud Merchant Center po výměně souboru dál zobrazuje starý obrázek, Google doporučuje uvést ve feedu novou jedinečnou adresu.“

**Důkaz a dopad.** Nápověda pro kontrolu stavu doporučuje novou jedinečnou URL už při výměně obrázku. Aktuální URL při pravidelných exportech má zůstat stabilní, dokud se soubor nemění. Stav nového obrázku má vlastní zpracování po zpracování zdroje, Google mezitím může dál ukazovat dříve schválenou verzi. V kontextu opravy metadat současný sled nabádá nejprve přepsat stejnou adresu a čekat, i když účelem zkoušky je ověřit, že Google skutečně stáhl opravenou verzi. [Kontrola stavu obrázku](https://support.google.com/merchants/answer/18353079?hl=en) · [Stabilita adres v pravidlech image_link](https://support.google.com/merchants/answer/6324350?hl=en)

**Oprava.** „Změněný soubor zveřejněte na nové jedinečné adrese a zapište ji do feedu. U nezměněných obrázků používejte stejné adresy. Až Google nový obrázek stáhne, zkontrolujte u stejné nabídky stav a případné chyby.“ Podle dokumentace může text ukázat cestu přes detail nabídky a sekci problémů u produktů, bez slibu přesné doby nebo ověření XMP v rozhraní.

### [WARNING] Krátká odpověď by měla nést obě rozlišující hodnoty a podmínku přednosti

**Místo.** Ř. 5 „Vedle textu zadejte v obou případech typ zdroje trained_algorithmic_media.“

**Důkaz a dopad.** Blok vychází na 51 slov a rychle vysvětluje, kde co hledat. Samostatně vyjmenuje jen hodnotu textového podatributu se spodními podtržítky, ačkoli u obrázku jde o podobně znějící hodnotu v jiném zápisu. Chybí také podmínka, aby při odeslání vygenerovaného textu souběžné běžné pole nemělo přednost. Hlavní text a FAQ tuto podmínku uvádějí správně. [IPTC pro plně vygenerovaný obraz](https://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia) · [Specifikace názvu](https://support.google.com/merchants/answer/6324415?hl=cs) · [Specifikace popisu](https://support.google.com/merchants/answer/6324468?hl=cs)

**Oprava.** „Google Merchant Center vyžaduje označení původu produktových obrázků z generativní AI. V souboru z feedu ověřte značku IPTC DigitalSourceType podle skutečného původu, u plně vygenerované fotky s hodnotou končící na trainedAlgorithmicMedia. Název z AI pošlete v structured_title, popis v structured_description. V obou použijte digital_source_type s hodnotou trained_algorithmic_media. Odpovídající běžné pole vynechte.“

### [WARNING] Titulek pro vyhledávání odsouvá hlavní klíčové slovo na konec

**Místo.** Ř. 3 „Jak označit fotky a texty z AI pro Merchant Center“.

**Důkaz a dopad.** `seoTitle` má 50 znaků a `description` má 126 znaků. Obě délky vyhovují. „Merchant Center“ začíná až 36. znakem, přestože šablona chce hlavní pojem v prvních 30 znacích a primární dotazy v rešerši pojmenovávají platformu. [Šablona článku](../../ARTICLE_TEMPLATE.md#L18) · [Hledanost a záměr](research.md#hledanost-a-záměr)

**Oprava.** Použij `seoTitle: "Google Merchant Center: jak označit fotky a texty z AI"`. Zachovává praktický slib i oba typy obsahu.

### [TIP] U XML upřesni místo deklarace jmenného prostoru

**Místo.** Ř. 153 „V hlavičce XML ověřte přiřazení prefixu `g`“.

**Důkaz a dopad.** V RSS 2.0 deklarace patří na kořenový prvek `rss`. Formulaci „v hlavičce XML“ lze zaměnit se samostatnou deklarací `<?xml …?>`, kde by zápis jmenného prostoru způsobil chybu. Samotné prvky příkladu mají správný jmenný prostor a podatributy. [Specifikace RSS 2.0](https://support.google.com/merchants/answer/14987622?hl=en)

**Oprava.** „Ukázku vložte do prvku `item` v existujícím RSS 2.0 feedu. U kořenového prvku `rss` ověřte deklaraci `xmlns:g="http://base.google.com/ns/1.0"`.“ Titulek rozbalovacího bloku může upřesnit RSS 2.0.

### [TIP] Pojmenuj výchozí podmínku příkazu s příponou a skutečný typ souboru

**Místo.** Ř. 94–109 „V prvním příkazu nahraďte ukázkovou adresu tou z feedu.“ Ukázka stahuje i ukládá do názvu s příponou `.webp`.

**Důkaz a dopad.** V návodu se počítá s `image_link`, který může vést i na JPEG nebo jiný podporovaný formát. `curl -o` použije zadaný název bez změny formátu. Google požaduje shodu skutečného formátu a přípony u zveřejňovaného souboru. [Formáty pro image_link](https://support.google.com/merchants/answer/6324350?hl=en) · [Návod pro neplatný formát](https://support.google.com/merchants/answer/12470638?hl=en)

**Oprava.** „Ukázka pracuje s WebP. U jiné přípony upravte název souboru v příkazech podle skutečného formátu staženého obrázku.“ Případně do příkazu pro čtení přidej `-FileType`, aby výstup ukázal i formát.

### [TIP] Nejkratší cesta z grafiky k přesné hodnotě a praktické kontrole

**Místo.** Ř. 73 „DigitalSourceType přítomen“, ř. 131–132 „Konec URI pro plně vygenerovaný obrázek“ a „Úplná hodnota je v ukázce příkazu.“ Ř. 182 „Stažený obrázek má odpovídající značku původu.“

**Důkaz a dopad.** Výsledky převodu jsou v textu, symboly jsou skryté před asistivními technologiemi. Obě přepínací volby mají popisky, `fieldset` má název a CSS vyznačuje zaměření klávesnicí. Klíčové hodnoty se opakují v okolním obsahu. Grafika sama ale posílá čtenáře za úplnou hodnotou do neurčitého příkazu a seznam má jednu položku pro obrázek, přestože krok nad ním zahrnuje hlavní a další obrázky. [W3C k pojmenování skupin ovládacích prvků](https://www.w3.org/WAI/WCAG21/Techniques/html/H71)

**Oprava.** Zkrať stav na „Značka DigitalSourceType je v souboru“. „Konec URI“ změň na „Konec hodnoty pro plně vygenerovaný obrázek“, do popisku přidej popisný odkaz „Příkaz pro kontrolu metadat obrázku“ na `#mc-command`. Položku seznamu zpřesni na „Všechny kontrolované obrázky mají značku odpovídající svému původu.“

## Ověřené části a meze

- **Pravidla a protidůkaz.** Obecný přehled pro obsah z AI připouští alternativní pole vedle běžných. České i anglické podrobné specifikace však shodně říkají, že pro danou dvojici Google při souběhu použije běžné pole. Návod a třetí FAQ se proto správně řídí definicí konkrétního atributu. WebP je výslovně podporovaný. Rozsah tří atributů pro obrázky a požadavek přístupu pro Googlebot a Googlebot-Image souhlasí. Pasáž ke spamu je připsaná Google Search a drží se podmínky hromadného obsahu bez přidané hodnoty. [Obecná pravidla](https://support.google.com/merchants/answer/14743464?hl=en) · [Specifikace názvu](https://support.google.com/merchants/answer/6324415?hl=en) · [Specifikace popisu](https://support.google.com/merchants/answer/6324468?hl=en) · [Hlavní obrázek](https://support.google.com/merchants/answer/6324350?hl=en) · [Další obrázek](https://support.google.com/merchants/answer/6324370?hl=en) · [Lifestyle](https://support.google.com/merchants/answer/9103186?hl=en) · [Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- **Měření a příkazy.** Záznam uvádí HTTP 200 u každého souboru a odpovídající formáty. Na třech uložených stažených souborech jsem ExifToolem 13.69 znovu přečetl přesný údaj u JPEG a WebP se zachovaným XMP a prázdný výsledek u výchozího WebP. Nezávislý přepočet SHA-256 dekódovaných bodů obou WebP dal shodně `8147ee2e26e02ea5f4d6322870f057166353c3c763c07d1d09fe5f75ff6c7632`. Zápisovou ukázku jsem ověřil na výchozím WebP s výstupem do roury a zpětným načtením značky. `keepXmp()` je dokumentovaná pro použitou verzi sharp a přenáší existující XMP. Výřez XML prošel parserem po vložení do `item` s deklarovaným prefixem. Výsledky dokládají chování vybraného souboru a syntaxi příkladů. Praktické přijetí feedu, hodnot a obrázku v účtu zůstává neověřené. [Záznam měření](../../Data%20Drive/data/2026-12-18_ai-fotky-merchant-center/http-xmp.json) · [Dokumentace sharp](https://sharp.pixelplumbing.com/api-output/#keepxmp) · [Dokumentace ExifTool](https://exiftool.org/exiftool_pod.html)
- **Sazba, čeština a CTA.** H2 postupují od názorného testu přes dvě místa zápisu ke kontrole nabídky. Krátká odpověď se přes `Answer` vykreslí před tělem, jehož první kapitola navazuje výsledkem měření. Titulní ilustrace opakuje téma z H1 a doprovodné grafiky mají výsledky vysázené v HTML. Posouzení ovládání vychází ze zdrojového HTML a CSS. Cílené měření vykreslení a průchod čtečkou v této kontrole neproběhly. Mechanický jazykový checker a kontrola použití komponent vrátily po 0 nálezech. Dva interní odkazy vedou na relevantní existující cíle. Závěrečný AI SEO Wireframe Pack odpovídá kapitole o titulku, produktových strukturovaných datech a častých dotazech. Rozsah placeného Auditu AI viditelnosti a partnerství ověřeny v projektových datech a veřejném profilu Upgates. Text vystačí s touto konkrétní výzvou k Packu. [Návod k metadatům](https://aiseo-optimalizace.cz/blog/metadata-obrazku-pri-publikaci/) · [AI SEO Wireframe Pack](https://aiseo-optimalizace.cz/pack/) · [Audit AI viditelnosti](https://aiseo-optimalizace.cz/audit/) · [Upgates Marketplace](https://marketplace.upgates.cz/agencies/sniper-design/)
