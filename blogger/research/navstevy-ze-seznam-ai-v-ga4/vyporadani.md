# Vypořádání auditů — navstevy-ze-seznam-ai-v-ga4 (30. 11. 2026)

## Audit 1 (Codex, osa fakta) — OPRAVIT PŘED PUBLIKACÍ

8 blockerů, 3 varování, 1 tip. Všechny nálezy ověřeny proti `zdroje/` a přijaty, převážně zněním auditora převedeným do
1. osoby j. č. (článek je tak psaný). Čísla tabulky auditor potvrdil. Každé místo níže ověřeno po opravě v článku.

### Zapracováno

| # | Závažnost | Nález | Co se změnilo (kde) |
|---|---|---|---|
| 1 | BLOCKER | Absence Seznamu mezi příklady ≠ doklad, že návštěvy ze Seznam AI do AI Assistant nepatří | `description` zněním auditora; `answer` nově „relace bez vlastního kanálu… v našem exportu za září až listopad 2026 v něm žádný zdroj se Seznamem nebyl“; FAQ 1 s otázkou „Patří návštěvy ze Seznam AI v GA4 do kanálu AI Assistant?“ a odpovědí zněním auditora; první bod shrnutí zněním auditora; úvod „V kanálu AI Assistant nebyla v exportu žádná relace se zdrojem obsahujícím „seznam““; v sekci kanálů doplněno „příklady ale nejsou úplný výčet“ |
| 2 | BLOCKER | Popisy rozhraní bez ověření UI | vypuštěno „v detailu firmy se zobrazí adresa bez proměnných“ a umístění v administraci (krok 1 Stepperu zněním auditora: role Editor nebo vyšší na úrovni služby, kopie existující skupiny); tabulka „v exportu je klíčové slovo (not provided)“; odstavec o `sessionManualTerm` zněním auditora; slib „uvidíte i relace od července 2025“ nahrazen podle nálezu 5 |
| 3 | BLOCKER | Partnerské UTM bez podmínek | odstavec zněním auditora (standardní partner bez služeb neimplementuje, zachovat UTM pro skript SSP, dostupný výdejový skript, jen reklama Seznamu); „Pokud využíváte některou z uvedených partnerských služeb a parametry se zachovají…“; FAQ 4 doplněno o zachování parametrů; shrnutí „jen se zachovanými parametry v URL“ |
| 4 | BLOCKER | „Stačí nad Organic Search“ a „kanál pod ním zůstane prázdný“ | odstavec zněním auditora (první odpovídající kanál, před všechny kanály, které by relace zachytily; u `seznam_distribuce` zařazení neznáme); krok 3 Stepperu přepsán; FAQ 6 („před všechny kanály, které by stejné relace zachytily“) |
| 5 | BLOCKER | Neomezené zpětné použití skupiny | krok 4 Stepperu zněním auditora (podporované přehledy, dostupná data, segmenty a průzkumy; ne v přehledu cest ke klíčovým událostem; publika a primární skupina jen dopředu); věta o API exportu a historii; FAQ 6 „v podporovaných přehledech… na dostupná data“ |
| 6 | BLOCKER | Lupa bez podmínek výběru dotazů | odstavec zněním auditora (23. 1. 2025, postupné nasazování, primárně neinzertní vysoce informační dotazy bez jiné přímé odpovědi, historický popis) |
| 7 | BLOCKER | „Organic Search slučuje všechny zdroje ze seznamu vyhledávačů“ | text karty 01 zněním auditora (co v našem exportu kanál zahrnoval, `seznam / cpc` v placeném vyhledávání) |
| 8 | BLOCKER | Šablona nezaručuje hledanou frázi, 66 relací bez hodnot, „většinou“ nedoloženo | odstavec o exportu `ppd` a Insight zněním auditora; ##NAZEV## doplněno o kombinaci |
| 9 | WARNING | „Nikde nepopisuje“ a UTM jako průkaz původu | úvod „jehož vysvětlení jsem v nápovědě nenašel“; sekce `sum` zněním auditora; FAQ 2 a 3; `ppd` „odpovídá příkladu… volitelné hodnoty, ne jednoznačný důkaz původu ani označení AI“; karta 02 (fix i text) a 03; H2 „ppd odpovídá šabloně Firmy.cz“, „sum — v datech je, vysvětlení jsem nenašel“ |
| 10 | WARNING | Tvrzení o robots.txt bez přiloženého záznamu | věta o robots.txt vypuštěna, nahrazena zněním auditora („Souhrny ani adresy odkazů z nich jsem přímo netestoval…“); poznámka v research zůstává jako pozorování z 30. 11. 2026 |
| 11 | WARNING | „Čtyři zdroje“ jsou tři zdroje | H2 „čtyři kombinace zdroje a média v organickém vyhledávání“ |
| 12 | TIP | Hranice časové řady a období příkladů | odstavec zněním auditora (řada od 1. 1. 2025, listopad do 29. 11., příklady z exportu 1. 1.–29. 11. 2026) |

**Tabulka podmínek** v `research.md` doplněna ve všech šesti bodech auditora; přidána část „Meze měření“.

### Nezapracováno + důvod

| Návrh auditora | Proč jinak |
|---|---|
| Text v 1. osobě množného čísla („jsme nenašli“, „neslibujeme“) | článek je psaný v 1. osobě j. č.; sjednoceno („jsem nenašel“, „neslibuji“); „Vedeme ho jako samostatnou skupinu“ ponecháno v množném čísle, jde o praxi našeho e-shopu |

### Jazykový průchod

