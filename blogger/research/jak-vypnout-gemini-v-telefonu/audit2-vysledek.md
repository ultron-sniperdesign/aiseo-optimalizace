# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Kolo 2 ze dvou, stav k **30. 11. 2026**. Výsledek: **2 [BLOCKER], 6 [WARNING], 1 [TIP]**. Oba blockery jsou zbytky vad, které vypořádání prvního kola označuje za zapracované. Ostatní nálezy se týkají čitelnosti, struktury, samostatnosti FAQ a CTA.

Audit vychází pouze z dodaných souborů. Fakta znovu plošně neověřuji; uložené zdroje používám při kontrole vypořádání a zachování podmínek v navrženém znění. Web ani zařízení jsem neověřoval. Článek ani podklady neměním. Čísla řádků odkazují na současný `clanek.mdx`.

## Nálezy

### 1. [BLOCKER] Ve shrnutí zůstala hlasová aktivace bez omezení dostupnosti

**Místo a citace — ř. 156:**

> **Nápověda nabízí omezení spouštění vypínačem, hlasem a na zamčeném telefonu.** Tyto volby řeší konkrétní způsoby spuštění; aplikace zůstává a dotykové zkratky se podle zařízení liší.

**Problém:** Jde o nedokončené vypořádání nálezu **1/3**. `vyporadani.md` výslovně uvádí, že omezení dostupnosti bylo doplněno také do shrnutí. Zde ale zůstává obecné „hlasem“. Výhrada na konci věty se týká dotykových zkratek, nikoli hlasu. V `answer`, úvodu, FAQ a poznámce pod tabulkou už je omezení zachované. To, že shrnutí převzalo návrh z jiného nálezu prvního kola, požadavek z nálezu 1/3 neruší.

**Přesné nové znění celého druhého bodu shrnutí:**

> - **Nápověda nabízí omezení spouštění vypínačem, dostupnou aktivací „Ok Google“ a na zamčeném telefonu.** „Ok Google“ není dostupné ve všech jazycích a zemích ani na dozorovaných účtech. Tyto volby řeší konkrétní způsoby spuštění; aplikace zůstává a dotykové zkratky se podle zařízení liší.

Podmínka je již doložená v `research.md`, řádek tabulky „„Ok Google“ lze vypnout“, a v uložené nápovědě `zdroje/gemini-zaciname-mobilni-aplikace-cs.txt`. Nežádám nový zdroj.

### 2. [BLOCKER] Oprava v kartě chyby stále bez podmínky doporučuje aplikaci smazat

**Místo a citace — ř. 132, vlastnost `fix` komponenty `Mistake`:**

```mdx
fix="Nejdřív změňte výchozího digitálního asistenta, pak aplikaci smažte."
```

**Problém:** Jde o zbytek nálezu **1/7**: možnost smazání závisí na telefonu. Podmínka už je v popisu článku, FAQ, tabulce, Stepperu i závěrečném shrnutí; v tomto viditelném doporučení chybí. Text uvnitř karty řeší pouze vztah odinstalace a výchozího asistenta, podmínku smazání nedoplňuje. Kontrola starých vět proto nestačila: vada přežila v jiném znění uvnitř vlastnosti komponenty.

**Přesné nové znění vlastnosti:**

```mdx
fix="Nejdřív změňte výchozího digitálního asistenta; aplikaci smažte, pokud to váš telefon dovolí."
```

Ostatní text karty ponechat. Podmínka je již v `research.md` a `zdroje/play-deaktivace-aplikaci-cs.txt`.

### 3. [WARNING] Úvod opakuje krátkou odpověď a praktický výběr odsouvá za historii přechodu

**Místo a citace — ř. 42, 46–56:**

> Nápověda popisuje odebrání z vypínače, vypnutí dostupné aktivace „Ok Google“ a omezení na zamčeném telefonu […] Když Gemini jako asistenta nechcete vůbec, změňte výchozího digitálního asistenta […]

> Asistent Google — co nápověda říká o návratu

