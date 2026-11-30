# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit faktů a aktuálnosti k **30. 11. 2026**, kolo 1 ze dvou. Článek ani podklady nebyly změněny. Ověření vychází výhradně z dodaných souborů; web ani rozhraní Search Console nebyly otevřeny. Citované řádky odpovídají dodané verzi `clanek.mdx`.

Refresh správně opravuje postupné nasazování a původní představu jediného nastavení pro celou doménu. K publikaci ale brání zejména neověřené výroky o rozhraní, vynechané podmínky dědění a konfigurace, příliš široký výklad CMA a nepodložené závěry o měření. Shodné vady v těle, FAQ a shrnutí jsou sdružené pod jedním nálezem; opravu je nutné promítnout do všech uvedených výskytů.

## 1. [BLOCKER] Popis obrazovky nemá doklad z rozhraní

**Místo a citace:** `clanek.mdx:69`: „Nápověda umisťuje ovládání do nastavení služby, do části Generativní AI ve Vyhledávání.“ Stejná cesta je ve FAQ na `clanek.mdx:28`. Dále `clanek.mdx:75`: „Vlastník doménové služby pak podle nápovědy uvidí upozornění.“ Na `clanek.mdx:168` se z toho stává „dostane upozornění“.

**Vada:** Jde o umístění ovládání a konkrétní výstup obrazovky. Řádek Rozhraní je v `research.md:13` prázdný a `research.md:15` výslovně uvádí neověřenou podobu ovládání. Podle zvláštního pravidla tohoto kola nestačí připsat takový výrok nápovědě ani připojit větu „rozhraní jsem neověřoval“. Výraz „dostane upozornění“ navíc připouští dojem aktivního doručení; zdroj popisuje oznámení na stránce ovládání pro vlastníky doménové služby nejvyšší úrovně.

