# C3 · Jazykový audit návodu k měření návštěv z Firmy.cz a Mapy.com

**Verdikt · Opravit před publikací.** Zásadní jsou tři místa. Titulky zaměňují prokliky za relace, přepínač sugeruje dvě zařazení téže relace a postup v GA4 potřebuje výslovně říct, že pravidlo používá všechny tři podmínky současně.

**Datum** 2026-12-20. **Vstup** `tmp/firmy-cz-mapa-ga4/audit-input.mdx`, SHA-256 `89a820896ddc3e14519836bae9a41839cc6fd1da59a93fce3871815239994dc3`. Všechna čísla řádků odkazují na tuto revizi.

**Metoda** Ruční čtení celého MDX včetně frontmatteru, kroků, rozbalovacích bloků, tří infografik a obou stavů přepínače se skrytou legendou. Návrhy vycházejí z hlasu A v `../marketing/05-messaging-a-tonalita.md`, z `../.claude/rules/obsah-a-jazyk.md` a z cíleného hledání výrazů pro relace, prokliky, výchozí hodnoty a názvy rozhraní v `JAZYK_SLOVNIK.md` v75. Podmínky ukázek jsem porovnal s místním `research.md`. Příkaz `python3 jazyk-check.py tmp/firmy-cz-mapa-ga4/audit-input.mdx --slovnik JAZYK_SLOVNIK.md` vrátil 0 nálezů při 276 pravidlech a 1 171 slovech. Jde o kontrolu textu v MDX.

## Zásadní nálezy

### J01 · Prokliky a relace · ř. 2–4, 60, 162 a 171

**Citace** „Jak měřit prokliky z Firmy.cz a Mapy.com v GA4“, „Měření prokliků z Firmy.cz a Mapy.com v GA4“ a „Stejné číslo pobočky pak v přehledu spojí zaznamenané návštěvy z více služeb.“

**Problém** Oba titulky slibují měření kliknutí, zatímco návod v GA4 pracuje se zaznamenanými relacemi. Rozdíl zazní až na konci. Úvodní „spojí“ navíc naznačuje, že GA4 podle čísla automaticky sloučí data.

**Přepis** H1 „Jak měřit návštěvy z Firmy.cz a Mapy.com v GA4“. `seoTitle` „Měření návštěv z Firmy.cz a Mapy.com v GA4“. Anotace „Pomocí šablony odkazu ve Firmy.cz označíte zdroj a pobočku. V Google Analytics 4 pak porovnáte zaznamenané relace podle služby a pobočky.“ Úvod „Odkaz na web každé pobočky označte zdrojem a číslem pobočky. V GA4 pak můžete podle kampaně porovnat zaznamenané relace téže pobočky z různých služeb. Počet kliknutí na odkaz ve statistikách katalogu se může od počtu relací v GA4 lišit.“ Do kroku s přehledem přidat „Počet zaznamenaných návštěv najdete ve sloupci **Relace**.“

### J02 · První shoda v přepínači pořadí · ř. 144–158

**Citace** „První shoda vybere kanál“, „Vlastní nahoře“, „Vlastní níž“, „První shoda · Firemní profily Seznamu“, „Pak · Organické vyhledávání“ a „Modelová relace odpovídá oběma pravidlům.“

**Problém** „Pak“ působí jako další krok přiřazení, ačkoliv přepínač ilustruje jediný výsledný kanál. „Vlastní níž“ neříká, za kterým kanálem. Ukázková relace potřebuje vlastní hodnoty, jinak si čtenář může převzít `mapy.com` z předchozího příkladu a vztáhnout shodu s Organickým vyhledáváním i na něj.

**Přepis** Titulek „Relace se zařadí do prvního odpovídajícího kanálu“. Nad volbami předpoklad „V ukázce odpovídá relace `search.seznam.cz / ppd` s kampaní `firmy.cz-10001` oběma pravidlům.“ Legenda „Který kanál je v pořadí první?“ Volby „Vlastní kanál první“ a „Organické vyhledávání první“. V prvním stavu „1. Firemní profily Seznamu → sem se relace zařadí“ a „2. Organické vyhledávání“. Ve druhém „1. Organické vyhledávání → sem se relace zařadí“ a „2. Firemní profily Seznamu“.

### J03 · Podmínky musí platit současně · ř. 139 a 164–169

