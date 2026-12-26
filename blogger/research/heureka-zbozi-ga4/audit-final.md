# C5 · Závěrečný audit

**Verdikt C4: PUBLIKOVAT.** Všech pět faktických a devět jazykových nálezů je vypořádáno. Zásadní F1 má kladné doověření. Samostatný průchod našel jedno doplnění k dopadu modelového pojmenování kampaní a dva drobné podněty k popiskům. Nové zásadní nálezy 0.

26. 12. 2026 · Posouzený kandidát `tmp/heureka-zbozi-ga4/c4.mdx`, SHA-256 `a31883b0ff5064367f1f871266b869f1974c469de3650eb7f4772dddd0696abe`. Po uzavření [samostatného posouzení](audit-final-samostatne.md) jsem porovnal změny proti návrhu `87b8d0c326eb6fbeb0700f75ad72a78a9ecee1ed811007fc552495f2ef22d328` se záznamy [C2](audit-fakta.md), [C3](audit-jazyk.md), [vypořádáním](vyporadani.md) a [doověřením F1](doovereni-fakta.md). Řádky odkazují na C4.

| Nález | Ověření ve verzi C4 |
|---|---|
| F1 · zásadní | Krátká odpověď na ř. 5 uvádí jednoznačnou uloženou hodnotu. Společný popisek na ř. 80 dává oběma větvím kontext nové měřené relace. Konkrétní ověření po přesměrování a pravidlo pro proklik uvnitř již běžící relace jsou na ř. 156. Úprava odpovídá také doověření F1. |
| F2 | Ř. 119 spojuje ručně rozpoznaný zdroj `seznam` a médium `cpc` s pravidlem Placeného vyhledávání a výslovně řeší přednost jiné shody. Věta hned vedle vysvětluje, proč se stejně mohou vykázat dvě různá umístění. |
| F3 | Ř. 126 rozlišuje dva režimy řízení ceny prokliku, jednu sadu UTM mezi otazníkem a kotvou a případ souběhu značek. Ř. 156 samostatně žádá kontrolu po přesměrování i potvrzení v Akvizici návštěvnosti. |
| F4 | Ř. 121 uvádí vzor `nakupy-{network}` a jeho výsledek, ř. 154 používá ve stejné skupině přesnou shodu zdroje `seznam` a kampaně `nakupy-zbozi.cz`. Jde o konzistentní alternativu k navrženému operátoru „začíná na“. Pro použití odlišného vzoru je třeba přizpůsobit podmínku skutečně zachycené hodnotě. |
| F5 | Titulek na ř. 109 výslovně označuje dvě umístění za příklady. |
| J01 | Popis na ř. 4 a úvod na ř. 69 používají relace. Proklik zůstává pojmem pro úkon uživatele a metrikou ve statistikách Heureky. |
| J02 | Krátká odpověď jmenuje zdroj, médium a kampaň a propojuje uložené údaje s výsledkem. FAQ na ř. 23 vysvětluje, které hodnoty mohou zařazení změnit. |
| J03 | Nadpis na ř. 73 předjímá více možných kanálů. Ř. 80 vysvětluje modelové vstupy a podmínku přiřazení pro obě větve. |
| J04 | Ř. 96 konkrétně vysvětluje pravidlo názvu kampaně a ř. 98 uvádí způsob kontroly zpoplatnění. Původní opakování definice klasifikace bylo vypuštěno. |
| J05 | Nadpis a popisek schématu mají na ř. 109 a 115 místně nezávislý význam. Vedle stojí podmíněná ukázka označení a přesná hodnota k dohledání v GA4. Zpřesnění samostatného popisku je místem C5.2. |
| J06 | Ř. 126 rozděluje podmínky Skliku podle způsobu řízení nabídky. Ř. 128 pojmenovává správce e-shopu nebo feedu jako vhodný kontakt k ověření dopadu na párování. |
| J07 | Ř. 139 se ptá na zařazení relace a ř. 143 říká, že se již započetla do kanálu Heureka. Styl na ř. 56 vypíná původní číslování při použití vlastních značek. Upřesnění režimu skupiny přímo v popisku je místem C5.3. |
| J08 | Krok na ř. 150 jmenuje vlastní skupinu jako dimenzi relace a shodné období. Podmínka na ř. 154 přímo uvádí uloženou dimenzi Název kampaně i přesnou hodnotu. |
| J09 | Závěr na ř. 158 popisuje přínos rozboru ChatGPT jako srovnání různých základů podílu. CTA věcně odpovídá zjištěním, která Audit AI viditelnosti poskytuje. |

Rozdíl mezi operátory u F4 odpovídá změněnému modelu a zachovává konkrétní, ověřitelnou podmínku.

## Vlastní nálezy C5

- **C5.1 · [WARNING] Dopad modelu `nakupy-{network}` na názvy jednotlivých kampaní.** Vzor seskupuje kampaně stejného umístění. Pokud má přehled rozlišit i jednotlivé kampaně podle názvu, musí jejich označení zůstat součástí hodnoty a podmínka se mu musí přizpůsobit. [Značení Skliku](https://napoveda.sklik.cz/mereni-uspesnosti/sledovaci-url/automaticke-tagovani-cilovych-url/) · [Doporučení GA4 pro názvy kampaní](https://support.google.com/analytics/answer/10917952?hl=cs)
- **C5.2 · [TIP] U schématu Zboží.cz vymez použití výchozího zdroje.** Stejná výchozí hodnota v diagramu patří ke dvěma modelovým odkazům a může se lišit, pokud ji nese feed při řízení ceny prokliku tímto feedem. [Značení kampaní Nákupy](https://napoveda.sklik.cz/mereni-uspesnosti/sledovaci-url/automaticke-tagovani-cilovych-url/)
- **C5.3 · [TIP] Nad pořadím uveď vlastní skupinu.** Titulek nebo popisek modelu může přímo pojmenovat vlastní skupinu, v níž rozhoduje první shoda. [Vlastní skupiny kanálů](https://support.google.com/analytics/answer/13051316?hl=cs)

## Cílené ověření finální verze

**Verdikt: PUBLIKOVAT.** Kontrola `tmp/heureka-zbozi-ga4/final.mdx`, SHA-256 `00959c74c268282aec799edb15049cd52d05cee5b34df57d6b76158353cf7ee3`. Porovnání s posouzenou verzí C4 potvrzuje zapracování všech tří bodů.

- **C5.1 · Opraveno.** Odstavec za modelem vysvětluje, že prokliky kampaní Nákupy na Zboží.cz pod zadaným vzorem sdílejí jméno kampaně v GA4. Zachování individuálních názvů řeší proměnná `{campaign}` a podmínka vycházející ze společné části ověřených hodnot. Přesná shoda v třetí části je výslovně podmíněna původním modelem.
- **C5.2 · Opraveno.** Popisek druhého schématu označuje společný výchozí zdroj jako předpoklad ukázky. Odstavec o ceně řízené feedem popisuje, kdy se v odkazu zachovají jeho původní hodnoty.
- **C5.3 · Opraveno.** Titulek třetího schématu přímo uvádí vlastní skupinu. Barevné zvýraznění má textový ekvivalent v popisu výsledku.

Finální diff dále potvrzuje, že štítek Nepřiřazeno výslovně vyžaduje absenci shody s pravidlem. Vizuály v tomto auditu posouzeny podle MDX a CSS. Vykreslení se kontroluje samostatně v prohlížeči.

aiseo-blogger / OpenAI Codex
