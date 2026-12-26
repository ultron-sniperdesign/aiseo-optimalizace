# C3 — Jazyk, čitelnost a návaznost vizuálů

**Verdikt: OPRAVIT PŘED PUBLIKACÍ.** Článek je věcně psaný, dává čtenáři použitelný postup a titulky odpovídají obsahu. Zpřesni zejména popis relací v perexu, samostatnost prvního vizuálu a použití hodnoty umístění v pravidle GA4. Nálezy mají jazykovou nebo výkladovou povahu.

Kontrolováno 26. 12. 2026. Posouzen byl celý zmrazený MDX včetně frontmatteru, kroků a popisků. SHA-256 `87b8d0c326eb6fbeb0700f75ad72a78a9ecee1ed811007fc552495f2ef22d328`. Mechanický checker 0 nálezů ve 1 266 slovech proti 276 pravidlům. Posouzení vizuálů je založené na jejich zdrojovém obsahu.

## Nálezy

### J01 [WARNING] Rozliš relace a prokliky už v popisu a úvodu

- **Pasáže** „Zjistěte, jak GA4 třídí prokliky z Heureky a Zboží.cz…“ a „Prokliky ze srovnávačů se v GA4 mohou rozdělit mezi několik kanálů.“
- **Problém.** Úvod zamění jednotku ve chvíli, kdy se v článku právě vysvětluje rozdíl mezi kliknutím a relací. „Označení UTM“ navíc hůř navazuje na zavedené „parametry UTM“.
- **Úprava.** Popis „Zjistěte, kam GA4 řadí relace z Heureky a Zboží.cz a jak obě služby rozlišit podle zdroje, média a parametrů UTM.“ Úvod „Relace ze srovnávačů se v GA4 mohou rozdělit mezi několik kanálů. Pokud hledáte konkrétní službu, začněte u zdroje a média relace.“

### J02 [TIP] Ujasni vztah mezi zdrojem, označením odkazu a kanálem

- **Pasáž** „Pokud odkazy nesou parametry UTM, zařazení mohou změnit jejich hodnoty.“
- **Problém.** Čtenář musí sám doplnit, že hodnoty označují zdroj, médium nebo kampaň a že „zařazení“ označuje kanál relace. Stejná nepřesnost je v první odpovědi FAQ u „Značky UTM nebo název kampaně…“, přestože název kampaně může být jednou z hodnot UTM.
- **Úprava.** „Hodnoty parametrů UTM mohou změnit výchozí kanál relace.“ V první FAQ „Zařazení mohou změnit zaznamenané hodnoty média nebo kampaně.“

### J03 [WARNING] První vizuál musí být čitelný i samostatně

- **Pasáže** „Model dvou příchodů při ručním vyhodnocení zdroje“ a „`heureka.cz` / `referral` → Doporučení“.
- **Problém.** Úvod může znamenat ruční vyhodnocení analytikem. Popisek nevysvětluje zápis před šipkou a první větev graficky ukazuje Doporučení bez podmínky, která je až v následujícím odstavci.
- **Úprava.** Použij popisek „Dva modelové záznamy relací z Heureky. Řádky ukazují zdroj a médium a výsledný kanál, pokud jiné pravidlo nemá přednost.“ U druhé větve může zůstat dodatek o nepřiřazení, dokud relace nesplní další pravidlo. Nadpis H2 udělej přímější, např. „Proč <span class=\"hl\">Heureka</span> v GA4 <strong>končí v různých kanálech</strong>?“

### J04 [TIP] Zkrať výklad pravidla názvu kampaně a zpoplatnění

- **Pasáže** „má pro ručně značené příchody i pravidlo na název kampaně“, „může odpovídat obecnému kanálu“ a „Název kanálu vyjadřuje výsledek klasifikace uložených údajů.“
- **Problém.** Obrat „pravidlo na“ je nepřirozený a v poslední větě se abstraktními slovy opakuje výklad nad diagramem.
- **Úprava.** „Kanál Organické nákupy u ručně značených příchodů přihlíží i k názvu kampaně. Například název `shopping` může splnit pravidlo i se zdrojem mimo seznam.“ Pro další odstavec stačí „Jestli byl proklik zpoplatněn, ověřte v přehledu srovnávače nebo podle značení ověřené placené kampaně.“

### J05 [WARNING] U druhého vizuálu ukaž, co se skutečně hledá v GA4