**Citace** „oddělit návštěvy z profilu“, „Pokud chcete řádky vykazovat pohromadě“, „Pro použitou šablonu spojte tři podmínky“, „Zdroj patří do vámi ověřeného seznamu z vizuálu“ a „Dejte pravidlo nad každé obecnější pravidlo“.

**Problém** Návod střídá „oddělit“ a „pohromadě“ bez pojmenování ostatní návštěvnosti, od které má vlastní kanál relace oddělit. „Spojte“ ponechává otevřené, zda stačí jedna podmínka. Obrat „ze seznamu z vizuálu“ zakrývá, že čtenář vybere jen hodnoty, které ověřil pro své profily.

**Přepis** H2 `Jak <span class="hl">v GA4</span> <strong>vytvořit kanál pro firemní profily</strong>?` Odstavec „Chcete-li návštěvy z firemních profilů sledovat v samostatném kanálu, otevřete v GA4 **Administrátor → Zobrazení dat → Skupiny kanálů**. V kopii stávající skupiny vytvořte kanál **Firemní profily Seznamu**. U ukázkové šablony nastavte pravidlo tak, aby platily všechny tři podmínky současně. Zdroj odpovídá některé z hodnot, které jste ověřili v odkazech ze svých profilů, médium je `ppd` a název kampaně začíná `firmy.cz-`. Kanál zařaďte před obecnější kanály, do kterých by se stejná relace mohla zařadit.“ V dalším odstavci „Pokud v šabloně používáte jiné hodnoty, upravte podle nich i pravidlo kanálu. V přehledu Akvizice návštěvnosti potom vyberte dimenzi své skupiny kanálů. V podporovaných přehledech tak můžete zobrazit i dříve zaznamenané relace.“

## Drobné nálezy

### J04 · Sebestačná krátká odpověď · ř. 5

**Citace** „Číslo pobočky z ##ID## uložte do názvu kampaně“ a „Pokud je chcete vidět jako samostatný kanál, dejte jeho přesnější pravidlo před obecnější kanály.“

**Problém** Zájmeno „je“ se gramaticky váže ke zdroji, médiu a kampani, ačkoliv vlastní kanál má seskupovat relace z profilů. „Uložte číslo“ navádí k ručnímu zápisu čísla místo vložení proměnné.

**Přepis** „Šablona odkazu ve Firmy.cz může do parametru `utm_source` doplnit službu, ze které lidé přišli, například `mapy.com`. Do názvu kampaně vložte proměnnou `##ID##`, která dosadí číslo pobočky. V Google Analytics 4 (GA4) porovnejte zaznamenané relace podle zdroje, média a kampaně. Pro relace z firemních profilů můžete vytvořit samostatný kanál a zařadit ho před obecnější kanály.“

### J05 · První infografika a kontrola veřejného odkazu · ř. 69, 78–83 a 87

**Citace** „Co se dosadí do zdroje“, „Projděte vlastní veřejné odkazy“, „Na cílovém webu ověřte, že se proměnné vyplnily“ a „Dobu promítnutí změny popisuje pro Firmy.cz a vyhledávání Seznamu v řádu desítek minut a pro Sreality.cz a Sauto.cz dvakrát denně.“

**Problém** Titulek první infografiky vyžaduje kontext, přestože přímo ukazuje dvojici služba a hodnotu proměnné. „Projděte“ připouští jen přečtení odkazů a „na cílovém webu“ může vést ke kontrole obsahu stránky. Věta o době promítnutí ke stejnému konstruktu pojí délku čekání a četnost aktualizace.

**Přepis** Titulek „Hodnota `##ZDROJ##` podle služby“. Pod výčtem samotný odkaz „Nápověda Firmy.cz“. První krok „V administraci Firmy.cz otevřete Profil a vyberte pobočku. U WWW adresy otevřete pokročilé nastavení URL.“ Druhý krok „Přidejte parametry do adresy cílové stránky, zkontrolujte pobočku a šablonu uložte. Schvalují ji administrátoři Firmy.cz.“ Třetí krok „Otestujte odkaz pobočky“. Popis „Po schválení klikněte na odkaz na web v detailu pobočky na Firmy.cz i na Mapy.com. V adrese po načtení stránky ověřte, že jsou parametry vyplněné a že zůstaly v adrese i po případném přesměrování.“ K časům „Podle nápovědy se změna na Firmy.cz a ve vyhledávání Seznamu projeví v řádu desítek minut. Na Sreality.cz a Sauto.cz se adresy aktualizují dvakrát denně. Na Mapy.com zkontrolujte výsledek kliknutím na odkaz po schválení.“

