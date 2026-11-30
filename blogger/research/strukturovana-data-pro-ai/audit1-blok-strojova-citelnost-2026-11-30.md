# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit k 30. 11. 2026, kolo 1: věcná správnost, aktuálnost a úplnost bloku oprav. Základní oprava je správným směrem: dokumentace skutečně dovoluje mluvit o pochopení obsahu **Googlem**, nikoli tento účinek bez dalšího přenést na všechny AI asistenty. Blok ale není dokončený. Původní tvrzení zůstala v úvodech, krátké odpovědi, FAQ, tabulkách i vlastnostech komponent; místy přímo odporují novému odstavci ve stejném článku. Některé nové formulace navíc potřebují doplnit podmínky nebo zúžit závěr.

Prošel jsem všech 19 oddílů `zmeny.diff`, všech 40 přidaných obsahových řádků a výskyty související vady v 19 výsledných článcích včetně frontmatteru a komponent. Nové části diffu odpovídají souborům v `clanky/`. Všech 19 článků má `updated: "2026-11-30"`; v diffu je změna data u 11 článků, u ostatních osmi bylo toto datum již v porovnávané verzi. To samo není chyba. Web jsem podle zadání nevyhledával. Podklady ani články jsem neupravoval.

Čísla řádků níže odkazují na dodané soubory po opravě. Závažnost se vztahuje k obsahovému problému, nikoli k tomu, zda ho tento blok nově zavedl. U ponechaných míst to výslovně uvádím. Stylistiku, délky metadat, strukturu nadpisů ani prodejní tón neposuzuji.

## Podklady a hranice jejich důkazní síly

Označení S1–S8 v nálezech odkazují na tyto konkrétní dodané podklady:

| Označení | Soubor a rozhodující řádky | Co z něj lze vyvodit |
|---|---|---|
| S1 | `zdroje/google-intro-structured-data.txt:19–23, 46–51, 60–65, 162–188, 228–243` | Google používá strukturovaná data k pochopení stránky. Rozšířené výsledky mají podmínky podle konkrétní funkce; nestačí libovolný platný typ schema.org. |
| S2 | `zdroje/google-ai-optimization-guide.txt:129–139, 198–218, 228–231` | Pro generativní vyhledávání Googlu strukturovaná data nejsou povinná; není zvláštní značení pro AI. Doporučení je dál používat je zdůvodněno způsobilostí k rozšířeným výsledkům. |
| S3 | `zdroje/google-ai-features.txt:66–73, 94–101` | Způsobilost stránky pro AI funkce, soulad dat s viditelným textem, žádné zvláštní strukturované značení. |
| S4 | `zdroje/google-article.txt:19–27, 113–115, 182–208, 296–303, 345–347` | Autor v datech Article může být Person nebo Organization. Google doporučuje typ a platné `url` nebo `sameAs` k identifikaci autora. Není to doklad účinku všech vlastností Person na všechny asistenty. Article nemá povinné vlastnosti a jeho úvod výslovně nepodmiňuje způsobilost pro Top stories značkováním. Zobrazení se negarantuje. |
| S5 | `zdroje/google-organization.txt:21–31, 212–224, 363–375, 545–547` | Data o organizaci mohou Googlu pomoci pochopit administrativní údaje a odlišit organizaci. Dokumentace popisuje i pravidla vrácení na úrovni organizace a použití u nabídek obchodníků. Zobrazení se negarantuje. |
| S6 | `zdroje/google-google-images.txt:129–149, 174–208` | Google kombinuje obsah stránky, alt text a počítačové vidění; název souboru je velmi slabá indicie. Strukturovaná data jsou popsána u rozšířených výsledků i výběru preferovaného obrázku. |
| S7 | `zdroje/bing-webmaster-guidelines.txt:29–37, 48–50` | Data **mohou** podpořit ukotvení; negarantují viditelnost ani návštěvnost z ukotvení a musí přesně odpovídat viditelnému obsahu. Oddíl o multimédiích zmiňuje strukturovaná data jako jeden z podkladů pro porozumění. |
| S8 | `zdroje/research-konec-faq-rich-results-2026-10-11.md:26–39, 43–54, 68` | Starší rešerše, nikoli nové měření k 30. 11. U OpenAI, Perplexity a Anthropicu doklad nenalezla. Obsahuje podmínky a rozlišuje oznámené termíny od ověřeného provedení. U Gemini zde srovnatelný záznam chybí. |

## Nálezy

### 1. [BLOCKER] Produktové stránky: původní příčinné tvrzení zůstalo v hlavních i pomocných pasážích

**Místa a citace:** `clanky/produktove-stranky-pro-ai.mdx:20`: „Bez těchto polí mají podle analýz produkty nižší šanci … protože AI hůře přečte cenu…“; ř. 43: „Bez strukturovaných dat AI tyto údaje čte hůře a méně spolehlivě“; ř. 117: „Produkt pak má u nákupních dotazů nižší šanci se objevit“; ř. 153: „vyšší šanci být citovaný v AI nákupních odpovědích“; ř. 180: „U nákupních dotazů strukturovaná data výrazně pomáhají“.

**Problém:** To je přesně vada definovaná v `zaznam-bloku.md:12–14`. Zůstala mimo provedené náhrady a odporuje novému ř. 49 („doložené nemáme“) i ř. 51 (pozorovaný výskyt neprokazuje příčinu). Výhrada „může“ v jedné větě nedokládá předchozí kategorické vysvětlení mechanismu.

**Zdroj:** S1–S3 potvrzují omezené výroky o Googlu, S7 připouští podmíněný přínos u Bingu. S8 nedokládá čtení těchto polí ostatními asistenty. Vlastní článek o testu na ř. 66 a 84 účinek na citace v daném testu nepotvrdil; není to důkaz, že asistenti data nikdy nečtou.

**Konkrétní náhrady:**

| Řádek | Nové znění dotčené pasáže |
|---|---|
| 19–20, otázka a odpověď FAQ | **Otázka:** „Jaká strukturovaná data dávají na produktové stránce smysl?“ **Odpověď:** „Product popisuje produkt a Offer nabídku včetně ceny a dostupnosti. Hodnocení a recenze značkujte podle skutečného obsahu stránky. Google podle své dokumentace používá strukturovaná data k pochopení obsahu; pro jeho funkce s AI nejsou povinná. Že doplnění těchto polí samo zvýší citace v ChatGPT nebo Perplexity, z dodaných podkladů doložené nemáme.“ |
| 43, celý úvodní odstavec | „Na produktové stránce uvádějte cenu, dostupnost, přehledné parametry a případné reálné recenze přímo v obsahu. Strukturovaná data mohou tytéž údaje popsat pomocí Product a Offer. Google je podle své dokumentace používá k pochopení stránky; pro jeho AI funkce nejsou povinná. Samostatný přínos jejich doplnění pro citace v ostatních asistentech zde doložený nemáme.“ |
| 116–117, komponenta Mistake | **Název:** „Neověřená strukturovaná data“. **Text:** „Ověřte, zda data odpovídají produktu a viditelnému obsahu. U podporovaných funkcí Googlu kontrolujte jejich konkrétní podmínky. Chybějící značkování samo o sobě není doloženým důvodem nižšího výskytu produktu v AI odpovědích.“ |
| 153, celý odstavec | „Strukturovaná data mohou u podporovaných typů přispět ke způsobilosti k rozšířeným výsledkům Googlu; zobrazení ani růst prokliků nejsou zaručené. Vliv samotného přidání značkování na citace v AI nákupních odpovědích zde doložený nemáme.“ |
| 180 | „**Strukturovaná data oddělujte od slibů o AI citacích** — Google je podle své dokumentace používá k pochopení obsahu, ale pro jeho AI funkce nejsou povinná. Vyšší četnost citací samotným přidáním dat doloženou nemáme.“ |
| 30, závěr vysvětlení rozdílu od běžného SEO | „Produktová stránka má obsahovat jasné parametry a reálné recenze. Strukturovaná data řešte jako samostatný popis týchž údajů; jejich čtení ChatGPT nebo Perplexity zde doložené nemáme.“ |

