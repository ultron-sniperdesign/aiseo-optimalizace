# VERDIKT — OPRAVIT PŘED PUBLIKACÍ

Nezávislý audit C5 k 18. 12. 2026. Posuzovaná verze `tmp/parametry-feedu-zbozi-cz/draft.mdx`, SHA-256 `50756b41217ad7ef3f1afc28f7515c1f6007bd0ac6be5bd0090a1e8d63508dfb`. Rozhraní prodejců jsem ověřil podle veřejné dokumentace. Katalog jsem přepočítal ze snímku a filtr 205 mm ověřil na veřejné stránce. Kontrola neměla přístup k přihlášenému účtu ani ke zpracování zkušební změny feedu.

## Nálezy

1. **[BLOCKER] Samostatná odpověď o Shoptetu vynechává obnovení exportu** (`faq`, ř. 27).

   > Po uložení otevřete XML feed a ověřte, že se v něm parametry objevily.

   Při provedení podle FAQ může čtenář otevřít dosud nezměněný export a mylně vyhodnotit zapnutí voleb jako neúspěšné. Shoptet uvádí až dvě hodiny na promítnutí změn do XML a další čas na jeho stažení a zobrazení Seznamem. Tělo článku první prodlevu správně uvádí, ale FAQ má fungovat samostatně. V odpovědi vyměň poslední větu za „Po uložení vyčkejte, až se změna propíše do XML feedu. Podle Shoptetu to může trvat až dvě hodiny. Pak v XML ověřte, že obsahuje parametry příslušné nabídky.“ Samotná cesta k volbám podle dokumentace sedí. [Shoptet, Nastavení XML feedu](https://podpora.shoptet.cz/seznam-nakupy-zbozicz/#nastaveni-xml-feedu)

2. **[WARNING] Chybí nejkratší doložený postup pro seřazení nabídek** (ř. 142 a `faq`, ř. 25).

   > Podle katalogu určete, které chybějící údaje jsou kritické. Začněte nabídkou, které jich chybí nejvíc.

   Metadata článku slibují seřazení nabídek. Seznam uvádí, že stažený CSV už obsahuje rozdělení podle důležitosti a lze podle něj nabídky seřadit. Ruční porovnávání každé položky s veřejným katalogem je zbytečný krok a z postupu vypadlo samotné řazení. V prvním kroku uveď „V Centru prodejce otevřete Diagnostiku a u události ‚Chybí parametry (PARAM)‘ stáhněte CSV. Nabídky seřaďte sestupně podle počtu chybějících kritických parametrů a začněte první.“ Katalog ponech pro ověření zápisu v příslušné kategorii. V odpovědi FAQ rovnou uveď, že priority jsou v exportu. Názvy sloupců bez vzorku souboru nepotřebuješ. [Sklik, Chybí parametry](https://napoveda.sklik.cz/reklamy/xml-feed/nejcastejsi-chyby-v-diagnostice-xml-feedu/) · [Seznam, rozdělení parametrů a CSV](https://blog.seznam.cz/2026/10/novinky-v-seznam-nakupech-prehlednejsi-statistiky-elektronicke-doruceni-a-chytrejsi-parametry/)

3. **[WARNING] Krátká odpověď vede ke kontrole varování, hlavní postup ke kontrole konkrétní hodnoty** (`answer`, ř. 5, a ř. 144–150, 163–165).

   > Po jeho zpracování zkontrolujte, zda diagnostika Centra prodejce u stejné nabídky stále hlásí chybějící parametr.

   U jedné nabídky mohou zůstat jiné chybějící parametry. Nápověda pro kontrolu přímo uvádí „Nabídky“ a seznam rozpoznaných parametrů v `PARAM`. Sjednoť krátkou odpověď a třetí krok na pozitivní kontrolu opravované hodnoty. Do odpovědi se vejde „Po zpracování nové verze feedu ověřte v Centru prodejce u téže nabídky, že je hodnota mezi rozpoznanými parametry v části PARAM.“ V kroku uveď cestu „Nabídky“ → detail stejné nabídky → „PARAM“. Veřejný test na ř. 165 popiš jako ověření dohledatelnosti u konkrétního filtru. Veřejná stránka ukazuje produktové karty a Seznam uvádí, že jejich údaje skládá i z podkladů značek a externích dat, takže výpis sám původ hodnoty z konkrétního `SHOPITEM` neprokáže. [Sklik, parametry nabídek](https://napoveda.sklik.cz/inzerce-nakupy/parovani-nabidek/parametry/) · [Seznam, zdroje údajů produktových karet](https://blog.seznam.cz/2024/06/vsechny-nabidky-jsou-na-zbozi-cz-nove-sparovany-s-produktem/) · [Veřejný filtr 205 mm](https://www.zbozi.cz/auto-moto/pneumatiky/osobni-pneu/letni-osobni-pneu/?sirka-pneu=205mm)

4. **[WARNING] Upgates má konkrétní místo kontroly, které návod vynechává** (ř. 159).

   > Pokud hodnota v XML chybí, prověřte generování exportu.

   Upgates výslovně dokumentuje vlastní pole „Zbozi.cz - Parametry“ a zápis názvu, hodnoty a jednotky oddělených dvojtečkou. Obecná nápověda zároveň uvádí plánované aktualizace feedu. Po kontrole hodnoty u produktu přidej ověření tohoto předdefinovaného pole, pokud hodnota v aktualizovaném exportu chybí. Konkrétní modelový zápis podle doloženého formátu je `šířka pneu:205:mm`. Čtenáře dál veď k ověření výsledného `PARAM` u správné varianty ve feedu provozovny. [Upgates, vlastní pole a jednotka](https://www.upgates.cz/a/aktualizace-systemu-verze-35#vlastni-pole) · [Upgates, export a jeho aktualizace](https://www.upgates.cz/a/propojeni-na-srovnavace-zbozi)

## Ověřené body

- **Hodnoty a příklady.** Po filtrování záznamů `parameters[].categories[]` přesnou cestou `Auto-moto | Pneumatiky | Osobní pneu | Letní osobní pneu` vyšlo 14 parametrů, z toho 4 kritické, 8 důležitých a 2 doplňkové. Sedí příklady všech tří skupin i výchozí `mm` a celočíselný formát šířky. `205` je v rozsahu katalogu. Frekvence procesoru je opravdu kritická v noteboocích a doplňková v mobilních telefonech, v obou případech v GHz. SHA-256 místního snímku odpovídá `research.md`. [Katalog parametrů Seznamu](https://www.zbozi.cz/static/parametry_kategorii.json)
- **Model a přístupnost textu.** Kód modelu, štítky a ukázka XML se shodují v hodnotě 205 mm. V popisu dosah změny omezuje podmínka šířky a jsou zmíněny další podmínky výdeje. Počty a kategorie jsou v textové legendě, přepínače mají čitelné popisky i textový výsledek pro oba stavy a rozdíl je popsaný i mimo přepínač. Přepočtený kontrast číslic vůči pozadím pruhů ze zdrojových barev je nejméně 5,36 : 1. Kontrola přístupnosti vychází ze zdrojového kódu a statického výpočtu. [WCAG 2.2, kontrast textu](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- **Specifikace a aktuálnost.** Povinnost `PARAM` u kategorií zbraní a střeliva a nepovinné `UNIT` jsou doložené. V ukázce s jednotkou je zápis kompatibilní se specifikací. Oznámení Seznamu potvrzuje 9. 10. 2026 pro přesun statistik inzerce ze zdvojeného zobrazení do Skliku. [Specifikace feedu](https://napoveda.sklik.cz/reklamy/xml-feed/specifikace/) · [Oznámení Seznamu](https://blog.seznam.cz/2026/10/novinky-v-seznam-nakupech-prehlednejsi-statistiky-elektronicke-doruceni-a-chytrejsi-parametry/)
- **SEO, čeština a CTA.** `seoTitle` má 46 znaků, popis 136 a krátká odpověď 51 slov s definicí na začátku. První oddíl rovnou vysvětluje prioritu. H2 mají požadované zvýraznění, čtyři FAQ jsou ve frontmatteru. Jazyková i komponentová kontrola vrátily nulu nálezů. CTA na AI SEO Wireframe Pack je přesně v rozsahu kapitoly „Produktová stránka“ ověřené v `pack.ts`. Kanonické znění i ceny jsem ověřil v `pack.ts` a `audit.ts`. Návazný článek řeší registraci a feed. [AI SEO Wireframe Pack](https://aiseo-optimalizace.cz/pack/) · [Návod k Zboží.cz](https://aiseo-optimalizace.cz/blog/zbozi-cz-pro-ai/)
