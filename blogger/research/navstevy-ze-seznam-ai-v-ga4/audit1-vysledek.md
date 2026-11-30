# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit faktů a aktuálnosti k 30. 11. 2026, kolo 1 ze dvou. Posouzeny pouze dodané lokální podklady; web nebyl použit. Článek ani podklady nebyly změněny. Čísla v hlavní tabulce a jejich období odpovídají exportu. Publikaci brání především příliš silné závěry o kanálech, tvrzení o rozhraní bez ověření UI a vynechané podmínky cizích platforem.

Odkazy na soubory a čísla řádků se vztahují k dodané verzi. URL u zdrojů identifikují původ lokálních kopií, nejsou výsledkem nového ověření na webu.

## Nálezy

### 1. [BLOCKER] Absence Seznamu mezi příklady není doklad, že návštěvy ze Seznam AI nemohou patřit do AI Assistant

**Místo a citace:** `clanek.mdx:5`: „Návštěva ze Seznam AI je v GA4 relace, kterou nástroj neoznačí samostatným kanálem“; `clanek.mdx:24`: „Proč GA4 neukazuje návštěvy ze Seznam AI v kanálu AI Assistant?“; `clanek.mdx:161`: „Samostatný kanál pro Seznam AI GA4 nemá.“ Stejný kategorický rámec nastavuje `description` na řádku 4.

**Vada:** Nápověda uvádí příklady AI zdrojů, nikoli úplný výčet. Pravidlem AI Assistant je médium `ai-assistant`; automatické nastavení závisí na shodě odkazujícího zdroje se seznamem AI asistentů. Export dokládá nulový počet relací se zdrojem obsahujícím „seznam“ v tomto kanálu v konkrétním období. Nedokládá rozpoznání všech skutečných návštěv ze Seznam AI, jejich úplné vyloučení z kanálu ani chování jiných webů. Článek navíc sám význam `sum` nezná. Absence samostatného pojmenovaného kanálu a nezařazení do společného kanálu AI Assistant jsou dvě různá tvrzení.

