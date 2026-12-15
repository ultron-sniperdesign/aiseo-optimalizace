# Šablona článku Vizuální analýza

Použij ji, když čtenář potřebuje přečíst data, pochopit vztah nebo se rozhodnout. Vezmi frontmatter z [obecné šablony](ARTICLE_TEMPLATE.md) a použij `variant: "rich"`. Kategorie odpovídá účelu článku.

| Část | Co čtenář dostane | Provedení |
|---|---|---|
| Krátká odpověď | Výsledek a podmínku, za které platí. | `answer` ve frontmatteru. Tělo naváže konkrétní situací. |
| Hlavní vizuál | Jeden vztah, který je patrný na první pohled. | Časová osa, graf, výpočet nebo větvení. Vlož ho k první otázce, kterou řeší. Pod ním stačí důsledek nebo společná podmínka. |
| Praktický postup | Jak výsledek použít na vlastním webu. | Krátké kroky, přímé odkazy nebo rozhodovací rozcestník. Každý krok začni činností. |
| Podrobnosti | Výjimky, metoda a zdroje potřebné pro důkladné ověření. | Důležitou podmínku uveď rovnou u tvrzení. Delší vedlejší podrobnosti mohou být v nativním `details` s výstižným `summary`. FAQ zůstává ve frontmatteru. |

## Jak vybrat a navrhnout vizuál

- **Graf pro množství.** Délka nebo poloha ukazuje hodnotu, společná stupnice dovolí porovnání. Použij `DataBars` nebo `DataColumns`. Pojmenuj metriku, jednotku a období přímo u grafu.
- **Osa pro čas.** Ukaž, co se stalo před, během a po události. Pokud délka úseků vyjadřuje počet dní, drž společné měřítko. Na ose stačí data a krátké popisky. Vysvětlení zůstane vedle ní.
- **Rozcestník pro rozhodnutí.** Zkrať každou větev na podmínku a akci. Když existuje další krok, dej mu skutečný odkaz. Podrobnost patří k cíli odkazu.
- **Tabulka pro přesné údaje.** Použij ji, když se čtenář vrací k jednotlivým hodnotám nebo výjimkám. Malý přehled sázej v šířce textu.
- **Obrázek pro zobrazení skutečné věci.** Snímek rozhraní ořízni na relevantní výřez. Popiš krok a zdroj v HTML. Fotka nebo ilustrace může ukázat prostředí, výsledek nebo konkrétní část postupu.

Klíčová čísla, názvy, závěry a podmínky sázej jako viditelný text ve vykresleném HTML. Popisky grafu navážou na stejná data. Textové karty, seznamy instrukcí a odstavce se do obrázků nerasterizují. `alt` popisuje funkci skutečného obrázku. Data a vztahy zůstanou srozumitelné i při vypnutých obrázcích a JavaScriptu.

Při návrhu si zapiš otázku, vztah, který má být vidět, a pasáž, kterou vizuál převezme. Opakování po vložení škrtni. Když má čtenář jen projít kroky v pořadí, použij stručný `Stepper` nebo číslovaný seznam. Grafika má smysl tam, kde pomáhá orientaci, srovnání nebo rozhodnutí.

## Příklad s grafem v MDX

```mdx
import DataBars from "../../components/blocks/DataBars.astro";

<DataBars
  caption="Míra prokliku před změnou titulku a po ní (modelový příklad)"
  unit="%"
  rows={[
    { label: "Před změnou", value: 2, display: "2 %" },
    { label: "Po změně", value: 3, display: "3 %", emphasized: true },
  ]}
/>

Při stejných filtrech vzrostla míra prokliku o jeden procentní bod.
```

Skutečnou časovou osu a odkazy z jednotlivých situací na odpovídající postup najdeš v [návodu k aktualizacím řazení Googlu](../src/content/articles/zmeny-razeni-google.mdx). Pruhy na ose mají poměr 7 : 15 : 7 podle počtu celých kalendářních dní. Datum, popis období i odkazy jsou přímo v HTML.

## Kontrola v hotové stránce

- Na **1366 × 768** a **375 × 667** ověř celý hlavní vizuál včetně popisků a zdroje najednou v prostoru pod přilepenou navigací. Změř skutečnou výšku bloku. U krátkého schématu nebo grafu míř přibližně na 160 až 260 px. Delší výklad rozlož na několik samostatných otázek s vlastní grafikou či textem.
- Na šířce **320 px** ověř přirozené zalomení bez vodorovného přesahu. Čísla a popisky musí jít přečíst v běžné velikosti stránky.
- V hotovém HTML ověř data, popisky, pořadí čtení, přímé odkazy a zdroje. Obrázky případně zkontroluj i bez načtení. U úpravy publikovaného článku ověř dřívější URL a kotvy.