### J06 · Druhá infografika a směr prokliku · ř. 93, 99–100 a 110

**Citace** „Co poslat v UTM parametrech pro jednu pobočku?“, „Mapy.com → pobočka 10001“, „Modelový proklik. Zdroje se mění, kampaň pobočky zůstává stejná.“ a „Číslo pobočky dodá `##ID##`.“

**Problém** Šipka vede na pobočku, příklad přitom ukazuje hodnoty pro odchod z jejího profilu na web. „Zdroje se mění“ může v diagramu s jedním zdrojem znamenat časovou změnu. Závěrečná věta neříká, do kterého parametru číslo patří.

**Přepis** H2 `Jak <span class="hl">parametry UTM</span> <strong>rozliší službu a pobočku</strong>?` Titulek grafiky „Z Mapy.com na web pobočky 10001“. Popisek „Ukázkové hodnoty po kliknutí na odkaz. Při kliknutí z jiné služby se změní `utm_source`. Název kampaně u téže pobočky zůstane stejný.“ V těle „V parametru `utm_medium` používáme hodnotu `ppd` z příkladu v nápovědě Firmy.cz. Případné placené umístění ověřte samostatně. Do názvu kampaně (`utm_campaign`) dosadí číslo pobočky proměnná `##ID##`.“

### J07 · Co zkopírovat do nastavení · ř. 113–115

**Citace** „Šablona adresy a vyplněný příklad“, „Nahraďte modelovou doménu adresou svého webu“, „První řádek vložte do nastavení Firmy.cz“ a „Tyto tři parametry naplní zdroj, médium a název kampaně.“

**Problém** Doména a úplná cílová adresa jsou dvě různé věci. „První řádek“ může uživatel zkopírovat beze změny. „Naplní“ je vágní a opakuje zobrazená pole.

**Přepis** Popisek „Šablona k úpravě a adresa po kliknutí“. Pokyn „V prvním příkladu nahraďte `https://dilna.example/` úplnou adresou stránky, na kterou má odkaz pobočky vést. Výslednou šablonu vložte do nastavení pobočky. Druhý příklad ukazuje adresu po kliknutí z Mapy.com. Jestliže cílová adresa už obsahuje jiné parametry, připojte první parametr UTM znakem `&`. Každý parametr UTM uveďte jen jednou.“

### J08 · Volitelný typ stránky a hledaná fráze · ř. 128–132

**Citace** „Kdy přidat typ stránky nebo hledanou frázi“, „Proměnnou `##TYP##` můžete předat v `utm_content`“, „může obsahovat kategorii, hledanou frázi nebo oba údaje“ a „zamezit předání údajů umožňujících zjištění totožnosti“.

**Problém** Nadpis se ptá „kdy“, odstavec popisuje jen kam. U `##NAZEV##` je podmětem nejasně buď proměnná, nebo `utm_term`. Formulace o totožnosti je zbytečně úřední.

**Přepis** „Pokud chcete rozlišit návštěvy například z kategorie a z vyhledávání, vložte `##TYP##` do `utm_content`. Nápověda uvádí hodnoty `kategorie`, `hledani` a `hledani-v-kategorii`. Jestliže do `utm_term` vložíte `##NAZEV##`, služba může dosadit název kategorie, hledanou frázi nebo obojí. Zaznamenanou hodnotu hledejte v GA4 v dimenzi **Ruční klíčové slovo relace**.“ Navazující věty „Hledanou frázi sbírejte, jen pokud ji potřebujete a dokážete zamezit předání údajů, podle kterých lze poznat konkrétního člověka. Google tyto údaje zakazuje v Analytics včetně parametrů UTM. K rozlišení zdroje a pobočky stačí základní šablona výše.“

### J09 · FAQ o Mapy.com a `utm_term` · ř. 21–24

**Citace** „Když se použije na odkaz z Mapy.com“, „Co se z Firmy.cz propíše do utm_term?“ a „Pokud ji vložíte do utm_term a GA4 hodnotu zaznamená pro relaci, najdete ji v dimenzi Ruční klíčové slovo relace.“

