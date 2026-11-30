# Research — jak-vypnout-gemini-v-telefonu (run 3 série 2, 30. 11. 2026)

Řádek plánu `jak vypnout gemini v telefonu` (první volný). Rozhodnutí Kamila 26. 11. 2026: návod výslovně podle oficiální
nápovědy Gemini (česky, s datem načtení), bez ověření na zařízení a bez tvrzení o tom, co je na obrazovce; kroky připsat
nápovědě. Kategorie tutorial, tag `ai-platformy`.

## Co je ověřeno a čím (Z16)

| Vrstva | Čím | Datum |
|---|---|---|
| **Dokumentace** | Nápověda Gemini „Správa nebo smazání aplikace Gemini na zařízení s Androidem“ (support.google.com/gemini/answer/16938321, `hl=cs` i `hl=en`): odebrání z vypínače (Nastavení → Systém → Gesta → Podržení vypínače; kroky se liší podle zařízení), vypnutí „Ok Google jako klíčové slovo“ (aplikace Gemini → nabídka vlevo → profilová fotka nebo iniciála → Nastavení → Mluvit s Gemini handsfree), zamčený telefon (… → Gemini na obrazovce uzamčení → Používat Gemini bez odemykání), výchozí digitální asistent (Nastavení → Aplikace → Výchozí aplikace → Aplikace digitálního asistenta → Výchozí digitální asistent → jiná aplikace nebo Žádný; u Asistenta i Gemini je vybraná možnost Google), smazání aplikace (odinstalace automaticky nezruší Gemini jako výchozího asistenta), správa Gemini v jiných službách (Zprávy, Chrome, Workspace), **„Na telefonech a tabletech už na Asistenta Google přepnout nelze.“** (EN: „You can no longer switch to Google Assistant on phones and tablets.“). Česká stránka nese upozornění, že může obsahovat obsah přeložený pomocí AI. Nápověda „Správa a smazání historie v aplikacích s Gemini“ (13278892, Android, cs + en): Historie je u 18+ ve výchozím stavu zapnutá; vypnutí (Historie Gemini → Zapnuto → Vypnout nebo Vypnout nastavení a smazat historii); i při vypnuté Historii zůstávají konverzace **přibližně dva měsíce** v účtu (EN „around two months“) a v Historii se nezobrazí; automatické mazání po 18 měsících ve výchozím stavu, volby 3/18/36 měsíců nebo nemazat; při vypnuté Historii dostupné jen některé aplikace. Nápověda „Používání a správa připojených aplikací v Gemini“ (13695044, Android, cs + en): odpojení (Přizpůsobit → Konektory → aplikace → Odpojit); při vypnuté Historii na Androidu jen Asistence pro zařízení, Telefon, Zprávy a WhatsApp; veřejné informace z Vyhledávání Google může Gemini používat vždy. Nápověda „Začínáme s mobilní aplikací Gemini“ (14554984, cs + en): **česká verze ještě obsahuje oddíl „Přepnutí na Asistenta Google“ s postupem přepnutí, anglická verze ho nemá** — nápověda si v možnosti návratu odporuje (česká stránka zároveň používá starší název „aktivita v aplikacích s Gemini“, aktuální stránka 13278892 mluví o Historii); Gemini jako mobilní asistent vyžaduje aplikaci Google jako výchozí asistenční aplikaci; aktivace dotykem (podržení vypínače, tlačítka plochy, přejetí ze spodního rohu); Gemini nahradí Asistenta na spárovaných mobilních zařízeních (hodinky, sluchátka); na chytrých displejích, reproduktorech, televizích, autech a zamčených Pixel Tabletech bude na „Ok Google“ dál odpovídat Asistent Google; „Ok Google“ není dostupné ve všech jazycích a zemích ani na dozorovaných účtech. Nápověda Google Play „Smazání aplikací v zařízení Android“ (13627402) a „Deaktivace aplikací dodaných se zařízením Android“ (13627571): odinstalace přes Obchod Play (profil → Spravovat aplikace a zařízení → Spravovat → aplikace → Odinstalovat; některé kroky jen Android 13+); **některé** předinstalované systémové aplikace smazat nelze, na některých telefonech je lze vypnout, postup sdělí výrobce. Blog Google 14. 3. 2025 „The Assistant experience on mobile is upgrading to Gemini“: v dalších měsících přechod uživatelů, později v roce klasický Asistent na většině mobilních zařízení nedostupný a nepůjde stáhnout; poznámka: u zařízení, která nesplňují minimální požadavky Gemini, se funkce Asistenta „at this time“ nemění (tehdejší plán, ne stav k 30. 11. 2026). | 30. 11. 2026 |
| **Sekundární** | Business Today 6. 8. 2026 (podle e-mailu Googlu): postupné vyřazování Asistenta od 4. 9. 2026, telefony, tablety, hodinky Wear OS, sluchátka a Android Auto promítané z telefonu; citát e-mailu „…you will no longer be able to use or switch back to Google Assistant on your phone, tablet, or paired devices“. | 30. 11. 2026 |
| **Rozhraní** | — (zařízení jsem neověřoval; podle rozhodnutí Kamila se kroky připisují nápovědě) | — |
| **Měření** | GSC aiseo-optimalizace.cz 1. 9.–28. 11. 2026: „jak vypnout ai v telefonu“ 74 zobrazení hlavní URL `jak-vypnout-ai-overview` (pozice 5,5), 0 kliků; „jak vypnout gemini v telefonu“ a „v androidu“ po 2 zobrazeních (pozice 3), „jak vypnout gemini“ 1. Marketing Miner 30. 11. 2026 (cs): „jak vypnout gemini“ 310/měs (−38 % meziročně, vrchol 4/2026), „jak vypnout gemini v telefonu“ 130/měs (+167 %, vrchol 11/2026), „jak odstranit gemini“ 40/měs; 7 dalších variant bez dat (to není nulová poptávka). | 30. 11. 2026 |
| **Nelze ověřit** | (1) přesné názvy položek na konkrétním telefonu — nápověda sama píše, že se liší podle zařízení, a česká stránka může být přeložená pomocí AI; (2) jestli jde Gemini na konkrétním telefonu odinstalovat, nebo jen deaktivovat (systémová aplikace podle výrobce); (3) oficiální seznam zemí a přesné datum vyřazení Asistenta pro Česko — datum 4. 9. 2026 jen ze sekundárního zdroje; (4) co přesně se stane s „Ok Google“ po volbě Žádný jako výchozího asistenta — nápověda to nepopisuje, netvrdím; (5) který z rozporných popisů nápovědy (16938321 × česká 14554984) odpovídá konkrétnímu telefonu — článek rozpor přiznává a návrat neslibuje. | — |

