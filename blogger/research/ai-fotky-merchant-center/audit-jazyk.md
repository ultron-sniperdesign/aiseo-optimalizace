# C3 · Jazykový audit článku o fotkách a textech z AI v Merchant Center

**Verdikt · Zapracovat tři zásadní a devět drobných nálezů.** Článek drží věcný a praktický tón. Tři úpravy zpřesňují, co doložil test a co má čtenář zapsat do obrázku a do feedu.

Podklad `tmp/ai-fotky-merchant-center/audit-input.mdx`, SHA-256 `f194f1ea1ef0661f2ccbaaa7bae98dab6cdf0413d6894801b6cd1b998261f9b6`. Kontrola proti `05-messaging-a-tonalita.md`, skillu `cestina-audit` a cíleným heslům `JAZYK_SLOVNIK.md` v75. Příkaz `python3 jazyk-check.py tmp/ai-fotky-merchant-center/audit-input.mdx --slovnik JAZYK_SLOVNIK.md` prošel s 0 nálezy při 276 pravidlech a 1 134 slovech podle checkeru. Řádky níže odkazují na tuto revizi MDX.

## Zásadní nálezy

### J01 · Meze testu přímo u výsledku · ř. 64–77 a 94

**Citace** „Jedna ilustrace, dva exporty WebP“, „Výchozí převod“, „Zachované XMP“, „WebP · HTTP 200“, „Místní test z 18. 12. 2026. Oba soubory WebP měly shodné obrazové body.“ a „V místním testu vrátily obě verze HTTP 200 a vypadaly stejně.“

**Problém** Výsledek se u grafiky snadno čte jako vlastnost každého převodu do WebP nebo jako výsledek kontroly v Merchant Center. Verzi knihovny, vzorek a porovnání převodů čtenář dostane až po otevření příkazu. Stavový kód vrací server. „Vypadaly stejně“ oslabuje skutečně ověřenou shodu dekódovaných pixelů.

**Přepis** Titulek „Dva převody stejného obrázku do WebP“. Vlevo „Výchozí převod“, vpravo „Převod se zachováním XMP“. V obou větvích „WebP · staženo (HTTP 200)“. Stavy „Značka původu chybí“ a „Značka původu zůstala“. Pod grafikou „Test na místním serveru, 18. 12. 2026. Obě verze vznikly z jedné ilustrace v knihovně sharp 0.34.5 a měly shodné pixely.“ V úvodním odstavci „Oba soubory jsme stáhli z místního serveru. Značku původu jsme našli po převodu se zachováním XMP. Jestli Google obrázek zpracoval, ověřte v Merchant Center.“

### J02 · Celá hodnota značky obrázku · ř. 77, 94 a 115–117

**Citace** „IPTC pro ni uvádí hodnotu `trainedAlgorithmicMedia` uloženou jako URI v XMP.“ a „Poslední část hodnoty URI“.

**Problém** První věta nazývá koncovku hodnotou a přepínač zobrazí jen tuto koncovku. Čtenář, který chce údaj doplnit, může zkopírovat jen zkrácený zápis. Příkaz dále v článku značku pouze čte.

**Přepis** V těle „Do metadat XMP v souboru zapište značku IPTC `DigitalSourceType` s celou hodnotou `http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia`.“ V panelu „V metadatech souboru“, „Značka IPTC v XMP“, `DigitalSourceType`, „Celá hodnota značky“ a celé URI. Popisek „Do pole `image_link` ve feedu patří adresa obrázku.“ Vysvětlení výpisu může dál pracovat s koncovkou.

### J03 · Které pole vyplnit a co se stane při souběhu · ř. 5, 25–26, 119–121 a 133

**Citace** „Merchant Center přijímá produktové obrázky a texty z generativní AI s označením původu“, „do polí structured_title a structured_description s hodnotou trained_algorithmic_media“, „Každé pole obsahuje typ zdroje a výsledný text.“ a „U vygenerovaného názvu a popisu proto v exportu použijte příslušnou strukturovanou variantu.“

**Problém** První věta může znít jako příslib přijetí nabídky po doplnění značky. Formulace „s hodnotou“ schovává rozdíl mezi samotným textem a typem zdroje. Praktický pokyn navíc výslovně neříká, co udělat s běžným polem v existujícím exportu, takže čtenář může jen přidat strukturované pole k původnímu.

