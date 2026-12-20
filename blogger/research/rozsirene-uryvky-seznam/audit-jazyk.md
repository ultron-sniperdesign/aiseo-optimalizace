# C3 – Jazykový audit článku Rozšířené úryvky ve Vyhledávání Seznamu

**Verdikt – opravit před publikací.** V krátké odpovědi chybí vyjádření podmíněnosti zobrazení a třetí infografika používá slovo „úryvek“ v místě, kde článek rozlišuje několik druhů doplňků výsledku.

20. 12. 2026 · aiseo-blogger / OpenAI Codex

Vstup `tmp/rozsirene-uryvky-seznam/audit-input.mdx` · SHA-256 `ca9fcbafc9c816f8ab1188d94e86a2c293d6ceb89ab8969dfd4948b9f8c14f1c`

## Metoda

Ručně jsem prošel metadata, krátkou odpověď, všechna čtyři FAQ, nadpisy, text, odkazy, rozbalovací přehledy a viditelné i přístupové popisky všech tří infografik v MDX. U návrhů jsem ověřil význam ve větě a opakování stejné myšlenky v ostatních částech článku. Opíral jsem se o `Content Workflow Codex.md` § C3, `../marketing/05-messaging-a-tonalita.md` a `../.claude/rules/obsah-a-jazyk.md`. Při cíleném hledání v `JAZYK_SLOVNIK.md` v75 jsem ověřil zejména výjimku pro název Schema Markup Validator, zavedený výraz „snippet“ a zachování identifikátorů direktiv. `python3 jazyk-check.py tmp/rozsirene-uryvky-seznam/audit-input.mdx --slovnik JAZYK_SLOVNIK.md` našel 0 shod s pravidly.

`seoTitle` má 49 znaků, `description` 121 znaků a `answer` 48 slov. Formát všech tří H2 odpovídá pravidlům. V textu převažuje věcný a vzdělávací tón. Znění návrhů vychází z předaného textu a jeho místní rešerše. Věcná správnost tvrzení a úplnost podmínek spadají do C2, čitelnost po vykreslení do kontroly buildu.

## Nálezy

### J01 · Drobné · Titulek a popis výsledku (ř. 3–4)

„Rozšířené úryvky na Seznamu a rozdíl proti Googlu“ a „Co Seznam přidává k výsledkům pro časté dotazy, návody a produkty“ → vazba „a rozdíl proti Googlu“ zní kostrbatě. „Výsledky pro časté dotazy“ se dají číst jako výsledky pro často hledané fráze, přestože jde o obsah typu FAQ na stránce → `seoTitle` „Rozšířené úryvky na Seznamu ve srovnání s Googlem“. `description` „Co může Seznam zobrazit ze strukturovaných dat pro časté dotazy, návody a produkty, v čem se liší od Googlu a jak zápis ověřit.“

### J02 · Zásadní · Krátká odpověď (ř. 5)

„Rozšířené úryvky ve Vyhledávání Seznamu doplňují výsledek o údaje ze strukturovaných dat“ a „Google své formáty rozšířených výsledků pro FAQ a HowTo ukončil“ → čtenář může z první věty vyvodit, že přítomnost dat vede k jejich zobrazení. Závěr navíc přechází z češtiny na dvě označení, z nichž typ `HowTo` dosud nepadl → „Rozšířený úryvek ve Vyhledávání Seznamu může k běžnému výsledku přidat údaje ze strukturovaných dat. Patří sem například otázka a odpověď z bloku častých dotazů (FAQPage), kroky návodu (HowToStep) nebo cena a dostupnost produktu. Google své formáty pro časté dotazy a návody ukončil. Oba vyhledávače nadále popisují rozšíření pro produkty.“

### J03 · Drobné · FAQ o ponechání `FAQPage` (ř. 21–22)

