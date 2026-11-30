# Vypořádání auditů — jak-vypnout-gemini-v-telefonu (30. 11. 2026)

## Audit 1 (Codex, osa fakta) — OPRAVIT PŘED PUBLIKACÍ

8 blockerů, 3 varování. Všechny nálezy ověřeny proti `zdroje/` a přijaty. Každé místo níže ověřeno po opravě v článku
(Python grep na staré formulace, viz konec).

### Zapracováno

| # | Závažnost | Nález | Co se změnilo (kde) |
|---|---|---|---|
| 1 | BLOCKER | Návrat k Asistentovi: česká stránka 14554984 ještě uvádí postup přepnutí, anglická ne — článek prezentoval nápovědu jako jednotnou | H2 „Asistent Google — co nápověda říká o návratu“ (návrh auditora); odstavec zněním auditora upraveným do 1. osoby j. č. (stránka ke správě, načtená 30. 11. 2026, cs i en: přepnout nelze; česká „Začínáme“ postup ještě obsahuje, anglická ne; „Nápověda si tedy odporuje“; návod návrat neslibuje; na telefonu neověřeno); FAQ 1 s týmž rozporem; chyba 02 a první bod shrnutí podle návrhu auditora. **`answer`:** místo auditorovy věty „podklady si v možnosti návratu odporují“ připsání konkrétní stránce („podle nápovědy ke správě Gemini“) — limit 60 slov; rozpor je v těle, FAQ 1, chybě 02 a shrnutí. **`title`** změněn z „…co jde a co se vrátit nedá“ na „…co nabízí nápověda Googlu“ (kategorický závěr v nadpisu). **`description`** připisuje tvrzení stránce ke správě. |
| 2 | BLOCKER | Dokumentace podaná jako stav rozhraní (výchozí položka Google, FAQ k „Ok Google“, postupy Historie a Konektorů) | odstavec o výchozím asistentovi zněním auditora („Nápověda uvádí, že … odpovídá … položka Google; jde o popis nápovědy, ne o ověřený stav vašeho telefonu“); FAQ 4 začíná „Podle české nápovědy ke správě Gemini…“; Historie „Česká nápověda pro vypnutí Historie uvádí tento postup:“; Konektory zněním auditora („Česká nápověda uvádí cestu Přizpůsobit → Konektory; když možnost Přizpůsobit chybí, doporučuje…; Pro odpojení pak uvádí…“) |
| 3 | BLOCKER | „Ok Google“ bez podmínek dostupnosti | věta pod tabulkou a FAQ 4: „není dostupné ve všech jazycích a zemích ani na dozorovaných účtech“; v `answer`, úvodu a shrnutí „dostupné „Ok Google““ / „dostupné aktivace“ |
| 4 | BLOCKER | Zamčený telefon: chybí nutnost odemknout a otevřít aplikaci | buňka „Co zůstane“: „je-li aktivace hlasem nebo dotykem už zastavená, je podle nápovědy nutné telefon odemknout a otevřít aplikaci Gemini“; research opraven z „hlasem i dotykem“ |
| 5 | BLOCKER | Postupy pro osobní účet bez vymezení | úvod sekce Historie zněním auditora (přihlášení, osobní účet, pracovní a školní účet spravuje administrátor, uchovávání nemusí jít změnit ani zjistit, pro připojené aplikace samostatné pokyny); FAQ 5 „Pro přihlášený osobní účet nápověda uvádí…“ + věta o administrátorovi |
| 6 | BLOCKER | Připojené aplikace bez omezení dostupnosti, kategorické „nezastaví“ | odstavce zněním auditora (dostupnost podle oblasti, jazyka, zařízení, aplikace Gemini, typu účtu; Telefon, Zprávy a WhatsApp i s vypnutou Historií, „pokud jsou pro vás dostupné a připojené“; „Vypnutí Historie proto neberte jako zákaz těchto propojení“) |
| 7 | BLOCKER | „Předinstalované systémové aplikace smazat nelze“ (všechny) a popis slibující smazání | krok 4 Stepperu zněním auditora („nelze smazat některé…“, ověřit v podpoře výrobce); úvod „některé předinstalované aplikace smazat nejde“; FAQ 3 „Některé předinstalované systémové aplikace smazat nejde“; tabulka „pokud to telefon dovolí“; `description` „kdy jde aplikaci smazat“ |
| 8 | BLOCKER | „Stačí“ tři nastavení — chybí další dotykové zkratky | úvod: „záleží na tom, jak se Gemini nechtěně spouští… podle zařízení ale uvádí i další dotykové zkratky, třeba podržení tlačítka plochy nebo přejetí ze spodního rohu“; věta pod tabulkou o zkratkách a nastavení gest; nová chyba 04 „Spoléhat jen na vypínač a zamčenou obrazovku“; druhý bod shrnutí zněním auditora |
| 9 | WARNING | Mazání dne a položky jiným prvkem než období | odstavec zněním auditora (Smazat nad historií → Za celou dobu / Poslední hodina / Poslední den / Vlastní období; „Smazat veškerou historii z“ s datem vedle dne; Smazat položku historie vedle položky) — hranaté závorky „[den]“ nahrazeny slovy kvůli MDX |
| 10 | WARNING | Pořadí autora vydávané za pořadí nápovědy | „Nápověda nabízí pět možností podle toho, co chcete změnit…“; „Z postupů nápovědy Gemini a Google Play doporučuji tohle pořadí…“; krok 2 Stepperu „Podle potřeby upravte vypínač“ zněním auditora |
| 11 | WARNING | Vymezení AI ve Vyhledávání bez přímého dokladu | úvod (druhý odstavec), sekce „Gemini v jiných službách a AI ve Vyhledávání — kam tenhle návod nesahá“ a FAQ 6 zněním auditora („Popsané postupy nevydávám za návod k vypnutí Přehledu od AI nebo režimu AI…“) |

