# Šablona článku Vizuální analýza

Použij ji, když čtenář potřebuje přečíst data, pochopit vztah nebo se rozhodnout. Vezmi frontmatter z [obecné šablony](ARTICLE_TEMPLATE.md) a použij `variant: "rich"`. Kategorie odpovídá účelu článku.

## Sazba celého článku

Připoj [visual-analysis.css](visual-analysis.css) jediným importem v MDX. Třída `va-story` v těle aktivuje sazbu jen u příslušného článku. Příklad od titulku po poslední krok najdeš v [návodu k aktualizacím řazení Googlu](../src/content/articles/zmeny-razeni-google.mdx). Rozložení se skládá podle otázek čtenáře.

| Část | Na počítači | Na telefonu |
|---|---|---|
| Úvod | Titulek a perex vedle ilustrace. Pod nimi stručná odpověď z `answer` a vodorovný obsah s odkazy. | Obrázek mezi perexem a podpisem. Odkazy v obsahu pod sebou. |
| Co vybrat | `va-pair` umístí vedle sebe grafiku a její výklad. | První prvek z MDX se čte první. Dej sem grafiku, pokud už ji vysvětluje nadpis a legenda. |
| Jak číst výsledek | `va-band` spojí hlavní údaj s grafem přes šířku sazby. `va-storyline` nese závěr, `va-plot` vlastní srovnání, `va-reading` důsledek. | Po titulku následuje graf a teprve pak výklad. Obal `va-panel` drží pohromadě nadpis a graf, navazující výklad `va-reading` je jeho sourozenec. Týdenní graf přejde ze svislých sloupců na vodorovné pruhy. |
| Co udělat | `va-steps` pro pořadí, `va-routes` pro volbu cesty podle situace, `va-proof` pro odškrtávání podkladů. | Volby tvoří řádky s ilustrací vedle odkazu. Odškrtávání je místní, nic se neodesílá. |

Osnovu začni náčrtem celé stránky. V každé kapitole určuj, co čtenář uvidí jako první a co z grafiky zjistí. Navrhni různé kompozice podle obsahu. Zvol třeba obrázek s výkladem vedle sebe, srovnání přes celou šířku a ilustrované volby. Zachovej praktické podrobnosti. Zkrácení odstavců ani přidání samotných ikon nesplní zadání.

- H2 zapisuj na nejvyšší úrovni jako Markdown. Každý H2 dostane kotvu a číslo. Pod něj vlož obal `<div class="va-story">` s věcně souvisejícím obsahem. Pro dřívější kotvu změněného H2 použij před nadpisem `<div class="va-origin" id="puvodni-kotva"></div>`. U nových kapitol stačí odstup přes `va-origin` bez id. H3 v sazbě uváděj jako HTML s vlastním id.
- Každá nová ilustrace odpovídá tématu. `va-ranking` patří výhradně k článku o řazení Googlu. Výchozí úvod používá obrázek daného článku z D2. U jeho kreslené alternativy zachovej OG pro sdílení a výpis. Piktogramy přiřaď k akcím, skutečné údaje a názvy nech v HTML.
- V kalendáři nastav `--va-start` podle dne v týdnu (pondělí je 1). V grafu měř obě období na společné stupnici od nuly, titulky, hodnoty i součty odvoď ze stejných dat. Zvýrazni jen konkrétní místo, jehož význam v textu vysvětlíš. Modelová data označ přímo u grafu.
- Krátkou odpověď a FAQ nadále vykresluje web z údajů ve frontmatteru. V `details` s výstižným `summary` nech jen vedlejší podrobnosti.

## Jak vybrat a navrhnout vizuál

