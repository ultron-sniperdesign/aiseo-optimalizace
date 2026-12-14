# VERDIKT — OPRAVIT PŘED PUBLIKACÍ

**Jazykový audit C3 · 2026-12-14 · aiseo-blogger / OpenAI Codex**

Prošel jsem všech 95 řádků pracovní verze `tmp/google-referer/clanek.mdx`, včetně frontmatteru, FAQ, nadpisů, popisků a alternativních textů. Oba původní mobilní PNG jsem přečetl přímo v náhledu. Čísla řádků odkazují na posuzovanou verzi. Mechanický průchod `jazyk-check.py` vyhodnotil 1 018 slov proti 276 pravidlům a našel 0 shod. Nálezy níže vycházejí z ručního průchodu.

## BLOCKER

### J01 [BLOCKER] První schéma vynechává podmínky, které rozhodují o výkladu značky

> „googsrc=ai-uk ve vstupní adrese“ / „Značka pro kliknutí z AI v UK.“ (`jak-cist-signaly-mobil.png`, druhá karta)
>
> „Parametr googsrc=ai-uk na cílové adrese označuje část kliknutí z AI ve Spojeném království…“ (ř. 45, `alt`)

Zkratka „kliknutí z AI v UK“ stojí v samostatně čteném schématu. Vynechává Google i organická kliknutí a váže zemi neurčitě ke kliknutí. Tělo na ř. 55 podmínky stanoví konkrétně pro uživatele ve Spojeném království a rozlišuje placené odkazy. Alternativní text část téhož omezení ztrácí.

**Náprava** — V druhé kartě použít „Google jej přidává, když uživatel ve Spojeném království klikne na neplacený odkaz ve funkci AI.“ Ponechat větu o sdílení. Na mobilu může text zabrat více řádků. V `alt` použít „Parametr googsrc=ai-uk Google přidává do cílové adresy při organických kliknutích uživatelů ve Spojeném království z funkcí AI Googlu. Parametr může zůstat ve sdíleném odkazu.“

## WARNING

### J02 [WARNING] Krátká odpověď zaměňuje původ a doménu, FAQ střídá význam podmětu

> „…předává jen původ odkazující stránky, například google.com.“ (ř. 5)
>
> „Je to odkazující adresa, kterou prohlížeč může poslat spolu s požadavkem. Může obsahovat celou adresu, jen její původ nebo vůbec nepřijít.“ (ř. 24)

`google.com` je ukázka samotné domény. Úplný příklad původu už článek má na ř. 51. V FAQ ze slovesa „obsahovat“ vychází, že adresa může obsahovat celou adresu. Odpověď začínající „Je to“ navíc závisí na otázce.

**Náprava** — V `answer` použít „Při kliknutí ve webovém Vyhledávání Google v ní prohlížeč zpravidla pošle původ odkazující stránky, například https://www.google.com/.“ FAQ začít „Hlavička Referer může obsahovat celou odkazující adresu nebo jen její původ. Někdy ji prohlížeč vůbec nepošle.“ Zachovat návaznou větu o pravidlu `origin`.

### J03 [WARNING] Začátek ukazuje hodnotu, ale skáče k vágnímu úkolu

> „V záznamu požadavku na produktovou stránku najdete `https://www.google.com/`. Do vyhodnocení kampaně chcete napsat, odkud návštěva přišla. Nejdřív se podívejte na dva různé údaje: na odkazující adresu v hlavičce `Referer` a na parametry vstupní stránky.“ (ř. 39)

Úvodní věta neříká, v jakém poli je ukázaná adresa. „Do vyhodnocení kampaně chcete napsat“ přidává nepodložený kontext placené či marketingové kampaně bez praktického přínosu. Parametry jsou součástí adresy, odlišného místa v záznamu.

**Náprava** — „Otevřete serverový záznam požadavku na produktovou stránku. V hlavičce `Referer` vidíte `https://www.google.com/`. Pokud chcete zjistit, co se dá říct o původu návštěvy, zkontrolujte také parametry ve vstupní adrese. Schéma ukazuje, jak oba údaje číst.“ Zachovat konkrétní situaci a krátký přechod k prvnímu obrázku.

