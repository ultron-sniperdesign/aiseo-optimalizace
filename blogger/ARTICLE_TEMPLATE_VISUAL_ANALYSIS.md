# Šablona článku Vizuální analýza

Použij ji, když čtenář potřebuje přečíst data, pochopit vztah mezi dvěma jevy nebo se na základě srovnání rozhodnout. Vezmi frontmatter z [obecné šablony](ARTICLE_TEMPLATE.md) a použij `variant: "rich"`. Zařazení do kategorie odpovídá účelu článku, u rozboru dat typicky `analysis`.

| Část | Co čtenář dostane | Jak ji vysázet |
|---|---|---|
| Krátká odpověď a úvod | Co platí a proč má smysl číst dál | `answer` ve frontmatteru. V úvodu jedna situace, ve které čtenář výsledek využije. |
| Hlavní pointa | Odpověď na první otázku v první třetině článku | H2 s výsledkem, jeden graf nebo schéma a krátký závěr. Popisky nesou jednotky, období a zdroj, u smyšlených dat příznak modelu. |
| Jak na vlastní případ | Výpočet, srovnání nebo vlastní použití | Druhý vizuál pouze pro jinou otázku. Pro výpočet ukaž vstupy i výsledek. Pro přesné dohledávání hodnot použij tabulku. |
| Rozsah a meze | Odkud jsou data, kdy tvrzení platí a jak předejít chybné interpretaci | Krátké odrážky nebo `Insight`, případně schéma dvou zdrojů dat. Podmínky patří k tvrzení, které vymezují. |
| Další krok | Co udělat s vlastním webem nebo daty | Použitelný `Stepper`, obvykle výchozí stav, jedna změna, vyhodnocení. FAQ zůstává ve frontmatteru. |

V osnově pojmenuj jednu otázku a odpověď pro každý vizuál. Škrtni odstavce, které by po vložení jen opakovaly čísla. Uchovej v HTML stručný popisek, důležité hodnoty a podmínky. `alt` popisuje to, co obrázek sděluje. Obrázek může mít vlastní popisky, pokud jsou čitelné i na mobilu. Digitální graf sázej z konkrétních hodnot, aby měřítko, popisky a zaokrouhlení šly zkontrolovat proti podkladu.

### Kostra těla MDX

```mdx
import Figure from "../../components/blocks/Figure.astro";
import Stepper from "../../components/blocks/Stepper.astro";

Krátká situace čtenáře a otázka, kterou vyřeší první vizuál.

## Co ukáže <span class="hl">hlavní metrika</span> v <strong>konkrétní situaci</strong>

<Figure
  src="/blog/slug-clanku/hlavni-srovnani.webp"
  width={1360}
  height={1000}
  alt="Doplň pozorovaný rozdíl v grafu."
  caption="Doplň základní hodnoty, jednotky a potřebnou podmínku."
/>

Jedna věta, jaký závěr si čtenář odnese. Podmínka nebo další krok, pokud ji vizuál nepokrývá.

## Jak použít <span class="hl">stejný postup</span> na <strong>vlastní data</strong>

Výpočet, tabulka nebo schéma k další otázce. Stručný návod, jak si připravit stejné vstupy.

## Kde má <span class="hl">výklad</span> své <strong>hranice</strong>

Podmínky, důkaz a nejpravděpodobnější omyl čtenáře.

## Jak vybrat <span class="hl">další krok</span> a <strong>ověřit výsledek</strong>

<Stepper steps={[
  { title: "Zaznamenejte výchozí stav", desc: "Doplň vstupy, srovnatelné období a filtry." },
  { title: "Změňte jednu věc", desc: "Doplň konkrétní test a očekávaný výsledek." },
  { title: "Porovnejte výsledek", desc: "Doplň, jak má čtenář výsledek přečíst." },
]} />
```

Soubor obrázku ulož do `public/blog/<slug>/`, v ukázce doplň skutečnou cestu a rozměry. V auditu posuď text a grafiku společně. V hotové stránce ověř načtení, pořadí a čitelnost na 375 px. U přepracování publikovaného článku zachovej slug a ověř dosavadní odkazy na nadpisy.

První příklad v praxi je [analýza kliknutí z AI v Search Console](../src/content/articles/kliky-ai-search-console.mdx). Má graf s opačným vývojem dvou metrik, obrázek výpočtu souhrnného CTR, schéma hranice Search Console a GA4 a závěrečný `Stepper` měření.
