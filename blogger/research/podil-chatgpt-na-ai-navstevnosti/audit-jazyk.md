# C3 — Podíl ChatGPT na návštěvnosti z AI

25. 12. 2026 · aiseo-blogger / OpenAI Codex

Vstup `tmp/podil-chatgpt-na-ai-navstevnosti/audit-input.mdx`, SHA-256 `ba2a833212066cd8bcf76aa49752b7132ebfb50be50bc8546084948565066b8b`. Kontrola zahrnuje frontmatter, text, popisky grafiky, oba stavy přepínače a instrukce pro GA4. Řádky odkazují na tento vstup. Slovníková kontrola vrátila 0 nálezů i přes dvě chyby ve skloňování níže.

## Metadata, úvod a FAQ

1. **[WARNING] významové · ř. 4**
   - Pasáž „Proč Statcounter v Česku zaznamenal 9,79 % a DataDome 95,3 % ve vzorku maloobchodu.“
   - Samotná procenta v úryvku vypadají jako odhady stejného podílu. Čtenář neví, zda jde o návštěvy, nákupní relace nebo objednávky.
   - Přepis „Proč se liší podíly ChatGPT ve statistikách příchodů a nákupních relací z AI? Spočítejte si v GA4 podíl mezi relacemi od AI asistentů i v celém provozu webu.“

2. **[TIP] drobné · ř. 5, 64 a 68**
   - Pasáže „vyjadřuje, kolik zaznamenaných příchodů“, „odkud příchod měříte a co dáte do jmenovatele“, „Co měří Statcounter a co vzorky z Black Friday?“
   - Podíl vyjadřuje část celku. První věta úvodu může rovnou pojmenovat, proč mají uvedená měření jiný základ. Vzorek je předmětem měření a v nadpisu by neměl působit jako jeho původce.
   - Přepis definice „Podíl ChatGPT na návštěvnosti z AI říká, jaká část zaznamenaných příchodů od AI asistentů připadá na ChatGPT.“ Úvod „Český přehled Statcounteru sleduje zaznamenané příchody od AI chatbotů. DataDome a Triple Whale pracují s maloobchodními daty kolem Black Friday. Při čtení jejich podílů si všímejte hlavně toho, jestli počítají příchody, relace nebo objednávky.“ Nadpis „Jak se liší český přehled Statcounteru od měření kolem Black Friday?“

3. **[WARNING] významové · ř. 22–25**
   - Pasáže „Už v Česku přivádí Gemini víc návštěv než ChatGPT?“, „Podklad tvoří data jeho síť maloobchodních webů“, „potřebujete počet všech relací stejného vzorku“.
   - Pořadí v českém přehledu není výsledek pro všechny české weby. Ve druhé odpovědi chybí vedle opravy pádu také čitatel. Samotný počet všech relací nestačí k převodu podílu.
   - Přepis otázky „Předstihl Gemini ChatGPT v českém přehledu Statcounteru?“ Druhá odpověď „Podíl 95,3 % uvádí DataDome mezi zaznamenanými nákupními relacemi od AI asistentů ve své síti maloobchodních webů kolem Black Friday 2026. K výpočtu podílu na všech návštěvách potřebujete počet relací z ChatGPT i celkový počet relací ze stejných webů a období.“

4. **[TIP] drobné · ř. 26–27**
   - Pasáž „Proč může GA4 rozpoznat ChatGPT i při chybějícím referreru?“
   - Český význam odborného výrazu je dostupný až v odpovědi. Přesná hodnota parametru čtenáři pomůže poznat ji v adrese.
   - Přepis „Jak může GA4 poznat ChatGPT, když chybí údaj o odkazující stránce?“ Odpověď „Je-li v cílové adrese `utm_source=chatgpt.com` a GA4 ho zachytí, může podle něj přiřadit relaci k ChatGPT. Nástroj závislý na údaji o odkazující stránce tento příchod bez něj nerozpozná.“

## Tři měření a jejich vizuální srovnání

5. **[WARNING] významové · ř. 75–81**
   - Pasáže „Každé procento má jiný vzorek nebo jiný základ výpočtu“, „Zaznamenané příchody od AI chatbotů“, „Nákupní relace z AI okolo Black Friday“, „Objednávky po neplaceném prokliku z AI“.
   - Popisky mají být srozumitelné přímo vedle čísel. Odlišení příchodů, relací a objednávek je pro správné přečtení grafiky důležitější než rozdíl mezi procenty. „Nákupní relace“ může bez kontextu vyznít jako relace zakončená objednávkou.
   - Přepis podnadpisu „Podíl ChatGPT. Řádky se liší vzorkem, obdobím nebo jednotkou.“ Pro jednotlivé podíly „Ze zaznamenaných příchodů od AI chatbotů“, „Z relací, které AI asistenti přivedli na maloobchodní weby ve vzorku“ a „Z objednávek po neplaceném kliknutí z AI“. Ke Statcounteru je vhodné v popisku připojit podmínku „Rozpoznáno podle údaje o odkazující stránce.“ U DataDome zachovejte období doložené zdrojem.