### 2. [BLOCKER] Produktové stránky: komponenty nadále předstírají známý způsob čtení dat a preference ChatGPT

**Citace:** `clanky/produktove-stranky-pro-ai.mdx:65`: „doplněk, který nákupní odpovědi ChatGPT podle analýz preferují“; ř. 68–76: „Pole, na kterých u AI záleží nejvíc“ a „potřebují AI platformy pro zařazení produktu“; ř. 134 a 181 opakují prioritu polí u AI; ř. 142–143 doporučují nespoléhat na HTML a spojují vynechání GTIN se srovnávacími odpověďmi.

Nejvýraznější je `CompareTable` na ř. 155–165:

- ř. 161: „AI je musí hádat z HTML — nespolehlivě“ proti „AI čte přesnou cenu, měnu a dostupnost“;
- ř. 162: „GTIN a značka umožní zařazení do srovnání“;
- ř. 163: „Schované ve widgetu, AI ho nepřečte“;
- ř. 164: „AI neví, jestli lze vrátit“;
- ř. 165: „Nízká — produkt je pro AI těžko čitelný“ proti „Vyšší — AI má spolehlivý podklad“.

**Problém a zdroj:** S1–S8 neobsahují důkaz preferencí ChatGPT pro `hasMerchantReturnPolicy`, pořadí významnosti polí u AI ani těchto rozdílů mezi HTML a značkováním. Tabulka přisuzuje přítomnosti dat prokázaný účinek, který nový text na ř. 49 sám označuje za nedoložený. Pozorovaný souběh značkování a citací, i kdyby byl doložen, takový závěr neunese. Neplatí ani opačný závěr, že asistenti tato data jistě nepoužívají.

**Konkrétní oprava:** Ř. 65 změnit na „Zápis skutečných podmínek vrácení zboží; Google tuto vlastnost dokumentuje u organizace a odkazuje i na její použití u nabídek obchodníků.“ Nadpis na ř. 68 změnit na „Údaje produktu, které udržujte správné“ a úvod na ř. 70 na „Na stránce a v odpovídajících datech udržujte správné zejména tyto údaje:“; vypustit pořadí důležitosti pro AI. Na ř. 134 a 181 použít „GTIN, značku a podmínky vrácení uvádějte podle konkrétního produktu a příslušné dokumentace; jejich samostatný přínos pro AI citace zde nedokládáme.“ Na ř. 142–143 použít „Nenechávat cenu, dostupnost nebo identifikátory jen v nejasném či nedostupném obsahu.“

U tabulky změnit názvy sloupců na **„Co má být ve viditelném obsahu“** a **„Jak údaje strojově zapsat“** a nahradit řádky takto:

| Řádek | Nové znění levé buňky | Nové znění pravé buňky |
|---|---|---|
| 161, Cena a dostupnost | Aktuální cena, měna a stav dostupnosti | Odpovídající údaje nabídky Offer |
| 162, Identifikace produktu | Značka a správný identifikátor konkrétního produktu | Odpovídající vlastnosti Product |
| 163, Hodnocení | Reálné hodnocení a recenze viditelné na stránce | Odpovídající AggregateRating a Review podle příslušných podmínek |
| 164, Vrácení zboží | Skutečné podmínky vrácení | Odpovídající hasMerchantReturnPolicy |
| 165, Vztah k AI citacím | Dostupné informace samy nezaručují výběr do odpovědi | Samostatný nárůst citací přidáním značkování zde doložený nemáme |

Stejnou opravu potřebují ř. 21–22 a 119–120, které připisují AI využití GTIN bez určení konkrétního vstupu nebo platformy. **Nové znění:** „GTIN identifikuje obchodní položku. Uvádějte správný identifikátor produktu; z dodaných podkladů ale nevyplývá, že ho každý AI asistent přebírá ze strukturovaných dat stránky nebo že jeho doplnění zvýší citace.“ Tím se nezpochybňuje užitečnost identifikátoru a současně se nevymýšlí mechanismus jeho použití.

### 3. [BLOCKER] Person: krátká odpověď a FAQ zůstaly neopravované

**Místa a citace v `clanky/person-data-pro-autora.mdx`:**

| Řádek | Ponechané tvrzení | Konkrétní nové znění |
|---|---|---|
| 4, `answer` | „Pomáhá AI i Googlu lépe pochopit, kdo obsah vytvořil…“ | „Person je typ strukturovaných dat pro popis osoby. U autora článku Google v dokumentaci Article doporučuje uvést typ a platné url nebo sameAs, aby mohl autora lépe identifikovat. To není doklad, že stejná data ze stránky čtou ostatní AI asistenti nebo že přinášejí více citací.“ |
| 21, FAQ | „Pomáhá Googlu i AI rozpoznat autora jako entitu a propojit signály…“ | „Person strojově popisuje osobu. Google v dokumentaci Article doporučuje u autora typ a url nebo sameAs; srovnatelný účinek u ostatních AI asistentů zde doložený nemáme.“ |
| 23, FAQ | „Právě to Googlu a AI pomáhá odlišit vašeho autora…“ | „U autora článku Google dokáže podle dokumentace použít sameAs i url k odlišení autora. Uvádějte platné adresy, které skutečně identifikují danou osobu. Využití těmito AI asistenty zde doložené nemáme.“ |
| 25, FAQ | „zvýší se šance, že si Google a AI jednotlivé zmínky spojí…“ | „Stejným @id v datech odkazujete na tutéž entitu. Je to způsob zápisu vztahů v datech, nikoli zde doložená záruka, jak autora vyhodnotí Google nebo AI asistenti.“ |
| 31, poslední věta FAQ | „entita autora pomáhá AI i Googlu pochopit, kdo obsah píše“ | „U českého autora stejně důsledně uvádějte skutečné a konzistentní údaje. Dokumentované doporučení Googlu pro autora článku se týká typu a url nebo sameAs; účinek na ostatní asistenty zde doložený nemáme.“ |

**Zdroj a podmínka:** S4, zejména ř. 202–208 a 296–303, dokládá **autora v Article, typ a platné `url` nebo `sameAs`**. Nedokládá obecný účinek všech Person dat ani přírůstek pravděpodobnosti sjednocení entity díky `@id`. S8 nemá doklad čtení těmito asistenty. Ponechání těchto pasáží porušuje úplnost Z17, přestože nový úvod už připisuje účinek pouze Googlu.

