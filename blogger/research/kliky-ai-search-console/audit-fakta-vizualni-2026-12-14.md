# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

**Nezávislá věcná revize nové vizuální verze, 14. 12. 2026.**

**Nálezy: 1 zásadní [BLOCKER], 0 [WARNING], 0 [TIP].** Nové vizuály zachovávají význam a matematiku původního článku. Jediná požadovaná oprava se týká nově zjednodušeného příslibu dostupnosti přehledu v GA4. Obrázky ani modelová čísla kvůli tomuto nálezu měnit nemusíš.

Auditor: aiseo-blogger / OpenAI Codex. Přečten celý nový MDX včetně frontmatteru, FAQ, alt textů, popisků a obsahu komponent. Všechny tři dodané mobilní PNG jsem také otevřel a vizuálně zkontroloval. Podkladem byl celý původní `research.md`, `auditor-system.md` a původní článek z příkazu `git show 105dd91:src/content/articles/kliky-ai-search-console.mdx`. Aktuální veřejné zdroje Googlu byly znovu načtené 14. 12. 2026.

## Kontrolovaná verze a srovnávací základ

| Vstup | SHA-256 |
|---|---|
| `tmp/ctr-vizualni-analyza/clanek.mdx` | `53812e5db8a9ce30376d0d51bfd10d2a414ee77332d26a6b35700807e72c1a0e` |
| `tmp/ctr-vizualni-analyza/ctr-a-kliknuti-mobil.png` | `f92a3464f501736debfcde7c6101ec511dad709ff979a79c036d1d73685890bc` |
| `tmp/ctr-vizualni-analyza/souhrnne-ctr-mobil.png` | `8bbe2074d57a8aa6f09cfd3b7963ec0ca98348a2d4204cb777008f008c2750d0` |
| `tmp/ctr-vizualni-analyza/search-console-a-ga4-mobil.png` | `bfeb87a98d7da79fb52824dc61a31378c6e03d3636ed10848d20d74c6d94c03a` |
| Původní MDX z commitu `105dd91` | `469d642bee012cb26bc211d3f34a0ca4d1b3f02f6f11e71a8fe46dab665e51a7` |

Pracovní soubor v `src/content/articles/` měl při první kontrole původní hash, ale v průběhu revize se změnil. Srovnání proto stojí na neměnném obsahu commitu `105dd91`, nikoli na pozdějším stavu pracovního souboru.

## F1 — [BLOCKER] Zásadní: propojení samo nezaručí, že čtenář přehled uvidí v nabídce GA4

**Citovaná pasáž, řádek 86 nového MDX:**

> „Po propojení obou nástrojů uvidíte metriky Search Console také v přehledu generativní AI v GA4. Ten je zobrazuje odděleně od údajů o chování na webu.“

**Problém:** Nová formulace podává propojení jako dostačující krok k tomu, aby čtenář přehled uviděl. Kolekce přehledů Search Console je však v GA4 ve výchozím stavu nezveřejněná. Po vytvoření propojení tak nemusí být přehled v nabídce dostupný běžnému uživateli, dokud kolekci nezveřejní editor nebo správce. Původní článek pouze říkal, že nápověda popisuje přehled po propojení; nový text už přímo slibuje jeho zobrazení čtenáři. Podmínka je doložená i v původním `research.md`, řádek S6.