## Teze z plánu proti zdrojům

| Teze | Zjištění | Co píšu |
|---|---|---|
| Google od 4. 9. 2026 nahrazuje Asistenta, vrátit se nedá | stránka ke správě (16938321, cs + en) říká, že přepnout nejde; **česká stránka 14554984 ale postup přepnutí ještě uvádí, anglická ne** (audit 1, nález 1); datum 4. 9. jen sekundárně (Business Today) | připsáno stránce ke správě, rozpor přiznaný, návrat se neslibuje; datum s atribucí |
| Návod podle oficiální nápovědy v češtině | nápověda 16938321 má pět voleb + správu v jiných službách | pět nastavení, kroky připsané nápovědě |
| Rozlišit vypnutí aplikace, výchozího asistenta a AI funkcí v aplikaci Google | nápověda Gemini AI ve Vyhledávání neřeší; Přehled od AI a režim AI jsou funkce Vyhledávání | samostatná sekce s odkazem na `jak-vypnout-ai-overview` |
| NETVRDIT, že jde Asistenta vrátit | potvrzeno | výslovně: přepnout zpět nejde |
| Alphabet: přes 1 mld. měsíčních uživatelů aplikace Gemini | pro návod nepotřebné | nepoužito |

## Podmínky

| Tvrzení | Podmínky | Konzistence | Výjimky | Primární zdroj |
|---|---|---|---|---|
| Gemini lze odebrat z vypínače | Nastavení → Systém → Gesta → Podržení vypínače → jiná akce; aplikace zůstává | volba „Digitální asistent“ otevře výchozího asistenta, takže při Gemini jako výchozím by ho dál spouštěla | kroky se liší podle zařízení; jinak hledat „vypínač“, „boční tlačítko“, „gesto“ | 16938321 |
| „Ok Google“ lze vypnout | v aplikaci Gemini: Nastavení → Mluvit s Gemini handsfree → Ok Google jako klíčové slovo | aplikace i dotykové spouštění zůstanou | „Ok Google“ není dostupné ve všech jazycích a zemích **ani na dozorovaných účtech** (14554984); pro zprovoznění hlasu je třeba zapnuté „Ok Google“ a Voice Match (článek hlas nezprovozňuje) | 16938321, 14554984 |
| Gemini na zamčeném telefonu lze vypnout | Nastavení → Gemini na obrazovce uzamčení → Používat Gemini bez odemykání | když je aktivace hlasem **nebo** dotykem už zastavená, je nutné telefon odemknout **a spustit aplikaci Gemini** (opraveno po auditu 1) | — | 16938321 |
| Výchozího digitálního asistenta lze změnit nebo zrušit | Nastavení → Aplikace → Výchozí aplikace → Aplikace digitálního asistenta → Výchozí digitální asistent → jiná aplikace nebo Žádný | u Asistenta i Gemini je vybraná položka „Google“; Gemini jako mobilní asistent vyžaduje aplikaci Google jako výchozí (14554984) | kroky se liší podle zařízení; hledat „aplikace digitálního asistenta“ | 16938321, 14554984 |
| Aplikaci Gemini lze smazat | podle pokynů ke smazání aplikací v Androidu; Play: profil → Spravovat aplikace a zařízení → Spravovat → Odinstalovat | **odinstalace automaticky nezruší Gemini jako výchozího digitálního asistenta** | **některé** předinstalované systémové aplikace smazat nelze, na některých telefonech je lze vypnout podle výrobce; některé kroky jen Android 13+ | 16938321, Play 13627402, 13627571 |
| Na Asistenta Google přepnout nejde | telefony a tablety (16938321, cs + en) | spárovaná mobilní zařízení (hodinky, sluchátka) dostanou Gemini také | **česká 14554984 ještě uvádí postup přepnutí, anglická ne — rozpor**; chytré displeje, reproduktory, televize, auta, zamčené Pixel Tablety: na „Ok Google“ dál odpovídá Asistent; blog 2025: zařízení pod minimálními požadavky Gemini tehdy beze změny | 16938321, 14554984, blog 14. 3. 2025 |
| Další dotykové zkratky | podle zařízení podržení vypínače, tlačítka plochy, přejetí ze spodního rohu; fungují, když je výchozí asistenční aplikací aplikace Google | nastavení zamčené obrazovky není vypnutím zkratek na odemčeném telefonu | pro vypínač a tlačítko plochy radí nápověda změnit nastavení gest | 14554984, 16938321 |
| Vypnutí Historie | **přihlášení, osobní účet**; Historie Gemini → Zapnuto → Vypnout / Vypnout nastavení a smazat historii; u „18 nebo víc“ výchozí zapnuto | konverzace zůstávají ~2 měsíce v účtu (mimo Historii) | pracovní a školní účty spravuje administrátor Google Workspace, uchovávání nemusí jít změnit ani zjistit | 13278892 |
| Trénování modelů | dvě samostatná nastavení: obsah chatů (text, přílohy) a zvuk, video, sdílení obrazovky z Gemini Live; postup nabídka → Nastavení → Data a ochrana soukromí → Historie → zaškrtnutí → Zapnout/Vypnout | zapnout jdou jen se zapnutou Historií | obsah chatů u osob **starších 18 let** výchozí zapnuto, Gemini Live výchozí vypnuto (hranici 18 let nesjednocovat s Historií) | 13278892 |
| Připojené aplikace | **přihlášení, osobní účet**; Přizpůsobit (případně nejdřív ikona možností) → Konektory → aplikace → ikona možností → Odpojit; dostupnost podle oblasti, jazyka, zařízení, aplikace Gemini a typu účtu | při vypnuté Historii na Androidu jen Asistence pro zařízení, Telefon, Zprávy, WhatsApp (13695044; stránka 13278892 uvádí navíc Gemini Notebook — v obou jazycích, rozpor mezi stránkami, ne překladem; přesný výčet nepíšu); na webu, iOS a hodinkách při vypnuté Historii nic | veřejné informace z Vyhledávání Google odpojení neřídí (Gemini je smí používat vždy) | 13695044, 13278892 |