### J04 [WARNING] Popisky prvního schématu zamlžují, co ukazuje doména a co znamená prázdný záznam

> „Vodítko ke zdroji z Googlu.“ (`jak-cist-signaly-mobil.png`, první karta)
>
> „Google v hlavičce ukazuje na zdroj, konkrétní plochu z něj nepoznáte.“ / „Bez obou údajů původ neurčíte.“ (ř. 45, `alt`)

„Ke zdroji z Googlu“ směšuje zdroj s místem, odkud pochází. „Bez obou údajů“ se dá číst jako požadavek na přítomnost obou zároveň. Třetí karta popisuje případ, kdy oba chybí. Samotná doména má přitom v první kartě informační hodnotu.

**Náprava** — Na první kartě použít „Doména ukazuje na Google jako zdroj.“ V `alt` použít „Doména Googlu v hlavičce ukazuje na Google jako zdroj. Typ výsledku z domény nepoznáte.“ Poslední větu nahradit „Když chybí hlavička i parametr, z těchto údajů zdroj návštěvy neurčíte.“

### J05 [WARNING] Původ adresy a příklady se v pasáži o webovém vyhledávání míchají

> „…dostanete z běžného webového vyhledávání zpravidla schéma a doménu, například `https://www.google.com/` nebo místní doménu.“ / „V jiných případech se může v záznamu objevit běžná doména Googlu.“ (ř. 51)

Ve výčtu stojí úplná ukázka hlavičky vedle samotné domény. Závěrečné „v jiných případech“ nepojmenovává, zda jde stále o jiný způsob otevření odkazu v aplikaci Google pro Android.

**Náprava** — „U běžného webového vyhledávání zpravidla v hlavičce uvidíte například `https://www.google.com/` nebo obdobnou adresu s místní doménou. Příklad obsahuje schéma `https` a doménu.“ U věty o běžné doméně výslovně doplnit příslušný kontext, který má autor podložený. Pokud má vyjadřovat stále chování aplikace Google, použít „Podle způsobu otevření odkazu se i u aplikace Google může v záznamu objevit běžná doména Googlu.“

### J06 [WARNING] Územní podmínka se v těle přesouvá od člověka k webu a k „českému Vyhledávání“

> „Českému webu může dorazit, když na něj klikne uživatel ze Spojeného království.“ / „Naopak návštěva z českého Vyhledávání může pocházet z AI i bez této britské značky.“ (ř. 55 a 61)

„Kliknout na web“ je v technickém výkladu nepřesné a „dorazit webu“ vynechává adresu. „České Vyhledávání“ může znamenat lokalizaci rozhraní, české výsledky nebo místo uživatele. U parametrů přitom článek pracuje s posledním z těchto významů.

**Náprava** — „Parametr se může objevit i v adrese českého webu, když na odkaz klikne uživatel ve Spojeném království.“ Na ř. 61 použít „Návštěva uživatele v Česku může přijít z funkce AI ve Vyhledávání Google i bez parametru `googsrc=ai-uk`.“

### J07 [WARNING] Upozornění na sdílení má správnou pointu, ale dává pokyn s nejasným odkazem

> „Při vyhodnocení si proto označte návštěvy s parametrem a vedle něj sledujte dostupný zdroj.“ / „U chybějícího zdroje nechte původ otevřený.“ (ř. 58)

„Vedle něj“ odkazuje gramaticky k parametru, ale zdroj patří k návštěvě. „Nechte původ otevřený“ neříká, co zaznamenat. V praktické instrukci lze popsat obojí přímo.

**Náprava** — „U návštěv s tímto parametrem zaznamenejte také zdroj návštěvy, pokud ho máte k dispozici. Když je zdrojem sociální síť, mohla se značka přenést ve sdíleném odkazu. Bez údaje o zdroji uveďte původ jako neurčený.“