„Ano, pokud FAQPage odpovídá viditelným otázkám a odpovědím. […] Otázky a odpovědi udržujte ze stejného zdroje jako jejich viditelnou podobu. Správný zápis sám o sobě zobrazení konkrétního úryvku nepotvrzuje.“ → odpověď začíná bez pojmenování účelu a vazba „udržujte ze stejného zdroje“ zakrývá praktickou radu. „Nepotvrzuje“ tu nemá jasného původce → „Strukturovaná data FAQPage mají pro Seznam smysl u stránek s viditelnými otázkami a odpověďmi. Ve strukturovaných datech použijte stejné znění jako na stránce. Seznam může otázku s odpovědí použít v běžném výsledku. O zobrazení konkrétního úryvku rozhoduje Seznam.“

### J04 · Drobné · FAQ o validátoru (ř. 24)

„Ověřte, že nástroj našel správný typ a jeho vlastnosti. Potom je porovnejte s viditelným obsahem. Validátor potvrzuje rozpoznání dat, výsledek ve Vyhledávání ověřte zvlášť.“ → zájmeno „je“ může zahrnovat i typ a názvy vlastností. Porovnat se stránkou mají smysl jejich hodnoty → „Do nástroje Schema Markup Validator vložte adresu stránky nebo část kódu. Zkontrolujte, že nástroj našel očekávaný typ strukturovaných dat. Hodnoty vlastností porovnejte s údaji, které vidí návštěvník. Zobrazení úryvku ověřte přímo ve Vyhledávání Seznamu.“

### J05 · Drobné · FAQ o ceně produktu (ř. 26)

„U desetinné částky použijte tečku.“ → příkaz lze vztáhnout i na cenu, kterou čte zákazník v češtině → „V hodnotě price oddělte desetinná místa tečkou, například 349.90.“

### J06 · Drobné · FAQ o `nosnippet` (ř. 27–28)

„Co v Seznamu skryje nosnippet?“ a „Pro samotné skrytí označených strukturovaných údajů Seznam popisuje atribut data-nosnippet.“ → otázka neukazuje, že jde o zásah do výsledku vyhledávání, a poslední věta má těžkopádnou abstraktní vazbu → otázka „Co Seznam vynechá z výsledku při použití nosnippet?“ Poslední věta „Označené strukturované údaje lze z výsledku vynechat samostatně atributem data-nosnippet.“ Rozvinutý výčet v odpovědi zachovat i při sladění s třetí infografikou (J14).

### J07 · Drobné · Úvod a vysvětlení přepínače (ř. 66 a 98)

„Porovnejte nejdřív běžný výsledek se stejným výsledkem doplněným o produktové údaje. V přehledu pak najdete, která data Seznam popisuje […]“ a „Přepnutím uvidíte, která část přibyla k titulku, adrese a popisku.“ → úvod a doprovodný text dvakrát zadávají stejný úkol. „Stejný výsledek“ potřebuje vztáhnout ke stránce produktu → úvod „Na modelovém výsledku pro jednu produktovou stránku si přepněte, co se změní po doplnění ceny a dostupnosti.“ U infografiky stačí „U skutečného výsledku vybírá Seznam, které údaje ze stránky použije.“

### J08 · Drobné · Text první infografiky (ř. 75, 77, 85, 90 a 94)

„Výsledek s údaji o produktu“ a „Porovnat modelový výsledek“ → nadpis popisuje jen rozšířenou volbu. Skrytý popisek neříká, mezi čím uživatel přepíná → nadpis „Dvě podoby výsledku pro produkt“, legenda „Podoba modelového výsledku“.

„Lahev s uzávěrem na kolo i do batohu.“ → „na kolo“ lze připojit k uzávěru → v obou stavech „Skládací lahev se vejde do držáku na kole i do batohu.“

„Popis Seznamu“ → jako text odkazu může označovat představení firmy nebo vyhledávače → „Jak Seznam pracuje se strukturovanými daty“.

### J09 · Drobné · Vybraný úryvek (ř. 100)