**Navíc z auditorovy kontroly tabulky podmínek (bod 6):** nová podsekce „Trénování modelů“ — obsah chatů u osob starších 18 let
výchozí zapnuto, Gemini Live výchozí vypnuto, obojí jde zapnout jen se zapnutou Historií, postup podle nápovědy (13278892).
Poznámka blogu z 14. 3. 2025 o zařízeních pod minimálními požadavky Gemini doplněna do odstavce o oznámení jako tehdejší
plán. Tabulka podmínek v `research.md` doplněna ve všech devíti bodech auditora.

### Nezapracováno + důvod

| Návrh auditora | Proč jinak |
|---|---|
| `answer`: „tento návod popisuje omezení Gemini podle stránky nápovědy ke správě aplikace; podklady si v možnosti návratu k Asistentovi odporují“ | `answer` má limit 60 slov a musí stát samostatně; místo věty o rozporu připisuje tvrzení konkrétní stránce („podle nápovědy ke správě Gemini“), což je přesně doložená vrstva. Rozpor je přiznaný v těle, FAQ 1, chybě 02 a shrnutí. |
| Text v 1. osobě množného čísla („jsme neověřovali“) | článek je psaný v 1. osobě jednotného čísla („přebírám“, „neověřoval“); sjednoceno |

### Jazykový průchod

Mechanický checker (`jazyk-check.py`, slovník v74, 276 pravidel): draft 0 nálezů, po opravách 0 nálezů (2 284 slov).
LLM průchod ze skillu se nepoužívá (OpenAI API vypnuté rozhodnutím z 30. 10. 2026); náhradou je jazykový audit kola 2.

**Z17 grep po opravách** (Python): „jedinou větu“, „Starší návody, které radí“, „nepomohou“, „stačí ho odebrat“,
„Předinstalované systémové aplikace smazat nelze“, „je v seznamu vybraná položka“, „od nejmírnějšího“, „v tomhle pořadí:“,
„nezastaví“, „jsou funkce Vyhledávání Google, ne aplikace“, „po odemčení telefonu |“, „aplikaci smažete.“, „co se vrátit
nedá“, „Proti nechtěnému spouštění stačí“, „hlasem i dotykem“, „se už nevrátí“, „Odpojíte je v aplikaci Gemini přes“ — 0 výskytů.
`kontrola-komponent` 0, `answer` 58 slov, `title` 56 znaků, `seoTitle` 54, `description` 149.

## Audit 2 (Codex, osa jazyk a struktura) — OPRAVIT PŘED PUBLIKACÍ

2 blockery, 6 varování, 1 tip. Kontrola vypořádání kola 1: 9 z 11 vypořádáno, 2 částečně (č. 3 a 7 → blockery 1 a 2 tohoto
kola); obě odchylky v části „Nezapracováno + důvod“ auditor přijal. Vše přijato, převážně doslovně.

### Zapracováno