### 4. [BLOCKER] Person: stejné tvrzení zůstalo v komponentách a závěru; nově upravený odstavec stále slibuje účinek `@id`

**Citace:** `clanky/person-data-pro-autora.mdx:52`: „To může systémům pomoci autora správně identifikovat“; ř. 62: `rightLabel="Co říká AI a Googlu"`; ř. 66: „odliší autora od jmenovců“; ř. 69: „pomáhá propojit články autora do jedné entity“; ř. 77: „což zvýší šanci, že si systémy jednotlivé zmínky spojí“; ř. 133 totéž v `Stepper`; ř. 150: „Bez odkazů na profily může být pro AI i Google těžší odlišit autora“; ř. 153: „je pro stroje těžší poznat, že jde o stejného autora“; ř. 186–188 a 191 totéž shrnují.

**Problém a zdroj:** Nová verze ř. 77 opravila jen první část o `sameAs`, nikoli druhou část o účinku `@id` na neurčené systémy. S4 podporuje rozlišení autora Googlem pomocí `url` nebo `sameAs`, ne měřený či garantovaný účinek stabilního `@id` na AI. Název „Chybějící sameAs“ na ř. 149 navíc vynechává dokumentovanou alternativu `url`; Google `sameAs` nepožaduje jako jedinou cestu.

**Konkrétní opravy:**

- Ř. 52: „Person strojově popisuje osobu. Google u autora článku doporučuje typ a url nebo sameAs; ostatním systémům zde konkrétní účinek nepřipisujeme.“
- Ř. 62: `rightLabel="Co vlastnost zapisuje"`; ř. 66: „Odkazy na skutečné veřejné profily autora; Google u autora článku umí pro odlišení použít sameAs i url.“; ř. 69: „Identifikátor, kterým v datech odkazujete na tutéž entitu.“
- V ř. 43 a 77 nahradit větu o účinku `@id` větou: „Stejné @id používejte jako konzistentní identifikátor v datech; z toho zde nevyvozujeme zvýšení šance na rozpoznání autora AI.“ V úvodu na ř. 43 zároveň výslovně svázat dokumentovaný přínos s autorem v Article a s typem a `url`/`sameAs` podle nálezu 3.
- Ř. 133: „V datech používejte pro stejného autora stejný identifikátor @id. Jde o konzistenci zápisu, nikoli o doložený přírůstek AI citací.“
- Ř. 149–150: **Název:** „Autor bez identifikujícího odkazu“. **Text:** „Google u autora článku doporučuje typ a platné url nebo sameAs. Chybějící sameAs samo o sobě není chyba, pokud autora identifikuje vhodné url.“
- Ř. 153: „Různá @id označují v zápisu různé identifikátory. Pro tutéž osobu udržujte identifikátor konzistentní; konkrétní účinek na rozpoznávání AI zde netvrdíme.“
- Ř. 186: „**Person data strojově popisují autora** — jméno, roli a skutečné profily.“ Ř. 187: „**Google doporučuje typ a url nebo sameAs u autora článku.**“ Ř. 188: „**Stejné @id používejte pro tutéž entitu v datech.**“ Ř. 191: „**Platnost dat a výskyt v AI odpovědích ověřujte odděleně** — samotná odpověď asistenta neprokazuje, že četl Person data.“

### 5. [BLOCKER] Perplexity: za opraveným odstavcem zůstalo stejné tvrzení o porozumění strojů

**Citace:** `clanky/perplexity-seo.mdx:102`: „Validní data nezaručí citaci, ale snižují riziko, že stroje obsah špatně pochopí.“ Krátká odpověď na ř. 5 a úvod na ř. 44 přitom dál označují strukturovaná data za jeden ze čtyř pilířů optimalizace pro citace v Perplexity; FAQ na ř. 24 je zahrnuje do stejného vysvětlení.

**Problém a zdroj:** S1 dokládá konkrétní použití Googlem. S7 se vztahuje k Bingu. Ani jeden není dokladem snížení rizika chybného pochopení Perplexity. S8 označuje jeho používání dat za nedoložené. Nový ř. 94 to správně přiznává, ale ř. 102 tuto hranici znovu překračuje.

**Nové znění ř. 102:** „Syntaxi ověřte ve validátoru schema.org; Test rozšířených výsledků používejte pro podporované funkce Googlu. Platnost zápisu sama neprokazuje, že ho Perplexity využívá, ani nezaručuje citaci.“

**Navazující oprava ř. 5, 24 a 44:** Ze seznamu doložených pilířů citací vyjmout strukturovaná data a připojit konkrétní větu: „Strukturovaná data řešíme zvlášť jako součást běžného SEO; jejich přínos pro citace v Perplexity zde doložený nemáme.“ Není nutné rušit doporučení data udržovat; je nutné zrušit jeho nepodložené zdůvodnění.

### 6. [BLOCKER] E-E-A-T: komponenta dál tvrdí, že Person umožní strojům ověřovat identitu napříč weby

**Citace:** `clanky/e-e-a-t-pro-ai.mdx:85`, `Stepper.text`: „Propojte autora s jeho profily přes strukturovaná data Person (sameAs) — stroje pak umí identitu ověřit napříč weby.“

**Problém:** Změna ř. 136 na Google neodstranila stejný mechanismus ve vlastnosti komponenty. „Ověřit identitu“ je navíc silnější než zdrojové rozlišení autora pomocí identifikujících odkazů.

**Zdroj:** S4, ř. 202–208 a 296–303. Dokumentace je o Googlem doporučeném zápisu autora v Article, ne o ověření identity všemi systémy.

**Nové znění:** „V datech Article u autora uveďte typ a platné url nebo sameAs. Google tyto údaje podle své dokumentace používá k odlišení autora; nejde o doložené ověření identity všemi AI systémy.“ Také novou větu na ř. 136 lze zpřesnit na „Google u autora článku doporučuje typ a url nebo sameAs; data Organization mu mohou pomoci pochopit administrativní údaje firmy a odlišit organizaci ve výsledcích.“

### 7. [BLOCKER] Srovnávací tabulka dál připisuje strukturovaným datům funkci v AI Googlu

**Citace:** `clanky/aeo-geo-je-porad-seo.mdx:113`, levá buňka: „klasická strukturovaná data podle schema.org fungují pro rich results i AI features“; pravá buňka: „jednotlivé systémy mají vlastní preference“.

**Problém:** První část spojuje dokumentovaný přínos pro rozšířené výsledky s nepotvrzeným přínosem pro AI funkce. Druhá bez dokladu předpokládá znalost preferencí ostatních systémů. Tento konkrétní problém zaznamenala už S8 na ř. 68; blok ho nyní ponechal. Nově opravený ř. 157 proto nestačí.

**Zdroj:** S2, ř. 228–231, a S3, ř. 94–101. „Není požadováno“ neznamená ani „nepoužívá se“, ani „funguje jako faktor citací“.