**Problém:** Výčet základních voleb už čtenář dostal v `answer`, které šablona vykresluje nad tělem článku. Tělo jej z velké části zopakuje a potom čtenáře před tabulkou provede rozporem v nápovědě, oznámením z roku 2025 a dalšími typy zařízení. U návodu pro běžného uživatele se tím vzdaluje první praktické rozhodnutí. Rozpor o návratu je správně přiznaný; výhrada se týká jeho umístění a opakování, nikoli vyřešeného faktického nálezu.

**Cílená oprava:** Sekci na ř. 46–52 přesunout jako celek za sekci s tabulkou a vysvětlením výchozího asistenta, tedy za současný ř. 72. Rozpor ani podmínky zařízení nevypouštět. První odstavec těla na ř. 42 nahradit tímto zněním:

> Všimněte si, kdy se Gemini na telefonu s Androidem otevírá, a v tabulce vyberte odpovídající situaci. Nápověda podle zařízení uvádí i dotykové zkratky mimo vypínač: podržení tlačítka plochy nebo přejetí ze spodního rohu obrazovky. Změna spouštění neřeší uložené konverzace ani přístup k dalším aplikacím; ty mají vlastní nastavení.

Odstavec na ř. 44 s datem načtení, přiznáním neověřeného telefonu a vymezením Vyhledávání ponechat. Tím první část těla prohloubí výběr postupu a současně zachová původ i rozsah návodu.

### 4. [WARNING] Podmínka u zamčeného telefonu je správná, ale v tabulce se špatně hledá

**Místo a citace — ř. 62, sloupec „Co zůstane“:**

> Gemini po odemčení; je-li aktivace hlasem nebo dotykem už zastavená, je podle nápovědy nutné telefon odemknout a otevřít aplikaci Gemini

**Problém:** Jedna buňka spojuje zbylou funkci s důležitou podmínkou dalšího použití. Při čtení na telefonu vznikne dlouhý sloupec a podmínka se schová mezi cestami nastavení. Faktický nález 1/4 je zde vyřešený; znovu jej nehlásím.

**Přesné nové znění této buňky:**

> aplikace Gemini; podmínka použití je pod tabulkou

**Bezprostředně pod tabulku, před současný odstavec na ř. 66, vložit:**

> **Zamčený telefon:** Pokud jste už zastavili aktivaci Gemini hlasem nebo dotykem, musíte podle nápovědy telefon odemknout a otevřít aplikaci Gemini, chcete-li ji používat.

Ostatní buňky tohoto řádku ponechat. Zachovat **nebo**, odemknutí **i otevření aplikace** a místní atribuci; poznámku nepřesouvat až do vzdálené sekce.

### 5. [WARNING] Historie, trénování a Konektory míchají vysvětlení s postupy do hutných odstavců

**Místo a citace — ř. 109, 115 a 119:**

> Česká nápověda pro vypnutí Historie uvádí tento postup: […] I s vypnutou Historií zůstávají konverzace podle nápovědy […]

> Jestli Google smí obsah vašich chatů […] řídí samostatné nastavení. […] Obě nastavení jde podle nápovědy zapnout jen se zapnutou Historií. Postup uvádí nápověda takto: […]

> Pro odpojení pak uvádí vyhledání aplikace, ikonu možností a **Odpojit** a dokončení podle pokynů.

**Problém:** Čtenář musí z průběžného výkladu vytahovat, na co má klepnout, co daný přepínač řídí a co po změně zůstane. V poslední citaci je navíc těžkopádné řetězení podstatných jmen a spojek. Řešením je oddělit úkon od důsledku a vztáhnout jednu místní atribuci k přehlednému postupu. Nestačí odstranit všechny výskyty „podle nápovědy“: tím by se vrátil nález 1/2.

**Přesné nové znění odstavce na ř. 109:**

> Česká nápověda popisuje vypnutí Historie v aplikaci Gemini takto:
>
> 1. Otevřete **nabídku vlevo → profilová fotka nebo iniciála → Historie Gemini**.
> 2. Nahoře klepněte na **Zapnuto → Vypnout**, nebo zvolte **Vypnout nastavení a smazat historii**.
>
> **Vypnutí neznamená okamžité odstranění konverzací.** Podle téže nápovědy zůstávají přibližně dva měsíce uložené v účtu, aby Google mohl službu poskytovat, zpracovat zpětnou vazbu a chránit sebe, uživatele i veřejnost. V Historii Gemini se nezobrazí.