| # | Závažnost | Nález | Co se změnilo (kde) |
|---|---|---|---|
| 1 | BLOCKER | Shrnutí: „hlasem“ bez omezení dostupnosti (zbytek kola 1, č. 3) | druhý bod shrnutí zněním auditora („dostupnou aktivací „Ok Google“… není dostupné ve všech jazycích a zemích ani na dozorovaných účtech…“) |
| 2 | BLOCKER | Karta 01: nepodmíněné „pak aplikaci smažte“ (zbytek kola 1, č. 7) | `fix` zněním auditora („…; aplikaci smažte, pokud to váš telefon dovolí.“); navíc H2 „…pak odinstalace“ → „…pak smazání nebo deaktivace“ (stejný kmen, Z17) |
| 3 | WARNING | Úvod opakuje `answer`, praktický výběr až za historií přechodu | první odstavec úvodu zněním auditora („Všimněte si, kdy se Gemini… v tabulce vyberte odpovídající situaci…“); sekce „Asistent Google — co nápověda říká o návratu“ přesunuta celá za tabulku a odstavec o výchozím asistentovi, rozpor i podmínky zařízení beze změny; věta pod tabulkou zkrácena o výčet zkratek (je nově v úvodu), podmínka „pro případ, kdy je výchozí asistenční aplikací aplikace Google“ a rada ke gestům zůstaly |
| 4 | WARNING | Podmínka zamčeného telefonu schovaná v buňce | buňka „aplikace Gemini; podmínka použití je pod tabulkou“ + poznámka **Zamčený telefon:** zněním auditora („hlasem nebo dotykem… odemknout a otevřít aplikaci Gemini“) |
| 5 | WARNING | Hutné odstavce Historie, trénování, Konektory | všechny tři zněním auditora: číslované postupy, odrážky pro dvě trénovací nastavení, oddělený důsledek („Vypnutí neznamená okamžité odstranění konverzací.“); atribuce zachována, hranice „starších 18 let“ × „od 18 let“ nesjednocena |
| 6 | WARNING | FAQ 2 a 6 bez vlastního vymezení | obě odpovědi zněním auditora |
| 7 | WARNING | CTA žargonem („wireframe“, „z druhé strany“) | H2 a odstavec zněním auditora; odkaz „Stáhněte návod zdarma (PDF za e-mail)“ — vypuštěno „AI SEO“ z auditorova „Stáhněte AI SEO návod zdarma“, protože produkt se jmenuje „Návod zdarma: homepage pro AI vyhledávání“ a šablona CTA zní „Stáhněte návod zdarma“ |
| 8 | WARNING | H2 tabulky bez Gemini | „Vypnutí Gemini — pět možností podle toho, co chcete změnit“ |
| 9 | TIP | Čtyři atribuce v odstavci o výchozím asistentovi | odstavec zněním auditora |

### Nezapracováno + důvod

| Návrh auditora | Proč jinak |
|---|---|
| Text odkazu „Stáhněte AI SEO návod zdarma (PDF za e-mail)“ | „AI SEO návod“ není název produktu; drženo „Stáhněte návod zdarma (PDF za e-mail)“ podle šablony CTA a `navod-zdarma.ts` |

**Z17 grep po opravách** (Python): „pak aplikaci smažte“, „omezení spouštění vypínačem, hlasem a“, „Pět možností</span> z nápovědy“,
„Řešíte Gemini z druhé strany“, „Podle nápovědy otevřete Nastavení“, „Postupy z tohoto návodu pocházejí“, „Česká nápověda pro
vypnutí Historie uvádí tento postup“, „Pro odpojení pak uvádí vyhledání aplikace“, „Které nastavení zvolit“, „wireframu“,
„Výchozí digitální asistent je podle nápovědy“, „Druhá strana:“, „pak odinstalace“ — 0 výskytů. Všechny výskyty kmene
„smaz/odinstal“ prošlé ručně: smazání aplikace všude s podmínkou („pokud to telefon dovolí“, „kdy jde“, „některé…“).
`jazyk-check` 0 (2 270 slov), `kontrola-komponent` 0, `answer` 58 slov.

## C5b (Codex, vlákno auditora 1)

Všech 11 oprav kola 1 **OBSTOJÍ**; nové části (dvě trénovací nastavení a cesta k vypnutí, věta o zařízeních pod minimálními
požadavky Gemini z oznámení 14. 3. 2025, CTA proti `navod-zdarma.ts`) obstojí, nový [BLOCKER] žádný. Auditor přijal i stručnou
atribuci v `answer` bez zopakování rozporu. Plné znění `c5b-vysledek.md`.
