# Jazykový audit C3 · Změny řazení Googlu

**OPRAVIT PŘED PUBLIKACÍ.** Sjednoť zdroj hashtagu v krátké odpovědi, FAQ, návodu a obrázku. Ve druhém kroku musí být zřejmé, že se posuzuje výkon týchž stránek a dotazů ve dvou obdobích. Bez samostatného jazykového nálezu závažnosti `[BLOCKER]`.

15. 12. 2026 · aiseo-blogger / OpenAI Codex

Audit pokryl frontmatter, tělo článku i popisky komponent v pracovním MDX a obě schémata ze `schema.cjs` a mobilních PNG. Jazykový průchod proběhl v Codexu. Řádky odkazují na návrh před opravami.

### J01 `[WARNING]` Která dvě období porovnat

| Pasáž | Problém | Přesná náhrada |
|---|---|---|
| `faq` (ř. 25) „Počkejte, až bude v Search Console dostupný alespoň celý týden po dokončení jádrové aktualizace. Srovnejte ho s týdnem před spuštěním.“ | Dostupná jsou data za dané období. Věta zaměňuje dostupnost dat za uplynutí týdne. | „Počkejte, až budou v Search Console dostupná data za celý týden po dokončení jádrové aktualizace. Srovnejte tento týden s týdnem před spuštěním.“ |
| `Stepper`, krok 1 (ř. 56) „Zadejte dva celé týdny podle začátku a konce nasazování.“ | Samostatně zobrazený krok nechává otevřené, zda dny nasazování zahrnout. | „Vyberte týden bezprostředně před spuštěním a týden bezprostředně po dokončení nasazování. Dny nasazování vynechte.“ |

### J02 `[WARNING]` Odkud převzít hashtag a ke které změně poslat zpětnou vazbu

| Pasáž | Problém | Přesná náhrada |
|---|---|---|
| `answer` (ř. 5) „Search Status Dashboard je oficiální přehled, kde Google zveřejňuje oznámené i probíhající aktualizace řazení. […] U významné ohlášené změny mohou ověření vlastníci webu poslat přes Search Console zpětnou vazbu s hashtagem z oznámení.“ | Google zveřejňuje zprávy o aktualizacích. „Oznámené i probíhající“ jsou překrývající se kategorie. „Z oznámení“ může čtenáře poslat k předběžnému oznámení a budí dojem, že hashtag najde pokaždé. | Celé `answer` zní „Google Search Status Dashboard je oficiální přehled zpráv o aktualizacích řazení výsledků. U jádrové aktualizace porovnejte v Search Console týden před spuštěním s týdnem po dokončení, až budete mít data za oba celé týdny. K významné ohlášené změně mohou ověření vlastníci webu poslat přes Search Console zpětnou vazbu. Hashtag hledejte ve zprávě o dokončení nasazování.“ |
| `faq` (ř. 27) „Google doporučuje hashtag hledat v poslední zprávě v detailu aktualizace v Search Status Dashboard, která potvrzuje dokončení. Pokud ve zprávě chybí, nemáte od Googlu potvrzený hashtag pro tuto aktualizaci.“ | Nahromaděné předložkové vazby odsouvají „která potvrzuje dokončení“ daleko od slova „zpráva“. | „V Google Search Status Dashboard otevřete záznam aktualizace. Hashtag hledejte v poslední zprávě, která potvrzuje dokončení nasazování. Použijte pouze hashtag, který Google v této zprávě uvádí.“ |
| Tělo (ř. 77) „Google uvádí, že hashtag máte převzít ze zprávy, která potvrzuje dokončení nasazování. Pokud v ní chybí, žádný za Google nedoplňujte.“ | „Žádný za Google nedoplňujte“ je kostrbaté. Dvě věty lze spojit do jednoznačného kroku. | „Použijte pouze hashtag z poslední zprávy o dokončení nasazování.“ |
| `kam-s-problemem` (schéma ř. 52) „Ohlášená významná změna“ / „Zpětná vazba s hashtagem“ / „Pro ověřeného vlastníka webu.“ | Z první karty samostatně není jasné, že jde o změnu řazení. Druhý řádek vyznívá, jako by byl hashtag k dispozici u každého oznámení. | „Ohlášená změna řazení“ / „Zpětná vazba k významné změně“ / „Posílá ji ověřený vlastník webu.“ |
| `Figure.alt` (ř. 73) „Tři cesty v Search Console. K významné ohlášené změně řazení pošlete jako ověřený vlastník zpětnou vazbu s hashtagem z oznámení. K ručnímu zásahu požádejte po opravě o kontrolu v přehledu ručních zásahů. U chybějící stránky prověřte v Kontrole adresy URL její stav v indexu.“ | „S hashtagem z oznámení“ opakuje nejasný pokyn. „K ručnímu zásahu požádejte“ má chybnou vazbu. „Chybějící“ může znamenat chybějící na samotném webu. | „Tři možnosti v Search Console. K významné ohlášené změně řazení může ověřený vlastník webu poslat zpětnou vazbu. Po odstranění problémů, kvůli kterým Google zasáhl ručně, požádejte o kontrolu v přehledu ručních zásahů. Pokud stránka zmizela z výsledků, zjistěte její stav v indexu pomocí nástroje Kontrola adresy URL.“ |