**Nové znění celého řádku tabulky:** Levá buňka: „Google pro generativní AI strukturovaná data nevyžaduje; podporované typy doporučuje kvůli způsobilosti k rozšířeným výsledkům, bez záruky zobrazení.“ Pravá buňka: „Bing připouští podmíněný přínos pro ukotvení odpovědí; používání dat ChatGPT nebo Perplexity zde doložené nemáme.“

### 8. [BLOCKER] Audit AI viditelnosti stále představuje kontrolu dat jako kontrolu porozumění strojů

**Citace:** `clanky/ai-seo-audit.mdx:44`: „jestli vašemu obsahu rozumí stroje“ jako třetí z pěti vrstev. Tou je podle ř. 85–98 právě kontrola strukturovaných dat.

**Problém:** Starý název kroku se odstranil z H2, ale zůstal v obsahově totožném výčtu. Validace dat neověřuje skutečné pochopení stránky asistenty. V Z16 je jako měření uvedeno jen hledání vad v textovém korpusu (`zaznam-bloku.md:27`), nikoli zkouška interpretace stránky AI.

**Zdroj:** S1–S4 popisují konkrétní použití a validaci; S8 nedokládá čtení asistenty. Žádný dodaný doklad neměří, zda konkrétní AI obsah pochopila.

**Nové znění dotčené části ř. 44:** „…jestli k vašemu webu pustíte relevantní vyhledávací roboty, jestli jsou strukturovaná data platná a odpovídají viditelnému obsahu, jestli text obsahuje samostatné odpovědi a jak viditelnost měřit v čase.“

### 9. [BLOCKER] Wikipedia: FAQ ponechalo nepodložený příslib účinku dat na AI viditelnost

**Citace:** `clanky/znacka-na-wikipedii-pro-ai.mdx:26`: „Důkladná strukturovaná data na vlastním webu a aktivní přítomnost tam, kde AI také cituje … pomáhají také.“

**Problém a zdroj:** Otázka řeší alternativu k Wikipedii pro AI viditelnost, takže „pomáhají také“ zde neznamená pouhou definici formátu. Přisuzuje účinek i strukturovaným datům, zatímco nový ř. 169 jej u asistentů označuje za nedoložený. S5 dovoluje připsat konkrétní účel Googlu, S8 nepotvrzuje účinek na citace ostatních asistentů.

**Nové znění dotčené věty FAQ:** „Na vlastním webu můžete doplnit Organization: Google podle své dokumentace uvádí, že mu tato data mohou pomoci pochopit administrativní údaje firmy a odlišit ji ve výsledcích. Vyšší četnost citací AI asistentů tím doloženou nemáme.“ Doporučení ostatních kanálů lze ponechat odděleně; jeho samostatnou účinnost tento blok neověřuje.

### 10. [BLOCKER] Bing: v článku o Perplexity chybí podmínka souladu s viditelným obsahem

**Citace:** `clanky/perplexity-seo.mdx:94`: „Bing uvádí, že mohou podpořit jasnější ukotvení odpovědí ve zdrojích.“ Obdobně zkrácenou jednotnou formulaci stanoví `zaznam-bloku.md:35`.

**Problém:** S7, ř. 50, přímo připojuje podmínku, že značkování musí přesně odpovídat viditelnému obsahu. V tomto článku podmínka není uvedena ani v návazných doporučeních. „Platný“ není totéž co „pravdivý a odpovídající stránce“. Závěrečné „citaci sama o sobě nezajistí“ zmírňuje slib výsledku, ale nenahrazuje obsahovou podmínku. Podle zadání jde o BLOCKER.

**Nové znění bingové části ř. 94:** „Bing uvádí, že strukturovaná data mohou podpořit jasnější ukotvení odpovědí, ale nezaručují viditelnost ani návštěvnost z tohoto použití. Značkování musí přesně odpovídat viditelnému obsahu stránky.“ Stejné úplné znění použít v jednotné formulaci záznamu bloku.

**Důležité rozlišení:** V `ai-seo-audit.mdx:85` je podmínka už v bezprostředním nadpisu „v souladu s obsahem“. V `strukturovana-data-pro-ai.mdx:31–32` ji obsahuje samostatná FAQ. Tyto články proto neoznačuji automaticky za stejně neúplné jen proto, že každá jejich jednotlivá věta neopakuje celý odstavec Bingu. Překlad „may support“ jako „mohou podpořit“ je správný.

### 11. [BLOCKER] Nová věta o ztrátě rozšířených výsledků zaměňuje způsobilost se zobrazením

**Citace:** `clanky/jak-strukturovat-pillar-content.mdx:266`: „bez platných dat přicházíte o případné rozšířené výsledky (kde jsou pro váš typ dotazu dostupné)“.

**Problém:** Podmínka dostupnosti podle dotazu nestačí. Záleží na podporované funkci a jejích skutečných požadavcích. Není pravda, že každý zvláštní vzhled článku vyžaduje značkování: S4 na ř. 24–27 výslovně říká, že pro Top stories požadavek na značkování není. Ani platná data nezaručují zobrazení; zdrojové „eligible“ není přiznaný výsledek, o který člověk vždy přijde.

**Zdroj:** S1, ř. 177–182 a 228–243; S4, ř. 19–27 a 345–347.

**Nové znění:** „**Chybějící nebo neplatná strukturovaná data** — Google je podle své dokumentace používá k pochopení stránky. U funkcí, které značkování vyžadují, potřebujete pro způsobilost podporovaný typ a splnění jeho konkrétních podmínek; ani pak Google zobrazení nezaručuje.“

### 12. [BLOCKER] Nový pokyn k validaci nerozlišuje podporované typy a FAQPage

**Citace:** `clanky/ai-seo-audit.mdx:94` zahrnuje FAQPage; nový ř. 98 pak říká „Ověřte to v Testu rozšířených výsledků … a ve validátoru … Schema.org.“ Obdobný ponechaný kontext je v `clanky/seo-pro-eshopy-ai-era-2026.mdx:79–87`: po návodu k FAQ následuje validace přes Rich Results Test bez vymezení jeho rozsahu.

**Problém:** Pokyn může čtenář pochopit tak, že oba nástroje ověří všechny uvedené typy. Dodaná rešerše ale dokumentuje konec FAQ funkce a odstranění její podpory z testu jako oznámenou změnu. Platnost FAQPage podle slovníku je jiná otázka než podpora rozšířené funkce Googlem. Jde o opomenutí podmínky konkrétního nástroje.

**Zdroj:** S1, ř. 162–167 a 240–243; S8, ř. 27–30 a 50. Dodaná dokumentace nedokládá aktuální obrazovku testu, proto ji zde ani nepředstírám.

**Nové znění ř. 98 a odpovídajícího pokynu v e-shopovém článku:** „Shodu zápisu se slovníkem ověřte ve validátoru schema.org. Test rozšířených výsledků od Googlu používejte pro funkce, které Google podporuje; platnost samotného FAQPage jím neposuzujte. Výsledek validace navíc porovnejte s viditelným obsahem stránky.“

### 13. [BLOCKER] Obrázky: neurčený stroj a nepravdivě absolutní podmínka porozumění zůstaly v těle

**Citace:** `clanky/ai-obrazky-v-ai-prehledech.mdx:134`, `Checklist.desc`: „obrázek je součástí značkování a stroj ho tam očekává“; ř. 152: „Práce na popiscích a kontextu je podmínkou strojového porozumění“.