**Přesné nové znění odstavce na ř. 115:**

> Nápověda rozlišuje dvě samostatná nastavení pro používání dat k trénování modelů generativní AI:
>
> - **Obsah chatů včetně textu a příloh:** u lidí starších 18 let je ve výchozím stavu zapnuté.
> - **Zvukové nahrávky, videa a sdílení obrazovky z Gemini Live:** ve výchozím stavu je vypnuté.
>
> Zapnout obě nastavení lze podle nápovědy jen se zapnutou Historií. Pro vypnutí používání obsahu chatů uvádí tuto cestu: v aplikaci Gemini **nabídka → Nastavení → Data a ochrana soukromí → Historie**, zrušit zaškrtnutí u obsahu chatu a klepnout na **Vypnout**.

**Přesné nové znění odstavce na ř. 119:**

> Podle nápovědy závisí dostupnost připojených aplikací na oblasti, jazyce, zařízení, používané aplikaci Gemini a typu účtu. Patří mezi ně například Gmail, Kalendář Google a YouTube Music.
>
> Pro odpojení aplikace česká nápověda uvádí:
>
> 1. Otevřete **Přizpůsobit → Konektory**. Pokud možnost **Přizpůsobit** chybí, nejdřív klepněte na ikonu možností.
> 2. Vyhledejte aplikaci, klepněte na ikonu možností a zvolte **Odpojit**.
> 3. Dokončete odpojení podle pokynů.

Vymezení přihlášení a osobního účtu, výjimku pracovního a školního účtu na ř. 105 i podmíněnou dostupnost Telefonu, Zpráv a WhatsApp na ř. 121 ponechat. Odstavec o mazání na ř. 111 ponechat také: správně rozlišuje ovládání období, dne a jednotlivé položky. Hranici **starších 18 let** u trénování nesjednocovat s **od 18 let** u Historie. Názvy položek rozhraní neměnit.

### 6. [WARNING] Dvě FAQ odpovědi potřebují vlastní vymezení tématu

**Místo a citace — ř. 26 a 34:**

> Podle nápovědy otevřete Nastavení → Systém → Gesta → Podržení vypínače a zvolte jinou akci než Digitální asistent.

> Postupy z tohoto návodu pocházejí z nápovědy k aplikaci Gemini a nápověda je nevydává za vypnutí Přehledu od AI nebo režimu AI […]

**Problém:** První odpověď bez otázky nepojmenuje Gemini ani účel změny. Druhá používá „postupy z tohoto návodu“ bez uvedení, jaké postupy to jsou, a odpovídá přes popis dokumentace. Samostatně převzaté odpovědi mají rovnou vymezit předmět. Jde o citovatelnost, nikoli o nové posouzení technického vztahu Gemini a Vyhledávání.

**Přesné nové znění odpovědi na ř. 26:**

> Pro omezení spouštění Gemini podržením vypínače nápověda uvádí cestu Nastavení → Systém → Gesta → Podržení vypínače a výběr jiné akce než Digitální asistent. Kroky se liší podle výrobce telefonu. Když položku nenajdete, nápověda radí hledat v Nastavení „vypínač“, „boční tlačítko“ nebo „gesto“.

**Přesné nové znění odpovědi na ř. 34:**

> Návod k vypnutí Gemini v telefonu popisuje správu mobilní aplikace podle nápovědy Gemini. Tyto postupy nepředkládá jako způsob vypnutí Přehledu od AI nebo režimu AI ve Vyhledávání Google. Pro tyto funkce je určen samostatný návod k vypnutí AI ve Vyhledávání Google.

U druhé odpovědi zachovat vymezení rozsahu návodu; nepřepisovat ji na nedoložené technické tvrzení o účinku přepínačů. Ostatní FAQ odpovědi vlastní téma identifikují; není důvod je všechny přepisovat.