Mechanický checker (`jazyk-check.py`, slovník v74): draft 16 nálezů (všechny „Organic Search“ → organické vyhledávání);
opraveno českým názvem kanálu v textu a `Organic Search` v zpětných apostrofech tam, kde jde o popisek GA4; po opravách 0.
LLM průchod ze skillu se nepoužívá (OpenAI API vypnuté rozhodnutím z 30. 10. 2026); náhradou jazykový audit kola 2.

**Z17 grep po opravách** (Python): „nikde nepopisuje“, „Význam média sum v nápovědě Seznamu není“, „GA4 nemá pro Seznam AI
samostatný kanál“, „Samostatný kanál pro Seznam AI GA4 nemá“, „neoznačí samostatným kanálem“, „Proč GA4 neukazuje návštěvy
ze Seznam AI“, „v detailu firmy se zobrazí“, „zobrazíte je v průzkumu“, „takže uvidíte i relace“, „GA4 ukazuje jako (not
provided)“, „robots.txt“, „čtyři zdroje v organickém“, „slučuje všechny zdroje“, „stačí přidat kanály nad“, „zůstal prázdný“,
„hlavně u informačních dotazů“, „většinou název naší firmy“, „pošle i hledanou frázi“, „Pokud jste partner,“, „znamená šablonu
Firmy.cz“, „si firma do šablony opsala“, „použít i na starší data“, „v části se skupinami kanálů“, „Do kanálu AI Assistant
nespadla“ — 0 výskytů. `kontrola-komponent` 0, `answer` 54 slov, `description` 150 znaků.

## Audit 2 (Codex, osa jazyk a struktura) — OPRAVIT PŘED PUBLIKACÍ

2 blockery, 7 varování, 2 tipy. Kontrola vypořádání kola 1: 10 z 12 vypořádáno, 2 částečně (č. 1 a 9 → blockery 1 a 2 tohoto
kola); bod „Nezapracováno + důvod“ auditor přijal. Vše přijato doslovně.

| # | Závažnost | Nález | Co se změnilo (kde) |
|---|---|---|---|
| 1 | BLOCKER | `answer` „relace bez vlastního kanálu“ (zbytek kola 1, č. 1) | `answer` zněním auditora („Návštěvnost ze Seznam AI tvoří návštěvy webu po přechodu z AI funkcí Seznamu. Export… jejich počet neurčuje…“), 49 slov |
| 2 | BLOCKER | „nápověda nevysvětluje“ v `answer` a „prokliky přes šablonu Firmy.cz“ v úvodu (zbytek kola 1, č. 9) | `answer` viz č. 1; oba odstavce úvodu zněním auditora (pět kombinací, pošta v organickém vyhledávání se šesti nákupy proti pěti, ilustrace z jednoho e-shopu) |
| 3 | WARNING | FAQ 3, 5, 6 nesebestačné | všechny tři zněním auditora |
| 4 | WARNING | Proměnné šablony v jednom souvětí, opakování v Insightu | seznam čtyř proměnných a závěrečný odstavec zněním auditora; obsah Insightu zněním auditora |
| 5 | WARNING | Odstavec o médiu sum bez členění | tři odstavce zněním auditora (závěr, časová řada, příklady s vlastním obdobím) |
| 6 | WARNING | Dvojí „kanál“ v partnerské sekci, nahuštěné podmínky | věta o distribučních službách a `utm_campaign`; odstavec s podmínkami zněním auditora; staré hodnoty samostatným odstavcem |
| 7 | WARNING | Stepper s opakovanou atribucí, poslední krok přeplněný | úvodní věta „Postup a jeho omezení vycházejí z nápovědy GA4:“; čtyři kroky zněním auditora; nový H3 „Kde lze vlastní skupinu kanálů použít zpětně“ se třemi odrážkami |
| 8 | WARNING | Dva H2 bez pointy | „…u Seznamu rozhoduje první shoda“, „…ppd ani sum samy nedokládají návštěvu z AI“ |
| 9 | WARNING | Nadpis karty 01 neodpovídá textu | `title` „Brát celý kanál organického vyhledávání jako výsledky Seznamu nebo AI“ |
| 10 | TIP | Druhý odkaz se stejným popiskem | „Obecný [postup vytvoření vlastní skupiny kanálů v GA4](/blog/ai-navstevnost-konverze/) popisuje samostatný článek.“ |
| 11 | TIP | CTA bez přímé výzvy | odstavec zněním auditora („Chcete ověřit připravenost webu pro Seznam AI? Objednejte si [Audit AI viditelnosti](/audit/) za 3 600 Kč bez DPH…“); cena mimo text odkazu |

**Z17 grep po opravách** (Python): „relace bez vlastního kanálu“, „nápověda Seznamu nevysvětluje“, „prokliky přes šablonu Firmy.cz“,
„Brát celý seznam / organic“, „Seznam rozdělený na části“, „shrnutí ve třech bodech“, „a kanál určuje kampaň“, „Počítejte
s omezeními zpětného použití“, „Založte skupinu jako kopii existující“, „Chcete vědět, jestli vás Seznam AI“, „Proměnná ##ZDROJ##
se nahradí“, „nikde“ — 0 výskytů. `jazyk-check` 0, `kontrola-komponent` 0, `answer` 49 slov.

## C5b (Codex, vlákno auditora 1)

Všech 12 oprav kola 1 **OBSTOJÍ**; nové části (`answer` s definicí, úvod se šesti nákupy z pošty proti pěti, H3 o zpětném
použití, CTA proti `audit.ts`) obstojí, nový [BLOCKER] žádný. Plné znění `c5b-vysledek.md`.