**Problém a zdroj:** S6, ř. 176–186, stanovuje podmínky pro konkrétní rozšířená zobrazení v Google Obrázcích. Netvrdí, že neurčený „stroj“ čeká na značkování jako na podklad porozumění. Na ř. 207–208 navíc výslovně zahrnuje počítačové vidění. Alt text a kontext tedy nelze bez dokladu vyhlásit za nezbytnou podmínku jakéhokoli porozumění obrázku.

**Nové znění ř. 134:** „U podporovaných rozšířených výsledků v Google Obrázcích musí strukturovaná data splňovat podmínky daného typu, včetně požadovaného obrázku. Nejde o obecnou podmínku porozumění AI a zobrazení není zaručené.“

**Nové znění druhé věty ř. 152:** „Google podle své dokumentace používá k rozpoznání tématu obrázku alt text, obsah stránky a počítačové vidění; popisky a kontext proto dál udržujte užitečné a přesné.“

`zaznam-bloku.md:64–66` správně přiznává, že druhá věta je mimo úzké téma strukturovaných dat, ale její označení za drobnost neobstojí při kontrole věcné správnosti: „pomocný vstup“ se změnil na „nezbytnou podmínku“. Je to sousední faktická oprava, nikoli stylistická připomínka.

### 14. [BLOCKER] Z16: chybí doklad rozhraní, ale změněný text i další dodané články popisují dostupné reporty a jejich obrazovky

**Citace:** `zaznam-bloku.md:26`: vrstva Rozhraní je prázdná. Přesto přidaný řádek `clanky/caste-chyby-v-seo-2026-update.mdx:43` doporučuje dva konkrétní reporty jako první krok. Podmínka „pokud jsou pro váš web dostupné“ je užitečná, ale nepřidává chybějící doklad UI. Stejný problém je výslovný v ponechaných `clanky/seo-pro-ai.mdx:77–78` („report … ukáže…“) a `clanky/ai-obrazky-v-ai-prehledech.mdx:144` („ukazuje jen imprese“).

Zvlášť zřetelný je `clanky/lighthouse-ai-check.mdx:23, 44, 48, 50, 122, 126, 130`: „veřejné verze rozhraní“, pokyn „Zaškrtněte … Agentic Browsing“, „Po dokončení uvidíte…“ a konkrétní podoba výstupu. Ke změněné description z tohoto článku nelze z dodaných zdrojů ověřit ani samotný seznam těchto kontrol.

**Problém a zdroj:** Zadání tohoto kola výslovně označuje odvozování obrazovky z dokumentace za BLOCKER. S2 skutečně má oddíl o Search Console, ale to je dokumentace, nikoli přímá kontrola rozhraní. S8, ř. 35, rovněž přiznává chybějící UI. U Lighthouse není v balíčku ani příslušná primární dokumentace. Neříkám, že funkce neexistují; říkám, že doložená vrstva neodpovídá tvrzení.

**Konkrétní oprava bez nového ověření:** V novém FAQ `caste-chyby-v-seo-2026-update.mdx:43` nahradit pasáž od „Minimum je začít…“ větami: „Výchozí stav zjistěte ruční kontrolou odpovědí a jejich zdrojů. Dostupnost a obsah konkrétních reportů pro váš web jsme v rozhraní neověřili; nepovažujeme je proto zde za ověřený první krok.“

U ostatních citovaných míst odstranit konkrétní popisy obrazovek a nahradit je sdělením: „Dostupnost této funkce a podobu jejího výstupu jsme v rozhraní neověřili.“ Postup na ř. 122–130 článku o Lighthouse nelze zveřejnit jako ověřený návod pouze po této úpravě description; závislé instrukce je třeba do ověření stáhnout z publikované verze. Alternativou je doložit skutečnou kontrolu UI včetně verze a data; takový doklad v této složce není. To je samostatný blocker podkladů, nikoli požadavek na přepis celého bloku.

### 15. [WARNING] „Může pomoci strojům“ ve dvou článcích pořád přesahuje konkrétní doložené platformy

**Citace:** `clanky/strukturovana-data-pro-ai.mdx:46`: „Vyhledávačům i dalším systémům … můžou usnadnit rozpoznání faktů a typu obsahu“; ř. 135: „u AI systémů platí totéž … data … snižují důvěryhodnost obojího“. `clanky/strukturovana-data-kategorie-eshopu.mdx:110`, `Checklist.desc`: „Seznam produktů … může strojům usnadnit pochopení toho, co stránka vypisuje.“

**Problém:** První a třetí formulace jsou podmíněné, proto je nehodnotím stejně jako kategorické sliby výše. Pořád ale popisují účinek na neurčené systémy, nikoli pouze povahu formátu. U ItemList není v balíčku doklad konkrétního takového využití produktových kategorií. Ř. 135 zase předpokládá, že asistenti data čtou a porovnávají s textem.

**Zdroj:** S1 dokládá obecné použití Googlem, S7 omezené tvrzení Bingu. S8 nedává podklad k obecné vlastnosti všech AI asistentů.

**Nové znění:** Na ř. 46 ponechat definici a druhou větu změnit na „Google podle své dokumentace používá strukturovaná data k pochopení stránky; konkrétní využití jinými systémy je třeba doložit zvlášť.“ Na ř. 135: „Nesoulad porušuje pokyny Googlu; soulad s viditelným obsahem požaduje také Bing.“ Na ř. 110 článku o kategoriích: „ItemList zapisuje položky a jejich pořadí strojově čitelně. Z tohoto zápisu samotného nevyvozujeme lepší pochopení stránky AI ani karusel produktů v Googlu.“

### 16. [WARNING] Stav nenalezených dokladů není časově ani rozsahem dostatečně přesně označen

**Citace:** nový text `clanky/strukturovana-data-pro-ai.mdx:34`: „Z veřejných zdrojů to doložit nejde.“ `clanky/produktove-stranky-pro-ai.mdx:49`, `clanky/perplexity-seo.mdx:94` a `clanky/znacka-na-wikipedii-pro-ai.mdx:169`: „doložené nemáme“. `zaznam-bloku.md:28` zmiňuje mezi neověřitelnými i Gemini a současně přiznává, že rešerše 30. 11. nebyla opakována.

**Hodnocení:** Samotné „doložené nemáme“ obstojí jako popis vlastních podkladů a neříká, že je asistenti nečtou. Naproti tomu „z veřejných zdrojů to doložit nejde“ je univerzálnější závěr, než unese nenalezení zdroje při jedné rešerši. S8, ř. 33 a 54, jmenuje OpenAI, Perplexity a Anthropic; Gemini samostatně nedokládá. Pole `updated` není dokladem nového ověření všech platforem.

**Zdroj:** S8, ř. 33, 39 a 54; `zaznam-bloku.md:28`.

**Nové znění první věty FAQ na ř. 34:** „V dokumentaci OpenAI, Perplexity a Anthropicu jsme při rešerši 11. 10. 2026 doklad využití strukturovaných dat ze stránky nenašli; k 30. 11. jsme tuto rešerši neopakovali. Neznamená to, že tato data nepoužívají.“ Na ostatních místech lze kratší „doložené nemáme“ ponechat s odkazem na takto přesně vymezený stav podkladů. U Gemini napsat „V dodané rešerši není jeho využití samostatně ověřeno.“