- **Pasáže** „Jedna kampaň Nákupy, dvě umístění“, „Zdroj nahoře odpovídá výchozímu nastavení automatického značení.“ a „Zvolte vlastní vzor názvu kampaně…“
- **Problém.** Nadpis lze číst jako úplný výčet. „Zdroj nahoře“ odkazuje jen na prostorové rozložení a navazující text při čtení od grafiky pojmenovává proměnnou, ale chybí krátký příklad hodnoty, kterou čtenář v GA4 vyhledá.
- **Úprava.** „Dvě ukázky umístění kampaně Nákupy“. Popisek „Při zapnutém automatickém značení s výchozí hodnotou zůstává zdroj v obou případech `seznam`.“ Do vedlejšího textu krátký podmíněný příklad „Když pro tyto kampaně použijete hodnotu `nakupy-{network}` v `utm_campaign`, proklik ze Zboží.cz hledejte v GA4 pod názvem kampaně relace `nakupy-zbozi.cz`.“ V postupu pak odkaž na potvrzení stejné hodnoty ve vlastním měření.

### J06 [TIP] Zjednoduš podmínky při pojmenování režimů Skliku a Heureky

- **Pasáže** „Při nastavení ceny prokliku produktovými skupinami se zapnutým automatickým značením Sklik podle nápovědy použije vlastní automatické značení…“ a „U už zavedeného měření nejdřív využijte existující hodnoty a u změn ověřte dopad s provozovatelem svého řešení.“
- **Problém.** První věta je přetížená předřazenými podmínkami. Druhá používá neurčité „provozovatel svého řešení“ místo osoby, která může ověřit dopad na export nabídek.
- **Úprava.** „Pokud nastavujete cenu prokliku v produktových skupinách a máte zapnuté automatické značení, použije Sklik toto značení i u adres s UTM ve feedu.“ U Heureky „U zavedeného měření nejprve pracujte s hodnotami, které už GA4 zaznamenává. Před změnou adres si se správcem e-shopu nebo feedu ověřte dopad na párování.“

### J07 [TIP] Řekni výsledek pořadí přímo, bez metafory

- **Pasáže** „Který kanál získá relaci?“ a „Médium odpovídá, v pořadí už rozhodla první shoda.“
- **Problém.** Nadpis kanál zosobňuje a popis druhého řádku je zkratkovitý. Při skenování má být vidět přesný důsledek, proč se relace v tomto modelu nezapočte dvakrát.
- **Úprava.** „Do kterého kanálu GA4 zařadí relaci?“ a u druhého řádku „Médium vyhovuje i tomuto pravidlu. Relaci už GA4 zařadil do kanálu Heureka.“

### J08 [WARNING] V kroku a podmínce pojmenuj skutečnou dimenzi nebo konkrétní hodnotu

- **Pasáže** „Přepněte dimenzi na vlastní skupinu kanálů pro relace“, „na stejném období“ a „přidejte také podmínku na označení místa z vašeho nastavení“.
- **Problém.** „Na stejném období“ je nepřirozená vazba. „Označení místa“ může čtenář chápat jako samostatnou dimenzi, i když jde o hodnotu zaznamenanou v konkrétním poli, v ukázce v kampani relace.
- **Úprava.** „Zkontrolujte výsledek za stejné období“ a „V přehledu vyberte vlastní skupinu kanálů jako dimenzi relace. Za stejné období porovnejte její výsledky s výpisem zdrojů, médií a kampaní.“ U kanálu „Pro Zboží.cz se zdrojem `seznam` přidejte ještě podmínku na kampaň, pokud jste do ní zapsali umístění. Použijte přesnou hodnotu ověřenou při kontrole odkazu a v GA4.“

### J09 [TIP] Závěr označ konkrétním přínosem čtení i auditu

- **Pasáže** „vyplatí číst zachycený zdroj a společný základ měření“ a „jak si vstupní stránky vedou přímo ve vyhledávání s AI“.
- **Problém.** Jediné spojení s navazujícím článkem je abstraktní. Výzva navíc může vyznít jako příslib měření výkonu jednotlivých vstupních stránek, přestože produkt popisuje kontrolu připravenosti webu a obsahu odpovědí.
- **Úprava.** „U návštěv z AI také záleží na tom, které relace započítáte. Rozbor podílu ChatGPT ukazuje rozdíl mezi podílem z návštěv od AI asistentů a podílem ze všech relací webu. Pokud chcete zjistit, co o vašem e-shopu říkají AI nástroje a kde webu chybí podklady pro odpovědi, podívejte se na Audit AI viditelnosti.“ Zachovej oba odkazy.

aiseo-blogger / OpenAI Codex