### J03 `[TIP]` Titulek a popis ve výsledcích vyhledávání

| Pasáž | Problém | Přesná náhrada |
|---|---|---|
| `title` (ř. 2) „Jak ověřit aktualizaci řazení Googlu a nahlásit problém“ | „Ověřit aktualizaci“ může znamenat ověřit její správnost. Článek učí zjistit, kdy proběhla. | „Jak zjistit, kdy proběhla aktualizace řazení Googlu, a nahlásit problém“ |
| `description` (ř. 4) „Zjistěte, kde Google oznamuje změny řazení, které týdny porovnat v Search Console po core update a co přiložit ke zpětné vazbě.“ | Nesklonný tvar po „po“ zadrhává. Návod vedle přílohy uvádí i údaje, které se píšou přímo do hlášení. | „Zjistěte, kde Google oznamuje změny řazení, které týdny po jádrové aktualizaci porovnat v Search Console a co uvést v hlášení.“ |
| `faq.q` (ř. 24) „Které dny mám v Search Console porovnat po core update?“ | Stejná neobratná pádová vazba. | „Které dny mám v Search Console porovnat po jádrové aktualizaci?“ |

### J04 `[TIP]` Úvodní věta o poklesu

> „Kliknutí z Googlu začala klesat a v historii řazení vidíte novou položku. Otevřete její detail.“ (ř. 36)

Klesá počet kliknutí. „Otevřete její detail“ je neurčité, když „položka“ ještě nemá konkrétní jméno.

**Náhrada** „Pokud vám ubylo kliknutí z výsledků Googlu a v historii řazení přibyl záznam o aktualizaci, otevřete ho.“

### J05 `[TIP]` Popisek a alternativní text srovnání týdnů

| Pasáž | Problém | Přesná náhrada |
|---|---|---|
| `Figure.caption` (ř. 47) „Listopadový core update 2026 jako příklad. Porovnejte 3.–9. listopadu s 25. listopadem až 1. prosincem. Průběh nasazování ponechte mimo srovnání.“ | Aby bylo na první přečtení jasné, že jde o dvě stejně dlouhá období, potřebují obě data stejnou vazbu. Vynechávají se dny. | „Porovnejte období od 3. do 9. listopadu 2026 s obdobím od 25. listopadu do 1. prosince. Dny nasazování ze srovnání vynechte.“ |
| `Figure.alt` (ř. 46) „Okno A je 3. až 9. listopadu. Nasazování běželo od 10. do 24. listopadu a jeho dny se vynechají. Okno B je 25. listopadu až 1. prosince. Srovnává se A a B, jakmile jsou oba týdny v Search Console úplné.“ | „Jeho dny se vynechají“ a „týdny jsou v Search Console úplné“ jsou v návodu kostrbaté. Alternativní text také vynechává výslovný pokyn ke shodným filtrům uvedený v obrázku. | Celé `alt` zní „Listopadová jádrová aktualizace Googlu v roce 2026. Týden A je od 3. do 9. listopadu, týden B od 25. listopadu do 1. prosince. Dny nasazování od 10. do 24. listopadu vynechte. Jakmile jsou dostupná data za oba týdny, porovnejte je v Search Console se stejnými filtry.“ |
| `ktere-dny-srovnat` (schéma ř. 44) „Nasazování · Vynechte“ | Na kartě je datum, ale pokyn gramaticky navazuje jen na pojmenování děje. | „Dny nasazování vynechte“ |

### J06 `[WARNING]` Co v Search Console vlastně srovnávat

| Pasáž | Problém | Přesná náhrada |
|---|---|---|
| H2 (ř. 53) „V Search Console srovnejte stejné stránky a dotazy“ | Věta vyznívá, že se porovnávají stránky s dotazy. Chybí společný předmět porovnání, totiž výkon před aktualizací a po ní. | `V <span class="hl">Search Console</span> porovnejte <strong>výkon stránek a dotazů v čase</strong>` |
| `Stepper`, krok 2 (ř. 57) „U vybrané adresy přejděte na Dotazy. Zkontrolujte, jestli u dotazů s úbytkem kliknutí ubyla také zobrazení nebo se zhoršila průměrná pozice.“ | „U vybrané adresy“ nechává výběr nevyřčený. „S úbytkem kliknutí ubyla“ znesnadňuje čtení. | „Nastavte filtr na vybranou adresu a přejděte na kartu Dotazy. U dotazů, které mají méně kliknutí, zkontrolujte, zda také klesl počet zobrazení nebo se zhoršila průměrná pozice.“ |

### J07 `[TIP]` Krok 3 pojmenuje údaje, které se mají uložit