**Zdroj:** `zdroje/gsc-search-generative-ai-control-en.txt:28` a ř. 103–105; [nápověda ovládání, en](https://support.google.com/webmasters/answer/16908024?hl=en). Vrstva důkazu: dokumentace, nikoli UI.

**Konkrétní oprava bez nového ověřování:** Vypustit cestu v rozhraní z ř. 28 a 69 i příslib upozornění z ř. 75 a 168. Místo ř. 69 vložit:

> Článek vychází z dokumentovaného chování ovládání. Jeho aktuální podobu v Search Console jsme neověřovali.

Větu o přepsání v ř. 75 ponechat ve znění navrženém v nálezu 3. Tabulku voleb uvést jako **tři dokumentované způsoby nastavení**, bez příslibu aktuálních popisků konkrétní obrazovky. Obsah přehledu výkonu řeší samostatně nález 7.

## 2. [BLOCKER] Český původ webu není výjimka z CMA; územní omezení bodu 9 text nedokládá

**Místo a citace:** `clanek.mdx:111`: „Povinnosti platí ve Spojeném království, ne u nás. … Nárok na něj z britského rozhodnutí ale neplyne“. `clanek.mdx:188`: „Britské povinnosti se týkají Spojeného království.“ Ve FAQ na `clanek.mdx:30`: „Ve Spojeném království navíc britský úřad CMA od 3. 12. 2026 Googlu zakazuje…“; podobně ř. 177.

**Vada:** Bod 2 omezuje **body 3–8 podle umístění příjemce výstupu**, nikoli podle sídla vydavatele či jazyka/domény webu. Vydavatelem je podle definice kdokoli, kdo zpřístupňuje obsah na webu. Český web proto nelze z věcného rozsahu předem vyloučit, pokud jde o jeho obsah ve výstupech pro uživatele ve Spojeném království. Současně bod 2 výslovně zahrnuje jen body 3–8, nikoli zákaz odvety v bodě 9. Samotné oznámení neopravňuje přenést na bod 9 totéž omezení ani vyhlásit jeho celosvětovou působnost. Jde o hranici toho, co lze dovodit z dodaného textu, nikoli o závěr, že bod 9 mimo Británii určitě platí.

**Zdroj:** `zdroje/cma-publisher-cr-notice.txt:30` (definice vydavatele), ř. 49–51 (bod 2), ř. 102–105 (bod 9); [plné oznámení CMA](https://assets.publishing.service.gov.uk/media/6a1ec73a59fb7a60f827f64e/Publisher_CR_Notice.pdf). `research.md:41` tento rozdíl zachycuje jen částečně; ř. 37 jej opět zužuje na Spojené království.

**Konkrétní nové znění místo právních závěrů v ř. 111 a 188:**

> Body 3–8 se podle bodu 2 vztahují na výstupy pro uživatele nacházející se ve Spojeném království. Rozhoduje tedy příjemce výstupu, ne původ webu; takový výstup může využívat i obsah českého vydavatele. Z tohoto ustanovení nelze dovodit povinnost nabídnout stejné ovládání pro výstupy uživatelům v Česku. Bod 9 zakazuje bránit vydavatelům v použití ovládání nebo je za jeho použití trestat. Bod 2 na něj výslovně neodkazuje; jeho přesný územní dosah zde z oznámení nevyvozujeme.

**Náhrada právní věty ve FAQ na ř. 30 a v ř. 177:**

> Oznámení CMA navíc obsahuje zákaz odvety za použití těchto ovládání v bodě 9, účinný od 3. 12. 2026. Územní omezení uvedené v bodě 2 výslovně platí pro body 3–8; dosah bodu 9 mimo tento rámec zde neposuzujeme.

Nezaměňovat tento závěr s celosvětovou dostupností produktu: tu nezávisle dokládá oznámení Googlu z 31. 8. 2026.

## 3. [BLOCKER] Vlastní nastavení neznamená zahrnutí; výchozí stavy potřebují přednost dědění

**Místo a citace:** `clanek.mdx:168`: „Podřízená služba s vlastním nastavením zůstane zahrnutá i po vyloučení domény“. `clanek.mdx:73`: „Služba přebírá nastavení nejbližší nadřazené služby…“. V tabulce `clanek.mdx:58` je zahrnutí výchozí „pro všechny služby“, ale na ř. 60 je pro služby s rodičem výchozí dědění. Stejné zjednodušení je ve FAQ na ř. 28.

**Vada:** Podřízená služba může mít ručně nastaveno také **vyloučení**. Podmínkou, za níž po vyloučení rodiče zůstane zahrnutá, je její vlastní volba zahrnutí. Dědění se zase uplatní u služby, která je ponechána v režimu dědění; ruční volba její vlastní stav přepíše. Dva „výchozí“ stavy je nutné vyložit s touto předností, jinak čtenář může očekávat zahrnutí i při děděném vyloučení.

**Zdroj:** `zdroje/gsc-search-generative-ai-control-en.txt:32`–34, ř. 42–43 a 103–104; [nápověda ovládání, en](https://support.google.com/webmasters/answer/16908024?hl=en). Podmínka dědění je částečně v `research.md:36`, konkrétní hodnota přepsání tam není rozlišena.

**Konkrétní nové znění ř. 73:**

> Služba ponechaná v režimu dědění přebírá nastavení nejbližší nadřazené služby, která má dědění ručně vypnuté a nastavenou vlastní volbu. Pokud taková nadřazená služba není, dědí ze služby typu Doména nejvyšší úrovně. Vlastník podřízené služby může pro její rozsah nastavit vlastní zahrnutí nebo vyloučení.

**Konkrétní nové znění ř. 168:**

> Podřízená služba s ručně zvoleným zahrnutím může zůstat zahrnutá i po vyloučení nadřazené doménové služby. Vlastní vyloučení naopak ponechá její rozsah vyloučený.

**Oprava tabulky a FAQ:** U zahrnutí uvést „základní výchozí hodnota; služba s nadřazenou službou ve výchozím stavu dědí“. U dědění ponechat podmínku existence nadřazené služby. Neslibovat tedy automatické zahrnutí každé služby s rodičem.

## 4. [BLOCKER] „Po adresářích ano“ potřebuje přesný rozsah služby; pozdější popření dostupnosti mimo Británii mu odporuje

**Místo a citace:** `clanek.mdx:71`: „po adresářích ano, po stránkách ne“. `clanek.mdx:75`: „služby s předponou URL `example.com/blog/`“. `clanek.mdx:157`: „Odhlásit lze podřízenou službu, třeba adresář“. Naproti tomu `clanek.mdx:188`: „Jestli Google ovládání po adresářích a stránkách nabídne i jinde, neoznámil.“ Obdobně `research.md:15`.

**Vada:** Dokumentace dovoluje odlišné nastavení podřízené služby jejímu vlastníkovi. Nejde o libovolný adresář vybraný mimo strukturu služeb. U předpony URL záleží také na protokolu a hostiteli: nastavení pro `https://example.com/blog/` neřeší automaticky `http://example.com/blog/` ani `https://www.example.com/blog/`. Příklad bez protokolu rozsah nedourčuje. U hlubších služeb je třeba zohlednit jejich ruční přepsání. Zároveň už dodané zdroje dokumentují celosvětové ovládání a výjimky podřízených služeb bez britského omezení. Věta, že adresářová možnost mimo Británii nebyla oznámena, tak v článku popírá právě popsanou možnost; je nutné odlišit ji od budoucího samostatného ovládání po jednotlivých stránkách.

**Zdroj:** `zdroje/gsc-search-generative-ai-control-en.txt:23`, ř. 42–43, 72–86 a 103–104; `zdroje/google-blog-new-opportunities.txt:251`; [nápověda ovládání, en](https://support.google.com/webmasters/answer/16908024?hl=en), [oznámení Googlu](https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/). Tabulka `research.md:36` neuvádí hranice předpony podle protokolu a hostitele.

**Konkrétní nové znění ř. 75 a vysvětlení zkratky:**

> Podle nápovědy může vlastník podřízené služby s předponou URL, například `https://example.com/blog/`, ručně zvolit vyloučení pro její rozsah. Tím se automaticky neřeší jiné protokoly nebo hostitelé. Pro všechny zamýšlené části webu je nutné zahrnout odpovídající služby a zohlednit vlastní nastavení hlubších podřízených služeb. „Po adresářích“ zde znamená prostřednictvím takto vymezených služeb v Search Console.

**Náhrada druhé věty v ř. 188:**

> Google dokumentuje přepsání nastavení pro podřízené služby v rámci celosvětově dostupného ovládání. Dodané zdroje neobsahují samostatný příslib ovládání po jednotlivých stránkách pro výstupy uživatelům mimo Spojené království.

Stejnou opravu provést v části „Nelze ověřit“ v researchi; podmínku služby doplnit také do samostatného FAQ na ř. 32.

## 5. [BLOCKER] Recept na kombinaci Google-Extended a Search Console vynechává zachování zahrnutí

**Místo a citace:** `clanek.mdx:91`: „Zůstat ve Vyhledávání i v AI funkcích, omezit trénink a ukotvení v jiných AI produktech Googlu | zakázat Google-Extended v robots.txt“. Celá tabulka je na ř. 87–92; první recept na ř. 89 říká „nic neblokovat, web zahrnout“.

**Vada:** Samotný zákaz Google-Extended nezahrne web zpět do AI funkcí, pokud je efektivní nastavení služby nebo jejích předků vylučuje. Nemůže ani obnovit přístup Googlebotu, pokud je blokován. Dokumentace předpokládá dostupnost obsahu a odděluje nastavení jednotlivých účelů. Sloveso „zůstat“ navíc nesmí působit jako záruka indexace či zobrazení: tentýž zdroj výslovně upozorňuje, že ne všechen dostupný obsah Google projde, zaindexuje nebo použije.

**Zdroj:** `zdroje/google-gen-ai-controls.txt:367`–388 a 417–431; [dokumentace kombinací ovládání](https://developers.google.com/search/docs/fundamentals/gen-ai-controls). Podmínky kombinací v tabulce `research.md:34`–41 chybějí.

**Konkrétní doplnění před tabulku:**

> Následující kombinace popisují povolené použití obsahu, nikoli záruku zobrazení. Pro ponechání způsobilosti ve Vyhledávání musí být obsah dostupný Googlebotu a nesmí být vyloučen z indexace. U Search Console rozhoduje výsledné nastavení konkrétního rozsahu po započtení dědění a ručních přepsání.

**Konkrétní opravené znění čtyř receptů:**

| Cíl | Co nastavit při splnění uvedených předpokladů |
|---|---|
| Povolit AI funkce Vyhledávání, trénink a ukotvení v dalších dotčených AI produktech Googlu | Ponechat efektivní zahrnutí v Search Console a nezakazovat Google-Extended. |
| Povolit trénink, vyloučit AI funkce Vyhledávání | Pro dotčené rozsahy nastavit efektivní vyloučení v Search Console a nezakazovat Google-Extended. |
| Povolit AI funkce Vyhledávání, omezit trénink a ukotvení v dalších dotčených AI produktech Googlu | Zakázat Google-Extended a současně zachovat efektivní zahrnutí v Search Console. |
| Vyloučit AI funkce Vyhledávání a omezit trénink i ukotvení v dalších dotčených AI produktech Googlu | Nastavit efektivní vyloučení v Search Console a zakázat Google-Extended. |

Omezení Google-Extended vztahovat na produkty a služby pokryté jeho pravidly, nikoli na libovolné využití obsahu společností Google.

## 6. [BLOCKER] Samostatné odpovědi slibují ztrátu veškeré návštěvnosti z AI funkcí bez výjimek

**Místo a citace:** FAQ `clanek.mdx:26`: „Web pak z nich nedostane zobrazení ani návštěvy“. FAQ `clanek.mdx:36`: „Weby, které prodávají zboží nebo služby, odhlášením přijdou o zobrazení v AI funkcích a o návštěvy z nich“. Obdobně lead `clanek.mdx:44`, rozhodovací tabulka ř. 156 a shrnutí ř. 194. `answer` na ř. 5 uvádí rozsah funkcí, ale nevysvětluje samostatnost Merchant Center a Ads.

**Vada:** Nápověda tento účinek vztahuje k obsahu a odkazům podléhajícím ovládání. Výslovně zachovává jiná rozhodnutí o účasti v Merchant Center a Google Ads. Samostatná FAQ odpověď tuto výjimku neobsahuje a majiteli e-shopu může sdělovat, že zmizí každé jeho zobrazení či návštěva v daném prostředí. Navíc musí jít o skutečně vyloučený rozsah po zohlednění přepsání a po době potřebné k projevení změny. Výjimka v těle na ř. 65 a zpoždění na ř. 67 jsou správně, ale samostatně citovanou FAQ nenahrazují.

**Zdroj:** `zdroje/gsc-search-generative-ai-control-en.txt:33`, ř. 37–40 a 42–43; [nápověda ovládání, en](https://support.google.com/webmasters/answer/16908024?hl=en). Výjimky jsou v `research.md:36`.

**Konkrétní nové znění FAQ na ř. 26:**

> Ovládání podle Googlu řídí zobrazení a ukotvení v Přehledu od AI, režimu AI a generativních funkcích Objevit. Po projevení vyloučení nemají odkazy ani obsah z účinně vyloučeného rozsahu služby v těchto funkcích získávat zobrazení nebo návštěvy. Nastavení nepřepisuje samostatnou účast v Merchant Center a Google Ads; podřízené služby mohou mít vlastní volbu. Obsah jiných webů zůstává dostupný a může být podobný vašemu. Změna se obvykle projeví za několik dní, některý obsah později.

**Cílené znění pro ostatní absolutní věty:**

> Vyloučením přijdete o možnost zobrazení a návštěv z obsahu a odkazů podléhajících tomuto ovládání, jakmile se změna pro daný rozsah projeví. Samostatnou účast v Merchant Center a Google Ads tím neměníte.

V `answer` omezit účinek výslovně na dotčený rozsah služby a doplnit výjimku pro Merchant Center a Ads; délku odpovědi posoudí druhé kolo.

## 7. [BLOCKER] „Nápověda kliky neuvádí“ se mění v neověřenou jistotu o tom, co přehled neumí

**Místo a citace:** `clanek.mdx:136`: „Podle nápovědy ukazuje zobrazení… Kliky nápověda neuvádí“. Naproti tomu `clanek.mdx:144`: „Přehled výkonu ukáže zobrazení, ne to, kolik návštěv a tržeb vám AI funkce Googlu přinesly.“ V researchi je tentýž posun na `research.md:15` a ř. 25: „jen zobrazení“.

**Vada:** Dodaná nápověda pozitivně dokládá metriku zobrazení, dimenze a některá omezení. To, že neuvádí kliky, samo o sobě nedokazuje, že žádné kliky v aktuálním rozhraní nejsou. UI ověřeno nebylo. Věta v ř. 144 je tedy silnější než doklad a současně slibuje konkrétní obsah obrazovky, což je podle pravidla kola blocker. Nelze z ní udělat ani opačné tvrzení, že přehled kliky má.

**Zdroj:** `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt:20`–43 a 49–64; `zdroje/google-blog-new-opportunities.txt:245` zmiňuje metriky zobrazení a další metriky až jako budoucí rozvoj; [nápověda přehledu](https://support.google.com/webmasters/answer/16984139?hl=cs). Vrstva důkazu: dokumentace, nikoli UI.

**Konkrétní nové znění pasáže v ř. 136 a první věty ř. 144:**

> Google v nápovědě dokumentuje zobrazení odkazů v Přehledu od AI a režimu AI a členění podle stránek, zemí, dat a zařízení. Dokumentace vylučuje experimenty Search Labs a upozorňuje, že při nedostatku zobrazení nemusí být přehled dostupný. Kliky ani tržby dodaný text nápovědy nepopisuje; aktuální nabídku metrik v rozhraní jsme neověřovali. Z těchto podkladů proto samostatný přínos pro návštěvnost a tržby neurčujeme.

Ponechat rozdíl mezi tímto přehledem pro Vyhledávání a přehledem pro Objevit: zdroj je na ř. 32 rozlišuje. Stejně zpřesnit research; nepsat „jen zobrazení“ jako výsledek kontroly UI.

## 8. [BLOCKER] Konec nových zobrazení nedokládá vymazání historie ani nemožnost srovnání

**Místo a citace:** `clanek.mdx:144`: „Po vyloučení navíc zobrazení z těchto funkcí zmizí, takže nebude s čím srovnávat.“ Stejný závěr `clanek.mdx:180` a 196. Tabulka v ř. 158 tvrdí: „Nemáte z čeho dopad vyhodnotit, předem ani zpětně“.

**Vada:** Nápověda ovládání říká, že vyloučený obsah už nebude v dotčených funkcích získávat zobrazení a návštěvy. Neříká, že vyloučení smaže dřívější data. Nápověda přehledu připouští jeho nezobrazení při nedostatku zobrazení; ani to není doklad o vymazání historie nebo univerzální nemožnosti porovnat období. Článek nerozlišuje ukončení budoucího výskytu, dostupnost reportu a možnost vyhodnocení. Závěr o nemožnosti zpětného srovnání je nepodložený; opačný příslib trvalé dostupnosti historie by byl stejně nepodložený.

**Zdroj:** `zdroje/gsc-search-generative-ai-control-en.txt:33`–40; `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt:25`–27, ř. 35–42 a 63–64; [nápověda ovládání](https://support.google.com/webmasters/answer/16908024?hl=en), [nápověda přehledu](https://support.google.com/webmasters/answer/16984139?hl=cs).

**Konkrétní nové znění ř. 144, 180 a odpovídající části ř. 196:**

> Po projevení vyloučení nemají pro dotčený obsah přibývat nová zobrazení z těchto AI funkcí. Nápověda ale neuvádí, že se tím smažou historická data; při nedostatku zobrazení nemusí být přehled dostupný. Před změnou si proto uložte výchozí data. Jejich srovnání samo neurčí samostatný dopad na návštěvy a tržby.

**Náhrada buňky v ř. 158:**

> Bez uložených výchozích dat a jejich vyhodnocení bude obtížné dopad změny posoudit.

## 9. [BLOCKER] Preferované zdroje: chybí způsobilý rozsah, volba uživatele a dostupnost funkcí

**Místo a citace:** `clanek.mdx:140`: „web v režimu AI a Přehledu od AI může zobrazovat jako preferovaný zdroj jen tehdy, když je v ovládání zahrnutý. Odhlášením tuto možnost ztratíte; Hlavní události se podle dokumentace řídí jinak.“

**Vada:** Zahrnutí je správná nutná podmínka. Podle požadavku tohoto auditu však nelze vynechat další podmínky dokumentované přímo u této funkce: způsobilé jsou domény a subdomény, nikoli adresář; konkrétní uživatel si zdroj musí vybrat; AI funkce musí být dostupná v jeho jazyce a lokalitě. Chybějící hranice adresáře je zvlášť podstatná v článku, který doporučuje rozdílné nastavení adresářových služeb. Věta o Hlavních událostech je příliš neurčitá na to, aby vysvětlovala právě relevantní výjimku.

**Zdroj:** `zdroje/google-preferred-sources.txt:343`–363; [dokumentace preferovaných zdrojů](https://developers.google.com/search/docs/appearance/preferred-sources). Domény a subdomény jsou v `research.md:39`, článek je nepřevzal; volba uživatele a dostupnost podle jazyka/lokality v tabulce chybějí.

**Konkrétní nové znění ř. 140:**

> Preferovaným zdrojem může být doména nebo subdoména, nikoli samostatný adresář. V Přehledu od AI a režimu AI může být její obsah jako preferovaný zvýrazněn uživateli, který si tento zdroj vybral, v jazycích a lokalitách, kde jsou tyto AI funkce dostupné. Web musí být současně zahrnutý v ovládání generativní AI ve Vyhledávání. Vyloučení tuto způsobilost odebere; pro Hlavní události dokumentace podmínku zahrnutí v tomto ovládání nestanoví.

## 10. [BLOCKER] Shrnutí zaměňuje omezení textu a náhledů za odhlášení celé stránky

**Místo a citace:** `clanek.mdx:195`: „Části webu odhlásíte přes podřízené služby, stránky a pasáže přes nosnippet, max-snippet a data-nosnippet“.

**Vada:** Tato věta přenáší účinek úplného vyloučení odkazů a obsahu na nástroje pro omezení náhledů nebo použití textu. Dokumentace je rozlišuje. Pro nosnippet a max-snippet popisuje také možnost zabránit přímému vstupu do Přehledu od AI a režimu AI; data-nosnippet má rozsah pasáže. Z toho ale neplyne totožné odhlášení stránky včetně všech odkazů ze všech funkcí pokrytých ovládáním. V ostatních pasážích, například FAQ na ř. 32 a těle na ř. 78, je formulace „text stránky omezí“ podstatně přesnější.

**Zdroj:** `zdroje/google-gen-ai-controls.txt:375`–408 a 432–437; `zdroje/gsc-search-generative-ai-control-en.txt:37`; [dokumentace ovládání použití obsahu](https://developers.google.com/search/docs/fundamentals/gen-ai-controls). V tabulce podmínek chybí rozdíl mezi vyloučením služby, omezením přímého vstupu/textové pasáže a úplným vyřazením z Vyhledávání.

**Konkrétní nové znění ř. 195:**

> Ovládání v Search Console rozhoduje o zahrnutí rozsahu služby a trénink neřeší. Nosnippet, max-snippet a data-nosnippet slouží k omezení náhledů či použití textu stránky nebo pasáže podle daného pravidla; nejsou totožné s vyloučením všech odkazů a obsahu celé služby. Trénink a ukotvení v dalších dotčených AI produktech Googlu omezuje Google-Extended.

## 11. [BLOCKER] Bod 8 CMA je podmíněná povinnost podniknout přiměřené kroky, nikoli absolutní výsledek atribuce

**Místo a citace:** `clanek.mdx:105`: „jasné a přesné uvádění zdrojů a zveřejnění, jak Google atribuci a faktickou přesnost zajišťuje a měří“.

**Vada:** Bod 8.a ukládá **podniknout přiměřené kroky**, aby byl dotčený obsah jasně a přesně připsán zdroji a uživatel měl jasnou možnost jej otevřít. Výslovně se přihlíží k uživatelskému zážitku, vzhledu a rozmanitosti zdrojů. Vynechání tohoto vymezení mění sílu právní povinnosti. Bod 8.b navíc vyžaduje vysvětlení kroků ke splnění atribuce a kroků k zajišťování a měření faktické správnosti; neříká samostatně, že Google musí „měřit atribuci“.

**Zdroj:** `zdroje/cma-publisher-cr-notice.txt:86`–94; [oznámení CMA, bod 8](https://assets.publishing.service.gov.uk/media/6a1ec73a59fb7a60f827f64e/Publisher_CR_Notice.pdf). Tyto podmínky v `research.md:12` ani v tabulce na ř. 41 rozepsány nejsou.

**Konkrétní nové znění řádku 8 v tabulce článku:**

> Podniknout přiměřené kroky k jasnému a přesnému připsání dotčeného obsahu zdroji a k jeho snadnému otevření, se zohledněním uživatelského zážitku, vzhledu a rozmanitosti zdrojů; zveřejnit vysvětlení těchto kroků a kroků k zajišťování a měření faktické správnosti AI funkcí Vyhledávání.

## 12. [BLOCKER] Shrnutí CMA vypouští definici dotčeného obsahu a u metrik rozšiřuje okruh služeb

**Místo a citace:** `clanek.mdx:102`: „vydavatel vyřadí obsah z tréninku i ukotvení, a to v AI funkcích vyhledávání i v dalších AI službách Googlu“. `clanek.mdx:104`: „metriky zapojení uživatelů s obsahem vydavatele v AI funkcích“.

**Vada:** Povinnosti jsou formulovány pro definovaný **Search Content**, tedy obsah vydavatelů získaný Googlebotem nebo jiným robotem plnícím úlohu procházení otevřeného webu pro obecné vyhledávání Googlu. Nejde automaticky o jakýkoli obsah, který Google získá libovolným kanálem. Bod 3 pokrývá jak širší generativní AI služby, tak AI funkce Vyhledávání, zatímco bod 7 požaduje metriky jen u použití v **AI funkcích Vyhledávání**. Stručné „v AI funkcích“ po předchozím širším vymezení rozdíl stírá. Jde o podmínky rozsahu cizí platformy a právního požadavku, nikoli o stylistický detail.

**Zdroj:** `zdroje/cma-publisher-cr-notice.txt:18`–36, ř. 55–65 a 80–82; [oznámení CMA, definice a body 3, 4, 7](https://assets.publishing.service.gov.uk/media/6a1ec73a59fb7a60f827f64e/Publisher_CR_Notice.pdf). Definice Search Content v tabulce podmínek chybí.

**Konkrétní doplnění před tabulku v článku:**

> Oznámení pracuje s pojmem Search Content: obsah vydavatelů získaný Googlebotem nebo jiným vyhledávacím robotem při procházení otevřeného webu pro obecné vyhledávání Googlu. Níže uvedené povinnosti se týkají takto vymezeného obsahu.

**Opravené řádky tabulky:**

> **3:** Účinná ovládání, jimiž vydavatel zabrání použití takto vymezeného obsahu pro trénink a ukotvení jak v širších generativních AI službách Googlu, tak v AI funkcích Vyhledávání.
>
> **7:** Jasné a podrobné metriky zapojení uživatelů s takto vymezeným obsahem, pokud je použit v AI funkcích Vyhledávání.

U bodu 9 současně doplnit i první část zákazu, tedy **nebránit vydavatelům v použití ovládání**, nejen zákaz trestání; konkrétní znění je v nálezu 2.

## 13. [WARNING] Absolutní zákaz jednotlivých stránek není z dodaných zdrojů doložen

**Místo a citace:** `clanek.mdx:32`: „Jednotlivé stránky tímto ovládáním vyloučit nejde“. Stejně ř. 71, 77–78 a 157.

**Vada:** Anglická nápověda popisuje rozsah služeb včetně předpon URL a jejich podstránek. Výslovný zákaz samostatné stránky v dodaném textu není. Budoucí požadavek CMA na ovládání po stránkách sám neprokazuje technickou nemožnost vymezit dnes službu velmi úzkou předponou URL. Nelze z těchto podkladů tvrdit ani opak, tedy že přesné vyloučení jediné URL je zaručeně podporováno. Ověřena je práce s rozsahem služby; samostatný mechanismus pro přesnou URL zde doložen není.

**Zdroj:** `zdroje/gsc-search-generative-ai-control-en.txt:42`–59 a 103–104; `zdroje/cma-publisher-cr-notice.txt:61`–65 a 159–161; [nápověda ovládání](https://support.google.com/webmasters/answer/16908024?hl=en), [oznámení CMA](https://assets.publishing.service.gov.uk/media/6a1ec73a59fb7a60f827f64e/Publisher_CR_Notice.pdf).

**Konkrétní nové znění kategorického závěru:**

> Nápověda dokumentuje ovládání podle rozsahu služby a jejích podstránek. Samostatné ovládání pro vyloučení právě jedné URL bez vlivu na další URL dodané zdroje nedokládají. CMA požaduje ovládání ukotvení po jednotlivých stránkách od 3. 3. 2027 v rozsahu stanoveném oznámením.

Faktické znění příslušné části nadpisu může být „podle rozsahu služeb; samostatné ovládání po stránkách nedoloženo“. Není potřeba si vymýšlet termín zavedení ani žádat o neexistující číslo.

## 14. [WARNING] Google-Extended má v samostatném FAQ zúžený účel a v tabulce nedoložený jediný rozsah

**Místo a citace:** FAQ `clanek.mdx:34`: „jméno Google-Extended trénink“. Srovnávací tabulka `clanek.mdx:127`: „Celý web přes robots.txt“.

**Vada:** Tělo na ř. 85 správně uvádí také ukotvení v některých komerčních AI produktech. Samostatná odpověď FAQ tuto podstatnou součást účinku vypouští. Dodaný přehled dokumentace zároveň určuje místo nastavení jako robots.txt, ale nestanoví, že jediným rozsahem pravidel musí být celý web. Samotná existence souboru robots.txt takový závěr nedokládá. Bez dalšího primárního podkladu zde neprohlašuji přesné možnosti cest ani jejich účinek.

**Zdroj:** `zdroje/google-gen-ai-controls.txt:383`–389 a 427–431; [dokumentace ovládání a Google-Extended](https://developers.google.com/search/docs/fundamentals/gen-ai-controls). Rozsah pravidel Google-Extended není v tabulce podmínek specifikován.

**Konkrétní oprava konce FAQ na ř. 34:**

> Pravidla v robots.txt řídí procházení podle příslušného robota; pravidla pro Google-Extended omezují trénink a ukotvení v některých komerčních AI produktech a službách Googlu. Jejich stav podle Googlu neovlivňuje zahrnutí ve Vyhledávání.

**Konkrétní náhrada pravé buňky na ř. 127:**

> Pravidla pro Google-Extended v robots.txt; zahrnutí ve Vyhledávání nemění.

## Co je v pořádku

- **Aktuálnost nasazení:** Datum 31. 8. 2026 a celosvětový rozsah odpovídají anglické nápovědě (`zdroje/gsc-search-generative-ai-control-en.txt:23`) i aktualizovanému blogu (`zdroje/google-blog-new-opportunities.txt:233` a 251). Původní formulace o nasazování po dávkách se nemá vracet.
- **Základní účinky ovládání:** Tři dokumentované způsoby nastavení, uvedené tři skupiny AI funkcí, zachování podobného obsahu jiných webů, Merchant Center a Ads, nesignalizování hodnocení v ostatních částech Vyhledávání, možnost dalšího použití pro Vyhledávání jako celek a oddělení od tréninku mají oporu v anglické nápovědě, ř. 24–40. Časový údaj v článku zachovává „obvykle několik dní“ i možnost delšího projevení, tedy netvrdí pevnou záruku do dvou dnů.
- **Princip dědění:** Nejbližší předek s ručně nastavenou volbou a následná doménová služba nejvyšší úrovně odpovídají nápovědě. Opravit je třeba podmínky použití a zkratky popsané výše.
- **Data CMA:** Oznámení je z 3. 6. 2026 (`zdroje/cma-publisher-cr-notice.txt:209`). Šest měsíců znamená 3. 12. 2026, devět měsíců pro bod 4.b znamená 3. 3. 2027 (ř. 159–161). K datu auditu jde správně o budoucí účinnost. Adresářová část 4.a nemá být přesunuta na březen 2027. U metrik v bodě 7 článek správně neslibuje konkrétní povinnou metriku kliků.
- **Data dokumentace:** Nové stránky o ovládání a atribuci z 24. 11. 2026 potvrzuje changelog (`zdroje/google-changelog-search-updates.txt:161`–166); doplnění existujícího ovládání do Control what you share z 21. 10. potvrzuje ř. 206–213. Nejde o datum spuštění produktu. Označení „Applicable: site-wide“ na `zdroje/google-control-what-you-share.txt:397` samo nevyvrací podrobnější popis dědění ve službách.
- **MEGA DETAIL:** Hodnoty 1 867 návštěv, 3,5 % a 0,88 % se shodují s předchozí verzí (`clanek-pred-refreshem.mdx:122`). Článek je správně omezuje na jeden e-shop a asistenty obecně. Podle zadání jde o převzatá vlastní data, nikoli nově ověřené měření; samotná case study ani surová data v balíčku nejsou. Není důvod požadovat náhradní odhad nebo z nich vyvozovat výkon samotného Googlu.
- **CTA bez zjištěného blockeru:** Název Audit AI viditelnosti, cena 3 600 Kč bez DPH i jednorázové zjištění výchozí viditelnosti a zdrojů odpovídají `zdroje/audit.ts:56`, ř. 98–100 a 233–242. Tentýž modul odkazuje na Pack i Monitoring (ř. 411–425 a 490–491). Absence samostatných modulů Packu a Monitoringu v této složce není důkazem, že produkty nebo stránky neexistují. Tón ani podobu nabídky toto kolo neposuzuje.

## Co chybí nebo vyžaduje opravu v tabulce podmínek

Tabulka **existuje** v `research.md:32`–41. Nepostačuje však k bezpečné kontrole všech nových tvrzení:

1. **Dědění a rozsahy služeb:** Doplnit, že dědí služba v režimu dědění, ruční přepsání může být zahrnutí i vyloučení a předpona URL váže konkrétní protokol, hostitele a cestu. Doplnit vlastníka podřízené služby a odlišit rozsah služby od přesného vyloučení jediné URL. Opravit rozporné „mimo UK neoznámeno“ v Z16.
2. **Výchozí hodnoty:** Rozlišit základní zahrnutí od výchozího dědění u služeb s rodičem. Výsledná hodnota při děděném vyloučení není zahrnutí.
3. **Kombinace ovládání:** Doplnit předpoklad dostupnosti Googlebotu a indexovatelnosti i nutnost efektivního zahrnutí v Search Console pro variantu s blokovaným Google-Extended a zachováním AI funkcí. Povolování použití neznamená garantované zařazení nebo zobrazení.
4. **Rozsah Google-Extended a náhledových pravidel:** Vlastní řádek pro trénink a ukotvení v dotčených komerčních AI produktech. U nosnippet, max-snippet a data-nosnippet oddělit text/náhled/přímý vstup od odstranění všech odkazů a úplného vyloučení stránky. Z dodaného přehledu nelze sestavit úplný návod pro konkrétní hodnoty a kombinace těchto pravidel; článek proto nemá slibovat jejich shodný účinek s ovládáním služby.
5. **Preferované zdroje:** Domény a subdomény jsou v tabulce správně, chybí volba konkrétního uživatele a podmínka dostupnosti AI funkce v daném jazyce a lokalitě. Vyjádřit přesně, že výjimka Hlavních událostí se týká podmínky zahrnutí v ovládání AI funkcí.
6. **Měření a historie:** Rozlišit „kliků si dodaná nápověda nevšímá“ od „kliky neexistují“. Doplnit, že z podmíněné nedostupnosti přehledu nelze vyvozovat smazání historických dat. Přehled Vyhledávání zahrnuje Přehled od AI a režim AI; Objevit má samostatný přehled. Pro detailní výklad čísel by bylo třeba zohlednit také kanonické URL, agregaci podle služby či stránky a pacifické časové pásmo, které nápověda uvádí; článek z těchto detailů nyní konkrétní výpočty nedělá.
7. **CMA:** Doplnit definici Search Content, rozhodné umístění příjemce výstupu pro body 3–8, odlišit od původu vydavatele a samostatně zachytit bod 9 bez automatického přenosu územního omezení. U bodu 8 doplnit přiměřené kroky, přístup ke zdroji a uvedená hlediska; u bodu 7 výslovně omezit metriky na AI funkce Vyhledávání. Pro budoucí tvrzení o trvání povinnosti uvést také termín do 10. 10. 2030 s výhradou změny či odvolání z oznámení, ř. 163–171; článek délku platnosti nyní netvrdí, proto její neuvedení samo o sobě neoznačuji za chybu článku.
8. **Oddělení dokumentace a UI:** Odkaz na dokumentovanou cestu nebo oznámení nesmí být považován za ověření obrazovky. Řádek Rozhraní zůstává neověřený; navržené opravy proto odstraňují přísliby zobrazení a nepožadují nový snímek ani přístup do účtu.

**Zbývající nejistoty:** Přesná podoba UI, úplná nabídka metrik, osud dostupnosti historických dat po vyloučení, samostatné ovládání přesné jediné URL a plný územní dosah bodu 9 nejsou dodanými podklady nezávisle ověřeny. U těchto bodů audit nenahrazuje nedostatek dokladu tvrzením o neexistenci ani opačnou zárukou.