### 7. [WARNING] CTA odpovídá produktu, ale mluví žargonem a málo vysvětluje přechod k webu

**Místo a citace — ř. 159–161:**

> Druhá strana: web v odpovědích AI — návod zdarma pro majitele webu

> **Řešíte Gemini z druhé strany — jako majitel webu?** Na wireframu homepage s deseti anotacemi návod zdarma vysvětluje, jaký signál který prvek dává Googlu, ChatGPT nebo Gemini […]

**Problém:** „Wireframe homepage s deseti anotacemi“ nepřekládá hodnotu nabídky do jazyka běžného uživatele telefonu. „Z druhé strany“ přechod naznačuje, ale neříká přímo, že jde o úpravu obsahu vlastního webu pro AI vyhledávání. Výrazy nejsou samy o sobě zakázané slovníkem; vadí jejich nevysvětlené použití pro toto publikum. Obsahový slib je podle `zdroje/navod-zdarma.ts` v pořádku a z prvního kola jej znovu neotevírám.

**Přesné nové znění závěrečného H2 a odstavce:**

```mdx
## <span class="hl">Web v odpovědích AI</span> — <strong>návod zdarma k úpravě hlavní stránky</strong>

**Provozujete také web nebo e-shop a chcete, aby AI lépe pochopila jeho obsah?** Bezplatný šestistránkový návod ukazuje návrh hlavní stránky webu s deseti vysvětlivkami a pět typických chyb. Pomůže vám zorientovat se v úpravách hlavní stránky pro AI vyhledávání. [Stáhněte AI SEO návod zdarma (PDF za e-mail)](/navod-zdarma/).
```

Znění odpovídá produktovému modulu: hlavní stránka, šest stran, deset anotací, pět chyb a doručení za e-mail. Neslibuje návod k ovládání telefonu ani zaručené doporučování AI. Rozsah zůstává u hlavní stránky, nerozšiřuje se na celý web. Placený Pack ani Audit sem není potřeba přidávat.

### 8. [WARNING] Nadpis praktické tabulky nepojmenuje Gemini

**Místo a citace — ř. 54:**

```mdx
## <span class="hl">Pět možností</span> z nápovědy — <strong>vyberte podle toho, co vám vadí</strong>
```

**Problém:** Hlavní rozcestník návodu má v nadpisu počet možností a obecnou výzvu, ale chybí mu klíčový pojem. Ve výpisu nadpisů čtenář nepozná, zda sekce řeší omezení Gemini, návrat Asistenta, nebo data. To odporuje požadavku tohoto kola, aby H2 nesl pojem i pointu.

**Přesné nové znění:**

```mdx
## <span class="hl">Vypnutí Gemini</span> — <strong>pět možností podle toho, co chcete změnit</strong>
```

Počet možností i možnost výběru zůstávají; nadpis z nich nedělá povinnou posloupnost kroků. Nadpis o návratu k Asistentovi z prvního kola ponechat: jeho opravené opatrné vymezení má důvod.

### 9. [TIP] Vysvětlení výchozího asistenta může mít méně atribucí při stejném významu

**Místo a citace — ř. 72:**

> Výchozí digitální asistent je podle nápovědy […] Nápověda uvádí […] jde o popis nápovědy […] Pro Gemini jako mobilního asistenta nápověda vyžaduje […]

**Problém:** V jednom odstavci se čtyřikrát vrací označení zdroje. Čtenáře to brzdí, aniž přibývá nové rozlišení mezi dokumentací a ověřeným telefonem. Atribuce je ovšem nutná; zkrácení nemá vracet oznamovací větu o skutečně vybrané položce v telefonu.

**Přesné nové znění celého odstavce:**

> Nápověda popisuje výchozího digitálního asistenta jako hlavní asistenční aplikaci zařízení, kterou spustíte dotykem nebo hlasem. Pro Gemini vyžaduje jako výchozí asistenční aplikaci **Google** a položku **Google** uvádí i u Asistenta Google. Jde o popis dokumentace; stav na vašem telefonu jsem neověřoval.