**Zdroj:** `zdroje/ga4-vychozi-skupina-kanalu-en.txt:81–82,255–257` ([nápověda GA4](https://support.google.com/analytics/answer/9756891?hl=en)); `zdroje/ga4-megadetail-mereni.txt:3–18`; `research.md:14` výslovně přiznává neověřené chování odkazujícího zdroje chatu Seznam AI.

**Konkrétní nové znění:**

> V exportu GA4 e-shopu MEGA DETAIL za 1. 9.–29. 11. 2026 nebyla v kanálu AI Assistant žádná relace se zdrojem obsahujícím „seznam“. Nápověda GA4 Seznam mezi příklady AI zdrojů neuvádí. Z těchto podkladů však nelze určit zařazení všech návštěv ze Seznam AI ani jejich skutečný počet.

Pro FAQ použít otázku: „Co naše data říkají o Seznamu v kanálu AI Assistant?“ Shrnutí na řádku 161 nahradit větou: „V našem exportu nebyl v kanálu AI Assistant žádný zdroj obsahující ‚seznam‘; všechny skutečné návštěvy ze Seznam AI tím ale neumíme identifikovat.“ V `description` nahradit úvod tvrzením „Co z exportu GA4 poznáme o návštěvách ze Seznamu a co o Seznam AI nedokládá.“

### 2. [BLOCKER] Článek slibuje konkrétní podobu a výsledky rozhraní, přestože vrstva UI je prázdná

**Místo a citace:** `clanek.mdx:71`: „v detailu firmy se zobrazí adresa bez proměnných“; `clanek.mdx:133`: „zobrazíte je v průzkumu nebo vlastním přehledu s dimenzí ručně zadaného klíčového slova relace“; `clanek.mdx:128`: „takže uvidíte i relace od července 2025“. Obdobně `clanek.mdx:35,116` popisuje umístění založení skupiny v administraci a `clanek.mdx:59` říká „klíčové slovo GA4 ukazuje jako (not provided)“.

**Vada:** `research.md:12` nemá žádné ověření rozhraní. Popis detailu Firmy.cz stojí jen na nápovědě; hodnoty GA4 byly získány přes Data API. Ani dokumentace postupu, ani export nedokládají, co autor skutečně ověřil na obrazovce. Podle pravidla Z16 tohoto kola je to blocker i u jinak věcně odpovídajícího popisu. Připsání „podle nápovědy“ samo chybějící UI doklad nenahradí. Zvláště řádek 133 nemá v dodané nápovědě ověření konkrétní dimenze v uvedených obrazovkách.

**Zdroj:** `research.md:12–13`; `zdroje/firmy-pokrocile-sledovani-vykonnosti.txt:87–88` ([nápověda Firmy.cz](https://napoveda.firmy.cz/administracni-rozhrani/statistiky/pokrocile-sledovani-vykonnosti/)); `zdroje/ga4-vlastni-skupiny-kanalu-en.txt:127–135` ([nápověda GA4](https://support.google.com/analytics/answer/13051316?hl=en)); `zdroje/ga4-megadetail-mereni.txt:1,20–24`.

**Konkrétní nové znění:** Bez nového UI ověření vypustit větu o zobrazení adresy v detailu Firmy.cz a navigační umístění v administraci. Zachovat doložené funkční tvrzení:

> Firma si může nastavit šablonovatelnou URL; před použitím ji schvalují administrátoři Firmy.cz. Podle nápovědy GA4 vyžaduje vytvoření vlastní skupiny kanálů roli Editor nebo vyšší na úrovni služby a nová skupina vzniká kopií existující skupiny.

Řádek 133 nahradit:

> V našem exportu přes GA4 Data API jsou hodnoty ručního klíčového slova v dimenzi `sessionManualTerm`. Jejich dostupnost v konkrétním průzkumu či vlastním přehledu jsme v rozhraní neověřovali.

V tabulce na řádku 59 použít „v exportu je klíčové slovo `(not provided)`“. Slib z řádku 128 nahradit formulací v nálezu 5. Není nutné pořizovat nový doklad, pokud se uvedené sliby o obrazovce odstraní.

### 3. [BLOCKER] Partnerské UTM jsou popsané bez povinnosti zachovat parametry a bez související podmínky výdeje reklamy

**Místo a citace:** `clanek.mdx:91`: „Odkazy z těchto kanálů mají zdroj a médium…“; `clanek.mdx:99`: „Pokud jste partner, rozdělíte si tyto kanály podle kampaně.“ Zkrácený popis je také v `clanek.mdx:31,163`.

**Vada:** Rozsah „weby partnerů Newsfeedu a dalších služeb“ je uveden správně, ale článek předkládá parametry jako samostatný návod k rozlišení návštěv. Chybí podmínka zachování UTM při první návštěvě pro přečtení skriptem SSP a povinnost těmto návštěvníkům zobrazovat pouze reklamu Seznamu. Obojí je i v tabulce podmínek `research.md:32`. „Pokud jste partner“ je navíc příliš široké: standardní partner, který žádnou z vyjmenovaných služeb nevyužívá, tyto postupy neimplementuje. Jde o podmínky partnerského řešení, nikoli obecnou značku každého prokliku ze Seznam AI.

**Zdroj:** `zdroje/seznam-partner-identifikace-zdroje-navstevy.txt:103–107,109–128` ([Identifikace zdroje návštěvy](https://partner.seznam.cz/napoveda/newsfeed-a-clanky-na-seznamu/newsfeed-jak-zacit/identifikace-zdroje-navstevy/)); `research.md:32`.

**Konkrétní nové znění:** Za příklady URL doplnit:

> Tento režim se týká partnerů využívajících uvedené distribuční služby; standardní partner bez těchto služeb jej podle nápovědy neimplementuje. Při první návštěvě proklikem ze Seznamu je nutné zachovat UTM v URL, aby je mohl přečíst skript SSP. Pro jeho správnou funkci nápověda vyžaduje dostupnost výdejového skriptu. Návštěvníkům identifikovaným těmito UTM se musí zobrazovat pouze reklama Seznamu. Rozlišení podle kampaně proto předpokládá příslušné partnerské zapojení a zachované parametry.

Na řádku 99 použít „Pokud využíváte některou z uvedených partnerských služeb a parametry se zachovají, můžete návštěvy rozlišovat podle kampaně.“ Stejnou podmínku zachování parametrů uvést i v samostatné odpovědi FAQ na řádku 31.

### 4. [BLOCKER] Umístění nad Organic Search není obecně dostačující a kanál pod ním nemusí být prázdný

**Místo a citace:** `clanek.mdx:103`: „pro Seznam stačí přidat kanály nad kanál organického vyhledávání“; `clanek.mdx:124`: „Kanál pod organickým vyhledáváním by zůstal prázdný, protože relace by už zachytil kanál nad ním.“ Stejné obecné doporučení je v `clanek.mdx:35,123`.

**Vada:** První odpovídající kanál je správné pravidlo pro vlastní skupinu, ale závěr platí jen pro návštěvnost, která skutečně odpovídá i dřívějšímu kanálu. Relace nemusí odpovídat Organic Search a může ji zachytit jiný předcházející kanál. Tabulka přitom zahrnuje partnerské médium `seznam_distribuce`, jehož zařazení článek výslovně neověřil (`clanek.mdx:99`). Naměřené zařazení `ppd`, `sum` a pošty nelze rozšířit na všechny navržené kanály.

**Zdroj:** `zdroje/ga4-vlastni-skupiny-kanalu-en.txt:105–106,133,160` ([nápověda GA4](https://support.google.com/analytics/answer/13051316?hl=en)); `research.md:14,33`; `zdroje/ga4-megadetail-mereni.txt:5–9`.

**Konkrétní nové znění:**

> Ve vlastní skupině rozhoduje první odpovídající kanál. Nové kanály pro Seznam umístěte před všechny jiné kanály, které by mohly stejné relace zachytit. U našich relací `ppd`, `sum` a `email.seznam.cz / referral` to znamená také před Organic Search. U partnerského média `seznam_distribuce` zařazení z vlastních dat neznáme. Kanál níže v pořadí přijde pouze o relace, které už splnily definici některého předcházejícího kanálu.

Neodvozovat z tohoto pravidla pořadí vyhodnocování výchozích pravidel: citovaný doklad zde popisuje vlastní skupinu.

### 5. [BLOCKER] Zpětné použití skupiny potřebuje vymezení; nedokládá dostupnost konkrétní historie v libovolném výstupu

**Místo a citace:** `clanek.mdx:35`: „skupinu jde použít i na starší data“; `clanek.mdx:128`: „Vlastní skupinu jde podle nápovědy použít zpětně, takže uvidíte i relace od července 2025“.

**Vada:** Nápověda potvrzuje zpětné použití v přehledech a uplatnění nové definice na podkladová data v segmentech, průzkumech a přehledech. Nejde o univerzální vlastnost všech použití: změna publika se zpětně neuplatní, primární skupina se podle nových kritérií plní do budoucna a vlastní skupinu nelze použít v přehledu cest ke klíčovým událostem. Poslední omezení je i v `research.md:33`, v článku chybí. Dokumentace zpětného přepočtu sama nedokládá dostupnost července 2025 v konkrétním průzkumu; doklad této historie je API export, nikoli UI.

**Zdroj:** `zdroje/ga4-vlastni-skupiny-kanalu-en.txt:62–74,123–126,166–170` ([nápověda GA4](https://support.google.com/analytics/answer/13051316?hl=en)); `zdroje/ga4-megadetail-mereni.txt:26–29`. Pro omezení přehledu cest vycházím z anglické verze: česká na řádku 72 používá méně přesný název „Klíčové události“.

**Konkrétní nové znění:**

> Podle nápovědy lze vlastní skupinu kanálů v podporovaných přehledech použít i zpětně na dostupná data. Nová definice se uplatňuje také na podkladová data v segmentech a průzkumech. Skupinu nelze použít v přehledu cest ke klíčovým událostem; změny publik se zpětně neuplatní a změna definice primární skupiny platí pro budoucí data. Vlastní API export zachycuje médium `sum` od července 2025; z toho neslibujeme dostupnost stejné historie v každé obrazovce GA4.

Ve FAQ použít alespoň „v podporovaných přehledech zpětně na dostupná data“ namísto neomezeného zpětného použití.

### 6. [BLOCKER] Historický popis sumarizací vynechává rozhodující podmínky výběru dotazů

**Místo a citace:** `clanek.mdx:87`: „Podle Lupy.cz začal Seznam souhrny do webového vyhledávání postupně nasazovat v lednu 2025, hlavně u informačních dotazů.“

**Vada:** Leden 2025 a postupné nasazování mají oporu, ale „hlavně informační dotazy“ vynechává dvě podmínky citovaného popisu: primárně neinzertní dotazy a absence jiné formy přímé odpovědi. Vysoce informační dotaz s jinou přímou odpovědí podle tohoto popisu není totéž co vhodný dotaz pro sumarizaci. Podle zadání je takto vynechaná podmínka blocker. Zdroj je zpráva z ledna 2025, nikoli ověření stejného výběru dotazů k listopadu 2026. Datum zprávy také přesněji dokládá, že nasazování tehdy již probíhalo, než přesný den jeho zahájení.

**Zdroj:** `zdroje/lupa-2025-01-23-sumarizace.txt:20,28–29` ([Lupa.cz, 23. 1. 2025](https://www.lupa.cz/aktuality/seznam-cz-do-weboveho-vyhledavani-nasadil-umelou-inteligenci-sumarizuje-informace/)).

**Konkrétní nové znění:**

> Lupa.cz dne 23. 1. 2025 informovala o postupném nasazování souhrnů ve webovém vyhledávání Seznamu. Podle tehdejšího vyjádření Seznamu šlo primárně o neinzertní, vysoce informační dotazy, pro které ještě neexistovala jiná forma přímé odpovědi. Jde o historický popis, nikoli ověření podmínek zobrazování v listopadu 2026.

### 7. [BLOCKER] Organic Search neslučuje bez výjimky všechny návštěvy ze zdrojů na seznamu vyhledávačů

**Místo a citace:** `clanek.mdx:139`: „Kanál organického vyhledávání podle nápovědy GA4 slučuje všechny zdroje ze seznamu vyhledávačů…“

**Vada:** Absolutní „všechny“ vynechává podmínky dalších kanálů. Nápověda v části ručně označené návštěvnosti uvádí i Paid Search: shoda zdroje se seznamem vyhledávačů a současně shoda média s výrazem pro placenou návštěvnost. Vlastní tabulka správně obsahuje `seznam / cpc` v Paid Search. Samotný zdroj tedy není dostatečný důvod k výroku, že veškerá jeho návštěvnost skončí v Organic Search. Jinde článek výjimku „kromě placených“ uvádí; samostatně čitelná pasáž o chybách ji ztrácí. Z pořadí řádků nápovědy přitom není třeba dovozovat přesné pořadí vyhodnocování výchozích pravidel.

**Zdroj:** `zdroje/ga4-vychozi-skupina-kanalu-en.txt:208,223–226,251–257` ([nápověda GA4](https://support.google.com/analytics/answer/9756891?hl=en)); `zdroje/ga4-megadetail-mereni.txt:5–9`.

**Konkrétní nové znění:**

> V našem exportu zahrnoval kanál Organic Search vedle `seznam / organic` také `email.seznam.cz / referral` a média `ppd` a `sum`. Kombinace `seznam / cpc` patřila do Paid Search. Ze samotného kanálu Organic Search nelze určit podíl sumarizací ani dalších prvků vyhledávání.

Tím zůstává zachováno doložené poučení bez tvrzení o neověřeném úplném seznamu či prioritě výchozích pravidel.

### 8. [BLOCKER] Šablona nezaručuje hledanou frázi; u ppd část hodnot chybí a převaha názvu firmy není doložena

**Místo a citace:** `clanek.mdx:77`: „V našich datech měly relace s médiem ppd … obsah ‚hledani‘ a v klíčovém slově hledanou frázi, většinou název naší firmy.“ `clanek.mdx:80`: „Šablona Firmy.cz vám do GA4 pošle i hledanou frázi…“

**Vada:** Obecná šablona v `##NAZEV##` může nést kategorii, frázi nebo kombinaci; její výchozí hodnota je „nic“. Hledaná fráze tedy není zaručeným výsledkem každého prokliku. Vynechané podmínky této funkce Firmy.cz dělají z nálezu blocker. Export navíc obsahuje výslovnou výjimku: 66 relací `ppd` má obsah i ruční klíčové slovo `(not set)`. U dalších řádků uvádí názvy firmy a místní dotazy, ale neposkytuje úplné četnosti pro tvrzení „většinou“. Shrnutí vlastních dat je tak rovněž příliš široké.

**Zdroj:** `zdroje/ga4-megadetail-mereni.txt:20–22`; `zdroje/firmy-pokrocile-sledovani-vykonnosti.txt:95–105` ([nápověda Firmy.cz](https://napoveda.firmy.cz/administracni-rozhrani/statistiky/pokrocile-sledovani-vykonnosti/)).

**Konkrétní nové znění:**

> V exportu za 1. 1.–29. 11. 2026 měly relace `ppd` kampaň ve tvaru `firmy.cz-<číslo provozovny>`. Část řádků měla obsah `hledani` a ruční klíčové slovo s názvem firmy či místním dotazem; u 66 relací byly oba údaje `(not set)`. Z dodaného výpisu neurčujeme, který typ dotazu převažoval.

Pro řádek 80:

> Šablona může v parametru `utm_term` předat hledanou frázi, kategorii nebo jejich kombinaci podle typu prokliku; výchozí hodnotou proměnné je „nic“. V našem exportu ale u části relací ruční klíčové slovo chybí.

### 9. [WARNING] „Nikde nepopisuje“ je silnější než provedené hledání a vlastní UTM není průkaz původu

**Místo a citace:** `clanek.mdx:43`: „médium sum, které Seznam nikde nepopisuje“; `clanek.mdx:147`: „Význam média sum v nápovědě Seznamu není“; `clanek.mdx:142`: „firmy.cz s číslem provozovny znamená šablonu Firmy.cz“; `clanek.mdx:77`: „hodnota z příkladu, kterou si firma do šablony opsala“.

**Vada:** K `sum` je doložen stav „autor význam nenašel“, nikoli vyčerpávající důkaz neexistence dokumentace. Kopie nápovědy Seznam Vyhledávání v dodané složce navíc není, takže její úplné prohledání nelze z přiložených textů reprodukovat. U `ppd` nápověda dokládá příklad a export odpovídající hodnoty; samotný řetězec UTM však nedokládá skutečné nastavení profilu ani postup, kterým jej firma převzala. Označení je ručně volitelné. Z toho současně neplyne, že tyto relace prokazatelně nepocházejí z AI: pouze to z uvedených parametrů nelze doložit.

**Zdroj:** `research.md:14,20,31`; `zdroje/firmy-pokrocile-sledovani-vykonnosti.txt:92,106–109` ([nápověda Firmy.cz](https://napoveda.firmy.cz/administracni-rozhrani/statistiky/pokrocile-sledovani-vykonnosti/)); `zdroje/ga4-megadetail-mereni.txt:20–23`.

**Konkrétní nové znění:**

> V prověřených podkladech jsme vysvětlení média `sum` nenašli; jeho význam proto neznáme a nepovažujeme jej za doložený ukazatel návštěv ze Seznam AI.

Pro `ppd`:

> Kombinace média `ppd` a kampaně `firmy.cz-<číslo provozovny>` odpovídá příkladu šablony v nápovědě Firmy.cz. Jde o volitelné hodnoty parametrů, nikoli jednoznačný důkaz původu prokliku nebo značku AI.

### 10. [WARNING] Tvrzení o robots.txt není podloženo přiloženým primárním záznamem

**Místo a citace:** `clanek.mdx:87`: „Vyhledávání Seznamu navíc v robots.txt zakazuje automatický přístup, proto jsem odkazy ze souhrnů sám netestoval.“

**Vada:** `research.md:12` totéž opakuje, ale mezi dodanými zdroji není obsah robots.txt, datum jeho konkrétního odečtu ani příslušná pravidla. Nápověda Seznam Partner dokládá jiný robots.txt: možnost blokace `Seznam-Extended` na webu partnera, nikoli zákaz automatického přístupu k vyhledávání. Tyto dva případy nelze zaměnit. Zákaz pro automatizovaný přístup také sám neznamená nemožnost ručního ověření. Neoznačuji tvrzení za prokázaně nepravdivé; primární doklad ve vstupu chybí.

**Zdroj:** `research.md:12`; pro odlišení `zdroje/seznam-partner-seznam-ai.txt:131–136` ([nápověda Seznam AI](https://partner.seznam.cz/napoveda/dalsi-sluzby/seznam-ai/)). Konkrétní místo případného budoucího ověření je [robots.txt vyhledávání](https://search.seznam.cz/robots.txt); v tomto auditu nebylo otevřeno.

**Konkrétní nové znění:**

> Souhrny ani URL odkazů z nich jsme přímo netestovali. Z časové řady proto význam média `sum` nevyvozujeme.

### 11. [WARNING] Čtyři kombinace zdroje a média jsou jen tři různé zdroje

**Místo a citace:** `clanek.mdx:53`: „čtyři zdroje v organickém vyhledávání“.

**Vada:** V Organic Search jsou čtyři řádky, ale pouze tři hodnoty dimenze zdroj: `seznam`, `email.seznam.cz`, `search.seznam.cz`. Poslední zdroj je rozdělen na dvě média. Jde o chybu počtu a významu datové dimenze, nikoli hodnocení struktury nadpisů.

**Zdroj:** `zdroje/ga4-megadetail-mereni.txt:3–9`.

**Konkrétní nové znění:**

> čtyři kombinace zdroje a média v organickém vyhledávání

### 12. [TIP] Upřesnit hranice časové řady a oddělit období příkladů dotazů

**Místo a citace:** `clanek.mdx:85`: „objevilo poprvé v červenci 2025 a do 29. 11. 2026 přineslo 139 relací … ‚ztrácí se voda v autě‘…“

**Vada:** Číslo i měsíc odpovídají dodané řadě. „Poprvé“ však platí pro sledovanou řadu začínající 1. 1. 2025. Příklady ručních klíčových slov jsou z jiného výpisu, za 1. 1.–29. 11. 2026; export je nespojuje se všemi 139 relacemi od července 2025. Upřesnění omezí možnost nesprávného čtení, nejde o zjištěnou chybu součtu.

**Zdroj:** `zdroje/ga4-megadetail-mereni.txt:20–29`.

**Konkrétní nové znění:**

> V časové řadě od 1. 1. 2025 do 29. 11. 2026 se médium `sum` objevilo poprvé v červenci 2025. Od tohoto měsíce má celkem 139 relací, v jednotlivých měsících 0 až 20; listopad 2026 je zachycen pouze do 29. 11. Příklady ručních klíčových slov z exportu za 1. 1.–29. 11. 2026 zahrnují „Ztrácí se voda v autě“, „benzín optimal 95 složení“ a „závady ford kuga“.

## Co je v pořádku

- **Hlavní měření:** všech pět kombinací, kanály, relace i nákupy v `clanek.mdx:55–65` odpovídají `zdroje/ga4-megadetail-mereni.txt:3–18`: 3 267/5, 297/10, 196/6, 15/1, 3/0. AI Assistant má správně 1 049 relací, z toho `chatgpt.com` 987 a `gemini.google.com` 57; zbývajících pět relací zdroj vysvětluje. Úplné období hlavní tabulky je správně 1. 9.–29. 11. 2026, nikoli celý listopad.
- **Časová řada:** součet 139 relací `sum`, rozsah 0–20 za měsíc, září 2026 bez relací a říjen/listopad 1 + 2 odpovídají exportu. Příklady dotazů mají ve výpisu oporu. Poměr 6 nákupů z pošty proti 5 u `seznam / organic` je správný; článek z něj nevyvozuje příčinný dopad.
- **GA4:** `clanek.mdx:49` správně popisuje médium `ai-assistant`, automatické nastavení kampaně a vyloučení Přehledu od AI a režimu AI. Definice Organic Search na řádku 51 odpovídá nápovědě. Úplný seznam vyhledávačů nebyl stažen; článek správně nevydává konkrétní vysvětlení zařazení pošty za ověřený fakt. Vlastní skupiny mají správně vyjmenovaná pole, `utm_term` mezi nimi není. Role Editor nebo vyšší je doložena, ale v návrhu opravy výslovně uvádím úroveň služby.
- **Firmy.cz:** příklad `utm_medium=ppd`, šest hodnot `##ZDROJ##`, výchozí „nic“, schvalování a doby propsání odpovídají `zdroje/firmy-pokrocile-sledovani-vykonnosti.txt:87–108`. Hodnota `ppd` je skutečně v příkladu, není doloženou značkou sumarizací.
- **Seznam Partner:** zdroj `www.seznam.cz`, médium `seznam_distribuce` a kampaně `aifunkce`, `asistent`, `trending_topics` odpovídají nápovědě. Úplná zdrojová tabulka obsahuje také `hp_feed`, `hp_box`, `novinky`, `sbrowser`, `lide`; článek uvádí příklady, takže jejich nevypsání není chyba. Staré hodnoty do 31. 5. 2026 a tři místa návštěvnosti jsou doloženy v `zdroje/seznam-partner-identifikace-zdroje-navstevy.txt:112–127,171–176` a `zdroje/seznam-partner-seznam-ai.txt:106–112,121–130`.
- **Aktuálnost:** článek je ukotven k 30. 11. 2026, lednovou zprávu z roku 2025 používá jako historický kontext. Nenašel jsem neukotvené „letos/příští rok“. Nutná je přesnější historická atribuce a podmínky podle nálezu 6, nikoli náhrada historického příkladu novějším odhadem.
- **CTA, jen kontrola blockeru:** produkt Audit AI viditelnosti existuje, 3 600 Kč bez DPH odpovídá `zdroje/audit.ts:53–71,520–522`. Kontrola Seznam-Extended, údajů Firmy.cz a ruční vzorek jsou v produktovém FAQ na řádcích 486–487. Článek měření GA4 neslibuje; v tomto rozsahu není CTA důvodem k blokaci. To není audit pravdivosti ostatních tvrzení celého produktového souboru.

## Co chybí nebo potřebuje zpřesnit tabulka podmínek

Tabulka **existuje** (`research.md:25–33`), ale není úplná. Dvě důležité podmínky v ní již jsou a selhal jejich přenos do článku: zachování partnerských UTM a výdej pouze reklamy Seznamu. Obsahuje také omezení přehledu cest ke klíčovým událostem, které článek vynechal.

1. **Historické sumarizace:** chybí samostatný řádek „podle vyjádření Seznamu citovaného Lupou 23. 1. 2025: primárně neinzertní, vysoce informační dotazy bez jiné přímé odpovědi; postupné zavádění; neověřeno pro listopad 2026“. Podklad: `zdroje/lupa-2025-01-23-sumarizace.txt:28–29`.
2. **Vlastní skupina:** doplnit, že první shoda funguje napříč všemi předcházejícími kanály, nejen vůči Organic Search. Zpětné použití vymezit na podporované výstupy a dostupná data; doplnit odlišné chování publik, primární skupiny, rozšířených datových sad a nedostupnost v BigQuery exportu. Podklad: `zdroje/ga4-vlastni-skupiny-kanalu-en.txt:62–75,123–126,133,166–170`. Ne všechna tato omezení potřebují samostatný odstavec v článku, musí však bránit neomezenému slibu.
3. **Partneři:** doplnit výjimku pro standardního partnera bez vyjmenovaných distribučních služeb, dostupnost SSP a rozlišení technických úprav: výchozí skript s jedním webem automaticky; více prolinkovaných webů nebo vlastní/upravené řešení vyžaduje zásah. Termín byl 1. 6. 2026. Podklad: `zdroje/seznam-partner-identifikace-zdroje-navstevy.txt:103–107`; `zdroje/seznam-partner-seznam-ai.txt:121–130`. Článek tyto automatické změny sám neslibuje, proto z jejich nevypsání nedělám další samostatný blocker.
4. **Organic Search a AI Assistant:** oddělit pravidlo zařazení od mechanismu automatického nastavení média. Formulaci „nebo odkazující zdroj“ v `research.md:29` změnit na „pravidlo: médium ai-assistant; při shodě odkazujícího zdroje se seznamem GA4 médium a kampaň automaticky nastaví“. U Organic Search doplnit rozsah části o ručně označené návštěvnosti, souběh s definicí placených kanálů a zákaz odvozování úplného seznamu či priorit výchozích pravidel z pouhých příkladů. Definice nerozlišují velikost písmen (`zdroje/ga4-vychozi-skupina-kanalu-en.txt:119`).
5. **Firmy.cz a důkaz původu:** doplnit, že `##NAZEV##` může být i kombinace „kategorie : hledaná fráze“, a oddělit výchozí „nic“ ve specifikaci šablony od `(not set)` v exportu GA4. Shoda s příkladem UTM nedokládá ověřené nastavení profilu; 66 relací bez hodnot je skutečná výjimka v datech. Podklad: `zdroje/firmy-pokrocile-sledovani-vykonnosti.txt:96,105,123–127`; `zdroje/ga4-megadetail-mereni.txt:22`.
6. **Meze měření:** přidat období každého výpisu, dimenze s rozsahem relace a výslovné rozlišení „žádná zaznamenaná relace se zdrojem obsahujícím seznam v AI Assistant“ versus „žádná skutečná návštěva ze Seznam AI“. Nedoložená identifikace `sum` není důkaz nulové AI návštěvnosti ani důkaz jejího nenulového podílu.

**Nevyřešené meze podkladů:** UI nebylo ověřeno; chybí primární záznam robots.txt vyhledávání a kopie zkoumané nápovědy Seznam Vyhledávání; úplný seznam vyhledávačů GA4 nebyl stažen; význam `sum` ani zařazení partnerského média v tomto e-shopu nejsou ověřeny. Četnosti typů dotazů u `ppd` nelze z dodaného zkráceného výpisu dopočítat. Opravy výše umožňují tyto meze přiznat bez domýšlení čísel a bez dalšího vyhledávání.
