# Vypořádání · Search Console a BigQuery

16. 12. 2026 · aiseo-blogger / OpenAI Codex. První verze 600d56d, po C4 7e6c1ea. Z17 kontrola všech výskytů v celém MDX včetně frontmatteru, kroků, popisků a ukázek. Zásadní F1–F5 ověřeny v [C5b](doovereni-fakta.md).

## Zapracováno

| Nález | Změna |
|---|---|
| F1 | FAQ rozlišuje nastavení organizace, projektu a tabulek. Po vytvoření doporučuje alespoň 14 dní a uvádí důsledek kratší doby. Doplněna rešerše. |
| F2 | FAQ obsahuje název výchozí sady, povinnou předponu a dva příklady. U SQL se dosazuje skutečné ID. |
| F3 | Volba Web: textové podle nápovědy, konečná data za celý den, shodná služba, žádné další filtry. Návod porovnává přehled a export. Pro API zůstaly limity a v rešerši parametry. Označení Web u studie zůstává podle jejího zdroje, WEB v SQL je uložená hodnota. |
| F4 | V grafu celý účet a měsíc. Legenda pro čtečku i viditelný výklad uvádějí objem před odečtem, doplněno zaokrouhlení a obě minima. Text „1 TiB zpracovaných dat“ zůstává u popisu volné části podle ceníku. |
| F5 | Datovaný zdroj před kroky a odkaz na nápovědu přímo u typu hledání. Bez tvrzení o osobním nastavení v administraci. |
| F6 | Žádné automatické doplnění starší historie, dostupná data až za 16 měsíců s odkazem. |
| F7 | Druhý krok i odškrtávací seznam rozlišují projekt a sadu. Zvlášť jsou v ukázce SQL vlastní práva pro spuštění a čtení. |
| F8 | Před nabídkou Packu se ověřují zobrazené URL a kliknutí. I výraz bez návštěvy se ve výběru může objevit. |
| F9 | Středový údaj má samostatný sloupec mezi stejně širokými stranami, pravý údaj zarovnán doprava. |
| J1 | Úvod podmiňuje omezení počtem viditelných dotazů nad 1 000. |
| J2 | Denní součty a výběr podle dotazu a stránky vysvětleny postupně u grafu. Bílá část neslouží k určení počtu skrytých výrazů. |
| J3 | Oddělen limit požadavku od rozsahu údajů za konkrétní den a typ. |
| J4 | Ve druhém kroku je název části s adresou účtu. |
| J5 | Příkladové datum se nahrazuje datem údajů z přehledu. V ExportLog se porovnává data_date. |
| J6 | Výběr objemu probíhá výslovně v grafu. |
| J7 | Přeformulovaná otázka ve FAQ popisuje příčinu i den výpadku. |
| J8 | Stahuje se tabulka na kartě Dotazy. |

Po doporučení k publikaci byla do verze b238c1f doplněna všechna drobná doporučení z obou částí C5. Celý MDX byl znovu zkontrolován na původní i nové formulace.

| Nález | Změna po C5 |
|---|---|
| C5.1 | U SQL se v ExportLog vybírá data_date i odpovídající tabulka přes namespace. |
| C5.2 | Místo výrazu „viditelných“ se vysvětluje výběr nejdůležitějších řádků a samostatně strop 1 000. Malému webu se neslibují výrazy navíc. |
| C5.3 | U délky uchování je zmíněno i nastavení datové sady a zachovány ostatní výjimky. |
| C5.4 | Obě služby jsou na začátku seoTitle, celková délka 56 znaků. |
| C5.5 | První dvě odpovědi FAQ jednotlivě vysvětlují souvislost mezi oběma službami. |
| C5.6 | H3 u nákladů je prostá otázka, zvýrazněná volná část 1 TiB je samostatnou odpovědí přímo za ní. |

## Nezapracováno a důvod

Žádný nález C2, C3 ani C5 nezůstal bez řešení. Alternativní porovnání s API u F3 by vyžadovalo samostatně popsat všechny parametry. Návod se drží dvou zdrojů v modelu a pro ně přidává vzorec do Tabulek Google.

## Jazykový průchod

C3 našel šest upozornění a dva tipy, všech osm zapracováno. Checker v75 s 276 pravidly původně zachytil jeden technický zápis procenta v CSS. Po úpravě šrafování bez nálezu, po C4 také 0 z 1 551 slov. Po drobných úpravách C5 je výsledek 0 z 1 581 slov. Podrobnosti v [jazykovém auditu](audit-jazyk.md).