**Konkrétní důkaz:** [Nápověda propojení Search Console a Analytics](https://support.google.com/analytics/answer/10737381?hl=en), „Reporting caveats“, výslovně uvádí: „The Search Console collection of reports is unpublished by default.“ [Nápověda nového přehledu](https://support.google.com/analytics/answer/19061024?hl=en), „Open the Generative AI report“, popisuje přehled v kolekci Search Console a cestu v navigaci podmiňuje už zveřejněnou kolekcí. [Nápověda k publikaci kolekcí](https://support.google.com/analytics/answer/10460557), „Publish a collection“, potvrzuje, že pro zpřístupnění všem v levé navigaci je nutné zveřejnění a že ho provádí editor nebo správce.

**Konkrétní návrh opravy celého odstavce:**

> „Po propojení příslušné služby Search Console s webovým datovým streamem GA4 jsou její metriky dostupné také v přehledu generativní AI. Ten je zobrazuje odděleně od údajů o chování na webu. Kolekce Search Console je ve výchozím stavu nezveřejněná; pro zobrazení v nabídce ji editor nebo správce zveřejní v Knihovně přehledů.“

Odkaz na přímou nápovědu přehledu může zůstat u názvu přehledu; větu o kolekci podlož odkazem na nápovědu propojení nebo publikace kolekcí. Není potřeba z tohoto článku dělat úplný návod k propojování účtů.

**Dopad na vizuál:** Šipka „Přenos po propojení“ ve třetím obrázku popisuje původ dat správně. Zveřejnění kolekce řeší jejich dostupnost v navigaci, nikoli nový datový zdroj. Samotné schéma kvůli této opravě regenerovat netřeba.

**Důvod závažnosti:** Jde o vynechanou podmínku aktuálního tvrzení o chování cizí platformy. Podle kritéria věcné správnosti v `auditor-system.md` ji proto klasifikuji jako [BLOCKER]. Hlavní závěr o oddělených metrikách a nemožnosti přiřadit v tomto přehledu jednotlivé objednávky zůstává správný.

## Kontrola všech tří mobilních vizuálů

### 1. `ctr-a-kliknuti-mobil.png` — bez nálezu

Otevřený PNG má 335 × 364 px. Kontrolované údaje: „MODELOVÝ PŘÍKLAD · OBDOBÍ A A B“, CTR 2 % a 3 %, změna +1 p. b., kliknutí 200 a 150, změna −25 %, zobrazení 10 000 v A a 5 000 v B, stejná stránka a stejné filtry.

- `200 / 10 000 = 0,02 = 2 %`.
- `150 / 5 000 = 0,03 = 3 %`.
- Rozdíl CTR je +1 procentní bod; relativní růst je 50 %.
- `(150 − 200) / 200 = −0,25 = −25 %`.
- Délky pruhů odpovídají poměrům 2 : 3 a 200 : 150 v rámci jednotlivých grafů. Samostatné panely mají vlastní jednotky a nemíchají procenta s počtem kliknutí.

Titulek „CTR stouplo. Kliknutí ubyla.“ je přesný. Alt text i caption v MDX odpovídají obrázku a původním modelovým datům. Označení modelu je přímo v obrázku, tedy čitelné i bez okolního textu. Stejně dlouhá období a srovnatelné filtry doplňuje navazující odstavec. Nová vizuální podoba nic nevydává za měření klienta ani našeho webu.

### 2. `souhrnne-ctr-mobil.png` — bez nálezu

Otevřený PNG má 335 × 256 px. Návod: 5 kliknutí ze 100 zobrazení = 5 %. Kategorie: 90 kliknutí z 9 000 zobrazení = 1 %. Součet je 95 kliknutí a 9 100 zobrazení.

`95 / 9 100 = 0,01043956043956… = 1,043956043956… %`, zaokrouhleně 1,04 %.

Zápis „95 ÷ 9 100 ≈ 1,04 %“ v obrázku je matematicky správně: procentní zápis už vyjadřuje podíl ve vhodné jednotce. Chybějící samostatné „× 100“ v samotném vizuálu není chyba. Caption navíc převod na procenta rozepsaný má.

Titulek „Dva řádky, jedno CTR“ a dovětek „Výsledek za oba řádky“ správně vymezují součet vybraných řádků. Neprohlašují ho za údaj za celý web. Navazující varování v MDX zachovává rozdíl agregace a omezený počet řádků tabulky. Původní prostý průměr 3 % je dál uveden v caption jako nesprávná alternativa pro souhrn těchto počtů.

### 3. `search-console-a-ga4-mobil.png` — bez nálezu ve významu dat

Otevřený PNG má 335 × 264 px. Tok „Search Console → Přenos po propojení → Přehled generativní AI“ odpovídá dokumentaci. Zobrazení, kliknutí a CTR jsou správně umístěné jako přebíraná data. Měření relací a nákupů na webu je oddělené přerušovanou čarou a nemá šipku, která by z AI kliknutí vyráběla konkrétní nákup.

[Přímá nápověda přehledu GA4](https://support.google.com/analytics/answer/19061024?hl=en), „Data availability and limitations“, potvrzuje, že AI metriky zůstávají oddělené od GA4 aktivních uživatelů, relací a klíčových událostí. Nový alt text, caption i poslední FAQ tak zachovávají původní opatrný závěr. Obrázek netvrdí, že nákupy měří GA4 automaticky bez potřebného měření na webu. Samostatnou podmínku dostupnosti přehledu v navigaci řeší F1 v textu.

## Zachování významu původního článku a ověření ostatních faktů

| Oblast | Výsledek kontroly |
|---|---|
| Definice CTR | Zachovaná: kliknutí dělená zobrazeními. V úvodu je srozumitelně vyjádřena počtem kliknutí na sto zobrazení. [Nápověda Search Console](https://support.google.com/webmasters/answer/16984139?hl=en), „Choosing metrics“. |
| Malý vzorek | Při pevných 100 zobrazeních odpovídá další kliknutí +1 procentnímu bodu. Doporučení posuzovat delší srovnatelné období zachované. |
| Rozsah AI funkcí | `answer` výslovně uvádí Přehled od AI a režim AI společně, vylučuje Search Labs. První FAQ navíc vylučuje Gemini; tělo také další produkty mimo Vyhledávání. Původní oprava rozsahu se neztratila. [Česká](https://support.google.com/webmasters/answer/16984139?hl=cs) i [anglická nápověda](https://support.google.com/webmasters/answer/16984139?hl=en), oddíl o zahrnutých datech. |
| Oznámení kliknutí a CTR | Datum 1. 12. 2026 a rozsah Search + Discover souhlasí. Článek pak jasně přechází pouze k Vyhledávání. [Oznámení Googlu](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights). |
| Dostupnost samotného přehledu | Datum 31. 8. 2026 a možné příčiny chybějící karty — málo zobrazení nebo vyloučení webu — zachované. [Nápověda přehledu](https://support.google.com/webmasters/answer/16984139?hl=cs). |
| Součet stránek proti grafu | Nový text přímo vysvětluje sloučení více výsledků z jednoho webu a limit řádků. Zachovává praktický význam původního upozornění. [Nápověda k nesrovnalostem](https://support.google.com/webmasters/answer/17010575?hl=en). |
| Dvojí započítání | AI kliknutí jsou součástí odpovídajícího celkového výkonu a nemají se přičítat podruhé. Potvrzuje i [reference API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), `scope=overall` oproti `generativeAi`. |
| Dotazy, pozice a historie | API bylo rozšířeno 9. 12.; historie generativních dat začíná 18. 5. 2026. Jednotlivé dotazy a průměrná pozice jsou vynechané. [Oznámení API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms). |
| Skupiny dotazů | Detailní seznam dotazů není zaměněn za tematické skupiny. Postupná dostupnost jen některým webům je zachovaná. [Oznámení skupin](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), příslušný oddíl. |
| Kliknutí proti relacím | Rozlišení zůstává v textu a FAQ. [Společné použití Search Console a Analytics](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console) potvrzuje odlišné definice a sběr dat. |
| Objednávky a výpočet konverze | Text správně odmítá dělení všech objednávek jen AI kliknutími, protože jde o odlišně vymezené skupiny. Neslibuje jejich spojení po propojení nástrojů. |
| Doporučení k práci s obsahem | Google skutečně doporučuje analyzovat stránky s vysokým CTR a rozlišovat trvalejší vývoj od výkyvů. [Průvodce měřením](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide#measure-visibility-in-generative-ai-features-with-search-console). Nový Stepper ponechává výchozí stav, jednu úpravu, datum a závěrečné upozornění, že samotná čísla příčinu neurčí. |
| CTA | Ověřeno proti aktuálnímu `../src/content/pages/audit.ts`: Audit AI viditelnosti, 3 600 Kč bez DPH, prioritní seznam, 30 minut online konzultace a výstup do pěti pracovních dní od předání přístupů do Search Console a Analytics. Nový text neslibuje realizaci úprav ani průběžné měření. |

Přesun obou modelů z tabulek do obrázků nezměnil data ani závěr. Zkrácení vypustilo část rozvádějících vět, ale zachovalo potřebná omezení výkladu: srovnatelnost skupin, oddělení poměru a objemu, odlišnost agregací a nemožnost určit příčinu samotným rozdílem metrik.

## Další kontrolované náležitosti a meze

- `seoTitle` má 50 znaků a začíná Search Console. Délku `title` nehodnotím.
- Nový popis má 135 znaků; `answer` má 48 slov.
- Posuzované mobilní obrázky mají všechny popisky potřebné pro svůj model a žádný číselný údaj se v dodaných PNG neořezává. Kontrola se týká těchto tří konkrétních obrázků, nikoli celého finálně vykresleného článku v prohlížeči.
- Neověřoval jsem přihlášený účet Google ani reálný výkon konkrétního webu. Aktuálnost a chování reportů jsou ověřené proti veřejným primárním zdrojům, nikoli odhadnuté z obrázků.
- Článek, obrázky, původní audit ani jiné soubory jsem neupravil. Jediným novým výstupem je tento auditní záznam.