**Přepis** Krátká odpověď „U plně vygenerovaného produktového obrázku označte původ značkou IPTC `DigitalSourceType` v souboru. Vygenerovaný název dejte do `structured_title` a popis do `structured_description`. V každém z těchto polí patří typ zdroje `trained_algorithmic_media` do `digital_source_type` a text do `content`. Stáhněte obrázek z adresy uvedené ve feedu a ověřte, že údaj o původu v souboru zůstal.“ Panel „Pole pro název“ `structured_title`, „Pole pro popis“ `structured_description`, „Typ zdroje v `digital_source_type`“ `trained_algorithmic_media`. Popisek „Samotný název nebo popis patří do `content`.“ V těle a FAQ zachovejte pravidlo přednosti a doplňte „Pokud název vznikl v AI, pošlete ho v `structured_title` a pole `title` vynechte. U popisu z AI použijte `structured_description` a vynechte `description`.“

## Drobné nálezy

### J04 · Titulky a anotace · ř. 2–4 a 59

**Citace** „Jak označit produktové fotky a texty z AI v Merchant Center“, „jak ho ověřit na URL z feedu“ a „Co se s metadaty fotky stane cestou do feedu?“

**Problém** „V Merchant Center“ v titulku naznačuje úpravu v rozhraní. „Ověřit na URL“ a „cestou do feedu“ směšují adresu se souborem, v němž se značka hledá.

**Přepis** H1 „Jak označit produktové fotky a texty z AI pro Merchant Center“. Titulek pro vyhledávání „Jak označit fotky a texty z AI pro Merchant Center“. Anotace „Zjistěte, kam zapsat původ fotky z AI, jak značku ověřit ve staženém souboru a kam ve feedu vložit vygenerovaný název a popis.“ H2 „Co se s metadaty fotky stane při převodu do WebP?“

### J05 · Přímá odpověď k Product Studio · ř. 21–22

**Citace** „Google v nápovědě výslovně uvádí Product Studio jako příklad nástroje, jehož vložené značky se mají zachovat.“

**Problém** Odpověď začíná obecným pravidlem a pak používá těžkopádnou pasivní vazbu. Otázka přitom míří na to, zda má uživatel přítomnou značku přidávat znovu.

**Přepis** „Pokud Product Studio vytvořilo celý obrázek, musí soubor obsahovat údaj o původu. Když ho nástroj už vložil, při převodu a exportu ho zachovejte. Ověřte ho ve staženém souboru z adresy uvedené ve feedu.“

### J06 · FAQ o převodu do WebP · ř. 23–24

**Citace** „Zůstane značka o původu po převodu do WebP?“ a „V místním testu výchozí převod v knihovně sharp značku vypustil, varianta s keepXmp ji přenesla.“

**Problém** Vazba „značka o původu“ je nepřirozená. „Blok XMP“ bez vysvětlení a název funkce bez závorek ztěžují rychlou orientaci v samostatné FAQ odpovědi.

**Přepis** „Zůstane značka původu po převodu do WebP?“ „WebP může ukládat metadata ve formátu XMP. V našem testu v knihovně sharp po výchozím převodu značka chyběla. S volbou `keepXmp()` zůstala. Stáhněte WebP z adresy uvedené ve feedu a zkontrolujte značku `DigitalSourceType`.“

### J07 · FAQ k otevření obrázku v prohlížeči · ř. 27–28

**Citace** „Otevření potvrzuje dostupnost obrázku pro daný požadavek. Obsah metadat ověříte až kontrolou staženého souboru.“

**Problém** Úřední obrat „pro daný požadavek“ zakrývá rozdíl mezi zobrazením obrázku, obsahem souboru a stavem v Google.

**Přepis** „V prohlížeči uvidíte, jestli se obrázek z uvedené adresy otevře. Značku původu zkontrolujte v metadatech staženého souboru. V Merchant Center pak ověřte, jestli Google obrázek načetl a jestli u něj hlásí nějaký problém.“

### J08 · Snímky ve feedu a přesměrování · ř. 79 a 87

**Citace** „lifestylové snímky `lifestyle_image_link`“, „Ověřte soubor, který se přes danou adresu vrací po přesměrování“ a „Nahraďte ukázkovou URL adresou obrázku z feedu a použijte ExifTool.“

**Problém** Samotný přívlastek „lifestylové“ čtenáři neřekne, které fotky hledat. Obraty „přes danou adresu vrací“ a „ukázkovou URL adresou“ zpomalují jinak konkrétní pokyn. Ukázka obsahuje dva příkazy a ExifTool slouží až ke čtení staženého souboru.

