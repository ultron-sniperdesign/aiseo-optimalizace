# Redakční audit vizuální verze — 14. prosince 2026

**VERDIKT: OPRAVIT PŘED PUBLIKACÍ.** Stačí drobná oprava nepřiměřeného zobecnění ve VJ01. Ostatní připomínky jsou doporučení ke zjednodušení; jazykový blocker jsem nenašel.

**Počty:** 0 BLOCKER, 1 WARNING, 3 TIP. Celkem 4 nálezy.

Auditor: aiseo-blogger / OpenAI Codex, nezávislý český redakční průchod podle `cestina-audit`.

Posuzoval jsem celý `tmp/ctr-vizualni-analyza/clanek.mdx` a skutečně jsem otevřel všechny tři dodané mobilní obrázky. Přihlédl jsem také k pravidlům nové `ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md`. Slovník `JAZYK_SLOVNIK.md` jsem prohledával cíleně, nenačítal jsem jej celý. Článek ani obrázky jsem neměnil. Tento průchod posuzuje češtinu, srozumitelnost, opakování a návaznost; nenahrazuje faktické ověření prosincových změn Googlu.

## Nálezy

### VJ01 — [WARNING] Rozdílné počty zobrazení jsou možnost, nikoli nutná vlastnost každého exportu

**Místo:** `clanek.mdx`, řádek 54, úvod k druhému grafu.

**Přesná citace:**

> Když vyexportujete více stránek, každá má jiný počet zobrazení. Stránka s 9 000 zobrazeními má ve společném výsledku větší váhu než stránka se stovkou.

**Problém:** Slovo „každá“ zbytečně zobecňuje. Stránky mohou mít také stejný počet zobrazení; rozdílnost není podmínkou exportu ani vlastností všech jeho řádků. Pro pointu o vahách stačí říct, že při souhrnu musíme počty zohlednit. Druhá věta konkrétní rozdíl ukazuje správně. Nejde o vadu odborného termínu ani o žádost o další statistiku, ale o příliš silný rozsah jedné věty.

**Návrh v kontextu:**

> Při souhrnu více stránek zohledněte počet zobrazení každé z nich. Stránka s 9 000 zobrazeními má ve společném výsledku větší váhu než stránka se stovkou.

### VJ02 — [TIP] Závěr úvodu opakuje krátkou odpověď těsně před stejnou pointou v grafu

**Místo:** `answer`, řádek 5; úvod těla, řádek 38; první H2 a nadpis prvního grafu.

**Přesné citace:**

> Při vyhodnocení sledujte CTR i počet kliknutí. Míra prokliku totiž může růst i v období, kdy kliknutí ubývají.

> Při čtení přehledu dejte vedle sebe zobrazení a kliknutí. Míra prokliku neboli CTR říká, kolik kliknutí připadá na sto zobrazení. Jakmile se změní dosah stránky, může jít procento nahoru a počet kliknutí dolů.

První graf má nadpis:

> CTR stouplo. Kliknutí ubyla.

**Problém:** Definice CTR uprostřed úvodu přidává užitečnou informaci a má zůstat. Poslední věta ale opakuje závěr krátké odpovědi a hned poté jej čtenář znovu potká v H2 a v grafu. Samotné souznění nadpisu a grafu je v pořádku; prostor ke zkrácení je hlavně v próze před nimi. Nová šablona navíc žádá v úvodu situaci, ve které čtenář výsledek využije.

**Návrh celého krátkého úvodu:**

> V měsíčním přehledu vybíráte stránku, kterou upravíte jako první. Míra prokliku neboli CTR říká, kolik kliknutí připadá na sto zobrazení.

První graf pak bez dalšího předříkávání ukáže, proč samotné procento k rozhodnutí nestačí. Kvůli tomuto doporučení neodstraňujte z `answer` jeho samostatnou odpověď ani vysvětlující `alt` obrázku.

### VJ03 — [TIP] Mikrotext třetího vizuálu může přímo pojmenovat zdroj dat

**Místo:** `search-console-a-ga4-mobil.png`, prostřední modrý blok „Přehled generativní AI“.

**Přesná citace:**

> V GA4 zobrazí údaje z přehledu výše.

**Problém:** Na mobilním výřezu lze šipku následovat, takže nejde o nesrozumitelné schéma. Označení „přehled výše“ je ale zbytečně závislé na rozmístění prvků. Horní blok se navíc jmenuje „Search Console“, tedy názvem nástroje, nikoli názvem konkrétního přehledu. Přímé pojmenování zdroje zkrátí čtenářovo dohledávání a obstojí i při jiném rozložení schématu. Názvy produktů ani rozhraní se nepřekládají.

**Návrh mikrotextu při zachování nadpisu bloku:**

> V GA4 zobrazuje údaje ze Search Console.

Horní blok „Search Console“, šipka „Přenos po propojení“ i dolní oddělené měření mohou zůstat.

