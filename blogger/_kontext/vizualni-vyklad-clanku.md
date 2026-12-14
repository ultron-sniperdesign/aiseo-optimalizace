# Vizuální výklad v článcích

Rozhodnutí Kamila z 14. 12. 2026. Vysvětluj vztahy, rozdíly a postupy také grafikou přímo v těle článku. Předlohou pro členění je interní audit AI viditelnosti. Přenes způsob práce s informacemi. Pro veřejný článek použij jeho vlastní data, schválené podklady nebo označený modelový příklad.

Z auditu fungují karty s výsledkem a krátkým vysvětlením, barevná srovnání s čitelnou legendou a plán rozdělený na „Hned“, „Potom“ a „Později“. Detail následuje pod přehledem. Stejná logika funguje na webu v jednom sloupci a při čtení po částech na mobilu.

Pro články postavené na datech, výpočtu nebo vztahu mezi pojmy použij [šablonu Vizuální analýza](../ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md). První použití je článek `/blog/kliky-ai-search-console/`.

| Co má čtenář pochopit | Co zvolit |
|---|---|
| Kolik se něco změnilo a jakým směrem | Graf s přímo popsanými hodnotami, jednotkami a obdobím. Srovnávané hodnoty stejné veličiny mají společné měřítko. |
| Jak spolu pojmy nebo události souvisejí | Jednoduché schéma. Označ, kde proud dat, odpovědnost nebo možnost měření končí. |
| Kde v nástroji něco udělat | Vlastní snímek relevantní části rozhraní se zvýrazněním kroku, datem a zdrojem. Údaje z účtů zakryj nebo použij čistou ukázku. |
| Co udělat v jakém pořadí | Kroky ve `Stepper` nebo skupiny podle priority. Pokud čtenář volí podle podmínek, použij jednoduchý rozhodovací diagram. |
| Jaké jsou přesné hodnoty nebo výjimky | Čitelná HTML tabulka, `CompareTable` nebo krátký blok s textem. Další grafika má smysl pro samostatnou pointu. |

**V osnově** si u každého vizuálu zapiš otázku čtenáře, odpověď jednou větou, zdroj a pasáž, kterou vizuál převezme. Po vložení ponech krátký výklad důsledku a podmínky důležité pro správné pochopení. Přesná čísla a české popisky sázej z podkladů. Ilustraci může vytvořit imagegen. Hlavní sdělení a důležitá data mají být dostupná v textu, popisku nebo v přístupné tabulce. Změnu směru nebo význam barvy vyjádři také slovy či tvarem.

**Ukázka pro článek o CTR v Search Console.** Hned za úvodem k prvnímu modelu umísti graf, ve kterém vedle původních hodnot vynikne opačný směr CTR a počtu kliknutí. Graf převezme popis dvou řádků a výpočet změny. V textu zůstane stručný závěr, že pro vyhodnocení potřebujeme vidět obě veličiny, a podmínka srovnatelných období a filtrů. U druhého modelu je užitečné schéma „sečíst kliknutí → sečíst zobrazení → vydělit“ s cestou `95 / 9 100 ≈ 1,04 %`. Pro část o GA4 dává smysl jednoduché schéma, které ukáže, co přebírá z reportu Search Console a kde samotná data nestačí k přiřazení objednávky.
