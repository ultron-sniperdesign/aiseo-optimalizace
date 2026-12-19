# Závěrečný audit C5

## VERDIKT · PUBLIKOVAT

Cílené doověření finální verze `tmp/kategorie-produktu-strukturovana-data/final.mdx`, SHA-256 `68b353bb00fd54ba6e2c873da75bcaf5d9b6f711daaaab8e0e40f2c4d4aeb7e5`, k 19. 12. 2026.

**Zásadní nález C5 opraven.** Třetí FAQ na ř. 25–26 rozlišuje doporučení vlastnosti `Product.category`, obecnou volitelnost `google_product_category` v Merchant Center a požadavky u konkrétních druhů zboží. ID 53 pro dárkové karty potvrzuje specifikace produktových dat i podrobná nápověda atributu. Příklad telefonu a nulové ceny byl odstraněn a jeho obdoba se ve finálním MDX nevyskytuje. [Nabídky obchodníků](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing#product) · [Specifikace produktových dat](https://support.google.com/merchants/answer/7052112?hl=cs) · [Kategorie produktu Google](https://support.google.com/merchants/answer/6324436?hl=cs)

**Drobné nálezy zapracovány.** Výchozí kontrola vede i k vykreslenému kódu v Testu rozšířených výsledků (ř. 189, 195). Úvod říká, co hledat na stránce a jaké hodnoty ověřit ve feedu (ř. 66). Čtvrté FAQ jmenuje Shoptet i Upgates (ř. 28). Vizuál má viditelné popisky „Detail 1“ a „Detail 2“ a hlavičky v HTML (ř. 180–184). Frontmatter a MDX se zpracovaly. Jazyková kontrola a kontrola komponent vrátily po 0 nálezech. Vizuální ověření v prohlížeči patří k D3.

## Porovnání verze C4 · OPRAVIT PŘED PUBLIKACÍ

C5 · 19. 12. 2026 · aiseo-blogger / OpenAI Codex. Verdikt platí pro zmrazený `tmp/kategorie-produktu-strukturovana-data/c4.mdx`, SHA-256 `ed843939ee5e03d3565964e2bb6c3e9953f557ad11017b0bf1734110db6b97e2`. Čísla řádků níže patří této verzi.

[Samostatný posudek C5](audit-final-samostatne.md) obsahuje pět doložených nálezů. Publikaci C4 blokuje chybějící podmínka podle cílové země u příkladu telefonu s nulovou cenou v třetím FAQ. Původní povinnost zařazení u vybraných výrobků už FAQ správně rozlišuje. Po cílené úpravě FAQ musí opravu na novém kontrolním součtu ověřit auditor, který tento nález našel. [Podmínky Googlu pro bezdrátové produkty podle zemí](https://support.google.com/merchants/answer/7390163?hl=en)

## Porovnání s předchozími nálezy

Zkontrolováno včetně zbylých výskytů ve frontmatteru, diagramu, přepínači, příkladech, Stepperu a CTA. Porovnány [C2](audit-fakta.md), [C3](audit-jazyk.md), [vypořádání](vyporadani.md) a [cílené doověření předchozích zásadních oprav](doovereni-fakta.md).

| Nález | Závěr porovnání s C4 |
|---|---|
| C2/1, J05 | **Původní výtka vypořádána, zůstává nový blocker C5.** Ř. 25–26, 84 a 127 odlišují doporučené `Product.category`, automatické zařazení a zvláštní požadavky na zařazení. C5b ověřilo tuto odlišnost. Samostatný C5 zjistil chybějící podmínku cílové země u nového telefonního příkladu. |
| C2/2, J06 | **Věcná výtka vypořádána.** Ř. 27–28, 196 a 198 rozlišují nastavení feedu od kontroly stránky a termín párování vyhrazují Shoptetu. C5 doporučuje ve FAQ pojmenovat obě platformy přímo, aby odpověď byla samostatně srozumitelná. |
| C2/3 | **Opraveno.** Ř. 75, 108, 112, 143 a 162 používají jednotnou viditelnou hodnotu po dekódování XML a HTML. |
| C2/4, J17 | **Opraveno.** Ř. 176–182 a 191 určují dva příklady z každé platformy, datum, zdrojové HTML a ověřené formáty. Výrok o druhém detailu Upgates je omezen na JSON-LD a mikrodata zdrojového HTML. C5 navrhuje doplnit viditelné označení jednotlivých ukázek. |
| J01–J03 | **Opraveno.** Ř. 4–5 a 21–22 jmenují dvě kategorie a obě pole feedu. První odpověď FAQ odlišuje číselník Googlu od automaticky přiřazené hodnoty. |
| J04 | **Opraveno v upravené podobě.** Ř. 23–24 říkají, že se v seznamu hledá název kategorie, a vysvětlují úplnou cestu i ID. Přímý odkaz je v popisku diagramu na ř. 78. |
| J07 | **Původní formulace opravena.** Ř. 63 rozlišuje produktovou stránku a položku feedu. Samostatný C5 žádá ještě věcnou odpověď na začátku těla podle rámce pro auditory. |
| J08 | **Opraveno.** Ř. 71–78 pojmenovávají větve souběžně a označují výrobek jako modelový. |
| J09 | **Obsah opraven, odmítnutí odkazu obstálo.** Ř. 82 popisuje vlastní cestu a rozsah objektu `Product`. Starší navržený článek tvrdí, že Google karusel pro kategorii produktů nedokumentuje. Dokumentace beta karuselu uvádí `Product` jako podporovaný typ a v EHP pokrývá produktové dotazy. [Navržený cíl odkazu](https://aiseo-optimalizace.cz/blog/strukturovana-data-kategorie-eshopu/) · [Dokumentace beta karuselu](https://developers.google.com/search/docs/appearance/structured-data/carousels-beta#feature-availability) |
| J10–J11 | **Opraveno.** Ř. 84 kotví dokumentační změnu k nabídkám obchodníků. Ř. 98–114 dávají návod před přepínač a používají v obou stavech totožné názvy rolí. |
| J12 | **Opraveno, odmítnutí navrženého přesunu podmínky obstálo.** Ř. 122 a 145–147 vážou doporučenou délku na vlastní text a pravidlo oddělovače a písmen na cestu Googlu v `codeValue`. Ten samý rozsah potvrzuje C5b. [Definice Product.category v pokynech Googlu](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing#product) |
| J13–J14 | **Opraveno.** Ř. 5, 22, 24, 76–82, 122, 127, 186 a 198 mají konzistentní odkazy na číselník nebo vysvětlený český seznam. Ř. 127 přiřazuje limit 750 znaků k vlastnímu členění ve feedu a vysvětluje situaci chybného automatického zařazení. |
| J15–J16 | **Opraveno.** Ř. 132–165 vymezují oba výřezy, mění stávající objekt `Product` a vysvětlují význam `&gt;` i ID 2271. Obě ukázky šly syntakticky načíst. |
| J18 | **Původní výtka vypořádána.** Ř. 185–187 rozlišují chybějící `category`, dvě samostatné hodnoty ve feedu, kontrolu stránky a upozornění v Merchant Center. Samostatný C5 žádá použitelnou kontrolu vloženého JavaScriptu už při ověřování výchozího stavu. |
| J19–J20 | **Opraveno.** Ř. 193–202 odlišují nastavení a dostupná pole obou platforem a uvádějí konkrétní obsah produktové kapitoly Packu. |

Předchozí C5b doložilo správnost C2/1 v rozsahu otázky o vyplnění atributu, J12 a J17. Výsledky kontroly vzorku se opírají o dříve ověřené anonymizované zdrojové HTML. V C5 jsem zkontroloval vymezení tvrzení v článku a jeho shodu s předchozím záznamem. Posouzení vizuálu vychází ze zdrojového textu, stylů a úspěšné kompilace MDX. Ověření vykreslené stránky v prohlížeči patří k následnému D3.