### J08 [WARNING] Kontrola vlastního webu nemá konkrétní vstup a mísí průchod parametru s původem návštěvy

> „Použijte zkušební adresu se stejným parametrem. Tím ověříte, zda ho váš web zachová až do měření. O tom, odkud přišla skutečná návštěva, takový test nic neměří.“ (ř. 65)
>
> „Pokud adresu zkoušíte ručně, proveďte test v testovacím prostředí, aby záznam nevstoupil do běžného vyhodnocení.“ (ř. 75)

„Stejný parametr“ odkazuje přes celý předchozí oddíl, ukázka konkrétní zkušební adresy chybí. Dovětky „o tom … nic neměří“ a „záznam nevstoupil do vyhodnocení“ jsou nepřirozené vazby. Samotná věta před obrázkem navíc přechází od adresy přímo k měření, které schéma rozděluje do tří míst.

**Náprava** — „Přidejte `googsrc=ai-uk` do adresy zkušební stránky. Například `https://eshop.example/produkt/?googsrc=ai-uk`. V testovacím prostředí ověřte, zda parametr zůstane po přesměrování a zda ho zachytí analytika. Test ukáže, co se na vašem webu stane s parametrem.“ Ukázkovou adresu při sazbě vložit do samostatného bloku kvůli zalamování. Informaci o testovacím prostředí uvést jen jednou, v případě potřeby s dovětkem „aby se testovací záznam nepromítl do běžných přehledů“.

### J09 [WARNING] Druhé schéma v posledním kroku neříká, který údaj má analytika uložit

> „Přišla vstupní adresa se značkou?“ / „Zůstala značka i v cíli?“ / „Vidíte ji, pokud se měření spustilo?“ (`cesta-parametru-mobil.png`)
>
> „Po přesměrování ověříte, že parametr zůstal ve finální adrese. Až pokud proběhne měření, zkontrolujete údaj také v analytice.“ (ř. 69, `alt`)

Měření se může spustit a přesto adresu s parametrem nezaznamenat. To tělo vysvětluje na ř. 77. Obrázek by měl ve třetím kroku požadovat právě kontrolu zaznamenané adresy. V `alt` znění „ověříte, že“ předjímá výsledek přesměrování a „až pokud“ spojuje dvě různé vazby.

**Náprava** — Pod nadpisy tří karet použít „Obsahuje požadavek parametr?“, „Je parametr i v cílové adrese?“ a „Zaznamenala analytika adresu s parametrem?“. V `alt` použít „Na serveru zkontrolujte adresu prvního požadavku. Po přesměrování ověřte, zda je parametr v cílové adrese. Pokud se spustí měření, zkontrolujte, zda analytika uložila adresu s parametrem.“

### J10 [WARNING] V návodu se směšují požadavky na soubory s údaji o relaci

> „Obrázky, styly nebo skripty mohou v hlavičce nést adresu už otevřené stránky…“ (ř. 75)
>
> „V GA4 můžete porovnat zdroj relace a rozměr vstupní stránky včetně parametrů.“ (ř. 77)

Hlavička patří požadavku na obrázek, styl či skript. Čtenář má tedy filtrovat požadavky, jejichž adresy odpovídají vstupním stránkám. V GA4 sloveso „porovnat“ naznačuje porovnávání hodnot dvou různých polí. Smyslem je zobrazit dvě pole u téhož vyhodnocení. „Rozměr“ navíc čte netechnický čtenář jako fyzickou velikost stránky.

**Náprava** — „Požadavky na obrázky, styly nebo skripty mohou v hlavičce Referer obsahovat adresu už otevřené stránky. V serverových záznamech proto vybírejte požadavky na vstupní stránky.“ Dále „V GA4 si vedle zdroje relace zobrazte dimenzi vstupní stránky včetně parametrů adresy.“ Ponechat odkaz na nápovědu a pokyn hledat konkrétní klíč a hodnotu.

### J11 [WARNING] Nadpis o kliknutích a relacích i odstavec o srovnání zůstávají abstraktní

