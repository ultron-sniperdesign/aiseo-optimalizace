# VERDIKT — OPRAVIT PŘED PUBLIKACÍ

C5, 20. 12. 2026. Posuzovaný soubor `tmp/rozsirene-uryvky-seznam/c4.mdx`, SHA-256 `8d74e5d4f28b009dac128753eefe41d6b4bf67a4a1c36e11e1c1c19a3db6a977`. Řádky odkazují na zmrazený C4.

Samostatný průchod byl uzavřen a uložen do [audit-final-samostatne.md](audit-final-samostatne.md) před otevřením C2, C3, vypořádání a C5b. Z dřívějších nálezů zbývá povinný formát `availability` z F5. Dalším zásadním nálezem jsou chybné ukázky, na které C4 odkazuje jako na vzor zápisu.

## Zásadní opravy

1. **[BLOCKER] zásadní — Ukázky na ř. 131, 138 a 140 mají chybnou syntaxi.** Nápověda pro návody nechává neuzavřené pole `step` a vnější objekt `HowTo`. Produktová nápověda ukazuje `og:image` uvnitř `script`. Doporučení ve zmrazené verzi navádí čtenáře porovnat vlastní zápis s ukázkami. Použij nápovědu jako zdroj podporovaných vlastností, pro hierarchii HowTo odkaž na platný zápis Schema.org a v produktové pasáži uveď `og:image` jako značku `meta` v `head`. [Návody Seznamu](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/snippety-k-navodum/) · [Produkty Seznamu](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/produktove-snippety/) · [Schema.org HowTo](https://schema.org/HowTo) · [Open Graph](https://ogp.me/#metadata)
2. **[BLOCKER] zásadní — F5 je částečně opravený, chybí podmínka pro skladovost.** Ř. 140 uvádí `availability`, krok na ř. 168 kontroluje shodu s viditelným obsahem. U skladovosti je třeba také ověřit, že její hodnota patří do výčtu `ItemAvailability`. Doplnění bylo v poslední větě opravy F5 a slepý průchod je našel samostatně. Uveď `https://schema.org/InStock` jako příklad stavu skladem a přenes kontrolu zápisu i do kroku validace. [Produkty Seznamu, Formáty parametrů](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/produktove-snippety/) · [Schema.org ItemAvailability](https://schema.org/ItemAvailability) · [Schema.org InStock](https://schema.org/InStock)

Další nálezy ze samostatného průchodu mají menší dopad. Krok diagnostiky může ověřit HTML očima Seznambotu. Krátká odpověď může přesně pojmenovat ukončené rozšířené výsledky a tělo začít odpovědí na hlavní otázku. V první kapitole lze použít odkaz na heslo o strukturovaných datech. Přesná znění a podklady jsou v samostatném posudku.

## Porovnání s faktickým auditem C2

| Nález | Porovnání s C4 |
|---|---|
| F1 | **Vypořádáno.** Účinek celostránkové značky na zdroje pro odpovědi AI uvádí FAQ (ř. 28), vizuál (ř. 162–164) i technické vysvětlení (ř. 175). Podobu značky a účinek dokládá [nápověda k odpovědím AI](https://o-seznam.cz/napoveda/vyhledavani/seznambot/zakaz-tvorby-ai-odpovedi-z-vaseho-webu/). |
| F2 | **Vypořádáno.** H2 na ř. 154 určuje rozsah, ř. 161 výslovně připouští běžný popisek a omezuje účinek na strukturované rozšíření. FAQ na ř. 28 a příklad na ř. 175 se drží označeného bloku a zachovávají interní použití dat. [Nápověda k úryvkům](https://o-seznam.cz/napoveda/vyhledavani/seznambot/zakazani-tvorby-snippetu/) |
| F3 | **Vypořádáno.** FAQ na ř. 22 uvádí viditelnost, užitečnost a shodu znění, upozorňuje na možné vynechání propagace a odkazuje čtenáře na vyhledávání. Rozbalená pasáž na ř. 136 podporuje viditelnost a užitečnost. [Nápověda k FAQ](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/snippety-k-faq-strankam/) |
| F4 | **Vypořádáno.** Text a počet kroků jsou příkladem v tabulce (ř. 118 a 124). Technický odstavec na ř. 138 uvádí `step`, `itemListElement`, `text`, jednu sekci pro úryvek Seznamu a samostatný typ `Recipe`. Nový nález k syntaxi odkazované ukázky je výše. [Nápověda k návodům](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/snippety-k-navodum/) |
| F5 | **Částečně vypořádáno.** Ř. 26 doplňuje samostatnou částku, desetinnou tečku, měnu a ISO 4217. Ř. 140 doplňuje dostupnost obrázku pro robota a kontrolu kvality. Povinný formát skladovosti zbývá na ř. 140 a 168. Původní stav „Opraveno“ pokrývá jen cenu, měnu a obrázek. [Nápověda k produktům](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/produktove-snippety/) |
| F6 | **Vypořádáno.** Podmíněnost je ve frontmatteru na ř. 4–5, u skutečného výsledku na ř. 101 a v popisku tabulky na ř. 118. Sloupce jsou pojmenované podle vyhledávačů a čtenář má u srovnání zdroje. |

## Porovnání s jazykovým auditem C3

| Nález | Porovnání s C4 |
|---|---|
| J01 | **Vypořádáno.** Ř. 3–4 používají přirozené srovnání v titulku a vztahují typy obsahu ke strukturovaným datům. |
| J02 | **Vypořádáno.** Ř. 5 výslovně říká „může“ a srozumitelně jmenuje návody a časté dotazy. Samostatný drobný nález zpřesňuje význam slova „formáty“. |
| J03 | **Vypořádáno.** Ř. 22 dává smysl jako samostatná odpověď, vysvětluje účel a doplňuje podmínku F3. |
| J04 | **Vypořádáno.** Ř. 24 výslovně rozlišuje typ a hodnoty a odděluje kontrolu zobrazení. |
| J05 | **Vypořádáno.** Ř. 26 přiřazuje desetinnou tečku zápisu do `price` a uvádí `349.90`. |
| J06 | **Vypořádáno.** Ř. 27–28 pojmenovávají účinek celostránkové značky a označeného bloku. |
| J07 | **Vypořádáno.** Ř. 69 dává pokyn k modelu, ř. 101 vysvětluje, kdo vybírá údaje u skutečného výsledku. |
| J08 | **Vypořádáno.** Ř. 78–80 pojmenovávají obě podoby a přepínač. Ř. 88 a 93 mají stejný srozumitelný popisek. Na ř. 97 je popisný odkaz. |
| J09 | **Vypořádáno.** Ř. 103 vysvětluje vybraný úryvek a odlišuje produktové rozšíření běžného odkazu. |
| J10 | **Vypořádáno.** Ř. 111 a 118–125 dávají tabulce datovaný kontext, hlavičku „Typ stránky“ a shodný typ produktu v obou sloupcích. |
| J11 | **Vypořádáno v původní jazykové výtce.** Ř. 131 dává konkrétní pokyn a odkazy mluví o konci formátů. Nový technický nález se týká právě platnosti příkladů doporučených tímto pokynem. |
| J12 | **Vypořádáno.** Ř. 136 a 138 popisují vazby položek a zpracování jedné sekce Seznamem. |
| J13 | **Vypořádáno.** Ř. 140 a 147 výslovně jmenují stránku s produktem, původ hodnocení a společnou skupinu filmu a seriálu. |
| J14 | **Vypořádáno.** Ř. 154 a 159–164 omezují význam na jednotlivé části výsledku a konkrétní rozsah direktivy. Ř. 28 a 175 doplňují účinek na vybraný úryvek. |
| J15 | **Vypořádáno.** Ř. 167–173 rozlišují viditelné údaje, ověření zápisu a ověření výsledku podle příkladu dotazu. Samostatný drobný nález doplňuje diagnostiku, když výsledek chybí. |
| J16 | **Vypořádáno.** Ř. 175 a 177 uvádějí umístění obalu v těle HTML a přesný obsah příručky pro produktovou stránku. |

`doovereni-fakta.md` ověřuje F1–F3, J02 a J14 na stejném SHA. Nezávislé porovnání potvrzuje všech pět závěrů v jejich původním rozsahu. Vypořádání u žádného nálezu neuvádí odmítnutí.

## C5b — Cílené doověření finálního znění

**VERDIKT — PUBLIKOVAT.** Obě zásadní opravy obstály.

Ověřený soubor `tmp/rozsirene-uryvky-seznam/final.mdx`, SHA-256 `167be3541032168ff0b4ab60fe55a114528e326dc57afb1462855a1a8a32e333`. Následující řádky odkazují na finální verzi.

| Zásadní bod | Ověření finální opravy |
|---|---|
| Vzor zápisu a odkazy | **Vypořádáno.** Ř. 139 odděluje podmínky vlastností v nápovědě Seznamu a ověření zápisu ve validátoru. Ř. 146 popisuje správné zanoření pro návod a dává samostatný odkaz na ukázky Schema.org. Ř. 148 uvádí značku `meta` s `og:image` v hlavičce HTML a odkazuje na specifikaci. [Schema.org HowTo](https://schema.org/HowTo) · [Open Graph](https://ogp.me/#metadata) |
| F5 a formát skladovosti | **Vypořádáno.** Ř. 148 zasazuje `Offer` do `Product.offers`, při použití `availability` stanoví hodnotu z `ItemAvailability` a odkazuje na `InStock` jako příklad stavu skladem. Krok na ř. 176 vyžaduje ověřit povolenou hodnotu i porovnat dostupnost s údaji na stránce. [Seznam, produktová data](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/produktove-snippety/) · [Schema.org ItemAvailability](https://schema.org/ItemAvailability) · [Schema.org InStock](https://schema.org/InStock) |

Ověřeny i tři drobné opravy. Na ř. 181 je kontrola HTML pomocí funkce Pokusné stažení robotem a ověření cílové URL ve výsledku. Ř. 5 definuje pojem, zachovává podmíněnost a výslovně jmenuje rozšířené výsledky Googlu. Začátek těla na ř. 77 před přepínačem jmenuje všechny tři zkoumané formáty. Ř. 109 odkazuje na správné slovníkové heslo. Kontrola jazyka i komponent vrátila po 0 nálezech, YAML a MDX lze zpracovat a krátká odpověď má 45 slov. [Pokusné stažení robotem](https://blog.seznam.cz/2024/02/pokusne-stazeni-robotem-diky-novince-zjistite-jake-rezervy-ma-vas-web/) · [Strukturovaná data ve slovníku](https://aiseo-optimalizace.cz/slovnik/strukturovana-data/)

aiseo-blogger / OpenAI Codex
