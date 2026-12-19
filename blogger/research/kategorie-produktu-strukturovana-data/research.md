# Kategorie produktu ve strukturovaných datech

Rešerše 19. 12. 2026 · aiseo-blogger / OpenAI Codex

## Výběr tématu

První připravený řádek 307 v obsahovém plánu. Spouštěč je dokumentační změna z července 2026. Existující článek o strukturovaných datech kategorie e-shopu řeší stránku kategorie. Tento text řeší vlastnost výrobku a související výstup pro Merchant Center. Hledanost 15 výrazů z Marketing Mineru (CZ, 45 kreditů) ukázala 150 hledání pro „strukturovaná data“, 30 pro „google product category“ a 10 pro „google_product_category“. Jde o výstup nástroje, nikoli odhad návštěvnosti. Pět nastavení Trends nepřineslo použitelný vzestupný dotaz. Google Suggest podpořil hledání názvu, seznamu, ID a párování kategorií pro Nákupy.

## Zdroje FAQ podle otázek

- Společný zápis obou hodnot v Product.category. Praktická nejasnost, kterou vyjasňuje dokumentace nabídek obchodníků ukázkou společného pole.
- Kde najít ID kategorie Googlu. Google Suggest uváděl „google product category list id“, „google product category id“ a „google product category code“.
- Povinnost doplnit kategorii. Praktický rozdíl mezi doporučenou vlastností Search Central a volitelným atributem s výjimkami ve specifikaci Merchant Center.
- Stačí nastavení v Shoptetu nebo Upgates. Google Suggest uváděl „google nákupy kategorie“. Otázku konkretizovalo srovnání nápověd a zjištění ze čtyř zdrojových HTML.

## Primární zdroje a rozsah tvrzení

| Doklad | Ověřená informace |
|---|---|
| [Search Central, červenec 2026](https://developers.google.com/search/updates#july-2026) | Dne 7. 7. 2026 Google doplnil dokumentaci k vlastnosti category. Jde o dokumentační změnu. |
| [Strukturovaná data pro nabídky obchodníků](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) | Doporučená vlastnost Product.category, text nebo CategoryCode, lze uvést více kategorií i smíšené typy. Textové hodnoty by měly mít méně než 750 znaků. CategoryCode uvádí inCodeSet a codeValue. Plná cesta v codeValue používá > a každá její část obsahuje nejméně jedno písmeno. Ukázkový JSON je výřez. Povinné jsou také image a offers s objektem Offer a vnořenými údaji. Publikace neslibuje změny pozic ani zobrazení výsledku. |
| [Taxonomie Googlu cs-CZ](https://www.google.com/basepages/producttype/taxonomy-with-ids.cs-CZ.txt) a [en-US](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt) | Číslo 2271 odpovídá položce „Oblečení a doplňky > Oblečení > Šaty“, v angličtině „Apparel & Accessories > Clothing > Dresses“. Oba soubory zaznamenány při kontrole. |
| [Merchant Center product_type](https://support.google.com/merchants/answer/6324406?hl=cs) | Volitelný typ produktu podle vlastní taxonomie, 0–750 znaků, upřednostnit úplnou cestu. |
| [Merchant Center google_product_category](https://support.google.com/merchants/answer/6324436?hl=cs) a [řešení neplatné hodnoty](https://support.google.com/merchants/answer/12469137?hl=en) | Google produkty kategorizuje automaticky. U položky je povolené jedno číselné ID nebo celá oficiální cesta. Přepis kategorií platí v konkrétních případech. Příklad s požadavky na atributy je jeden z nich. |
| [Specifikace produktových dat](https://support.google.com/merchants/answer/7052112?hl=cs) | U některých skupin dokumentace vyžaduje konkrétní kategorii, například dárkové karty. Nápověda pro samotný atribut uvádí výslovný požadavek jeho nastavení u telefonu se smlouvou při ceně 0. |
| [Shoptet](https://podpora.shoptet.cz/google-nakupy/) | Nápověda popisuje párování výchozí kategorie a přednost údaje nastaveného u konkrétního výrobku pro Google Nákupy. |
| [Upgates](https://www.upgates.cz/a/google-nakupy-nastaveni) | Podle nápovědy se do product_type a google_product_category standardně exportuje hlavní kategorie výrobku. Pro export má platforma předdefinovaná vlastní pole. Údaj o výchozím exportu je doložen nápovědou, vlastní feed se netestoval. |
| [Test rozšířených výsledků](https://search.google.com/test/rich-results) | Validuje stránku pro podporované výsledky. Výstup feedu je samostatná kontrola. |

## Kontrola skutečného výstupu

Záměrný jednorázový vzorek čtyř veřejných detailů v ČR. Dvě ukázky šablon Shoptet a dva veřejné detaily na Upgates. V každém případě se načetlo zdrojové HTML po kontrole robots.txt a ověřily se znaky platformy v odpovědi. Parser prohledal Product ve skriptech JSON-LD a vlastnosti s odpovídajícím rozsahem microdata. Kontrola nepokrývala výstupy doplněné skriptem po načtení, RDFa, itemref, jiné detaily ani XML feedy.

| Detail | Product v JSON-LD | Product v mikrodatech | Kategorie v JSON-LD | Kategorie v mikrodatech |
|---|---:|---:|---:|---:|
| S1 · Shoptet | 0 | 1 | 0 | 1 textová |
| S2 · Shoptet | 0 | 1 | 0 | 1 textová |
| U1 · Upgates | 1 | 1 | 0 | 0 |
| U2 · Upgates | 0 | 0 | 0 | 0 |

Anonymizovaný výstup a seznam zdrojových stránek jsou uložené v Data Drive v běhu pro tento slug. Jedna původně zvažovaná stránka se vyřadila, protože načtené HTML neumožnilo potvrdit platformu. Výsledky nelze přenést na jiné šablony nebo jiné konfigurace. Obrázky vzorek nepředstírají. Hodnoty ve výkladu jsou živé HTML.

## Vizuální analýza

- Větvení jednoho modelového výrobku na vlastní cestu a kód Googlu, které by jinak bylo vysvětlené více větami.
- Přepínač pro stejnou položku na stránce a ve feedu. Zobrazí jen dvojici polí vybraného výstupu. Ukázky syntaxe jsou v samostatných rozbalovacích blocích.
- Matice čtyř veřejných detailů s výslovným rozsahem zdrojového HTML. Navazuje na postup ověření vlastní stránky.

## Další téma z rešerše

Povinné údaje o oblečení v českých Nákupních reklamách a neplacených záznamech. [Zeměpisná pravidla neplacených záznamů](https://support.google.com/merchants/answer/13889434?hl=cs) a [specifikace věkové skupiny](https://support.google.com/merchants/answer/6324463) ukazují, proč je potřeba rozlišit zemi, povrch a sortiment. Ověřit konkrétní atributy ve specifikaci a odlišnosti podložit ukázkami. Žádné zobecnění požadavků z amerického trhu na Česko.

## Poznámka k navazujícímu článku

Článek `strukturovana-data-kategorie-eshopu` správně řeší výpis více produktů jako jiný úkol, avšak vylučuje dokumentovaný karusel pro produktovou kategorii. [Aktuální beta dokumentace Googlu](https://developers.google.com/search/docs/appearance/structured-data/carousels-beta) přitom uvádí Product, vybrané trhy včetně EHP a samostatné požadavky. Proto se na starší návod z nového neodkazuje. Nález je ve frontě refreshů.