### 17. [WARNING] Popis testu v produktovém článku odpovídá odkazovanému textu, ale jeho závěr se jinde mění v obecné vyloučení účinku

**Citace:** `clanky/produktove-stranky-pro-ai.mdx:51`: „přínos samotného přidání značkování neukázal“. To odpovídá `clanky/schema-markup-ai-citace-test.mdx:66, 84`: sledované období srpen 2025 až březen 2026, tři jmenované platformy a dodatečné přidání JSON-LD na existující stránky.

**Problém v návazném textu:** Nově změněná FAQ `clanky/schema-markup-ai-citace-test.mdx:27` končí „Páka na citace v AI to ale není.“ Ponechané ř. 23, 117 a 123 používají obecné závěry „ne důvod, proč ho AI cituje“, „žádný přínos“ a „ne příčina jejich citací“. Test s neprokázaným významným nárůstem nepokrývá všechny platformy, typy značkování, jazyky ani nákupní situace a není důkazem přesně nulového účinku. Původní studie není ve složce a článek na ni nemá přímý externí odkaz, takže její čísla zde nelze nezávisle potvrdit.

**Zdroj:** Interní soulad je doložen uvedenými řádky odkazovaného článku. S1–S8 nejsou primárním zdrojem tohoto experimentu. Z tvrzení o Bingu v S7 také nelze udělat důkaz, že značkování obecně „není pákou“ nikde.

**Konkrétní nové znění závěru FAQ a obdobných absolutních závěrů:** „Ve zde popsaném testu se po dodatečném přidání JSON-LD neprojevil významný nárůst citací na sledovaných platformách a ve sledovaném období. Z toho neplyne přesně nulový účinek ve všech situacích.“

**Doporučené zpřesnění produktového ř. 51:** „Výskyt značkování u citovaných stránek příčinu neprokazuje. V odkazovaném článku popisujeme test, který v daném období neukázal významný nárůst citací po dodatečném přidání JSON-LD; netestoval tím každou nákupní situaci ani všechny asistenty.“

Nepožaduji doplnit další číslo ani vymyslet odkaz na nedodanou studii. V rámci tohoto auditu je možné potvrdit pouze shodu obou interních textů. Zároveň zůstává nejasné, jak se 4 000 kontrolních stránek na ř. 21 a 59 vztahuje ke třem kontrolám ke každé z 1 885 stránek na ř. 66: mohlo jít o opakované použití kontrol, ale text to nevysvětluje. Bez primárního podkladu nejde rozpor prohlásit za prokázanou chybu ani číslo přepočítat a nahradit. Bezpečná náhrada do vyjasnění je „s kontrolní skupinou stránek s podobnou předchozí úrovní citací“.

### 18. [WARNING] U pravidel vrácení zboží zůstává nedoložená korelace a příliš široké tvrzení o dokumentaci OpenAI

**Citace:** nově upravený `clanky/produktove-stranky-pro-ai.mdx:182`: „v analýzách 2026 se objevuje častěji u citovaných nákupních stránek“; stejná teze na ř. 59, 81 a 164. Nová FAQ na ř. 24 ponechala „dokumentace OpenAI naopak vrácení jako signál výběru neuvádí (ověřeno 2. 9. 2026)“.

**Problém a zdroj:** V balíčku není uvedená analýza korelace `hasMerchantReturnPolicy` ani záznam rešerše nákupní dokumentace z 2. 9. S8 se týká nenalezení dokladu o schema.org/FAQPage, ne úplného výčtu signálů nákupních odpovědí. Korelace, preference značkování a samotné informace o vrácení jsou tři různé věci. S5, ř. 363–375, naopak konkrétně dokumentuje vlastnost u organizace a odkazuje i na použití u nabídek obchodníků. Tuto užší oporu lze využít hned.

**Nové znění ř. 182 a odpovídající části ř. 59/81/164:** „Google dokumentuje hasMerchantReturnPolicy pro pravidla vrácení organizace a odkazuje také na jeho použití u nabídek obchodníků. Uvádějte skutečné podmínky e-shopu; jeho samostatný přínos pro citace v ChatGPT zde doložený nemáme.“