„Začněte proto rozhodnutím, zda řešíte podobu běžného odkazu s údaji, nebo způsob výběru odpovědi na dotaz.“ → přidává vágní rozhodovací úkol a vyvolává očekávání, že článek vysvětlí, podle čeho Seznam přímou odpověď vybírá → „Rozšířený úryvek doplňuje běžný výsledek o údaje ze stránky. Seznam popisuje také [vybraný úryvek](https://o-seznam.cz/napoveda/vyhledavani/vysledky-vyhledavani/struktura-vysledku/), který slouží jako přímá odpověď na dotaz.“

### J10 · Drobné · Druhá infografika (ř. 108, 115, 118 a 122)

„Která strukturovaná data mají vlastní formát úryvku?“ a „Podle dokumentace ověřené 20. 12. 2026.“ → nadpis staví do popředí zápis dat, zatímco tabulka porovnává podobu výsledků a stav formátů. Datum se gramaticky váže k ověření dokumentace, která je zdrojem stavu → `Jak se liší <span class="hl">rozšířené úryvky</span> <strong>u Seznamu a Googlu</strong>?` Podnadpis „Stav podle dokumentace k 20. 12. 2026.“

„Stránka“ v záhlaví a „Např. cena a skladovost“ / „Produktové výsledky“ → první sloupec řadí typy stránek. V posledním řádku má jedna buňka příklad údaje a druhá název celé kategorie → záhlaví „Typ stránky“, v řádku Produkt u obou vyhledávačů „Např. cena a dostupnost“ podle dokumentace k produktovým výsledkům. Obsah a případné podmínky sladit s C2.

### J11 · Drobné · Návaznost na srovnání a názvy zdrojů (ř. 128)

„Rozdíl se týká formátu ve výsledcích vyhledávání. Pokud udržujete otázky a návod pro české čtenáře, zkontrolujte zvlášť, jaký zápis popisuje Seznam a co skutečně používáte na stránce.“ → první věta opakuje rámec tabulky, spojení „udržujete otázky“ a „co skutečně používáte“ nepomáhají provést kontrolu → „Na stránce s častými dotazy, návodem nebo produktem porovnejte vlastní zápis s příkladem v nápovědě Seznamu.“

„Konec FAQ u Googlu“ a „Konec HowTo u Googlu“ → názvy odkazů lze vyložit jako konec samotného značení → „Ukončení rozšířených výsledků pro FAQ u Googlu“ a „Ukončení rozšířených výsledků pro návody u Googlu“.

### J12 · Drobné · Popisy vlastností FAQ a návodu (ř. 133 a 135)

„Ukázka FAQPage v nápovědě Seznamu zapisuje otázky jako Question ve vlastnosti mainEntity. Otázka má name a odpověď v acceptedAnswer má text.“ → „ukázka zapisuje“ je těžkopádné a „má text“ zaměňuje název vlastnosti s obecným slovem → „V ukázce `FAQPage` patří položky typu `Question` do vlastnosti `mainEntity`. Znění otázky zapište do vlastnosti `name`. Znění odpovědi patří do vlastnosti `text` uvnitř `acceptedAnswer`.“

„Ukázka Seznamu vkládá do HowTo sekci HowToSection s položkami HowToStep. […] Seznam si počet kroků vypočítá a podle nápovědy úryvek pracuje s jednou sekcí.“ → „úryvek pracuje“ zastírá, že jde o podmínku pro formát Seznamu → „V ukázce Seznamu obsahuje typ `HowTo` sekci `HowToSection` s kroky `HowToStep`. Text každého kroku patří do vlastnosti `text`. Seznam počítá kroky sám. Pro zobrazení úryvku nápověda popisuje zpracování jedné sekce.“

### J13 · Drobné · Produkt a další skupiny formátů (ř. 137 a 144)

„Na detailu zkontrolujte“ a „Hodnocení samotného e-shopu nápověda připisuje Zboží.cz.“ → zkratka „na detailu“ vynechává stránku a „připisuje“ zní jako zásluha, přestože jde o původ údajů → „Na stránce produktu zkontrolujte“ a „Podle nápovědy pochází hodnocení samotného e-shopu ze Zboží.cz.“

„Seznam uvádí články, události, recepty, diskuzní vlákna, filmy a seriály a videa. Doplňované údaje záleží na typu stránky.“ → dvojí „a“ znejasňuje, které typy patří do jedné z šesti skupin. Vazba „údaje záleží na“ je nepřirozená → „Seznam uvádí také články, události, recepty, diskuzní vlákna, videa a společnou skupinu pro filmy a seriály. Doplňkové údaje se liší podle typu stránky.“

### J14 · Zásadní · Třetí infografika a rozsah zásahu (ř. 151 a 156–159, souvisí s ř. 28 a 172)

„Jak data ověřit a nechtěný údaj skrýt?“, „Dva rozsahy skrytí v Seznamu“, „Označený blok“ a „Úryvek a náhled se skryjí“ → z nadpisu lze vyvodit, že se upravuje viditelnost údaje na stránce nebo v celém vyhledávači. Ve schématu má „úryvek“ více možných referentů a u celostránkové volby výslovně chybí strukturované údaje, které jsou tématem článku → H2 `Jak <span class="hl">ověřit strukturovaná data</span> a <strong>vynechat údaj z výsledku</strong>?` Popisek „Co Seznam vynechá z výsledku“. U `data-nosnippet` použít „Označená část stránky“ a „Seznam vynechá označené strukturované údaje“. U `nosnippet` ponechat „Zůstává pouze titulek a odkaz“ a druhou buňku upravit na „Seznam vynechá textový úryvek, náhled i strukturované údaje“. Doprovodná věta může dál uvést účinek na samostatný vybraný úryvek. V grafice i okolním textu sladit věcné podmínky s C2.

### J15 · Drobné · Krokový postup a doprovodný text (ř. 164–166 a 170)

„Na produktu porovnejte cenu, měnu a dostupnost ve zdroji stránky s tím, co vidí zákazník“, „Zkontrolujte, že nástroj našel hledaný typ i jeho hodnoty“ a „ověřte ručně výsledek pro relevantní dotaz“ → první dva kroky se překrývají, „typ i jeho hodnoty“ nerozlišuje typ od hodnot vlastností a začátečník nedostane příklad dotazu → první popis „Poznamenejte si cenu, měnu a dostupnost, které zákazník vidí na stránce produktu.“ Druhý popis „Ve validátoru najděte strukturovaná data typu Product a jejich nabídku Offer. Hodnoty porovnejte s údaji na stránce.“ Třetí popis „Až Seznam upravenou stránku znovu zpracuje, vyhledejte například přesný název produktu. Zapište si dotaz, datum a údaje z výsledku.“ Pod postupem stačí instrukce „Do [Schema Markup Validator](https://validator.schema.org/) vložte adresu stránky nebo část kódu se strukturovanými daty.“

### J16 · Drobné · Technický postup skrytí a závěrečný odkaz (ř. 172 a 174)

„Dokumentace ukazuje, jak obalit odpovídající blok. U produktového JSON-LD dává atribut data-nosnippet na div kolem skriptu.“ → „odpovídající“ nemá jasný referent a „dává atribut na“ je mluvená zkratka → „U produktových dat v JSON-LD nápověda ukazuje použití atributu `data-nosnippet` na prvku `div`, který obaluje skript se strukturovanými daty.“

„Pro úpravu celého detailu nabízí AI SEO Wireframe Pack návrh produktové stránky a ukázku strukturovaných dat Product s nabídkou a hodnocením.“ → samotný „detail“ se v češtině může číst jako drobná část. Odkaz má konkrétní souvislost s tématem → „V příručce [AI SEO Wireframe Pack](/pack/) najdete návrh produktové stránky a ukázku strukturovaných dat typu `Product` s nabídkou a hodnocením.“
