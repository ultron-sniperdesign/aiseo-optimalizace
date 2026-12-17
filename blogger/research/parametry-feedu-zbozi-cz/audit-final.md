# VERDIKT — PUBLIKOVAT

C5 a C5b k 18. 12. 2026. Posouzená verze `tmp/parametry-feedu-zbozi-cz/c5-candidate.mdx` má SHA-256 `12ab60d8ded6bfd120cc14c1ebb15c411f1e8f2383af8478101b462f6db26466`. Všechny nálezy z věcného, jazykového a samostatného závěrečného auditu jsou v této verzi vypořádané. Ověření vychází z článku, veřejné dokumentace Seznamu a platforem, veřejného katalogu a veřejného filtru. Přihlášené rozhraní ani zpracování zkušebního feedu jsem netestoval.

## C5b — Cílené doověření C5.1

**[BLOCKER] Uzavřen.** Samostatná odpověď o Shoptetu na ř. 27 vede po zapnutí popisných a filtračních parametrů nejprve k vyčkání na změnu v XML. Dobu až dvě hodiny výslovně připisuje Shoptetu a váže ji na obnovení exportu. Následuje kontrola konkrétní nabídky v XML a samostatná věta, že Seznam může novou verzi načíst později. Tělo na ř. 158 navíc říká, že se Diagnostika kontroluje po dalším načtení Seznamem. Nápověda Shoptetu potvrzuje oba kroky i to, že stažení a zobrazení na straně Seznamu mohou vyžadovat další čas. [Shoptet, Nastavení XML feedu](https://podpora.shoptet.cz/seznam-nakupy-zbozicz/)

## Věcný audit a zbývající nálezy C5

| Nález | Ověření ve finálním návrhu |
|---|---|
| F1 | Uzavřen. Krátká odpověď uvádí feed dané provozovny. Na ř. 139 se ověřuje zařazení konkrétní nabídky na Zboží.cz a úplný `CATEGORYTEXT` v případě, že se kategorie posílá feedem. Ř. 144 používá správnou variantu a URL přiřazenou téže provozovně. Kontrolní seznam drží tutéž variantu a výsledek po načtení. [Sklik, kategorie](https://napoveda.sklik.cz/inzerce-nakupy/parovani-nabidek/kategorie/) · [Specifikace CATEGORYTEXT](https://napoveda.sklik.cz/reklamy/xml-feed/specifikace/#categorytext) · [Sklik, zdroj dat provozovny](https://napoveda.sklik.cz/inzerce-nakupy/registrace-provozovny/) |
| F2, C5.2 | Uzavřeny. FAQ na ř. 25 i krok na ř. 143 podmiňují práci s CSV skutečným hlášením Diagnostiky a připisují postup nápovědě. FAQ říká, že report uvádí důležitost, krok řadí sestupně podle počtu chybějících kritických parametrů. Konkrétní názvy sloupců zůstávají mimo návod. Ř. 164 odkazuje na dokumentaci exportu i rozpoznání. [Sklik, export a zobrazení rozpoznaných parametrů](https://napoveda.sklik.cz/inzerce-nakupy/parovani-nabidek/parametry/) · [Sklik, důležitost parametrů v reportu](https://napoveda.sklik.cz/reklamy/xml-feed/nejcastejsi-chyby-v-diagnostice-xml-feedu/) |
| F3 | Uzavřen. Ř. 72–74 určují prioritu podle kategorie. Výklad i model vztahují rozpoznání šířky ke konkrétnímu filtru a kladný stav uvádí další podmínky zobrazení. [Sklik, parametry a filtrování](https://napoveda.sklik.cz/inzerce-nakupy/parovani-nabidek/parametry/) |
| F4 | Uzavřen. Ř. 74 přímo popisuje rozdíl mezi veřejným katalogem pravidel zápisu a reportem chybějících hodnot vlastních nabídek. Ř. 128 používá katalog k ověření zápisu, ř. 143 používá CSV z Diagnostiky k výběru nabídek. [Specifikace PARAM](https://napoveda.sklik.cz/reklamy/xml-feed/specifikace/) · [Sklik, CSV z Diagnostiky](https://napoveda.sklik.cz/reklamy/xml-feed/nejcastejsi-chyby-v-diagnostice-xml-feedu/) |
| C5.3 | Uzavřen. Krátká odpověď a třetí krok na ř. 145 vyžadují po zpracování nové verze kontrolu konkrétní hodnoty u stejné nabídky. Umístění pod `PARAM` v záložce „Nabídky“ je výslovně připsané nápovědě. Ř. 166 používá veřejný výpis k ověření dohledatelnosti a zpracovanou hodnotu kontroluje v Centru prodejce. [Sklik, seznam rozpoznaných parametrů](https://napoveda.sklik.cz/inzerce-nakupy/parovani-nabidek/parametry/) · [Veřejný filtr 205 mm](https://www.zbozi.cz/auto-moto/pneumatiky/osobni-pneu/letni-osobni-pneu/?sirka-pneu=205mm) |
| C5.4 | Uzavřen. Ř. 160 vede k doloženému vlastnímu poli Upgates, ukazuje `šířka pneu:205:mm` a požaduje kontrolu výsledného `PARAM` po vygenerování nové verze ve feedu přiřazeném provozovně. [Upgates, vlastní pole a jeho formát](https://www.upgates.cz/a/aktualizace-systemu-verze-35#vlastni-pole) · [Upgates, export pro Zboží.cz](https://www.upgates.cz/a/export-produktu-do-zbozi-cz) |

## Jazykový audit

| Nález | Ověření ve finálním návrhu |
|---|---|
| J01–J03 | Uzavřeny. Krátká odpověď a výklad vymezují kategorii i konkrétní filtr. Oba stavy přepínače jsou vysvětlené také souvislým textem. Ř. 118 a 128 výslovně vztahují celé číslo ke konkrétní šířce a ukládají ověření formátu a jednotky každého dalšího parametru. |
| J04–J06 | Uzavřeny. Meta popis, FAQ a první krok uvádějí počet chybějících kritických parametrů. Titulek grafu a legenda pojmenovávají počty a příklady, popisek zdroje určuje obsah JSON. FAQ uvádí zvlášť kategoriální výjimku a pravidla pro jednotlivé značky uvnitř `PARAM`. |
| J07–J08 | Uzavřeny. Odpověď o Shoptetu uvádí cestu v menu a obě fáze aktualizace. Kroky a kontrolní seznam pojmenovávají správnou variantu, název, hodnotu, případnou jednotku a stav po načtení. |
| J09–J11 | Uzavřeny. Návod přímo říká, jak u filtrovaného výsledku hledat nabídku vlastního e-shopu. Závěrečný odkaz uvádí registraci, nastavení feedu a párování. Viditelné výskyty 205 mm používají nezlomitelnou mezeru. |

## Výstupní kontrola

- `seoTitle` má 46 znaků, popis 136 znaků a krátká odpověď 56 slov. Začíná definicí a funguje samostatně. Jazyková a komponentová kontrola vrátily po nule nálezů.
- Graf, jeho legenda i data odpovídají 14 parametrům v poměru 4/8/2. Oba stavy modelu a doprovodné vysvětlení používají tutéž hodnotu 205 mm. XML fragment se úspěšně parsuje jako `PARAM` s názvem `šířka pneu`, hodnotou `205` a jednotkou `mm`. Změna odsazení na ř. 48 se nedotýká hodnot ani popisků. Přístupnost jsem posoudil ze zdrojového kódu. [Veřejný katalog parametrů](https://www.zbozi.cz/static/parametry_kategorii.json)
- FAQ o statistice odpovídá oznámení Seznamu. CTA nabízí návrh uspořádání produktového detailu, který je doložený v kapitole Produktová stránka v `pack.ts`. Článek o Zboží.cz odkazuje na registraci a feed. [Seznam, přesun statistik](https://blog.seznam.cz/2026/10/novinky-v-seznam-nakupech-prehlednejsi-statistiky-elektronicke-doruceni-a-chytrejsi-parametry/) · [AI SEO Wireframe Pack](https://aiseo-optimalizace.cz/pack/) · [Návod k Zboží.cz](https://aiseo-optimalizace.cz/blog/zbozi-cz-pro-ai/)
