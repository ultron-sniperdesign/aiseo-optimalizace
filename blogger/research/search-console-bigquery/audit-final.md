# VERDIKT — PUBLIKOVAT

**C5 · 16. 12. 2026 · aiseo-blogger / OpenAI Codex**

Všech **17 nálezů z C2 a C3 je vypořádáno**. Pět zásadních oprav bylo ověřeno také původním auditorem faktů. Po kontrole celého MDX nezůstává žádný zásadní nález. Níže rozlišuji dokončené opravy od drobných redakčních návrhů pro další úpravu.

Oba kroky C5 se týkají souboru `tmp/search-console-bigquery/draft.mdx` se SHA-256 `7e6c1eac5aaf09c4526e14c6e0d19873c30fdccec51abc63ffe26066f459badc`. Čísla řádků odkazují na tuto verzi. [Samostatné posouzení](audit-final-samostatne.md) předcházelo čtení [auditu faktů](audit-fakta.md), [jazykového auditu](audit-jazyk.md), [vypořádání](vyporadani.md) a [doověření zásadních oprav](doovereni-fakta.md).

## Ověření oprav faktů

| ID | Stav | Doklad v opraveném textu |
|---|---|---|
| F1 | Opraveno, potvrzeno C5b | Ř. 26 jmenuje omezení organizace, projektu i tabulek. „Po vytvoření tabulek“ určuje správné pořadí. Následuje nejméně 14 dní a riziko selhání zápisu. Obojí je i v [rešerši](research.md) u prvního nastavení. |
| F2 | Opraveno, potvrzeno C5b | Ř. 24 vyžaduje samostatnou sadu pro každou službu, uvádí výchozí `searchconsole`, předponu `searchconsole_` i dva platné příklady. Ř. 135 používá výchozí hodnotu. Na ř. 177 čtenář dosazuje skutečné ID do SQL na ř. 184. |
| F3 | Opraveno, potvrzeno C5b | Ř. 165 vyžaduje jeden celý den v pacifickém čase, dokončený export, konečná data, stejnou službu, typ „Web: textové“ bez dalších filtrů a tabulku za službu. Ř. 177 a 184–190 tomu odpovídají. Neúplný pokyn ke srovnání s API zmizel. Ř. 62 správně zachovává „Web“ jako údaj původního měření. Hodnota `WEB` na ř. 186 patří do SQL. |
| F4 | Opraveno, potvrzeno C5b | Ř. 219, 223 a 245 vymezují měsíc za celý fakturační účet a objem vstupující do výpočtu před odečtením volné části. Ř. 245 zmiňuje zaokrouhlení i minimum pro dotaz a pro každou použitou tabulku. Ř. 247 určuje způsob platby a oblast. Titulek na ř. 220 vyjadřuje výši volné části, výpočet na ř. 237 odečítá právě 1 TiB. |
| F5 | Opraveno, potvrzeno C5b | Datovaný odkaz na [český návod](https://support.google.com/webmasters/answer/12917675?hl=cs) je na ř. 131 před všemi třemi kroky, odkaz na [typ vyhledávání](https://support.google.com/webmasters/answer/7576553?hl=cs) přímo na ř. 165. Text nepředstírá vlastní test v přihlášeném rozhraní. Odpovídá pravidlu Z16 a záhlaví rešerše. |
| F6 | Opraveno | Ř. 129 rozlišuje budoucí zápisy po spuštění exportu a „dostupná data až za 16 měsíců“ v přehledu nebo API. Obnova chybějícího dne v ř. 27–28 se týká výpadku už nastaveného exportu. |
| F7 | Opraveno | Ř. 136 a 143–145 rozlišují BigQuery Job User na projektu a BigQuery Data Editor na cílové sadě. Ř. 175 samostatně požaduje, aby uživatel mohl spouštět dotazy a číst tabulky. |
| F8 | Opraveno | Ř. 258 vyžaduje zjistit v tabulce podle URL, „které stránky se na něj zobrazily a kolik získaly kliknutí“. Zobrazení se nezaměňuje za návštěvu. Na ř. 194 je vysvětlen rozpad podle adres. SQL na ř. 180–191 nevyřazuje výrazy s nulou kliknutí. |
| F9 | Opraveno ve zdrojovém kódu | Ř. 234 a 236 umisťují čáru na 50 % a středovou hodnotu do mřížky `1fr auto 1fr`. Poslední údaj je zarovnán doprava. Oba stavy používají tutéž mřížku. Skutečnou polohu v prohlížeči tento audit neměřil. |

U F3 přijímám vyřazení alternativního postupu přes API. Graf, vzorec i výklad porovnávají dva shodně vymezené seznamy. Parametry třetí cesty zůstaly v rešerši. U F4 je ponechání formulace o 1 TiB v nadpisu věcně obhajitelné podle [ceníku](https://cloud.google.com/bigquery/pricing). Výpočet se vztahuje k objemu po zaokrouhlení. Další odmítnuté nálezy vypořádání neuvádí.

## Ověření jazykových a praktických oprav

| ID | Stav | Doklad v opraveném textu |
|---|---|---|
| J1 | Opraveno | Ř. 66 podmiňuje nedostatek místa počtem výrazů nad 1 000 za zvolené období. Svým rozsahem souhlasí s ř. 109–111 a 200. Přesnější výraz pro „viditelných“ je samostatný návrh z prvního kroku C5. |
| J2 | Opraveno | Ř. 62, 68 a 70 uvádějí zdroj a období, vysvětlují nejprve denní součty a pak podíl dohledaný podle dotazu a stránky. Text odmítá odvozovat počet skrytých výrazů ze zbytku kruhu. |
| J3 | Opraveno | Ř. 115–117 odlišují velikost jedné odpovědi od „údajů za jeden konkrétní den“ pro každý typ hledání. Ř. 129 výslovně odkazuje na denní limit řádků z API. |
| J4 | Opraveno | Ř. 136 odkazuje na „Kontrolu před spuštěním“. Stejný název je na ř. 140 nad adresou účtu na ř. 143. Odkaz na místo je srozumitelný i při čtení shora dolů. |
| J5 | Opraveno | Na ř. 177 se dosazuje den, za který byla stažena tabulka. Kontrola i podmínka SQL na ř. 185 používají `data_date`. Připomenutí sloupce určujícího konkrétní tabulku v prvním kroku C5 sleduje jiný účel. |
| J6 | Opraveno | Ř. 219 označuje model. Ř. 245 začíná „V grafu vyberte objem dat“. Čtenář volí jednu ze dvou hodnot v článku. |
| J7 | Opraveno | Otázka na ř. 27 jmenuje konkrétní den selhání i chybějící oprávnění. Odpověď pod ní popisuje dobu pokusů, obnovení práv a kontrolu po jednotlivých tabulkách. |
| J8 | Opraveno | Na ř. 165 je přesně „Na kartě Dotazy stáhněte tabulku.“ Stejný předmět stahování mají ř. 66, 111 a 177. |

Při kontrole celého MDX včetně frontmatteru, kroků, nadpisů, legend, SQL a závěrečné nabídky jsem nenašel návrat původních vad. U zachovaných kratších formulací rozhoduje jejich účel v dané části článku, zejména u F3 a F4.

## Drobné redakční návrhy

Čtyři doporučení z [prvního kroku C5](audit-final-samostatne.md) zůstávají k uvážení. Týkají se pole `namespace` v návodu, formulace o výběru řádků, výchozí platnosti datové sady a pořadí slov v `seoTitle`. Ve verzi `7e6c1ea` ještě nebyla zapracována. Na základě druhé části zadání doplňuji dvě drobnosti.

### [TIP] Soběstačnost prvních dvou odpovědí FAQ · drobný

**Pasáže, ř. 24 a 26** — „Ano. Pro každou službu v Search Console vytvořte v projektu vlastní datovou sadu.“ a „Pokud dobu uchování neomezuje nastavení organizace, projektu ani tabulek, data se hromadí bez časového omezení.“

V oddělené citaci první odpovědi chybí název cílové služby. Druhá odpověď sama neidentifikuje popisovaná data. Pravidlo `auditor-osa-jazyk-struktura.md`, bod 2, hodnotí odpovědi i bez otázky. Věcný obsah F1 a F2 je správný.

**Návrh začátku první odpovědi** — „Do jednoho projektu můžete v BigQuery ukládat data z více webů. Pro každou službu v Search Console vytvořte vlastní datovou sadu.“ Ponechat další věty o názvech sad.

**Návrh začátku druhé odpovědi** — „Data ze Search Console se v BigQuery ve výchozím nastavení uchovávají neomezeně. Zkontrolujte pravidla organizace a projektu i dobu platnosti nastavenou u datové sady a tabulek.“ Ponechat pořadí nastavení, doporučených 14 dnů a upozornění na riziko selhání. Návrh zahrnuje i zpřesnění z prvního kroku C5.

### [TIP] Zachovat prostý H3 u nákladů · drobný

**Pasáž, ř. 220** — `<h3 id="objem"><span class="va-stat">1 TiB</span> zpracovaných dat měsíčně zdarma</h3>`.

Jediný z pěti H3 uvnitř používá další stylované zvýraznění. `auditor-osa-jazyk-struktura.md`, bod 2, a `../.claude/rules/obsah-a-jazyk.md` požadují prostý obsah H3. `visual-analysis.css`, ř. 198–210, umožňuje zobrazit výraznou hodnotu samostatně v témže obalu.

**Návrh** — Nadpis ponechat jako `<h3 id="objem">Kolik dat měsíčně zpracujete zdarma?</h3>` a hned za něj v prvku `va-storyline` vložit `<span class="va-stat">1 TiB</span>`. Při úpravě zkontrolovat výšku grafu na telefonu.

## Redakční závěr

Krátká odpověď má 44 slov, stojí samostatně a začíná popisem exportu. Popis má 140 znaků, `seoTitle` 49. Všechny tři H2 mají klíčový pojem i pointu. Výklad odpovídá vzdělávacímu tónu webu. Závěr vede od výrazu přes konkrétní URL k úpravě stránky. AI SEO Wireframe Pack podle `src/content/pages/pack.ts`, ř. 94 a 132–147, obsahuje návrhy pro kategorii i produkt. Nabídka neslibuje nastavení BigQuery ani růst návštěvnosti.

Oba kroky hodnotily text a zdrojové hodnoty. Toto stanovisko nepotvrzuje spuštění exportu, placený dotaz, zobrazení po buildu ani úpravy provedené po verzi `7e6c1ea`.