> „Zapište, kde změna nastala“ a „Pokud pokles vidíte třeba i ve vyhledávání obrázků, porovnejte ho samostatně. Údaje z různých typů vyhledávání popisují různé výsledky.“ (ř. 58)

Nadpis připomíná krok hledání zasažených stránek. Skutečným úkolem je uložit srovnání a samostatně ověřit jiné typy vyhledávání. Poslední věta jen opakuje rozdíl mezi typy výsledků.

**Náhrada** `title` „Uložte srovnání a použité filtry“. `desc` „Uložte výsledky srovnání, obě období a použité filtry. Pokud pokles vidíte také ve vyhledávání obrázků, proveďte pro tento typ vyhledávání samostatné srovnání.“

### J08 `[WARNING]` Další možné příčiny poklesu

> „Před závěrem prověřte, jestli ve stejných dnech neproběhlo nasazení na vašem webu, neklesla poptávka nebo Google neoznámil chybu v datech přehledu. Samotná shoda termínů příčinu poklesu neukáže.“ (ř. 62)

„Nasazení“ bez předmětu může po předchozích odstavcích znamenat nasazení aktualizace Googlu. „Před závěrem“ nemá v pracovním postupu konkrétní referent. Časová shoda může napovědět, sama ale příčinu nedokazuje.

**Náhrada** „Než pokles přisoudíte aktualizaci Googlu, ověřte, zda se ve stejných dnech neměnil váš web, neklesla poptávka nebo Google [neoznámil chybu v datech přehledu](https://support.google.com/webmasters/answer/6211453?hl=cs). Časová shoda sama o sobě příčinu nedokazuje.“

### J09 `[TIP]` Nadpis a popisek rozcestníku

| Pasáž | Problém | Přesná náhrada |
|---|---|---|
| H2 (ř. 67) „Pro hlášení problému vyberte cestu podle zjištění“ | „Cestu podle zjištění“ je neurčité a jako nadpis nepojmenovává činnost, kterou hledá čtenář. | `Jak v <span class="hl">Search Console</span> <strong>nahlásit problém s řazením</strong>` |
| `Figure.caption` (ř. 74) „Cestu vyberte podle toho, co jste zjistili. Technickou kontrolu indexace nebo žádost o kontrolu po ručním zásahu řešte v příslušném přehledu.“ | První věta jen opakuje původní nadpis. „Příslušný přehled“ navíc splývá s nástrojem Kontrola adresy URL. | „Po opravě ručního zásahu požádejte o kontrolu v přehledu ručních zásahů. Stav stránky v indexu prověřte nástrojem Kontrola adresy URL.“ |

### J10 `[WARNING]` Co přesně uvést ke zpětné vazbě

> „Přidejte adresu dotčené stránky a příklad výsledku, který ji předstihl, pokud na něm lze ukázat problém. Napište, odkdy změnu pozorujete, jak se projevila v údajích o pozici či zobrazeních a proč nové výsledky hledajícím hůř slouží.“ (ř. 79)

„Předstihl“ naznačuje, že čtenář zná dřívější pořadí obou výsledků. „Údaje o pozici či zobrazeních“ lze pojmenovat přímo. „Hůř slouží“ rovnou předpokládá zhoršení a neříká, v čem by měl popis problému spočívat.

**Náhrada** „Přidejte adresu dotčené stránky a příklad aktuálního výsledku, na kterém lze problém ukázat. Napište, odkdy změnu pozorujete, jak se změnila průměrná pozice nebo počet zobrazení a co podle vás v aktuálních výsledcích chybí nebo neodpovídá dotazu.“

### J11 `[TIP]` Nabídka Packu po vyhodnocení

> „Pro plánování konkrétních úprav článků, kategorií a produktových stránek po vyhodnocení použijte AI SEO Wireframe Pack. Ukazuje, jak na jednotlivých typech stránek uspořádat odpovědi a důležité informace.“ (ř. 83)

Dlouhá úvodní jmenná vazba skrývá podmínku, že úpravy dávají smysl až podle výsledku vyhodnocení. Výzva „použijte“ může vyznít jako doporučení k přepsání stránek při každém poklesu.

**Náhrada** „Pokud po vyhodnocení potřebujete upravit článek, kategorii nebo produktovou stránku, v [AI SEO Wireframe Pack](/pack/) najdete vzory pro uspořádání odpovědí a důležitých informací.“

### Výsledek mechanické kontroly

- Slovník v75, 276 pravidel a 902 slov podle checkeru. Jediný mechanický nález je `Submit` na ř. 77. Celé `Submit Feedback` je ale doslovný popisek tlačítka citovaný z anglického návodu. Slovník v části o výjimkách uvádí zápis popisků rozhraní do zpětných apostrofů. Přesná náhrada formátu `**Submit Feedback**` je `` `Submit Feedback` ``.
- Samostatné výrazy „core update“, „hashtag“ a názvy produktů a rozhraní jsou v kontextu srozumitelné. Pro popsané vazby rozhoduje kontext. Bez návrhu nového pravidla do slovníku.