**Náhrada věty o OpenAI na ř. 24 a 81:** „Dodanými podklady není doloženo, že doplnění tohoto pole samo zvýší šanci na výběr produktu v ChatGPT.“ Tím se neprohlašuje neexistence signálu. Konkrétní dohledatelný podklad pro zachovanou část o Googlu je již dodaný [návod Organization](https://developers.google.com/search/docs/appearance/structured-data/organization#hasMerchantReturnPolicy); k nedoložené korelaci nový zdroj nevymýšlím.

### 19. [WARNING] Brief postrádá vlastní tabulku podmínek a nesprávně zužuje obsah dokumentace obrázků

**Citace:** `zaznam-bloku.md:21–36` obsahuje Z16 a jednotné formulace, ale chybí samostatná tabulka podmínek pro tento blok. Tabulka v S8 na ř. 43–56 se vztahuje k dřívější opravě FAQ. `zaznam-bloku.md:25` navíc říká, že dokumentace Google Obrázků „strukturovaná data … zmiňuje jen u rozšířených výsledků a odznaku“.

**Problém a zdroj:** S6, ř. 129–149, má také oddíl o preferovaném obrázku: `primaryImageOfPage`, `image`/ImageObject a vazba na hlavní entitu. Tvrzení „jen“ proto neodpovídá dodanému textu. To nevyvrací správnost opravené FAQ o alt textu, ale zkresluje auditní oporu.

**Nové znění příslušné části Z16:** „Google u porozumění tématu obrázku uvádí alt text, obsah stránky a počítačové vidění; název souboru dává velmi slabé indicie. Strukturovaná data dokumentuje také pro některé rozšířené výsledky a pro určení preferovaného obrázku. V těchto pasážích nedokládá obecné zlepšení porozumění všech AI asistentů.“

**Konkrétní tabulka k doplnění do briefu:**

| Tvrzení | Podmínka a hranice |
|---|---|
| Google používá data k pochopení stránky | Obecné tvrzení úvodu S1; nelze ho automaticky převést na každý konkrétní typ, vlastnost a na AI asistenty mimo Google. |
| Data přispívají ke způsobilosti k rozšířeným výsledkům | Podporovaná funkce, její konkrétní požadavky a soulad s obsahem; ani splnění podmínek nezaručuje zobrazení. |
| Pro AI funkce nejsou potřeba zvláštní data | Tvrzení o generativních funkcích ve Vyhledávání Google; nevypovídá o nepoužívání dat ani o pravidlech ostatních asistentů. |
| Google lépe identifikuje autora | Kontext Article.author, správný typ a platné url nebo sameAs. Není to důkaz ověření identity ani efektu všech vlastností Person. |
| Data organizace mohou pomoci Googlu | Údaje o skutečné organizaci, vhodné umístění a vlastnosti podle dokumentace; bez záruky zobrazení. |
| Bing připouští jasnější ukotvení | Možnost, nikoli jistota; přesný soulad s viditelným obsahem; bez záruky viditelnosti a návštěvnosti z ukotvení. |
| O ostatních asistentech není doklad | Rozsah a datum konkrétní rešerše, nikoli důkaz nepoužívání. Gemini v dodané rešerši samostatně ověřen není. |

### 20. [WARNING] Oznámený termín odebrání podpory HowTo je v článku vydáván za ověřený den provedení

**Citace:** `clanky/strukturovana-data-pro-ai.mdx:28`: „do 30 dnů zmizel typ zobrazení, report i podpora v testu“; ř. 94 přidává „do 180 dnů v API“.

**Problém a zdroj:** S8, ř. 26 a 51, výslovně rozlišuje oznámení budoucího odebrání od potvrzení realizace. Dodané podklady potvrzují konec samotného zobrazování HowTo od 13. 9. 2023, nikoli skutečné dodržení každé následné lhůty podpory. Jde o ponechanou aktuálnostní a důkazní nepřesnost v přímo dotčeném tématu.

**Nové znění:** „Google v aktualizaci ze 14. 9. 2023 uvedl, že HowTo rozšířené výsledky od 13. 9. nezobrazuje; odebrání typu zobrazení, reportu a podpory v testu oznámil do 30 dnů a podpory v API do 180 dnů. Tím zde netvrdíme ověřené datum provedení všech těchto kroků.“

### 21. [WARNING] Cizí experiment je v rozcestníku nesprávně označen za vlastní testování

**Citace:** `clanky/strukturovana-data-pro-ai.mdx:154`: „co z vlastního testování vyšlo nám, shrnuje test vlivu strukturovaných dat na citace“ s odkazem na `schema-markup-ai-citace-test`.

**Problém a zdroj:** Odkazovaný článek na ř. 21, 31, 39 a 51 popisuje test Ahrefs, nikoli vlastní experiment provozovatele webu. Tato věta vytváří chybné zdání vlastní měřicí vrstvy Z16 a zesiluje doklad, o který se opravy opírají.

**Nové znění:** „Zahraniční test dodatečného přidání JSON-LD a jeho omezení rozebíráme v článku o vlivu strukturovaných dat na citace.“

### 22. [BLOCKER] Úplný výčet podmínek pro AI Google neodpovídá novějšímu dodanému průvodci

**Citace:** `clanky/aeo-geo-je-porad-seo.mdx:26`: „musí stránka splňovat tři technické podmínky“; ř. 75–79 a 170 opakují indexaci, způsobilost pro snippet a obecné technické požadavky. Jde o ponechaný výčet podmínek cizí platformy, nikoli o novou chybu způsobenou náhradou na ř. 157.

**Problém a zdroj:** S2, ř. 129–135, kromě těchto předpokladů výslovně uvádí i zahrnutí webu do generativních AI funkcí v Search Console. Starší S3, ř. 66–69, naopak říká, že další technické požadavky nejsou. Podklady tedy nelze vydávat za beze zbytku shodné. Pro audit k 30. 11. je třeba zohlednit dodaný průvodce s novějším datem aktualizace 10. 7. 2026 a přiznat rozdíl; nestačí převzít starší tříbodový výčet jako úplný. To nesouvisí s potřebou zvláštního značení: tvrzení, že zvláštní strukturovaná data nejsou povinná, je nadále správné.

**Konkrétní nové znění FAQ a odpovídajícího shrnutí:** „Podle dodaného průvodce Googlu aktualizovaného 10. 7. 2026 musí být stránka indexovaná, způsobilá pro zobrazení se snippetem a splňovat technické požadavky Vyhledávání. Průvodce navíc uvádí zahrnutí webu do generativních AI funkcí v Search Console. Ani splnění uvedených podmínek nezaručuje zobrazení. Starší stránka AI features and your website dodatečnou podmínku neuvádí; zde vycházíme z novějšího dodaného průvodce.“

Nejde o doklad konkrétního dostupného ovládacího prvku: podobu rozhraní ani postup jeho nastavení nelze bez UI vrstvy dopisovat. Toto znění přesně připisuje podmínku dokumentaci a nevymýšlí tlačítko ani stav konkrétního účtu. Současně nenavrhuji z neověřených podkladů nový seznam toho, co všechno spadá pod obecné technické požadavky; původní výčet mobilu a HTTPS na ř. 79 a vyloučení pomalého webu na ř. 88 dodané pasáže jako nezbytné podmínky nedokládají. Nahradit je lze větou: „Splnění technických předpokladů posuzujte podle konkrétních požadavků Googlu; z tohoto zdroje nevyvozujeme, že samotná pomalost na mobilu automaticky vylučuje web z AI Overviews.“

## Kontrola nových formulací napříč všemi 19 články

Počet níže je počet obsahových náhrad v diffu, bez `updated`. „Obstojí“ hodnotí opravovaný mechanismus a dodané doklady; neznamená kompletní certifikaci všech ostatních faktů článku.

| Článek v `clanky/` | Náhrad | Výsledek kontroly změn a úplnosti |
|---|---:|---|
| `aeo-geo-je-porad-seo.mdx` | 1 | Nový ř. 157 stojí na S1 a S2 a mluví o způsobilosti, nikoli garanci. Ponechaná tabulka na ř. 113 je blocker 7; úplnost podmínek řeší nález 22. |
| `ai-obrazky-v-ai-prehledech.mdx` | 1 | Nová FAQ na ř. 29 má oporu v S6. Název souboru má podle zdroje pouze velmi slabou váhu; věta neslibuje velikost efektu. Ponechané komponenty řeší nález 13. |
| `ai-seo-audit.mdx` | 3 | Nový název kroku a vymezení Googlu obstojí; Bing zachovává možnost a negarantuje viditelnost. Zůstává starý popis kroku a je třeba rozlišit validátory: nálezy 8 a 12. |
| `ai-seo-wordpress.mdx` | 2 | Odstranění slibu porozumění AI a výrok o nepovinných datech pro Google obstojí proti S2/S3. Nezměněná tvrzení uvnitř převzatého odstavce o podílu WordPressu, schopnostech pluginů a dalších technologiích nemají v tomto balíčku doklady; jejich správnost zde nepotvrzuji. |
| `caste-chyby-v-seo-2026-update.mdx` | 1 | Vypuštění chybějících strukturovaných dat jako důvodu nižší AI viditelnosti odstraňuje tuto konkrétní vadu. Změněná FAQ dál přebírá tvrzení o reportech bez UI: nález 14. |
| `e-e-a-t-pro-ai.mdx` | 1 | Nové omezení na Google je správné; přesnější kontext Article popisuje nález 6. Ve Stepper zůstala původní vada. |
| `jak-strukturovat-pillar-content.mdx` | 2 | Věta o samostatných odpovědích neslibuje četnější citace a obstojí. Novou větu o ztrátě výsledků je třeba podmínit podle nálezu 11. |
| `kategorie-texty-pro-ai.mdx` | 1 | Nový ř. 100 už popisuje formát, nikoli účinek. „Strojově čitelná mapa“ ve FAQ a komponentách sama o sobě zůstává popisem dat; nepovažuji ji bez dalšího za tvrzení, že asistenti data skutečně čtou. |
| `lighthouse-ai-check.mdx` | 1 | Description odstranila slib lepšího pochopení. Nedoložila ovšem existenci a podobu popisovaných kontrol; konkrétní UI tvrzení jsou nález 14. |
| `perplexity-seo.mdx` | 1 | Google je správně oddělen od Perplexity; bingová podmínka a stará věta za odstavcem nejsou dořešeny: nálezy 5 a 10. |
| `person-data-pro-autora.mdx` | 3 | Částečné omezení na Google odpovídá S4. Původní vada zůstává ve frontmatteru a komponentách a nově upravený odstavec ponechal účinek @id: nálezy 3 a 4. |
| `produktove-stranky-pro-ai.mdx` | 8 | Nové oddělení Googlu, formátu a nedoloženého čtení asistenty obstojí; zůstaly četné protichůdné pasáže. Nálezy 1, 2, 17 a 18. |
| `schema-markup-ai-citace-test.mdx` | 2 | Náhrady obecného „stroje“ Googlem mají oporu v S1. Nová FAQ současně zdědila příliš obecné vyloučení účinku na AI citace: nález 17. |
| `seo-nastroje-2026.mdx` | 1 | Nový ř. 127 používá správně Google, způsobilost a výslovně negarantuje výsledek. Kontext autora/organizace je v S4/S5; datum konce HowTo a FAQ podporuje S8. |
| `seo-pro-ai.mdx` | 2 | Nové omezení na Google i povinnost souladu podle Googlu a Bingu odpovídají S1/S3/S4/S5/S7. Nález 14 upozorňuje na oddělená ponechaná UI tvrzení. |
| `seo-pro-eshopy-ai-era-2026.mdx` | 2 | Odstranění účinku „strojové čitelnosti“ v krátké odpovědi a příslibu citace v úvodu obstojí v rozsahu této vady. „Pro Shopping a rozšířené výsledky“ není záruka výsledku. Konkrétní pravidla Product/Shopping nejsou mezi šesti hlavními dokumenty; nevyvozuji z nich nové požadavky. Validace FAQ potřebuje opravu podle nálezu 12. |
| `strukturovana-data-kategorie-eshopu.mdx` | 3 | Nové věty správně nevyvozují nárok na AI zobrazení. „Přínos Google nedokumentuje“ v řádku Vztah k AI čtu jen jako nedoložený zvláštní přínos pro AI, nikoli popření S1. V komponentě zůstal širší účinek na stroje: nález 15. |
| `strukturovana-data-pro-ai.mdx` | 4 | Googlem omezené náhrady stojí na S1, povinnost souladu na S3. FAQ a stáří rešerše vyžadují zpřesnění; další ponechaná tvrzení řeší nálezy 15, 16, 20 a 21. |
| `znacka-na-wikipedii-pro-ai.mdx` | 1 | Nový ř. 169 věcně odpovídá S5 a „doložené nemáme“ neprohlašuje nečtení. Doporučuji zachovat zdrojové „mohou pomoci“. Původní příslib se ale zachoval ve FAQ: nález 9. |

## Vědomě ponechané pasáže a nejasnosti

- **Definice formátu obstojí.** „Strojově čitelný popis“, JSON-LD, výčet vlastností nebo „mapa sortimentu“ samy netvrdí měřený účinek na citace. Automaticky je nepřeklasifikuji na závadu. Rozhodující je přidaný výrok o skutečném použití či účinku, jak ukazují nálezy výše.
- **Wikidata jsou jiný zdroj dat.** Důvod nezařadit samotnou definici Wikidat do tohoto bloku je správný. Z toho neplyne potvrzení všech okolních tvrzení o jejich účinku na AI ani čísel v článku o Wikipedii.
- **Přesná citace o dělení obsahu obstojí.** `clanky/aeo-geo-je-porad-seo.mdx:68` odpovídá S2, ř. 208–212. Je to popření zvláštní povinnosti, nikoli pozitivní slib účinku strukturovaných dat.
- **„Funkce Googlu versus strojová čitelnost“ obstojí jako název rozlišení.** Samotný nadpis v `strukturovana-data-kategorie-eshopu.mdx:139` nepotřebuje opravu. Nedoložený účinek ve Stepper/Checklist už je jiná věc; nelze ho obhájit tímto názvem sekce.
- **Obecná zmínka o vyhledávačích má omezenou oporu.** U `seo-pro-eshopy-ai-era-2026.mdx:91` lze obecné zdůvodnění opřít o Google a podmíněné pokyny Bingu. Nedokládá však, že všechny vyhledávače používají každou vyjmenovanou vlastnost Product shodně. Chcete-li tento výklad vyloučit, použijte: „Google podle své dokumentace používá strukturovaná data k pochopení stránky; konkrétní produktové funkce mají vlastní podmínky. Bing připouští podmíněný přínos pro ukotvení při souladu dat s viditelným obsahem.“
- **CTA o struktuře textu jsou odlišné téma.** Vyčlenění `kategorie-texty-pro-ai.mdx:169` do jiné fronty je z hlediska rozsahu tohoto bloku obhajitelné. Není to potvrzení jejich empirického účinku. Jde o strukturu obsahu, nikoli automaticky o schema.org. Další CTA a `seo-pro-seznam-cz` vyjmenované v záznamu bloku ve složce nejsou, takže jejich stav nelze ověřit. Vypuštěnou podmínku skutečného tvrzení nelze obecně omluvit jen zařazením „do příště“; případ obrázků řeší nález 13.
- **Důkazní mezery zůstávají pojmenované.** Nemám primární studii popsaného testu, související marketingové analýzy nákupních citací ani samostatné podklady k právnímu tvrzení o 14 dnech, číslům WordPressu, implementacím pluginů a produktovým feedům. Neoznačuji je tím za nepravdivé a nedoplňuji odhadnuté údaje. Z tohoto běhu jim nelze vydat potvrzení správnosti. Historická data ověření v článcích nejsou automaticky chybná jen proto, že je `updated` 30. 11.; nedokládají ale novou kontrolu všech tvrzení.
- **Kanonické soubory produktových stránek chybí.** `src/content/pages/{pack,audit,navod-zdarma}.ts` nejsou součástí složky. Není tedy možné nezávisle zkontrolovat kanonický název a cenu produktu. Články používají konzistentní názvy a ceny a v tomto kole není důvod tvrdit, že produkt neexistuje.

## Co je v pořádku

Formulace „Google je podle své dokumentace používá k pochopení obsahu stránky“ má v dodaném úvodu ke strukturovaným datům přímou oporu. Správné je i oddělení této obecné funkce od doporučení kvůli způsobilosti k rozšířeným výsledkům a od nepovinnosti zvláštního značení pro AI Googlu. Bing je nově konečně zahrnut; slovesa „mohou“ a upozornění na chybějící záruku odpovídají jeho pokynům. Upravená FAQ o obrázcích správně přešla od strukturovaných dat k doloženým vstupům Googlu. Nová věta o testu v produktovém článku obsahově odpovídá odkazovanému internímu textu, pokud se její závěr omezí na popsaný test. „Doložené nemáme“ je přijatelné přiznání meze důkazů; nesmí ho přehlušit ponechané sliby v jiných částech článku.