## Co je v pořádku

- **Metadata:** `title` má **56 znaků**, `seoTitle` **54 znaků**, `description` **149 znaků**. Oba titulky splňují konkrétní limit tohoto běhu, SEO titulek začíná hlavním klíčovým spojením. Slug `jak-vypnout-gemini-v-telefonu` je výstižný. Z délky ani použití klíčového slova nevzniká nález.
- **Krátká odpověď:** `answer` má **58 slov**, začíná vysvětlením významu vypnutí Gemini, nikoli negací, a samostatně vymezuje Android, možnosti zásahu, konkrétní nápovědu i datum. Limit 40–60 slov splňuje. Kvůli délce ji nezkracovat; opakování řešit v úvodu těla podle nálezu 3.
- **Formát nadpisů:** všech **8 H2** obsahuje `<span class="hl">` i `<strong>`, všechny **3 H3** jsou prostý text. Nenacházím důvod hlásit chybu značek nadpisů. Nález 8 se týká významu jednoho H2.
- **Slovník a typografie:** v čtenářském textu nenacházím zakázané výrazy ze zadání, záruky výsledků ani manipulativní naléhání. České uvozovky jsou použité správně. Rovné uvozovky kolem YAML hodnot a vlastností komponent jsou syntaxe; neopravovat je na české. „Mluvit s Gemini handsfree“, „Konektory“ a další názvy položek nápovědy ponechat.
- **Interní odkazy:** `/blog/jak-vypnout-ai-overview/` je tematicky vhodný cíl a popisek na ř. 125 „návod k vypnutí AI ve Vyhledávání Google“ je konkrétní. Úvodní „samostatný návod“ má předmět vysvětlený bezprostředně před odkazem; samo o sobě není vadou vyžadující další nález. `/navod-zdarma/` vede na konkrétní produkt, nikoli generický kontakt.

## Stav vypořádání kola 1

Kontrola zahrnula frontmatter, všech šest FAQ odpovědí, tělo, tabulku, položky Stepperu, oba Insighty a titulky, obsah i vlastnosti `fix` v MistakeGridu. Nešlo pouze o vyhledání starých doslovných vět.

| Nález kola 1 | Stav v současném článku | Ověření a případný zbytek |
|---|---|---|
| 1 — rozpor o návratu k Asistentovi | **Vypořádáno; alternativa přijata** | `title` ř. 2 již neslibuje nemožnost návratu; `description` ř. 4 a `answer` ř. 5 připisují výrok stránce ke správě. Rozpor je v FAQ 1 ř. 24, sekci ř. 46–48, kartě 02 ř. 136–137 a shrnutí ř. 155. Kategorické hodnocení starších návodů nezůstalo. |
| 2 — dokumentace vydávaná za rozhraní | **Vypořádáno** | FAQ 4 ř. 30, výchozí asistent ř. 72, Historie ř. 109 a 111 i Konektory ř. 119 mají místní atribuci. Úvod ř. 44 přiznává neověřené zařízení. Tabulka i Stepper označují původ postupů. |
| 3 — dostupnost „Ok Google“ | **Částečně; trvá BLOCKER** | `answer` ř. 5 a úvod ř. 42 uvádějí dostupnost; FAQ 4 ř. 30 a poznámka k tabulce ř. 66 obsahují jazyky, země i dozorované účty. Shrnutí ř. 156 podmínku stále nemá — nález 1 tohoto auditu. |
| 4 — podmínka používání po omezení na zámku | **Vypořádáno** | Ř. 62 obsahuje zastavení aktivace hlasem **nebo** dotykem, odemknutí **a otevření aplikace**. Nález 4 tohoto auditu pouze navrhuje podmínku čitelněji umístit. |
| 5 — osobní účet a přihlášení | **Vypořádáno** | Ř. 105 výslovně vymezuje přihlášené uživatele s osobním účtem, administrátora pracovního či školního účtu a omezení správy uchování. FAQ 5 ř. 32 obsahuje vlastní vymezení účtu i administrátora. |
| 6 — dostupnost připojených aplikací | **Vypořádáno** | Ř. 119 uvádí oblast, jazyk, zařízení, aplikaci Gemini i typ účtu. Ř. 121 omezuje Telefon, Zprávy a WhatsApp na Android a dostupné připojené aplikace. Kategorický původní závěr „nezastaví“ nezůstal. |
| 7 — smazání a systémové aplikace | **Částečně; trvá BLOCKER** | `description` ř. 4, FAQ ř. 24 a 28, úvod ř. 42, tabulka ř. 64, Stepper ř. 89–94 a shrnutí ř. 157 podmínky respektují. V `fix` karty 01 na ř. 132 zůstává nepodmíněné „pak aplikaci smažte“ — nález 2 tohoto auditu. Původní zobecnění na všechny systémové aplikace odstraněno. |
| 8 — další dotykové zkratky | **Vypořádáno** | Úvod ř. 42, poznámka ř. 66, karta 04 ř. 144–145 a shrnutí ř. 156 už nepředkládají tři volby jako úplné vypnutí všech aktivací. Ř. 66 zachovává souvislost s výchozí aplikací Google. |
| 9 — mazání období, dne a položky | **Vypořádáno** | Ř. 111 odlišuje volbu nad historií od ovládání u dne a jednotlivé položky. |
| 10 — autorské pořadí kroků | **Vypořádáno** | Ř. 56 nabízí možnosti; ř. 76 označuje pořadí za doporučení autora; druhý krok Stepperu ř. 85–86 je podmíněný potřebou uživatele. |
| 11 — vymezení AI ve Vyhledávání | **Vypořádáno** | Úvod ř. 44, samostatná sekce ř. 123–125 a FAQ 6 ř. 34 vymezují rozsah návodu. Nález 6 tohoto auditu zlepšuje samostatnost FAQ, neobnovuje faktickou výhradu. |

