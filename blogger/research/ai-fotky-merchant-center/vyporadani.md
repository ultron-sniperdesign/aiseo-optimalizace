# Vypořádání C4 · Fotky a texty z AI pro Merchant Center

Opravy z věcného a jazykového auditu jsem zkontroloval ve frontmatteru, legendách, obou stavech přepínače, XML a příkazech, krocích i závěru. Revize C4 má SHA-256 `70079b6c805d2e081bb7ad62c4e1a1223077f7b25fa7d72550768a741bc0a44b`.

| Nález | Stav | Úprava |
|---|---|---|
| F1 · zásadní | Opraveno | Krátká odpověď zahrnuje snímky s prvky z AI. FAQ používá příklad vygenerovaného pozadí v Product Studiu. První výklad rozlišuje přesnou hodnotu pro plně vygenerovaný obrázek a povinnost zachovat odpovídající vloženou značku u kompozitu. U kompozitu je uveden příklad z nápovědy. Panel s kódem a zápis jsou výslovně omezené na plně generovaný obrázek. Krok a políčko prověřují odpovídající hodnotu. |
| F2 · zásadní | Opraveno | Nabídka Packu uvádí vzor titulku, produktová strukturovaná data a časté dotazy podle `pack.ts` v kapitole Produktová stránka. |
| F3 · drobný | Opraveno | Výklad výslovně uvádí přístup Googlebot i Googlebot-Image s odkazem na dokumentaci. Praktický krok k hodnotě přidává formát a přístup obou robotů. FAQ rozlišuje stažení a stav v Merchant Center. |
| F4 · drobný | Opraveno | Čtení ExifTool následuje po úspěšném stažení díky `&&`. |
| F5 · drobný | Opraveno | Úplná hodnota URI je v textu i příkazu pro samostatnou kopii. Zápis do kopie WebP ověřen ExifTool 13.69 a opětovným přečtením. Dekódované pixely se shodují. Citovaný příklad je omezený na známý, plně generovaný původ. |

| Nález | Stav | Úprava |
|---|---|---|
| J01 · zásadní formulace | Opraveno | Titulek uvádí jednu ilustraci a dva převody. Klíčové stavy výslovně říkají, zda značka původu zůstala. Pod diagramem je datum, místní HTTP test, verze sharp a shoda pixelů. Související odstavec používá úspěch stažení bez závěru o zpracování Googlem. |
| J02 · zásadní formulace | Opraveno | Kompletní URI je ve výkladu i kopírovatelném příkazu. Menší panel označuje zkrácený zápis jako konec URI a odkazuje textem na úplný zápis v ukázce. Plné URI v panelu by na nejmenší šířce zabíralo několik řádků. |
| J03 · zásadní formulace | Opraveno | Krátká odpověď uvádí povinnost označení a rozlišuje text a původ. Výklad a XML uvádějí podatributy `digital_source_type` a `content`. FAQ i praktický pokyn říkají, že se při odeslání strukturovaného pole pro vygenerovaný text odpovídající obyčejné pole vynechá. |
| J04 · drobný | Opraveno | Oba titulky mluví o datech pro Merchant Center. Meta popis uvádí kontrolu staženého souboru. H2 se ptá na zachování metadat při převodu. |
| J05 · drobný | Opraveno | Odpověď k Product Studiu vede přímo k zachování vložených metadat a jejich ověření po exportu. Uvedeno i vygenerované pozadí. |
| J06 · drobný | Opraveno | „Značka původu“ a vysvětlení XMP. Funkce má označení `keepXmp()`, čtenář jde k souboru z feedu. |
| J07 · drobný | Opraveno | FAQ vede od zobrazení přes kontrolu stažených metadat k ověření stavu v Merchant Center. |
| J08 · drobný | Opraveno | Živé použití produktu vysvětluje lifestyle_image_link, věta rozlišuje původní adresu a cíl přesměrování. Popisek příkazů popisuje, co provede každý z nich. |
| J09 · drobný | Opraveno | Legenda je „Vyberte, co chcete označit“. Vedle přepínače jsou krátké pokyny, kde kontrolovat soubor a text. |
| J10 · drobný | Opraveno | Fragment patří do `item`, hlavička připomíná přesný zápis `xmlns:g`. XML ověřeno parserem. |
| J11 · drobný | Opraveno | Krok jmenuje soubor a text z feedu. Seznam používá jednotné vyjádření a očekávaný typ zdroje, dlouhá hodnota se smí přirozeně zalomit. |
| J12 · drobný | Opraveno | Doporučení nové adresy závisí na výměně souboru a přetrvávajícím starém obrázku. U nezměněných obrázků se při exportu používají stejné adresy. |

Před doověřením platí 0 nálezů ve strojové kontrole. Detailní aktuální obrazovka v účtu ani import skutečného feedu nebyly součástí ověření.

## Závěrečný audit

| ID | Stav | Úprava |
|---|---|---|
| C5.1 · zásadní | Opraveno | Pokud značka při převodu zmizela, použít správně označený zdroj a zachovat údaj při exportu. Pokud značka chybí i na zdroji, zjistit způsob vzniku a použít odpovídající označení podle příručky IPTC. Zápisový příklad platí jen pro plně vygenerovaný obrázek. FAQ říká „z generativní AI v Product Studiu“, zahrnuje vygenerované pozadí a stažení z adresy doporučuje, pokud výstup dál putuje feedem. |
| C5.2 · drobný | Opraveno | Poznámka uvádí doporučení nové jedinečné adresy už při výměně. Pro nezměněné obrázky zůstávají adresy stejné. Poslední krok kontroluje stav až po stažení nové verze Googlem. |
| C5.3 · drobný | Opraveno | Krátká odpověď uvádí konec URI pro plně generovaný obrázek, hodnotu a podatribut pro text a pokyn vynechat běžná souběžná pole. Kompozity jsou výslovně v první větě. |
| C5.4 · drobný | Opraveno | Titulek pro vyhledávání začíná slovy Google Merchant Center. |
| C5.5 · drobný | Opraveno | Příklad odkazuje na RSS 2.0, deklaraci na kořeni `rss` a obsah prvku `item`. Přidán přímý odkaz na specifikaci. |
| C5.6 · drobný | Opraveno | Před příkazem je podmínka správné přípony podle skutečného formátu. Volba `-FileType` přidává zjištěný formát. Výpis ověřen na staženém souboru s XMP i bez. |
| C5.7 · drobný | Opraveno | Vrchní uzel říká, že původ je v souboru. Z panelu vede přímý odkaz na hodnotu a příkazy. Seznam výslovně ověřuje všechny stažené obrázky. |

Kompaktní sazba má užší mezery a menší monospace text pro technické identifikátory na 320 px. Absolutní URI lze zalomit v doprovodném textu. Při porovnání verzí grafiky se kontrolují přesné údaje i viditelnost v úzkém viewportu.

Opravené znění pro závěrečné doověření má SHA-256 `299116c8bd8de0b2062fd681dbff65220a1d8389369f16044500d287201393b3`.