### VJ04 — [TIP] Dva pokyny u závěrečného postupu lze vyslovit konkrétněji

**Místa:** `clanek.mdx`, řádek 100 a popis prvního kroku na řádku 103.

**Přesné citace:**

> Vyberte si dvě podobné stránky, například dva poradenské články ke stejnému typu zboží, a postupujte po jedné úpravě.

> Zaznamenejte zobrazení, kliknutí, CTR, období a použité filtry. Hodnoty si nechte za každou stránku zvlášť.

**Problém:** „Postupujte po jedné úpravě“ je nezvyklá vazba pro zamýšlený pokyn měnit vždy jednu věc. Může také znít jako postup až po provedení úpravy. „Hodnoty si nechte“ je srozumitelná hovorová zkratka, ale u pokynu k uložení výchozího stavu neříká činnost tak přímo jako „vytvořte samostatný záznam“. Nejde o zakázaný žargon; jde o drobné zpřesnění pracovního postupu.

**Návrh první věty v kontextu:**

> Vyberte si dvě podobné stránky, například dva poradenské články ke stejnému typu zboží. Na vybrané stránce pak měňte vždy jen jednu věc.

**Návrh popisu prvního kroku:**

> Zaznamenejte zobrazení, kliknutí, CTR, období a použité filtry. Pro každou stránku vytvořte samostatný záznam.

## Grafy, popisky a próza posouzené společně

Nová vizuální šablona výslovně požaduje zachovat důležité hodnoty a podmínky také v HTML. Proto samotný výskyt stejného čísla v obrázku a krátkém popisku nepovažuji za vadu. Totéž platí pro `alt`, který předává informaci čtenáři bez obrázku. Odstraňování těchto údajů jen kvůli vizuální stručnosti by bylo proti zadání šablony.

| Vizuál | Co sděluje | Co přidává okolní text | Výsledek redakční kontroly |
|---|---|---|---|
| `ctr-a-kliknuti-mobil.png` | Opačný vývoj CTR a počtu kliknutí mezi obdobími A a B; uvádí 2 % → 3 %, 200 → 150 i zobrazení 10 000 → 5 000. | HTML popisek uchovává vstupy a podmínku stejné stránky a filtrů. Následující odstavec přidává délku období, srovnatelné filtry a citlivost malého vzorku. | Popisek ani následující odstavec nejsou nadbytečným slovním přepisem grafu. Příležitost ke zkrácení je před grafem, ve VJ02. |
| `souhrnne-ctr-mobil.png` | Dvě stránky mají různé váhy; ze součtů 95 a 9 100 vychází přibližně 1,04 %. | Popisek uchovává výpočet v HTML a přidává chybný prostý průměr 3 %, který v obrázku není. Následující `Insight` vysvětluje jinou otázku: proč součet řádků nemusí odpovídat grafu za web. | Zbytečné opakování v popisku nehlásím. Úvodní dvě věty mají vysvětlit váhy, stačí oprava zobecnění VJ01. |
| `search-console-a-ga4-mobil.png` | Ukazuje přenos metrik Search Console do GA4 a odděluje jej od měření relací a nákupů na webu. | Úvod vysvětluje propojení, zveřejnění kolekce a potřebnou uživatelskou roli. Popisek vyvozuje důsledek pro přiřazení objednávek. Následující odstavec vysvětluje odlišné skupiny ve výpočtu. | Návaznost je srozumitelná. Popisek přidává důsledek, ne jen další přepis šipek. Stačí volitelné zpřesnění mikrotextu VJ03. |

Všechny tři mobilní obrázky mají šířku 335 px a v dodaných výřezech jsem přečetl celý jejich text včetně drobných vysvětlení. Nadpisy a popisky jsou česky, bez rozpadlých slov či hybridních výrazů. „CTR stouplo“, „kliknutí ubyla“, „modelový příklad“, „souhrnné CTR“, „relace“ a „procentní bod“ jsou v tomto kontextu přijatelné. Zkratku „p. b.“ v prvním grafu vysvětluje v souvislé próze výraz „procentní bod“; není třeba ji násilně rozepisovat uvnitř malé karty.

## Návaznost po přeskládání

Pořadí dvou hlavních vizuálů funguje: nejprve čtenář pochopí rozdíl mezi poměrem a počtem, potom výpočet společného poměru. Odložený oddíl o prosincové novince tok nerozbíjí, protože `answer` už předem vysvětluje, jaký přehled je předmětem článku. Není nutné přesouvat oznámení znovu před první graf.

Po zdrojích následují hranice dat, schéma Search Console a GA4 a konkrétní postup pro vlastní měření. Jednotlivé vizuály tak odpovídají na různé otázky. Za nimi nezůstaly odstavce, které by pouze znovu vyjmenovávaly všechny viditelné hodnoty. Krátká vysvětlení malého vzorku, agregace a nesrovnatelných skupin mají vlastní účel a mají zůstat.

