# Verdikt – OPRAVIT PŘED PUBLIKACÍ

14. 12. 2026 · C2, fakta a aktuálnost · aiseo-blogger / OpenAI Codex

Ověřený koncept `tmp/principy-razeni-google/clanek.mdx`, SHA-256 `c1312a8df54733e26b063bdc9d6ba3a548b3e2e47ea779ad5dea5d0a80c6f081`. Posouzeno spolu s `research.md`, oběma mobilními náhledy a aktuálním datovým modulem nabídky auditu.

## Nálezy

### 1. [BLOCKER] Zásadní – podmínky zobrazení Přehledu od AI

**Výskyt.** FAQ, ř. 25: „Google o zobrazení Přehledu od AI rozhoduje automaticky podle toho, jestli by odpověď k dotazu pomohla.“

**Důkaz.** Užitečnost je popsaný spouštěč. Rozhodnutí předchází také kontroly bezpečnosti a pravidel. Přehled se může vynechat při nedostatku spolehlivých podkladů a funkce je dostupná v podporovaných zemích a jazycích, mezi nimi v Česku a češtině. [Nápověda pro uživatele Přehledu od AI](https://support.google.com/websearch/answer/14901683?hl=cs), [Kontroly před zobrazením odpovědi](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality#checks-before-a-response-is-shown).

**Oprava.** „V podporovaných zemích a jazycích Google zobrazuje Přehled od AI automaticky, když jeho systémy vyhodnotí generativní odpověď jako zvlášť užitečnou. Přehled může vynechat kvůli bezpečnosti, pravidlům Vyhledávání nebo nedostatku spolehlivých podkladů. Česko i čeština jsou podporované.“ Doplnit podmínky do R1 v rešerši.

### 2. [BLOCKER] Zásadní – co musí stránka splnit pro podpůrný odkaz

**Výskyt.** FAQ, ř. 27: „Google může při tvorbě odpovědi vyhledat další stránky k dílčím otázkám. Odkazuje na zdroje, které výsledný text podpírají.“ Související výklad na ř. 52. Rešerše R2 zmiňuje způsobilost bez její definice.

**Důkaz.** Pro zobrazení webové stránky jako podpůrného odkazu Google vyžaduje indexaci a splnění technických podmínek pro zobrazení s úryvkem. Web zároveň musí být zahrnutý do funkcí s generativní AI v nastavení Search Console. Zahrnutí je výchozí. I web s vysokou pozicí v běžných výsledcích může toto nastavení změnit. [Atribuce a způsobilost stránky](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality#best-practices-for-accurate-attribution), [Ovládání generativní AI](https://support.google.com/webmasters/answer/16908024?hl=cs).

**Oprava.** V odstavci o výběru nebo v příslušném FAQ doplnit: „Stránka může být podpůrným odkazem, pokud je indexovaná a splňuje podmínky pro zobrazení s úryvkem. Web musí být zahrnutý do funkcí s generativní AI, což je výchozí nastavení v Search Console. Ani první pozice odkaz nezaručí.“ Podmínky připsat do R2.

### 3. [BLOCKER] Zásadní – kliknutí za stránku nelze spojit s vybraným dotazem

**Výskyt.** Ř. 76: „Vyberte jeden důležitý dotaz a jednu stránku. Zapište, které prvky se pro dotaz zobrazily. V přehledu výkonu v generativní AI si pak můžete ověřit kliknutí a zobrazení své stránky, pokud je pro váš web dostupný.“ FAQ, ř. 30–31: „Kde zjistím, jestli mám návštěvnost z Přehledu od AI?“

**Důkaz.** Přehled pro Vyhledávání počítá kliknutí, zobrazení a CTR za Přehled od AI a režim AI společně, bez jednotlivých dotazů, pozic a experimentů v Search Labs. Chybějící přehled podle nápovědy typicky znamená nedostatek zobrazení a může souviset i s vyloučením služby z funkcí AI. Údaje zobrazuje podle stránek, zemí, zařízení a data. Většinu přiřazuje kanonické adrese. Pro některé služby se v jiné části Search Console postupně zavádějí tematické skupiny podobných dotazů. Metriky a záložky jsem zkontroloval ve veřejném snímku rozhraní Googlu z 1. 12. Snímek dokládá rozhraní na příkladu, dostupnost pro jednotlivé služby dokládá nápověda. [Česká nápověda](https://support.google.com/webmasters/answer/16984139?hl=cs), [Snímek rozhraní](https://developers.google.com/static/search/blog/images/san-genai-web-fullnav.png), [Oznámení z 1. 12.](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), [Analýza vykázaných dat v Search Engine Land](https://searchengineland.com/what-new-google-ai-search-click-data-reveals-503744).

**Oprava.** Hned za ruční pozorování vložit: „Za stránku můžete v samostatném přehledu generativní AI sledovat kliknutí a zobrazení z Přehledu od AI a režimu AI společně. Přehled vynechává jednotlivé dotazy, pozice a experimenty v Search Labs.“ Ve FAQ vyslovit, že samostatné kliknutí z Přehledu od AI od režimu AI tento přehled nerozliší. Zachovat podmínku dostupnosti a krátce vysvětlit, proč se přehled nemusí ukázat. V `research.md` doplnit důkaz do řádku „Rozhraní“ a rozsah do R5.

### 4. [WARNING] Drobný – vazba odkazů na běžné řazení

**Výskyt.** Ř. 40 a 52: „odkazy v odpovědi řeší dvě různé otázky“ a „Google může při jejich tvorbě hledat i k dílčím otázkám. Vysoká pozice pro původní dotaz proto sama neříká, která stránka doloží konkrétní tvrzení v odpovědi.“

**Důkaz.** Google uvádí pro Přehled od AI ve webovém vyhledávání jako první krok posouzení už seřazených výsledků původního dotazu. Při výběru podpůrných odkazů zohledňuje signály relevance a kvality z řazení, rozvržení a různorodost zdrojů. Dodatečná vyhledávání jsou možná. Nezávislý pracovní výzkum z vln listopad 2025 a srpen 2026 zjistil častý výskyt alespoň jednoho zdroje z první desítky v Přehledu. Tento výsledek má jinou jednotku než podíl jednotlivých citací z první desítky a sám neurčuje pravděpodobnost výběru konkrétní stránky. Dosavadní závěr o chybějící garanci obstál. [Popis výběru Googlu](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality#how-sources-are-selected-and-linked), [Pracovní studie AI Overviews and Search Intent](https://robinng.com/download/AIOdraft.pdf#page=1), [Analýza podílu jednotlivých citací Ahrefs](https://ahrefs.com/blog/ai-overview-citations-top-10/).

**Oprava.** Před větu o dílčích otázkách vložit: „U Přehledu od AI Google podle dokumentace nejprve posoudí už seřazené výsledky původního dotazu. Při volbě odkazů zohledňuje také různorodost zdrojů a způsob zobrazení.“ Stačí vysvětlit vazbu, bez čísel ze srovnávaných studií.

### 5. [WARNING] Drobný – podpůrný odkaz vyjadřuje účel výběru

**Výskyt.** Krátká odpověď a alt, ř. 5 a 46: „stránky, které dokládají odpověď“. Stejné znění je na prvním obrázku. Podobně FAQ, ř. 27: „zdroje, které výsledný text podpírají“.

**Důkaz.** Google popisuje zamýšlený výsledek. Ve stejném dokumentu výslovně počítá s nepřesným přiřazením zdrojů a vysvětluje, jak je hlásit. Absolutní formulace může působit jako potvrzení správnosti každého odkazu. [Dokumentace k nepřesnému přiřazení zdroje](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality#troubleshooting-and-reporting-issues).

**Oprava.** V krátké odpovědi, FAQ, altu a obrázku volit „odkazy, které mají doložit odpověď“ nebo „podpůrné odkazy“. Obrázek a jeho alt držet ve stejném významu.

### 6. [WARNING] Drobný – historický vzorek Profound vedle deklarace Googlu

**Výskyt.** Ř. 71: „Google uvádí, že při řazení žádný výsledek nezvýhodňuje. Profound ve svém vzorku režimu AI zaznamenal nárůst podílu odkazů na google.com, zejména na firemní profily a produktové panely.“

**Důkaz.** Vzorek režimu AI je z 15. 4. až 30. 6. 2026. Kategorie odkazů odpovídají původnímu reportu i dvěma nezávislým redakčním popisům téhož měření. Srovnání četností samo neukazuje, jak by Google za stejných podmínek vyhodnotil vlastní a cizí výsledek, ani kolik lidí skutečně kliklo. Při hledání protidůkazu jsem ověřil historický rozsudek ve věci Google Shopping a aktuální britský požadavek na nediskriminační řazení. Rozsudek se týká dřívějšího chování srovnávače cen a britská podmínka je regulační požadavek. K závěru o fungování konkrétního vzorku režimu AI tyto dva zdroje nestačí. [Původní Profound](https://www.tryprofound.com/blog/google-com-is-now-ai-mode-s-2-cited-domain), [Search Engine Journal](https://www.searchenginejournal.com/google-is-ai-modes-no-2-cited-domain-data-shows/582941/), [Search Engine Land](https://searchengineland.com/ai-mode-cites-google-report-482463), [Soudní dvůr EU, C‑48/22 P](https://eur-lex.europa.eu/eli/C/2024/6220/oj/eng), [CMA](https://www.gov.uk/find-digital-markets-measures/google-search-fair-ranking-conduct-requirement).

**Oprava.** „Google mezi své zásady řazení uvádí stejné měřítko užitečnosti bez zvýhodnění výsledků. Ve vzorku režimu AI z 15. dubna až 30. června 2026 Profound zaznamenal nárůst podílu odkazů na google.com, zejména na firemní profily a produktové panely.“ Zachovat poslední věty s mezemi a připojit vymezení, že jde o výskyt odkazů, tedy bez skutečných kliknutí. Změnu četnosti nevztahovat k prosinci.

### 7. [WARNING] Drobný – před a po je pozorování

**Výskyt.** Ř. 79 a 81: „Zvlášť zapište pozici webu a přítomnost odkazu v Přehledu od AI, pokud se zobrazil.“ a „Hledání zopakujte za podobných podmínek. Údaje z přehledů porovnejte pro stejnou stránku a stejně dlouhá období. Jednotlivé hledání je snímek situace.“

**Důkaz.** Vyhledávání se mění s časem, kontextem a personalizací. Různé přehledy mají různou agregaci. Ani stejná délka období bez shodných filtrů nezaručuje srovnatelnost. Úprava se může projevit až po opětovném procházení a rozdíl může souviset i se sezónností, změnou poptávky nebo aktualizací systému. [Proměnlivost výsledků](https://support.google.com/websearch/answer/12412910?hl=en), [Přiřazení výkonu a filtry](https://support.google.com/webmasters/answer/16984139?hl=cs), [Zpracování úprav](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [Příčiny a porovnávání období](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops#analyze-your-search-traffic-drop-pattern).

**Oprava.** V prvním kroku upřesnit „pozici běžného webového odkazu vybrané stránky“ a poznamenat stejný jazyk i režim personalizace. V posledním kroku uvést „Po novém projití stránky Googlem porovnejte stejnou stránku za stejně dlouhá období se stejnými filtry. Rozdíl berte jako signál k dalšímu ověření, protože se mohl změnit i zájem o téma nebo samotné výsledky.“

## Ověřené části

- Datum 24. 11. 2026 potvrzuje záznam o publikaci dokumentace. Google popisuje užitečnost pro konkrétní dotaz jako společné hledisko, výběr typu a umístění jako automatický a kontext dotazu včetně místa, jazyka či zařízení jako možný vliv. Schéma správně rozlišuje dvě úlohy. [Přehled aktualizací dokumentace](https://developers.google.com/search/updates?hl=en#november-2026), [Principy řazení](https://developers.google.com/search/docs/ranking/principles-for-ranking-results), [Faktory relevance](https://developers.google.com/search/docs/fundamentals/how-search-works#serving).
- Ř. 29 a 68 správně odlišují zkušební hodnocení, které přímo nemění pozici konkrétního webu, od samostatných ručních zásahů. Google uvádí výjimky pro zákonné povinnosti a uplatňování pravidel obsahu. Nápověda navíc dokládá konkrétní typ ručního zásahu prováděného lidským posuzovatelem při porušení pravidel proti spamu. [Principy řazení](https://developers.google.com/search/docs/ranking/principles-for-ranking-results), [Testování](https://www.google.com/search/howsearchworks/how-search-works/rigorous-testing/), [Přehled ručních zásahů](https://support.google.com/webmasters/answer/9044175?hl=en).
- Oba PNG jsem otevřel. Jedno schéma má dvě oddělené části a druhé jasně označuje modelový příklad cyklodílny. Alt na ř. 60 zachycuje oba konkrétní dotazy a potřeby hledajících. Jeho doplněk o čase na výměnu je s postupem měření slučitelný. Šířky a výšky obou pracovních WebP odpovídají hodnotám ve `Figure`. U prvního altu platí nález 5. [Modelový příklad místa a typu výsledků v dokumentaci Googlu](https://developers.google.com/search/docs/fundamentals/how-search-works#serving).
- Odkaz na rozbor CTR z ř. 76 jsem otevřel a ověřil jako publikovaný. Rozlišování kliknutí z Vyhledávání a relací na webu v ř. 31 odpovídá definicím. [Rozbor kliknutí a CTR](https://aiseo-optimalizace.cz/blog/kliky-ai-search-console/), [Porovnání metrik Google Analytics a Search Console](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console).
- CTA na ř. 84 věcně odpovídá `src/content/pages/audit.ts` (`hero` a `deliverable`, ř. 97–99 a 296–315). Název a cíl odkazu sedí. Kontrola viditelnosti značky, obsahových mezer a prioritní seznam jsou součástí nabídky. Mimo nález tohoto článku stojí zastaralá odpověď v témže `audit.ts` na ř. 495, která stále uvádí „jen zobrazení“. Kliknutí a CTR Google přidal 1. 12. 2026. [Nabídka Auditu AI viditelnosti](https://aiseo-optimalizace.cz/audit/), [Oznámení Googlu k novým metrikám](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights#clicks-and-ctr-in-the-generative-ai-performance-reports).