6. **[WARNING] významové · ř. 86–88**
   - Pasáže „Podle provozovatele jej mnoho odkazů z ChatGPT od října nepředávalo“, „může se z podílu vytratit“, „DataDome čerpá ze své síť“.
   - Zájmeno a metafora znesnadňují porozumění tomu, co přesně statistika ztratila. U DataDome je chybný pád. Triple Whale spojuje dvě samostatná sdělení do dlouhé věty.
   - Přepis „Podle Statcounteru od října u mnoha prokliků z ChatGPT chyběl údaj o odkazující stránce. Statcounter tak tyto příchody nemusel přiřadit k ChatGPT. Z podílů samotných nelze zjistit, kolik takových příchodů bylo.“ Dále „DataDome vychází z dat své sítě maloobchodních webů. Triple Whale počítá objednávky po neplacených kliknutích z AI a placené reklamy hodnotí zvlášť.“

## Přepínač a výpočet

7. **[WARNING] významové · ř. 99–121**
   - Pasáže „Stejných 36 relací z ChatGPT“, „Jen relace z AI“, „36 ze 40 relací z AI“, „36 z 10 000 relací webu“, „který asistent má největší váhu“.
   - Hodnoty `36 ÷ 40 × 100 = 90 %` a `36 ÷ 10 000 × 100 = 0,36 %` odpovídají údajům ve zdroji. Ze samotného podílu ChatGPT však obecně neplyne pořadí ostatních asistentů. V prvním stavu není na štítku poznat, že skupina zahrnuje zdroje, které měření rozpoznalo podle zvoleného pravidla.
   - Přepis titulku „Modelový příklad se 36 relacemi z ChatGPT“. Štítky „Od AI asistentů“ a „Všechny relace“. První panel „36 ze 40 rozpoznaných relací od AI asistentů“, druhý „36 z 10 000 zaznamenaných relací webu“. Stejný význam má být v přístupném názvu i v lineární větě pod přepínačem. Přepis výkladu „První podíl ukazuje roli ChatGPT mezi rozpoznanými AI asistenty. Druhý ukazuje, jaká část všech zaznamenaných relací webu připadá na těch samých 36 relací.“ U obou čísel zachovejte jejich základ výpočtu i v textu dostupném bez obsluhy přepínače.

## Signály a postup v GA4

8. **[TIP] drobné · ř. 134–140**
   - Pasáže „Odkazující stránka uvádí ChatGPT“, „Adresa nese utm_source=chatgpt.com“, „Z těchto údajů samotných původ neurčíte.“
   - Popisky mohou říct, kde čtenář uvidí hodnotu, kdo údaj předává a co přesně umí analytika rozlišit. Formulace při absenci obou signálů nemusí naznačovat konkrétní zařazení do kanálu.
   - Přepis „Prohlížeč předá `chatgpt.com` jako odkazující web.“ Druhý řádek „V cílové adrese zůstane `utm_source=chatgpt.com` a GA4 ho zachytí.“ Třetí řádek „Oba údaje chybějí. Podle těchto signálů příchod k ChatGPT nepřiřadíte.“

9. **[WARNING] významové · ř. 143–144**
   - Pasáže „U relací vycházejte ze Zdroje relace“, „doložené placené kampaně vyhodnoťte samostatně“.
   - Oddělte dimenzi od metriky. Čtenář potřebuje vědět, zda při výpočtu pracuje se všemi příchody, nebo jen s neplacenými. V druhém případě má použít stejné pravidlo pro ChatGPT i ostatní asistenty.
   - Přepis „V přehledu Akvizice návštěvnosti vyberte období, dimenzi Zdroj relace a metriku Relace. Pro rozlišení kampaní použijte i médium nebo kampaň relace.“ Dále „Zapište si, které zdroje zahrnujete mezi AI asistenty. Zkontrolujte i `chatgpt.com` mimo výchozí kanál AI asistent. Pokud počítáte jen neplacené příchody, oddělte doložené placené kampaně stejným pravidlem u všech zahrnutých asistentů a rozsah výpočtu u výsledku uveďte.“

10. **[WARNING] významové · ř. 145 a 149**
    - Pasáže „Uložte oba jmenovatele“, „Pokud z vybrané skupiny nemáte žádné relace, podíl z ní nepočítejte“.
    - Postup má čtenáře dovést od tří počtů ke dvěma podílům. U nulových hodnot je rozdíl mezi situací, kdy web nezaznamenal žádnou relaci z ChatGPT, a situací, kdy je nulový základ výpočtu.
    - Přepis nadpisu kroku „Spočítejte oba podíly“. Text „Počet relací z ChatGPT vydělte nejprve počtem relací od všech zahrnutých asistentů a pak počtem všech zaznamenaných relací webu. Pro procenta oba výsledky vynásobte stem. Počty vezměte ze stejného období se stejnými základními filtry.“ Doplňte „Pokud je základ výpočtu nulový, podíl ponechte bez hodnoty.“

11. **[TIP] drobné · ř. 151**
    - Pasáž „Když skok vidíte ve vlastních datech“, „přežije parametr v adrese případné přesměrování“.
    - Pojmenujte, která metrika se změnila a co uživatel při prokliku hledá.
    - Přepis „Pokud se u vás počet relací z ChatGPT náhle změní, porovnejte srovnatelná období se stejným výběrem zařízení a typů vstupních stránek. Při kontrolním kliknutí ověřte, že parametr `utm_source` zůstane v cílové adrese i po případném přesměrování.“

Nadpis, SEO titulek a pojmenování Auditu AI viditelnosti v CTA jsou použitelné. Pro zapracování mají prioritu jednotky a jmenovatele v metadatech i grafice, oba pády slova „síť“ a dokončení postupu pro výpočet v GA4.