## Další ověřené části bez nálezu

- `seoTitle` má 50 znaků a začíná hlavní entitou Search Console; description má 135 znaků. Obě pole splňují zadané limity. Délku `title` samostatně neposuzuji.
- `answer` má 48 slov, dává samostatný smysl a nezačíná negací. Připomínka VJ02 se týká dalšího úvodu, nikoli potřeby krátkou odpověď odstranit.
- Všech šest H2 obsahuje `span.hl` i `strong`. FAQ zůstává ve frontmatteru.
- Článek čtenáři vyká, nevytváří naléhavost a nepoužívá sliby garantovaného výkonu. CTA jmenuje Audit AI viditelnosti a zachovává nesklonnou podobu Sniper Design.
- Nehlásím zavedenou odbornou češtinu ani názvy nástrojů a funkcí jako stylistickou vadu. Nenašel jsem další konkrétní kalk, hybridní slepenec nebo strojovou frázi, která by vyžadovala samostatné pravidlo ve slovníku.
- Číselné příklady jsou označené jako modelové; text ani obrázky je nevydávají za výkon klienta.

Mobilní posouzení se týká dodaných statických výřezů, nikoli kompletní hotové stránky. Neověřoval jsem načtení obrázků v prohlížeči, horizontální přetékání ani zachování kotev H2; tyto technické kontroly nejsou součástí tohoto redakčního průchodu.

## Identifikace posuzované verze

| Soubor | Rozměry | SHA-256 |
|---|---|---|
| `tmp/ctr-vizualni-analyza/clanek.mdx` | text | `a99b690b8688364a37d814f7d81f958ae494a127cf79fc36abd86ec68b6f931d` |
| `ctr-a-kliknuti-mobil.png` | 335 × 364 px | `f92a3464f501736debfcde7c6101ec511dad709ff979a79c036d1d73685890bc` |
| `souhrnne-ctr-mobil.png` | 335 × 256 px | `8bbe2074d57a8aa6f09cfd3b7963ec0ca98348a2d4204cb777008f008c2750d0` |
| `search-console-a-ga4-mobil.png` | 335 × 264 px | `bfeb87a98d7da79fb52824dc61a31378c6e03d3636ed10848d20d74c6d94c03a` |

## Doověření zapracovaných oprav — 14. prosince 2026

**AKTUÁLNÍ VERDIKT PO OPRAVĚ: PUBLIKOVAT z hlediska tohoto redakčního auditu.** Původní nálezy a jejich počty výše zůstávají zachované jako auditní stopa. Nevyřešené nálezy: 0 BLOCKER, 0 WARNING, 0 TIP. Nový jazykový nález při doověření nevznikl.

Znovu jsem přečetl celý upravený `tmp/ctr-vizualni-analyza/clanek.mdx`, SHA-256 `b118215c28c0bfcc475c6acc877f5a0c8f85c21fd41e11ed2a7f0b3f3e795f23`, a otevřel aktualizovaný mobilní obrázek schématu. První dva dodané mobilní obrázky se nezměnily.

| Nález | Ověřené výsledné znění nebo změna | Stav |
|---|---|---|
| VJ01 | „Při souhrnu více stránek zohledněte počet zobrazení každé z nich.“ Původní nechtěné zobecnění je odstraněné. | Vyřešeno |
| VJ02 | Úvod začíná situací „Podle měsíčního přehledu vybíráte stránku, kterou upravíte jako první.“ Zachovává definici CTR a už před grafem znovu nevypráví opačný vývoj obou metrik. Krátká pobídka „Vedle procenta se podívejte i na samotné počty“ je přijatelný přechod. | Vyřešeno |
| VJ03 | V aktualizovaném obrázku pod názvem přehledu skutečně stojí „Zobrazuje údaje ze Search Console.“ Zdroj je pojmenovaný přímo. | Vyřešeno |
| VJ04 | Vazba „postupujte po jedné úpravě“ byla odstraněná; konkrétní pokyn už nese druhý krok „Pak upravte jednu věc“. První krok nově začíná „Za každou stránku zvlášť si zapište…“. | Vyřešeno |

Doplněný úvod k GA4 vysvětluje propojení, zveřejnění kolekce a uživatelskou roli srozumitelně. Upravené popisky uchovávají v HTML vstupy, výsledek a označení modelového příkladu. Změny nenarušily návaznost výkladu; další krácení popisků z jazykového hlediska nepožaduji.

Aktualizovaný `search-console-a-ga4-mobil.png` má SHA-256 `1aedb0352afe947e39219c3ba3a6573521900ce4b608c3af361317e6ec4cdacd`. Toto doověření potvrzuje formulace a zapracování redakčních nálezů; rozsah technických a věcných kontrol se nemění.