## Interní odkazy

`/blog/jak-vypnout-ai-overview/` (AI ve Vyhledávání: Přehled od AI a režim AI — přečteno, nápověda Googlu je tam
citovaná s datem; odkaz v sekci o rozlišení). Podle pokynu po vydání doplnit odkaz z `jak-vypnout-ai-overview`: řádek
„Asistent v telefonu“ v první tabulce, odstavec v části o telefonu a FAQ 3.

## CTA

Čtenář je uživatel telefonu, ne majitel webu. Pack (tutorial podle šablony) by byl nabídka mimo dotaz; šablona pro široký
pojem dovoluje bezplatný návod. CTA: most pro majitele webu → `/navod-zdarma/` (podle `navod-zdarma.ts`: homepage pro AI
vyhledávání, PDF 6 stran, wireframe s 10 anotacemi, tři principy, mikro-case před a po, pět typických chyb).

## Audit 1 (Codex, 30. 11. 2026)

OPRAVIT PŘED PUBLIKACÍ: 8 blockerů, 3 varování — vše přijato (vypořádání `vyporadani.md`, plné znění
`audit1-vysledek.md`). Tabulka podmínek doplněna podle auditora (rozpor v nápovědě o návratu, zámek, „některé“ systémové
aplikace, dozorované účty, osobní účet a přihlášení, trénovací nastavení, další dotykové zkratky, poznámka blogu 2025).