- **Graf pro množství.** Délka nebo poloha ukazuje hodnotu, společná stupnice dovolí porovnání. Použij `DataBars` nebo `DataColumns`. Pojmenuj metriku, jednotku a období přímo u grafu.
- **Osa pro čas.** Ukaž, co se stalo před, během a po události. Pokud délka úseků vyjadřuje počet dní, drž společné měřítko. Na ose stačí data a krátké popisky. Vysvětlení zůstane vedle ní.
- **Rozcestník pro rozhodnutí.** Zkrať každou větev na podmínku a akci. Když existuje další krok, dej mu skutečný odkaz. Podrobnost patří k cíli odkazu.
- **Tabulka pro přesné údaje.** Použij ji, když se čtenář vrací k jednotlivým hodnotám nebo výjimkám. Malý přehled sázej v šířce textu.
- **Obrázek pro zobrazení skutečné věci.** Snímek rozhraní ořízni na relevantní výřez. Popiš krok a zdroj v HTML. Fotka nebo ilustrace může ukázat prostředí, výsledek nebo konkrétní část postupu.

Klíčová čísla, názvy, závěry a podmínky sázej jako viditelný text ve vykresleném HTML. Popisky grafu navážou na stejná data. Textové karty, seznamy instrukcí a odstavce se do obrázků nerasterizují. `alt` popisuje funkci skutečného obrázku. Data a vztahy zůstanou srozumitelné i při vypnutých obrázcích a JavaScriptu.

Při návrhu si zapiš otázku, vztah, který má být vidět, a pasáž, kterou vizuál převezme. Opakování po vložení škrtni. Když má čtenář jen projít kroky v pořadí, použij stručný `Stepper` nebo číslovaný seznam. Grafika má smysl tam, kde pomáhá orientaci, srovnání nebo rozhodnutí.

## Základ sazby v MDX

```mdx
import "../../../blogger/visual-analysis.css";
import DataBars from "../../components/blocks/DataBars.astro";

<div class="va-origin"></div>

## Jak se změnila <span class="hl">míra prokliku</span> po <strong>úpravě titulku</strong>?

<div class="va-story">
<div class="va-pair">
  <DataBars
    caption="Míra prokliku ve dvou týdnech (modelový příklad)"
    unit="%"
    rows={[
      { label: "Před změnou", value: 2, display: "2 %" },
      { label: "Po změně", value: 3, display: "3 %", emphasized: true },
    ]}
  />
  <div class="va-copy">

Při 1 000 zobrazeních týdně přibylo **10 kliknutí**. Ověřte ještě, jestli se stránka zobrazovala na stejné dotazy a na podobné pozici.

  </div>
</div>
</div>
```

Ukázka je jedna kapitola. V dalších částech použij podle tématu další způsoby sazby z tabulky. Odkazy v obsahu bere šablona přímo z H2.

## Kontrola v hotové stránce

- Ulož náhled celé sazby i čitelné výřezy. Zkontroluj titulní dvojici, umístění grafiky v každé kapitole, zarovnání okrajů, velikost mezer a pořadí na telefonu. Na široké obrazovce má být výklad vedle grafiky a jiná část článku má využít šířku stránky pro srovnání či volbu.
- Ověř v produkčním buildu načtení stylů, zobrazení všech popisků a součty i po přepnutí metriky. Projdi odkazy a ovládací prvky taky klávesnicí. Bez JavaScriptu zůstává čitelný výklad i data.
- Na **1366 × 768** a **375 × 667** ověř celý hlavní vizuál včetně popisků a zdroje najednou v prostoru pod přilepenou navigací. Změř skutečnou výšku bloku. Výšku přizpůsob otázce, počtu dat a čitelnosti. Delší výklad rozlož na několik samostatných otázek s vlastní grafikou či textem.
- Na šířce **320 px** ověř přirozené zalomení bez vodorovného přesahu. Čísla a popisky musí jít přečíst v běžné velikosti stránky.
- V hotovém HTML ověř data, popisky, pořadí čtení, přímé odkazy a zdroje. Obrázky případně zkontroluj i bez načtení. U úpravy publikovaného článku ověř dřívější URL a kotvy.
