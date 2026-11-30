# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit faktů a aktuálnosti k **30. 11. 2026**, kolo 1 ze dvou. Zjištěno **8 nálezů [BLOCKER] a 3 nálezy [WARNING]**. Opakování stejného problému ve frontmatteru a těle jsou sdružena do jednoho nálezu.

Posuzuji pouze dodané soubory. Web ani zařízení jsem neověřoval. Odkazy níže identifikují původ uložených podkladů, nejsou výsledkem nového načtení. Řádky odkazují na původní soubory, které audit nemění. Stylistiku, SEO parametry a podobu CTA nehodnotím; u CTA kontroluji pouze shodu slibovaného obsahu s dodaným produktem.

## Nálezy

### 1. [BLOCKER] Závěr o návratu k Asistentovi zamlčuje rozpor uvnitř dodané nápovědy

**Místo a citace:** `clanek.mdx:48`: „Nápověda Gemini má pro přechod zpět na Asistenta Google jedinou větu: na telefonech a tabletech už na Asistenta Google přepnout nelze. […] Starší návody […] proto na telefonu nepomohou.“ Stejný kategorický závěr se objevuje v `clanek.mdx:4`, `:5`, `:24`, `:46`, `:129` a `:143`.

**Doklad:** [Správa aplikace, česky](https://support.google.com/gemini/answer/16938321?hl=cs), `zdroje/gemini-sprava-aplikace-android-cs.txt:69–70`, a [anglicky](https://support.google.com/gemini/answer/16938321?hl=en), `zdroje/gemini-sprava-aplikace-android-en.txt:71–72`, skutečně říkají, že přepnout nelze. Jenže [Začínáme, česky](https://support.google.com/gemini/answer/14554984?hl=cs), `zdroje/gemini-zaciname-mobilni-aplikace-cs.txt:93–101`, stále popisuje opačnou možnost i postup. V dodané [anglické verzi Začínáme](https://support.google.com/gemini/answer/14554984?hl=en), `zdroje/gemini-zaciname-mobilni-aplikace-en.txt:90–107`, odpovídající oddíl o návratu chybí.

**Vada:** Citace konkrétní stránky 16938321 je správná; neplatí však prezentace celé nápovědy jako jednotného dokladu ani odvozený jistý výsledek na čtenářově telefonu. Rozpor existuje ve dvou oficiálních podkladech načtených téhož dne. Bez ověření na zařízení nelze určit, kterému popisu odpovídá konkrétní telefon. Není podloženo ani opačné tvrzení, že návrat funguje.

**Konkrétní nové znění pro odstavec na ř. 48:**

> Stránka nápovědy „Správa nebo smazání aplikace Gemini“ načtená 30. 11. 2026 uvádí v češtině i angličtině, že na telefonech a tabletech už nelze přepnout na Asistenta Google. Dodaná česká stránka „Začínáme s mobilní aplikací Gemini“ ale stále obsahuje postup návratu; její anglická verze tuto část nemá. Nápověda si tedy odporuje. Tento návod vychází ze stránky ke správě aplikace a návrat k Asistentovi neslibuje. Na konkrétním telefonu jsme jej neověřovali.

**Oprava opakování:** Pro stručné shrnutí na ř. 143 použít: „Stránka nápovědy ke správě Gemini uvádí, že návrat k Asistentovi Google už není možný; jiná česká stránka stále uvádí opačný postup. Na zařízení jsme rozpor neověřili.“ FAQ na ř. 24 musí stručně uvést totéž. Na ř. 5 nahradit důvod „protože vrátit […] už nejde“ formulací „tento návod popisuje omezení Gemini podle stránky nápovědy ke správě aplikace; podklady si v možnosti návratu k Asistentovi odporují“. Pro nadpis na ř. 46 použít „Asistent Google: co nápověda říká o návratu“. Opravu popisu na ř. 4 obsahuje nález 7.

### 2. [BLOCKER] Některé věty vydávají dokumentaci za známý stav rozhraní

**Místo a citace:** `clanek.mdx:70`: „Pokud jako výchozí používáte Gemini nebo Asistenta Google, je v seznamu vybraná položka Google.“ Dále samostatná FAQ odpověď `clanek.mdx:30`: „V aplikaci Gemini otevřete nabídku vlevo […]“ a postupy na `clanek.mdx:107`, `:109` a `:113`, zejména „když Přizpůsobit nevidíte“.

**Doklad:** `research.md:13` má vrstvu Rozhraní prázdnou a `research.md:15` výslovně řadí přesné názvy na konkrétním telefonu mezi neověřitelné údaje. Výběr položky Google popisuje pouze [nápověda ke správě](https://support.google.com/gemini/answer/16938321?hl=cs), `zdroje/gemini-sprava-aplikace-android-cs.txt:55–60`; postupy k Historii [nápověda Historie](https://support.google.com/gemini/answer/13278892?hl=cs&co=GENIE.Platform%3DAndroid), `zdroje/gemini-historie-android-cs.txt:43–52`, `:69–73`; Konektory [nápověda připojených aplikací](https://support.google.com/gemini/answer/13695044?hl=cs&co=GENIE.Platform%3DAndroid), `zdroje/gemini-pripojene-aplikace-android-cs.txt:64–72`.

**Vada:** Úvodní přiznání neověřeného zařízení na ř. 44 je správné, ale nečiní z pozdější oznamovací věty o vybrané položce pozorování UI. U samostatné FAQ a postupů navíc chybí místní připsání nápovědě; atribuce u následné věty o uchovávání dat nebo dostupnosti aplikací neoznačuje původ předchozího postupu. Podle pravidel tohoto běhu jde o blocker i při správně opsaných názvech. Tabulka má naopak atribuci přímo v názvu sloupce a Stepper je uveden jako postup podle nápovědy; tyto části nepovažuji automaticky za pozorování UI.

**Konkrétní nové znění pro ř. 70:**

> Podle nápovědy je výchozí digitální asistent hlavní asistenční aplikací zařízení. Nápověda uvádí, že při používání Gemini nebo Asistenta Google odpovídá výchozímu asistentovi položka „Google“. Jde o popis nápovědy, nikoli o ověřený stav vašeho telefonu. Pro používání Gemini jako mobilního asistenta nápověda vyžaduje aplikaci Google jako výchozí asistenční aplikaci.

**Další přesné změny:** FAQ na ř. 30 začít „Podle české nápovědy ke správě Gemini…“. Na ř. 107 začít „Česká nápověda pro vypnutí Historie uvádí tento postup:…“. Mazání na ř. 109 připsat nápovědě a opravit podle nálezu 9. V ř. 113 nahradit úvod postupu větou: „Česká nápověda uvádí cestu Přizpůsobit → Konektory; pokud možnost Přizpůsobit chybí, doporučuje nejdříve klepnout na ikonu možností. Pro odpojení pak uvádí vyhledání aplikace → ikona možností → Odpojit a dokončení podle pokynů.“ Zachovat upozornění na neověření zařízení.

### 3. [BLOCKER] U „Ok Google“ chybějí podmínky dostupnosti

**Místo a citace:** `clanek.mdx:30`: „[…] pak vypněte Ok Google jako klíčové slovo.“ Totéž bez omezení v `clanek.mdx:5`, `:42`, `:61` a `:144`.

**Doklad:** [Začínáme, česky](https://support.google.com/gemini/answer/14554984?hl=cs), `zdroje/gemini-zaciname-mobilni-aplikace-cs.txt:35` a `:77–82`; [anglicky](https://support.google.com/gemini/answer/14554984?hl=en), `zdroje/gemini-zaciname-mobilni-aplikace-en.txt:37` a `:79–84`. Omezení jazyků a zemí je už v `research.md:32`; omezení dozorovaných účtů v tabulce chybí.

**Vada:** Podmínka mění použitelnost postupu. Článek nemá tvrdit univerzální dostupnost hlasového spouštění ani jeho nastavení. Ani podporovaný jazyk samotné aplikace automaticky nedokládá podporu „Ok Google“.

**Konkrétní nové znění před postupem a ve FAQ:**

> Pokud používáte dostupné hlasové spouštění „Ok Google“, česká nápověda uvádí: aplikace Gemini → nabídka vlevo → profilová fotka nebo iniciála → Nastavení → Mluvit s Gemini handsfree → vypnout „Ok Google jako klíčové slovo“. Nápověda upozorňuje, že „Ok Google“ není dostupné ve všech jazycích a zemích ani na dozorovaných účtech. Vypnutí této aktivace podle nápovědy ponechá aplikaci i dotykové spouštění.

V krátkých výčtech na ř. 5, 42 a 144 doplnit alespoň „je-li hlasové spouštění dostupné“. Pro tento nález není potřeba domýšlet seznam podporovaných zemí ani tvrdit, jak je na tom konkrétní český telefon.

### 4. [BLOCKER] U zamčeného telefonu chybí nutnost odemknout a otevřít aplikaci za podmínky uvedené nápovědou

**Místo a citace:** `clanek.mdx:62`: „Co zůstane: Gemini po odemčení telefonu.“

**Doklad:** [Správa aplikace, česky](https://support.google.com/gemini/answer/16938321?hl=cs), `zdroje/gemini-sprava-aplikace-android-cs.txt:48–52`; [anglicky](https://support.google.com/gemini/answer/16938321?hl=en), `zdroje/gemini-sprava-aplikace-android-en.txt:50–54`.

**Vada:** Nápověda nepíše jen „po odemčení“. Pokud už byla zastavena aktivace hlasem **nebo** dotykem, je nutné telefon odemknout **a spustit mobilní aplikaci Gemini**. `research.md:33` navíc podmínku chybně převádí na zastavení aktivace „hlasem i dotykem“. Český a anglický zdroj se zde významově shodují; chyba vznikla ve výtahu.

**Konkrétní nové znění buňky nebo bezprostředního upozornění pod tabulkou:**

> Podle nápovědy je při již zastavené aktivaci hlasem nebo dotykem nutné telefon odemknout a otevřít mobilní aplikaci Gemini, chcete-li Gemini používat.

### 5. [BLOCKER] Postupy pro osobní účet jsou podané bez omezení na osobní účet a přihlášení

**Místo a citace:** `clanek.mdx:103`: „Historie Gemini je podle nápovědy u lidí od 18 let ve výchozím stavu zapnutá […]“; `clanek.mdx:107`: „V aplikaci Gemini otevřete […]“; `clanek.mdx:113`: „Odpojíte je v aplikaci Gemini […]“. Výjimka není ani ve FAQ `clanek.mdx:32`.

**Doklad:** [Historie](https://support.google.com/gemini/answer/13278892?hl=cs&co=GENIE.Platform%3DAndroid), `zdroje/gemini-historie-android-cs.txt:23–27`, výslovně omezuje návod na osobní účet, vyžaduje přihlášení a u pracovního či školního účtu uvádí správu administrátorem. Anglický text souhlasí: `zdroje/gemini-historie-android-en.txt:25–29`. [Připojené aplikace](https://support.google.com/gemini/answer/13695044?hl=cs&co=GENIE.Platform%3DAndroid), `zdroje/gemini-pripojene-aplikace-android-cs.txt:31–36`, rovněž vymezuje osobní účet a přihlášení; anglicky `zdroje/gemini-pripojene-aplikace-android-en.txt:33–38`. Výjimka pro Historii je v `research.md:37`.

**Vada:** Běžný uživatel Androidu může mít i pracovní nebo školní účet. Bez vymezení mu článek slibuje možnost změnit uchovávání dat a použít postup, který pro jeho účet doložen není.

**Konkrétní nové znění na začátek sekce na ř. 103:**

> Následující postupy pro Historii a připojené aplikace přebíráme z nápovědy pro přihlášené uživatele s osobním účtem Google. U pracovního nebo školního účtu spravuje nastavení Historie administrátor Google Workspace; možnost změnit uchovávání dat nebo zjistit jeho délku může být omezená. Pro připojené aplikace těchto účtů nápověda odkazuje na samostatné pokyny. U osobního účtu je podle nápovědy Historie od 18 let ve výchozím stavu zapnutá.

FAQ na ř. 32 začít „Pro přihlášený osobní účet nápověda uvádí…“ a doplnit „U pracovního nebo školního účtu nastavení Historie spravuje administrátor.“

### 6. [BLOCKER] U připojených aplikací chybí omezení dostupnosti; následný závěr je příliš jistý

**Místo a citace:** `clanek.mdx:113`: „Gemini se může připojit […] ke Gmailu, Kalendáři Google, YouTube Music […]“ a „Volání a zprávy přes Gemini tedy samotné vypnutí Historie nezastaví […]“.

**Doklad:** [Připojené aplikace](https://support.google.com/gemini/answer/13695044?hl=cs&co=GENIE.Platform%3DAndroid), `zdroje/gemini-pripojene-aplikace-android-cs.txt:53–59`, `:83–86`; anglická shoda `zdroje/gemini-pripojene-aplikace-android-en.txt:55–61`, `:85–88`. Dostupnost závisí na oblasti, jazyce, zařízení a aplikaci Gemini, seznam také na typu účtu. `research.md:38` část těchto podmínek obsahuje.

**Vada:** Vypnutí Historie samo o sobě není spolehlivým zákazem volání a zpráv, ale z toho neplyne, že budou všem uživatelům určitě dál fungovat. Kategorické „nezastaví“ je silnější než doklad o dostupné možnosti za příslušných podmínek. První „může“ nenahrazuje výslovné omezení platnosti následného návodu.

**Konkrétní nové znění úvodu a závěru odstavce:**

> Podle nápovědy závisí dostupnost připojených aplikací na oblasti, jazyce, zařízení a používané aplikaci Gemini; seznam zohledňuje také typ účtu. Mezi popisované příklady patří Gmail, Kalendář Google a YouTube Music. Na Androidu lze podle nápovědy používat Telefon, Zprávy a WhatsApp i s vypnutou Historií, pokud jsou pro daného uživatele dostupné a připojené. Vypnutí Historie proto nepovažujte za zákaz těchto propojení; nechtěné aplikace odpojte postupem, který nápověda uvádí pro Konektory.

Výčet s „mimo jiné“ je jinak rozumný: netváří se jako úplný seznam a nevybírá svévolně vítěze rozporu kolem Gemini Notebooku.

### 7. [BLOCKER] Z „některých“ systémových aplikací vznikly „všechny“; popis článku navíc bez podmínky slibuje smazání

**Místo a citace:** `clanek.mdx:92`: „Předinstalované systémové aplikace smazat nelze.“ `clanek.mdx:4`: „[…] změníte výchozího asistenta a aplikaci smažete.“

**Doklad:** [Deaktivace aplikací, Google Play](https://support.google.com/googleplay/answer/13627571?hl=cs), `zdroje/play-deaktivace-aplikaci-cs.txt:24`, říká, že smazat nelze **některé** předinstalované systémové aplikace, a deaktivaci omezuje na některé telefony. `research.md:15` přiznává, že možnost odinstalace konkrétního Gemini není ověřena. `research.md:11` a `:35` bohužel už samy opomíjejí kvantifikátor „některé“.

**Vada:** Rozšíření zákazu na všechny předinstalované systémové aplikace je v rozporu s dokladem. Opačně popis článku bez výhrady slibuje smazání aplikace konkrétnímu čtenáři. Podmínky jsou sice jinde v článku částečně správně, ale tyto dva výroky je nerespektují.

**Konkrétní nové znění ř. 92:**

> Podle Google Play nelze smazat některé předinstalované systémové aplikace. Na některých telefonech je lze deaktivovat, aby se nezobrazovaly v seznamu aplikací. Zda to jde u Gemini na vašem zařízení a jak postupovat, ověřte v podpoře výrobce.

**Konkrétní nové znění popisu na ř. 4, současně odstraňující jistotu z nálezu 1:**

> Podle Googlu omezíte spouštění Gemini a změníte výchozího asistenta. Možnost odinstalace aplikace závisí na zařízení.

### 8. [BLOCKER] „Stačí“ tři nastavení nezahrnuje ostatní dotykové aktivace

**Místo a citace:** `clanek.mdx:42`: „Když se spouští omylem, stačí ho odebrat z vypínače a ze zamčené obrazovky.“ `clanek.mdx:144`: „Proti nechtěnému spouštění stačí vypínač, ‚Ok Google‘ a zamčená obrazovka.“

**Doklad:** [Začínáme](https://support.google.com/gemini/answer/14554984?hl=cs), `zdroje/gemini-zaciname-mobilni-aplikace-cs.txt:70–76`, a anglicky `zdroje/gemini-zaciname-mobilni-aplikace-en.txt:72–78`, uvádí podle zařízení také podržení tlačítka plochy a přejetí ze spodního rohu. Upozornění na aktivaci tlačítkem plochy je i ve [správě aplikace](https://support.google.com/gemini/answer/16938321?hl=cs), `zdroje/gemini-sprava-aplikace-android-cs.txt:36`.

**Vada:** První výrok nezahrnuje ani hlas; ani souhrnná trojice neřeší všechny nápovědou popsané aktivace dotykem na odemčeném telefonu. Článek přeskočil podmínku, že omezení musí odpovídat tomu, jak se Gemini na daném zařízení spouští. Nastavení zámku není univerzálním vypnutím dotykových zkratek.

**Konkrétní nové znění ř. 42, první dvě věty:**

> Nastavení vyberte podle způsobu, kterým se Gemini nechtěně spouští. Nápověda popisuje odebrání z vypínače, vypnutí dostupné aktivace „Ok Google“ a omezení na zamčeném telefonu; podle zařízení ale uvádí také podržení tlačítka plochy nebo přejetí ze spodního rohu. Pokud Gemini nechcete používat jako mobilního asistenta, postupujte podle části o změně výchozí asistenční aplikace.

**Konkrétní nové znění ř. 144:**

> Nápověda nabízí omezení aktivace vypínačem, hlasem a na zamčeném telefonu. Tyto volby řeší konkrétní způsoby spuštění; aplikace zůstává a dotykové aktivace se podle zařízení liší.

### 9. [WARNING] Mazání jednotlivého dne nebo položky má jiný ovládací prvek než mazání období

**Místo a citace:** `clanek.mdx:109`: „Dosavadní historii smažete na stejném místě volbou Smazat: za celou dobu, za poslední hodinu nebo den, za vlastní období, jednotlivé dny nebo položky.“

**Doklad:** [Historie, česky](https://support.google.com/gemini/answer/13278892?hl=cs&co=GENIE.Platform%3DAndroid), `zdroje/gemini-historie-android-cs.txt:47–52`; anglická shoda `zdroje/gemini-historie-android-en.txt:49–54`.

**Vada:** Věta spojuje různé kroky do jedné nabídky „Smazat“. Nápověda pro celý den nebo jednotlivou položku popisuje ovládání vedle příslušného dne či položky, nikoli stejný výběr období nad historií. Nejde o rozdíl mezi češtinou a angličtinou, ale o zkrácení, které mění návod.

**Konkrétní nové znění:**

> Pro smazání celé historie nebo období uvádí nápověda volbu Smazat nad historií a následně Za celou dobu, Poslední hodina, Poslední den nebo Vlastní období. Pro konkrétní den uvádí volbu Smazat veškerou historii z [den] vedle daného dne; pro jednotlivou položku volbu Smazat položku historie vedle položky.

### 10. [WARNING] Pořadí sestavené autorem se vydává za pořadí předepsané nápovědou

**Místo a citace:** `clanek.mdx:56`: „Nápověda Gemini řadí kroky od nejmírnějšího po smazání aplikace.“ `clanek.mdx:74`: „[…] postupuje podle nápovědy Gemini a Google Play v tomhle pořadí:“

**Doklad:** [Správa aplikace](https://support.google.com/gemini/answer/16938321?hl=cs), `zdroje/gemini-sprava-aplikace-android-cs.txt:23–33`, představuje možnosti podle záměru uživatele, nikoli povinnou sekvenci. Důvod změnit asistenta samostatně dokládá `:63–64`. [Google Play](https://support.google.com/googleplay/answer/13627402?hl=cs), `zdroje/play-smazani-aplikaci-cs.txt:27–32`, řeší odinstalaci, nikoli společné pořadí změny asistenta a gest.

**Vada:** Doporučení změnit výchozího asistenta před odinstalací má rozumný podklad. Zdroje ale nepředepisují čtyřkrokovou sekvenci článku ani neoznačují pořadí voleb za škálu „nejmírnějšího“ zásahu. Po změně asistenta navíc nastavení vypínače pracuje s novým výchozím asistentem, což má být podmíněné potřebou uživatele.

**Konkrétní nové znění ř. 56:**

> Nápověda nabízí pět možností podle toho, co chcete změnit. První tři omezují konkrétní způsoby aktivace a ponechávají aplikaci pro přímé použití.

**Konkrétní nové znění ř. 74 a popisu druhého kroku:**

> Z postupů nápovědy doporučujeme následující pořadí: nejdříve změnit výchozího asistenta, protože samotná odinstalace jej podle Googlu automaticky nezmění; potom podle potřeby upravit vypínač a řešit smazání či deaktivaci aplikace.

> Pokud nechcete vypínačem spouštět ani nového výchozího asistenta, nápověda uvádí cestu Nastavení → Systém → Gesta → Podržení vypínače a výběr jiné akce než Digitální asistent. Kroky se liší podle zařízení.

### 11. [WARNING] Technické vymezení AI ve Vyhledávání nemá v dodaných podkladech přímý doklad

**Místo a citace:** `clanek.mdx:117`: „Přehled od AI a režim AI jsou funkce Vyhledávání Google, ne aplikace Gemini, a nápověda Gemini je neřeší.“ Obdobně `clanek.mdx:34` a `:44`.

**Doklad:** [Správa Gemini](https://support.google.com/gemini/answer/16938321?hl=cs), `zdroje/gemini-sprava-aplikace-android-cs.txt:65–68`, odkazuje na Zprávy, Chrome a Workspace. [Připojené aplikace](https://support.google.com/gemini/answer/13695044?hl=cs&co=GENIE.Platform%3DAndroid), `zdroje/gemini-pripojene-aplikace-android-cs.txt:73–81`, popisuje používání veřejných informací z Vyhledávání. Ani jedno přímo nedokládá vztah nastavení mobilního Gemini k Přehledu od AI a režimu AI. `research.md:42–43` uvádí, že související interní článek byl přečten, ale jeho obsah ani příslušná nápověda Vyhledávání nejsou mezi podklady tohoto auditu.

**Vada:** Rozlišení může být věcně správné; dodané zdroje ho ale přímo neprokazují. Absence těchto funkcí v nápovědě ke správě Gemini není dokladem jejich technické nezávislosti ani účinku jednotlivých přepínačů. Článek naštěstí neuvádí konkrétní nepodložený přepínač pro Vyhledávání, proto hodnotím jako warning, nikoli důkaz nepravdy.

**Konkrétní nové znění použitelné i bez nového zdroje:**

> Tento návod se omezuje na správu mobilní aplikace Gemini podle dodané nápovědy. Popsané postupy nevydáváme za návod k vypnutí Přehledu od AI nebo režimu AI ve Vyhledávání Google; těmto funkcím se věnuje samostatný článek.

Odkaz na stávající interní článek lze zachovat. Není nutné domýšlet účinek nastavení ani shánět neurčitý „další zdroj“; navržené znění přesně vymezuje rozsah doloženého návodu.

## Co je v pořádku

- Základní cesty pro vypínač, „Ok Google“, zámek a výchozího asistenta odpovídají stránce 16938321. Český název „Ok Google jako klíčové slovo“ je převzatý z české verze; anglická má „Hey Google“, což samo o sobě není významový rozpor. Variabilita zařízení a možnost chyb překladu jsou přiznané.
- Odinstalace je správně oddělena od výchozího asistenta. Postup přes Google Play odpovídá `zdroje/play-smazani-aplikaci-cs.txt:28–32`; upozornění, že **některé** kroky fungují pouze v Androidu 13+, je na `clanek.mdx:88` správně zachované. Z podkladů nelze určit, které konkrétní kroky tato výhrada omezuje; audit to nedoplňuje odhadem.
- Výchozí zapnutí Historie od 18 let, uchování konverzací přibližně dva měsíce i při vypnutí a jejich nezobrazení v Historii odpovídají českému i anglickému zdroji. Stejně tak volby automatického mazání 3/18/36 měsíců nebo jeho vypnutí a podmínka zapnuté Historie pro zapnutí trénovacích nastavení. Tyto údaje nejsou důvod měnit na jiné lhůty podle starších znalostí.
- Zpráva z 6. 8. 2026 a datum 4. 9. 2026 jsou na `clanek.mdx:50` správně připsané Business Today a formulované jako postupný plán. Doklad: `zdroje/businesstoday-2026-08-06.txt:56–68` ([původní zpráva](https://www.businesstoday.in/technology/news/story/google-assistant-to-be-replaced-by-gemini-starting-september-on-android-and-wearos-547570-2026-08-06)). Text z toho nevyvozuje přesný den dokončení v Česku. Oznámení z 14. 3. 2025 je správně popsáno jako tehdejší plán, nikoli jako důkaz dokončení přechodu v roce 2025: `zdroje/google-blog-2025-03-14-assistant-gemini.txt:219`, `:240–243` ([blog Googlu](https://blog.google/products-and-platforms/products/gemini/google-assistant-gemini-mobile/)).
- Rozlišení spárovaných mobilních zařízení a zařízení s vestavěným Asistentem, včetně **zamčených** Pixel Tabletů, má oporu v české i anglické nápovědě Začínáme na ř. 56, resp. 58. Angličtina navíc výslovně zmiňuje Hub Mode, který spadá pod uvedený stav uzamčení. Článek neztotožňuje Android Auto promítané z telefonu s autem s vestavěným Asistentem.
- Odstavec o Zprávách, Chromu na počítači a Workspace na `clanek.mdx:119` nepřekračuje odkazy a popisy stránky ke správě aplikace na ř. 65–68. Konkrétní postupy v těchto jiných službách neslibuje.
- CTA na `clanek.mdx:149` odpovídá `zdroje/navod-zdarma.ts:89–91`, `:108–127` a `:212–213`: wireframe homepage s deseti anotacemi, vysvětlení signálů pro uvedené služby a pět chyb. Neslibuje návod k vypnutí Gemini. V rámci požadované kontroly produktu zde blocker není; samotné PDF nebylo dodáno, ověřena je shoda s produktovým modulem.
- Datum článku i kontroly je ukotveno na 30. 11. 2026; neukotvené „letos“ nebo „příští rok“ jsem v článku nenašel.

## Co chybí nebo je chybně v tabulce podmínek

Tabulka **existuje** (`research.md:27–38`), není však úplná a v několika bodech není věrným výtahem zdrojů:

1. **Návrat k Asistentovi (`research.md:36`):** chybí rozpor se stále přítomným postupem v české stránce 14554984:93–101 a jeho absence v anglické verzi. Přidat samostatnou poznámku, že stránka 16938321 návrat vylučuje, ale dodané oficiální podklady nejsou jednotné. Chybí i v Z16 a porovnání tezí.
2. **Zámek (`research.md:33`):** změnit „hlasem i dotykem“ na „hlasem nebo dotykem“; podmíněným následkem je odemknutí **a otevření aplikace**. Doklad 16938321 CS:48 a EN:50.
3. **Odinstalace (`research.md:35`, také Z16 na ř. 11):** změnit „předinstalovanou systémovou aplikaci smazat nelze“ na „některé předinstalované systémové aplikace smazat nelze“. Zachovat závislost deaktivace na telefonu a výrobci. Doklad Play 13627571:24.
4. **Hlas (`research.md:32`):** vedle jazyků a zemí doplnit dozorované účty; pro případný popis zprovoznění hlasu také zapnuté „Ok Google“ a nastavení Voice Match. Doklad 14554984 CS:35, 77–82 a EN:37, 79–84. Článek hlas nezprovozňuje, takže Voice Match není nutnou novou odbočkou jeho postupu vypnutí.
5. **Historie (`research.md:37`):** doplnit přihlášení a výslovný rozsah osobních účtů, nikoli jen výjimku administrátora. U pracovního/školního účtu nemusí jít změnit uchovávání ani zjistit jeho délku. Doklad 13278892 CS:23–27 a EN:25–29.
6. **Trénovací nastavení (`research.md:37`):** tabulka spojuje nastavení do jedné zkratky. Doplnit, že jde o samostatná nastavení pro obsah chatů a pro zvuk, video a sdílení obrazovky z Gemini Live. Nápověda uvádí výchozí zapnutí obsahu chatů u osob **starších 18 let** a výchozí vypnutí zvuku/videa/sdílení obrazovky; pro zapnutí obou vyžaduje Historii. Doklad 13278892 CS:88–105, EN:90–107. Rozlišovat formulaci zdroje „18 nebo víc“ u Historie a „starší 18 let / over 18“ u obsahu chatů, nesjednocovat hranici odhadem. Článek tvrdí pouze správnou nutnou podmínku zapnutí trénovacího nastavení; chybějící přehled jeho výchozích stavů proto nepovažuji sám o sobě za další blocker.
7. **Připojené aplikace (`research.md:38`):** doplnit přihlášení, osobní účet, typ účtu a konkrétní aplikaci Gemini; při vypnuté Historii rozlišit Android od webu, iOS a hodinek. Doklad 13695044 CS:31–36, 53–59, 83; EN:33–38, 55–61, 85. Rozpor kolem Gemini Notebooku je už v tabulce správně zaznamenaný: obě jazykové verze Historie jej jmenují, obě verze Připojených aplikací jej ve výčtu při vypnuté Historii nemají. Není to rozpor CS proti EN. Zaznamenat rovněž, že odpojení aplikací neřídí používání veřejných informací z Vyhledávání: CS:59, 73–81; EN:61, 75–83. Článek jeho zastavení výslovně neslibuje, takže tuto poznámku nepočítám jako samostatný blocker.
8. **Úplnost aktivací:** chybí vlastní řádek pro tlačítko plochy a přejetí ze spodního rohu v závislosti na zařízení a vztah k tvrzení, že omezení spouštění je úplné. Doklad 14554984 CS:70–76, EN:72–78; v Z16 jsou tyto metody uvedeny, do tabulky se nepřenesly.
9. **Historické oznámení z roku 2025:** tabulka ani shrnutí Z16 nepřebírají poznámku blogu, podle níž se tehdy funkce Asistenta na zařízeních nesplňujících minimální požadavky Gemini neměnily (`zdroje/google-blog-2025-03-14-assistant-gemini.txt:250–251`). Přidat jako podmínku tehdejšího plánu; nepřenášet ji bez dalšího na skutečný stav k 30. 11. 2026. Článek na ř. 50 používá „většině“ a popisuje minulý plán, takže samotnou tuto větu neoznačuji za chybnou.

## Nejasnosti, které dodané podklady nerozhodují

Bez kontroly zařízení zůstávají neověřené konkrétní názvy a poloha prvků, dostupnost odinstalace či deaktivace Gemini a chování hlasu po volbě „Žádný“. Dodané podklady také neurčují oficiální datum dokončení přechodu v Česku ani neřeší rozpor o návratu k Asistentovi. Tyto mezery neopravňují tvrdit, že návrat na konkrétním telefonu funguje, že určitá funkce neexistuje nebo že v Česku byla změna dokončena určitého dne. Pro publikovatelnou opravu stačí přesná atribuce, přiznání rozporu a omezení rozsahu tvrzení; není nutné žádat nové měření ani odhadovat chybějící čísla.

**Vytvořený soubor:** `Dokumenty/CODEX/z-clauda/2026-11-30-audit1-jak-vypnout-gemini-v-telefonu/audit1-vysledek.md`. Ostatní soubory zůstaly beze změny.