> „Kliknutí a relace mají různý způsob počítání“ (ř. 79)
>
> „Čísla proto čtěte vedle sebe jako dvě měření s vlastním rozsahem.“ (ř. 83)

Sloveso „mají“ a sousloví „s vlastním rozsahem“ zakrývají, co nástroje ve skutečnosti zaznamenávají a co má čtenář ve srovnání sjednotit. Příklad s odchodem před spuštěním měření je užitečný, protože ukazuje konkrétní následek.

**Náprava** — Nadpis „Search Console počítá kliknutí, GA4 měří relace“ s vyznačením klíčového pojmu a pointy podle šablony. Ponechat příklad s předčasným zavřením stránky. Pro samotné srovnání použít „Vyberte stejné období a odpovídající skupiny stránek a zdrojů. Kliknutí a relace uveďte jako dvě samostatné hodnoty.“ Zachovat následující omezení interpretace rozdílu.

### J12 [WARNING] Shrnutí používá vágní akce a stírá rozdíl mezi adresou před přesměrováním a po něm

> „…pozorovaný údaj a jeho mez“ (ř. 85)
>
> „Ověřte průchod značky“ / „…zda do měření dorazila stejná adresa včetně parametru.“ / „Závěr opřete o správné měření“ / „kliknutí z přehledu AI v Search Console“ (ř. 89–90)

Z „jeho meze“ čtenář těžko odvodí, co konkrétně uvést. Přesměrování může změnit adresu a zachovat parametr, což je zde předmětem kontroly. „Kliknutí z přehledu“ zní, jako by uživatel klikal v Search Console. Z přehledu pochází záznam o kliknutí.

**Náprava** — H2 „Jak do vyhodnocení zapsat zdroj návštěvy a dostupné důkazy“. Druhý krok „Zkontrolujte parametr po přesměrování“ s popisem „Ověřte, zda je parametr v cílové adrese a zda analytika zaznamenala adresu s tímto parametrem.“ Třetí krok „Zaznamenejte kliknutí, relace a požadavky odděleně“ s popisem „Počet kliknutí vezměte z přehledu AI v Search Console. Relace sledujte v GA4 a požadavky s parametrem v serverových záznamech. U nejasných případů uveďte zdroj jako neurčený.“

## TIP

### J13 [TIP] Rozlišit přesný parametr a obecnou značku už ve druhém nadpisu

> „Značka googsrc se týká uživatelů ve Spojeném království“ (ř. 53)

`googsrc` je klíč, článek popisuje konkrétní kombinaci klíče a hodnoty. „Se týká“ je v nadpisu méně informativní než pojmenování situace, ve které Google parametr přidává.

**Náprava** — „Kdy Google přidává parametr `googsrc=ai-uk` ve Spojeném království“. Hned v první větě sekce uvést, že podmínka se týká uživatele, který kliká.

### J14 [TIP] FAQ může pojmenovat, kdo skutečně posílá hlavičku a kde lze kliknutí zkontrolovat

> „Stejnou hodnotu mohou poslat běžné výsledky, AI funkce i některé další plochy Googlu. Kliknutí z generativních funkcí Vyhledávání sledujte společně v příslušném přehledu Search Console.“ (ř. 26)

Samotné výsledky hlavičku neposílají. „Příslušný přehled“ je neurčitý, přestože tělo uvádí jeho jméno.

**Náprava** — „Stejná doména se v hlavičce Referer může objevit po kliknutí na běžný výsledek, v některé z funkcí AI nebo v dalších plochách Googlu. Souhrn kliknutí z generativních funkcí Vyhledávání je v přehledu generativní AI v Search Console.“

### J15 [TIP] Dotazy ve FAQ přirozeněji vyjádřit z pozice uživatele

> „Přidává Google googsrc=ai-uk i návštěvníkům z Česka?“ / „Je prázdný Referer doklad přímé návštěvy?“ / „Proč kliknutí v Search Console nesedí na relace v GA4?“ (ř. 27, 29 a 31)