**Přepis** „Kontrola platí pro hlavní obrázek (`image_link`), další snímky (`additional_image_link`) i snímky produktu například při používání (`lifestyle_image_link`), pokud je vytvořila generativní AI. Při přesměrování zkontrolujte soubor z cílové adresy.“ Před kódem „V prvním příkazu nahraďte ukázkovou adresu tou z feedu. Druhý příkaz zobrazí značku v uloženém souboru pomocí ExifTool.“

### J09 · Legenda přepínače a doprovodný text · ř. 107–114 a 128

**Citace** „Typ označovaného obsahu“, „Obrázek“, „Název a popis“, „Obrázek si nese údaj o původu v souboru“ a „U vygenerovaných textů přeneste označení i samotný text.“

**Problém** Skrytá legenda formulovaná jako název formulářového pole nevysvětluje, proč má čtenář volit. Navazující věty opisují oba panely a těžkopádné „přeneste označení“ neříká, co má čtenář zkontrolovat.

**Přepis** Legenda „Vyberte, co chcete označit“. Volby „Obrázek“ a „Název a popis“ jsou jasné. Vedle přepínače „U obrázku ověřte značku ve staženém souboru. U názvu a popisu zkontrolujte typ zdroje i znění textu přímo ve feedu.“

### J10 · Pokyn k ukázce XML · ř. 136–138

**Citace** „Vložte do položky `item`. Prefix `g` patří jmennému prostoru `http://base.google.com/ns/1.0`, který má být deklarovaný ve feedu. Níže jsou jen dotčené atributy jedné ukázkové položky.“

**Problém** První věta vynechává předmět. „Patří jmennému prostoru“ popisuje přiřazení vágně a poslední věta opakuje, co už sděluje popisek rozbalovacího bloku.

**Přepis** „Ukázku vložte do elementu `item`. V XML feedu musí být prefix `g` přiřazený ke jmennému prostoru `http://base.google.com/ns/1.0`. Zkontrolujte deklaraci `xmlns:g`.“

### J11 · Text kroků a zaškrtávacích polí · ř. 161–169

**Citace** „Ověřte doručený obrázek i text“, „prověřte příslušný strukturovaný atribut, typ zdroje a obsah“, „Text z AI má strukturované pole i typ zdroje“ a „Stav obrázku jsem prověřil po zpracování.“

**Problém** „Doručený obrázek“ vybízí hledat výsledek importu, přestože druhý krok vede ke staženému souboru a k exportu. Kontrolní seznam střídá popis stavu s první osobou a kontrola typu zdroje nemá očekávanou hodnotu.

**Přepis** Druhý krok „Zkontrolujte stažený obrázek a text ve feedu“. Popis „Ve staženém souboru ověřte značku IPTC. U textu z AI zkontrolujte odpovídající strukturované pole, hodnotu `trained_algorithmic_media` v typu zdroje a znění textu. Porovnejte obrázek i text s prodávanou variantou.“ Zaškrtávací položky „Stažený obrázek má značku původu.“ / „Text z AI je ve strukturovaném poli s typem zdroje `trained_algorithmic_media`.“ / „Stav obrázku v Merchant Center je po zpracování zkontrolovaný.“

### J12 · Doporučení k adrese po změně obrázku · ř. 173

**Citace** „Pokud Merchant Center ukazuje starou verzi po změně souboru, nápověda doporučuje pro změněný obrázek novou jedinečnou URL ve feedu. Při běžném exportu držte adresy stabilní.“

**Problém** „Po změně souboru“ a „pro změněný obrázek“ opakují podmínku. „Držte adresy stabilní“ je překladová vazba místo konkrétního pokynu.

**Přepis** „Pokud Merchant Center po výměně souboru dál zobrazuje starý obrázek, Google doporučuje uvést ve feedu novou jedinečnou adresu obrázku. Při pravidelném exportu používejte u stejných obrázků stále stejné adresy.“

## Ověřené části

Prošel jsem čtyři dvojice FAQ ve frontmatteru, H1, titulek pro vyhledávání, anotaci, krátkou odpověď, tři H2, legendy a oba výsledkové stavy přepínače, text grafiky, dva rozbalovací popisky i kontrolní seznam. Oborové slovo „feed“, názvy nástrojů, formátů a identifikátory mají v článku jasný význam. Na ořezu titulní ilustrace je text „PRODUKTOVÉ FOTKY“ a „Jak označit snímky z AI“ čitelný a s diakritikou. Praktický tón odpovídá hlasu A blogu i ve větě s odkazem na AI SEO Wireframe Pack.

aiseo-blogger / OpenAI Codex