**Problém** První odpověď začíná popisem dokumentace místo přímého postupu. Ve druhé splývá vložení proměnné ve Firmy.cz s uložením výsledné hodnoty v GA4. Dvojí „ji“ má pokaždé jiný předmět.

**Přepis** První odpověď „Pro pobočku nastavte jednu šablonu v administraci Firmy.cz. Po schválení klikněte v detailu pobočky na Mapy.com na odkaz na web. V cílové adrese hledejte `utm_source=mapy.com`. Stejně otestujte odkazy z dalších služeb, které chcete sledovat.“ Druhá otázka „Jakou hodnotu může šablona Firmy.cz dosadit do `utm_term`?“ Odpověď „Jestliže do `utm_term` vložíte proměnnou `##NAZEV##`, šablona Firmy.cz může dosadit název kategorie, hledanou frázi nebo obojí. Zaznamenanou hodnotu najdete v GA4 v dimenzi **Ruční klíčové slovo relace**. Pokud vám stačí zdroj a pobočka, můžete parametr `utm_term` vynechat.“

### J10 · FAQ o zařazení relace a chybějícím údaji · ř. 25–28

**Citace** „vidím search.seznam.cz s médiem ppd mezi organickým vyhledáváním“, „Pro oddělené vykazování použijte vlastní pravidlo nad obecnějším kanálem“, „Text nic je podle Firmy.cz výchozí dosazená hodnota proměnné“ a „a pak zda GA4 odpovídající parametr zaznamenalo“.

**Problém** Vazba „mezi organickým vyhledáváním“ zamlčuje, že jde o název kanálu. Pokyn střídá pořadí pravidel a kanálů. Zobrazené hodnoty `nic` a `(not set)` v běžném textu splývají s výkladem a „výchozí dosazená hodnota“ přidává zbytečné příčestí.

**Přepis** Třetí otázka „Proč se relace `search.seznam.cz / ppd` zobrazuje v kanálu Organické vyhledávání?“ Odpověď „Výchozí pravidla GA4 mohou zařadit relaci podle zdroje. Hodnotu média `ppd` přebírá GA4 z parametru `utm_medium`. Při kontrole porovnejte zdroj, médium a název kampaně se svou šablonou. Pro samostatný přehled přidejte vlastní kanál a zařaďte ho před obecnější kanály.“ Čtvrtá otázka „Co znamená `nic` v adrese a `(not set)` v GA4?“ Odpověď „`nic` je výchozí hodnota, kterou může šablona Firmy.cz dosadit do adresy. `(not set)` v GA4 označuje chybějící údaj pro danou dimenzi. Nejprve se podívejte na hodnotu parametru v adrese po kliknutí. Potom ji porovnejte s údajem v odpovídající dimenzi GA4.“

### J11 · Dohledání ukázky a návaznost na Pack · ř. 162 a 171–173

**Citace** „Pro modelový odkaz hledáte `mapy.com / ppd` a `firmy.cz-10001`“, „měl řádek `search.seznam.cz / ppd` kanál Organické vyhledávání“ a „obsahuje návrh kontaktní stránky, na kterou můžete zákazníky z profilu přivést.“

**Problém** První věta střídá rozkaz s oznamovací větou a nepojmenovává hledaná pole. Druhá používá analytickou zkratku „měl řádek kanál“ místo přímého popisu výsledku. Závěrečná věta odbočí k produktu bez jasné souvislosti s nastavením cílové stránky.

**Přepis** „V ukázce hledejte zdroj a médium `mapy.com / ppd` a kampaň `firmy.cz-10001`.“ Dále „V našem [dřívějším měření návštěv ze Seznamu](/blog/navstevy-ze-seznam-ai-v-ga4/) se relace označené `search.seznam.cz / ppd` zobrazily v kanálu **Organické vyhledávání**. Při kontrole proto sledujte i název kampaně.“ Závěr „Chcete-li z profilu odkazovat na kontaktní stránku, její návrh najdete v [AI SEO Wireframe Pack](/pack/).“

## Ověřené části

Všechny tři H2 mají zvýrazněný pojem i pointu. Značky Firmy.cz a Mapy.com, doménové hodnoty, identifikátory UTM a ustálené pojmy „relace“, „médium“ a „dimenze“ slouží k orientaci v návodu. Text oslovuje čtenáře jednotně a drží praktický, věcný tón.

aiseo-blogger / OpenAI Codex