**Dodatečné doplnění uvedené ve vypořádání:** Podsekce na ř. 113–115 rozlišuje obě trénovací nastavení, jejich výchozí stavy i podmínku zapnuté Historie; ř. 50 zasazuje výjimku zařízení pod minimálními požadavky do oznámení z roku 2025. V doplněné tabulce podmínek v `research.md` jsou obsaženy také opravy a doplnění z devíti bodů prvního auditu. Zde nenacházím další nevypořádaný nález.

**Dva body „Nezapracováno + důvod“:**

1. **Odlišné znění `answer`: přijímám**, protože výrok už připisuje konkrétní stránce ke správě a nepředstírá jednotu celé nápovědy; rozpor je výslovně popsaný v těle, FAQ i shrnutí.
2. **První osoba jednotného čísla: přijímám**, protože „přebírám“ a „neověřoval“ jsou v článku sjednocené a změna osoby nijak neoslabuje atribuci ani upozornění na neověřený telefon.

**Celkem:** 9 z 11 nálezů kola 1 je vypořádáno, 2 jen částečně. Není podklad pro tvrzení, že všech 11 bylo dokončeno v celém souboru.

## Nejasnosti a meze kontroly

Samotné PDF, šablona vykreslení článku a cílová stránka interního článku nejsou součástí dodaného obsahu. CTA je proto posouzené proti `zdroje/navod-zdarma.ts`, chování šablony podle zadání a interní odkaz podle tématu a dodaného research. Funkčnost odkazů ani skutečný vzhled tabulky na mobilu tímto auditem netvrdím. Tyto meze nevyžadují další otázku ani nové odhadované údaje.

Jazyková kontrola vychází z celého dodaného `JAZYK_SLOVNIK.md` v74 a skillu `cestina-audit`. Adresář jeho mechanického checkeru v tomto prostředí neobsahuje skript; kontrola slovníku a formulací proto proběhla ručně, délky metadat a struktura nadpisů byly přepočtené skriptem. Externí API nebylo použito. Slovník ani jeho log nebyly změněny.

**Vytvořený soubor:** `Dokumenty/CODEX/z-clauda/2026-11-30-audit2-jak-vypnout-gemini-v-telefonu/audit2-vysledek.md`.