Parametr se přidává do adresy. „Je … doklad“ a „nesedí na relace“ mají v daném kontextu plynulejší české ekvivalenty.

**Náprava** — „Dostanou značku googsrc=ai-uk i odkazy, na které klikne uživatel v Česku?“ / „Znamená prázdná hlavička Referer přímou návštěvu?“ / „Proč se liší počty kliknutí v Search Console a relací v GA4?“ V odpovědi na druhý dotaz pojmenovat oba případy „Z prázdné nebo chybějící hlavičky Referer zdroj návštěvy neurčíte.“

### J16 [TIP] Popisek druhého schématu opakuje názvy karet, místo aby uzavřel jejich výklad

> „První požadavek na server, cílová adresa po přesměrování a záznam v analytice jsou tři oddělená místa kontroly.“ (ř. 70)

Samostatné znění je věcné, ale jen opakuje počet a názvy karet. Pro text pod obrázkem je přínosnější vysvětlit, co z rozdílu mezi těmito místy plyne, jak to na ř. 77 už dělá tělo.

**Náprava** — „I když parametr po přesměrování zůstane v adrese, ověřte samostatně, zda ho zaznamenala analytika.“

### J17 [TIP] CTA je věcné, vazbu „návod na homepage“ lze zpřesnit

> „Chcete po kontrole měření zlepšit i to, co se čtenář dozví na hlavní stránce? Návod zdarma na homepage pro AI vyhledávání ukazuje rozvržení stránky s anotacemi, hlavním nadpisem, krátkou odpovědí a otázkami zákazníků.“ (ř. 93)

Otázka přechází od technického měření k jinému úkolu opisem. „Návod na homepage“ může znamenat návod umístěný na hlavní stránce. Nabídka sama slibuje konkrétní obsah a nepřipisuje návodu funkce analytiky.

**Náprava** — „Pokud po kontrole měření upravujete i hlavní stránku, v [návodu zdarma](/navod-zdarma/) najdete vzor jejího rozvržení s poznámkami k hlavnímu nadpisu, krátké odpovědi a otázkám zákazníků.“

## Kontrola vůči šabloně Vizuální analýza

- `variant: "rich"` odpovídá zvolené šabloně. `category: "tutorial"` sedí k postupu, který má čtenář zopakovat na vlastním webu. Krátká odpověď má 50 slov a začíná definicí. `seoTitle` má 46 znaků, klíčový pojem je na začátku. Meta description má 140 znaků. Všech pět H2 používá požadované zvýraznění.
- **První schéma** odpovídá v první části článku na otázku, co lze vyčíst z kombinace hlavičky a parametru. Tři případy se od sebe liší a čtenář si může dohledat, co znamená prázdný záznam. Zásadní rozsah značky musí být zřejmý přímo v obrázku i v `alt` (J01). V doprovodné větě zůstává rozlišení, ve které adrese údaj hledat.
- **Druhé schéma** řeší samostatnou praktickou otázku, kde při testu ověřit, že parametr zůstal. Šipky ukazují sled prvního serverového požadavku, cílové adresy a analytiky. Návrhy J08 a J09 doplňují testovací vstup a výsledek, který má čtenář na každém místě ověřit.
- Oba obrázky jsou schémata bez naměřených hodnot a v závěru je uvedeno, že jsou ilustrační. Původní PNG o šířce 335 px jsou vizuálně čitelné. Kontrola se týká těchto samostatných náhledů. Načtení, pořadí a výslednou čitelnost na stránce při viewportu 375 px lze ověřit až v hotovém renderu.
- `Insight` vysvětluje riziko sdílení přímo u územní podmínky. `Stepper` vede od výběru příkladu přes test k vyhodnocení. FAQ zůstává ve frontmatteru. Tón je edukativní a bez nátlaku. Názvy služeb, kódové identifikátory a zavedené termíny jako „plocha“, „relace“ a „homepage“ jsem posuzoval jen v kontextu jejich použití.
