# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit k 30. 11. 2026, kolo 2: jazyk, návaznost, struktura, SEO, CTA a vypořádání prvního kola. Výsledek: **3 nálezy [BLOCKER], 7 nálezů [WARNING] a 1 [TIP]**. Většina oprav původního tvrzení o porozumění AI je dotažená. Zůstává však zobecnění výsledku testu označené za opravené; u nově doplněného Bingu chybí podmínka a nová věta o rozšířených výsledcích znovu vynechává omezení řešené v prvním kole.

Prošel jsem všech 19 oddílů `zmeny.diff`: 113 přidaných řádků, z toho 11 změn `updated` a 102 ostatních řádků. Přidané řádky přesně odpovídají souborům v `clanky/`. Změněné věty jsem četl v kontextu; při kontrole vypořádání jsem hledal související formulace i ve frontmatteru, FAQ, tabulkách a vlastnostech komponent. Nezměněná místa níže uvádím pouze jako zbytky vypořádávaného nálezu nebo přímý rozpor s novou větou.

Fakta znovu nerešeršuji. Věcné výhrady níže vycházejí z konkrétních nálezů prvního kola a z tabulky podmínek v `zaznam-bloku.md`. Web jsem nevyhledával, články ani podklady neupravoval a nic nikam neodesílal. Jazyk jsem posoudil podle dodaného `JAZYK_SLOVNIK.md`, verze 75. Původní mechanický checker není v balíčku ani v adresáři skriptů dostupného jazykového skillu; neprohlašuji proto opakované spuštění jeho kontroly s výsledkem 0. Délky a shodu diffu se soubory jsem ověřil místním skriptem bez zápisu do podkladů.

Čísla řádků odkazují na současné soubory v `clanky/`. Náhrady jsou návrhy, nikoli provedené změny. U počtu slov počítám položky oddělené bílými znaky obsahující písmeno nebo číslici; samostatnou pomlčku nepočítám.

## Nálezy

### 1. [BLOCKER] Zobecnění výsledku testu zůstalo ve FAQ, přestože je nález 17 označený za zapracovaný

**Citace:** `clanky/schema-markup-ai-citace-test.mdx:25`: „hlavní zjištění zní, že schema nemá významný přínos“ a „Berte to jako „žádný přínos pro citace““. Související závěrečné doporučení na ř. 128: „efekt nečekejte; test ho nenašel“.

**Problém:** `zaznam-bloku.md:127` označuje opravu absolutního závěru z testu za zapracovanou. FAQ na ř. 27 a komponenta na ř. 117 již závěr omezují na test; jiná FAQ však stále převádí neprokázaný významný nárůst na obecný „žádný přínos“. Jde o zbytek nálezu 17 z prvního kola, nikoli nové ověřování studie. Výjimka pro nevyjasněný počet kontrolních stránek se tohoto závěru netýká.

**Přesná náhrada celé odpovědi na ř. 25 (45 slov):**

> Pokles citací o −4,6 % u Google AI Overviews v popsaném testu Ahrefs není důkazem, že strukturovaná data citacím obecně škodí. Ve sledovaném období se po dodatečném přidání JSON-LD neprojevil významný nárůst citací na sledovaných platformách. Z výsledku nelze vyvodit přesně nulový účinek ve všech situacích.

**Přesná náhrada odrážky na ř. 128:**

> - **Přidáváte strukturovaná data jen v naději na víc AI citací** — na růst citací nespoléhejte: v popsaném testu se významný nárůst neprojevil. Výsledek nepokrývá všechny situace.

### 2. [BLOCKER] Nová buňka o Bingu nepřevzala podmínky z prvního kola

**Citace:** `clanky/aeo-geo-je-porad-seo.mdx:113`, `CompareTable.right`: „Bing připouští, že mohou podpořit jasnější ukotvení odpovědí; jak je používají ChatGPT nebo Perplexity, doložené nemáme“.

**Problém:** Nově doplněné tvrzení neuvádí přesný soulad s viditelným obsahem ani omezení záruky viditelnosti a návštěvnosti. Podmínku souladu neobsahuje ani jiná pasáž tohoto článku. Levá buňka mluví o nezaručeném zobrazení v Googlu; podmínky Bingu tím nahrazené nejsou. První kolo je výslovně požadovalo v nálezu 10 a záznam je nyní obsahuje v jednotné formulaci i tabulce podmínek. Oprava původní buňky podle bodu 7 je tedy doplněná neúplným tvrzením.

**Přesné nové znění hodnoty `right`:**

> Bing uvádí, že strukturovaná data mohou podpořit jasnější ukotvení odpovědí ve zdrojích. Musí přesně odpovídat viditelnému obsahu; viditelnost ani návštěvnost z tohoto použití nezaručují. Jak je používají ChatGPT nebo Perplexity, doložené nemáme.

Opravený `perplexity-seo.mdx:94` již všechny tyto podmínky obsahuje; tam nález neopakuji.

### 3. [BLOCKER] Produktový článek nově zobecňuje ztrátu způsobilosti k rozšířeným výsledkům

**Citace:** `clanky/produktove-stranky-pro-ai.mdx:117`: „Bez strukturovaných dat přicházíte o způsobilost k rozšířeným výsledkům Googlu… Je to nejzákladnější a nejčastější chyba.“

**Problém:** Původní tvrzení o horším čtení AI je odstraněné, ale náhrada znovu vypouští omezení řešené v nálezu 11 prvního kola: záleží na konkrétní podporované funkci a na tom, zda značkování vyžaduje. Záznam tuto podmínku výslovně stanoví; `jak-strukturovat-pillar-content.mdx:266` ji už správně uvádí. Bezpodmínečná nová věta v produktovém článku ji nepřenáší. Závěrečný superlativ navíc zbytečně zesiluje výtku, jejíž rozsah předchozí věta nevymezila.

**Přesná náhrada celého textu uvnitř `Mistake` na ř. 117:**

> Google podle své dokumentace používá strukturovaná data k pochopení obsahu stránky. U rozšířených výsledků, které značkování vyžadují, potřebujete podporovaný typ a splnění konkrétních podmínek; ani pak Google zobrazení nezaručuje. Že by chybění těchto dat samo snižovalo výskyt produktu v AI nákupních odpovědích, doložené nemáme.

### 4. [WARNING] Změněná krátká odpověď pro e-shopy přesahuje limit a nezačíná definicí

**Citace:** `clanky/seo-pro-eshopy-ai-era-2026.mdx:5`, `answer`: „SEO pro e‑shop v AI éře už není jen o pozicích v Googlu. Hlavní akční oblasti… krátký introduction…“

**Problém:** Změněné pole má **78 slov**, místo požadovaných 40–60. Začíná negací a pokračuje seznamem i rozpočtem, takže netvoří stručnou definici. Původní první kolo tyto strukturální požadavky neposuzovalo. Nenavrhuji opravovat ostatní nedotčené části článku; zkrácení se týká právě změněného `answer`.

**Přesné nové znění `answer` (55 slov):**

> SEO pro e-shop v AI éře je úprava webu pro klasické vyhledávání i prostředí s AI. Zahrnuje produktová data, přehledný obsah kategorií, odpovědi na otázky zákazníků a důvěryhodné informace o firmě. Strukturovaná data řešte kvůli podporovaným funkcím Googlu a podle jejich podmínek; sama nezaručují zobrazení ani AI citaci. Priority volte podle sortimentu a velikosti katalogu.

### 5. [WARNING] Změněná FAQ odpověď má téměř dvojnásobek povolené délky

**Citace:** `clanky/caste-chyby-v-seo-2026-update.mdx:43`: „Měřit jen pozice klíčových slov v Googlu… Citation tracking přes Otterly nebo Marketing Miner dává smysl až jako nadstavba.“

**Problém:** Odpověď má **113 slov**, přestože zadání požaduje u změněných FAQ nejvýše 60 a `zaznam-bloku.md:146` tvrdí, že tento limit všechny změněné FAQ splňují. Vynechání strukturovaných dat je věcně zapracované; nesoulad je v délce nového výsledného pole. Výhradu k dokladům rozhraní zde neobnovuji, viz vypořádání bodu 14 níže.

**Přesná náhrada celé odpovědi (57 slov):**

> Častou chybou při měření viditelnosti v AI je sledovat jen pozice klíčových slov v Googlu. Značka se může objevovat také v odpovědích ChatGPT, Perplexity, Gemini nebo Copilotu. Sledujte zmínky a citace samostatně. Pokud jsou pro váš web dostupné, využijte i report Přehled výkonu v generativní AI v Google Search Console a AI Performance v Bing Webmaster Tools.

Tím zůstává zachovaná výslovná podmínka dostupnosti reportů pro konkrétní web.

### 6. [WARNING] Některé změněné FAQ potřebují otázku nebo okolní text k určení předmětu

**Citace a problém:**

- `clanky/schema-markup-ai-citace-test.mdx:23`: „Protože je to korelace, ne příčina… test nepotvrdil.“ Bez otázky není pojmenované, jaká pozorovaná souvislost se vysvětluje, a test není identifikovaný.
- `clanky/schema-markup-ai-citace-test.mdx:27`: „Ano, jen z jiného důvodu… v popsaném testu…“ Vlastní téma sice následně pojmenuje, ale výsledek přisuzuje neurčenému testu. Samostatná odpověď má uvést, čí test míní.
- `clanky/person-data-pro-autora.mdx:31`: „Ano. Do sameAs přidejte… Princip je stejný jako jinde…“ Po oddělení od otázky zmizí, že se odpověď vztahuje k českým autorům.
- `clanky/znacka-na-wikipedii-pro-ai.mdx:26`: „Článek na Wikipedii nejspíš nebude.“ Po oddělení od otázky chybí podmínka nedostatečného nezávislého mediálního pokrytí. Odpověď pak může vyznít jako obecný soud o jakékoli značce.

Nejde o zákaz začínat FAQ slovem „ano“ či „ne“. Problémem je nevyjádřený předmět nebo podmínka. Následující náhrady zachovávají rozdíl mezi nenalezeným dokladem a prokázaným nepoužíváním dat.

**Přesná náhrada `schema-markup-ai-citace-test.mdx:23` (43 slov):**

> Častější výskyt strukturovaných dat u citovaných stránek sám neprokazuje, že tato data citace způsobují. Dobře udržované weby mohou zároveň používat strukturovaná data a získávat citace. V popsaném testu Ahrefs se po dodatečném přidání JSON-LD významný nárůst citací neprojevil; výsledek ale nepokrývá všechny situace.

**Přesná náhrada `schema-markup-ai-citace-test.mdx:27` (47 slov):**

> Strukturovaná data mají doložený účel: Google je podle dokumentace používá k pochopení obsahu stránky. U podporovaných funkcí mohou přispět ke způsobilosti k rozšířeným výsledkům, pokud splní jejich požadavky; zobrazení nezaručují. V testu Ahrefs se po dodatečném přidání JSON-LD významný nárůst AI citací neprojevil. Test nepokrývá všechny situace.

**Přesná náhrada `person-data-pro-autora.mdx:31` (53 slov):**

> Pro české autory platí stejné doporučení Googlu: v datech článku uvést u autora typ a platné url nebo sameAs. Do sameAs patří skutečné veřejné profily autora, například LinkedIn či existující položka na Wikidatech. Autorský profil pište česky a jméno uvádějte konzistentně napříč webem i profily. Účinek těchto dat na AI asistenty doložený nemáme.

**Přesná náhrada `znacka-na-wikipedii-pro-ai.mdx:26` (53 slov):**

> Značka bez dostatečného nezávislého mediálního pokrytí na Wikipedii nejspíš neuspěje. Může rozvíjet nezávislé mediální pokrytí, případně položku ve Wikidatech nebo přítomnost na Redditu, LinkedInu a YouTube. Data Organization na vlastním webu mohou podle dokumentace Googlu pomoci pochopit administrativní údaje firmy a odlišit ji ve výsledcích vyhledávání; vyšší četnost citací AI tím doloženou nemáme.

### 7. [WARNING] Po vyjmutí strukturovaných dat z pilířů Perplexity zůstal nadpis o čtyřech pilířích

**Citace:** `clanky/perplexity-seo.mdx:42`: „Perplexity SEO: čtyři pilíře a praktická taktika navíc“. Nový ř. 44 naproti tomu jmenuje obsah, aktuálnost a zmínky a výslovně říká, že přínos strukturovaných dat pro citace doložený není. Ř. 92 dál uvádí „Krok 3: Nasaďte strukturovaná data“.

**Problém:** Samotný nadpis není změněným řádkem diffu, ale nový úvod změnil význam jeho výčtu. Při skenování zůstává strukturovaným datům role jednoho ze čtyř pilířů citací, kterou oprava v souvislém textu právě odstranila. Jde o návaznost nálezu 5 prvního kola, nikoli o hodnocení libovolného starého H2.

**Přesná náhrada H2 na ř. 42:**

```mdx
## <span class="hl">Perplexity SEO</span> — <strong>obsah, aktuálnost a shoda zdrojů</strong>
```

**Přesná náhrada H2 na ř. 92, aby samostatně vysvětloval účel třetího kroku:**

```mdx
## Krok 3: <span class="hl">Strukturovaná data</span> — <strong>součást běžného SEO</strong>
```

Oba navržené nadpisy zachovávají požadované prvky `<span class="hl">` a `<strong>`.

### 8. [WARNING] Nová věta připouští url místo sameAs, ale seznam chyb dál zakazuje chybějící sameAs

**Citace:** `clanky/person-data-pro-autora.mdx:150`: „Chybějící sameAs samo chybou není, pokud autora identifikuje url.“ Nezměněný seznam `<Dont>` na ř. 175 naproti tomu uvádí: „Nechávat Person data bez sameAs.“

**Problém:** Čtenář dostává dva protichůdné praktické pokyny. Samotná oprava mechanismu odlišení autora z bodů 3 a 4 prvního kola je provedená; její návaznost na seznam však dokončená není. Nevznáším znovu odstraněné tvrzení o AI, nýbrž konkrétní rozpor nové věty s pokynem téhož článku.

**Přesná náhrada odrážky na ř. 175:**

> - Vynechat u autora článku současně url i sameAs.

Tím zůstane zachovaná možnost použít kteroukoli z obou identifikujících vlastností; doporučení uvést typ už obsahují okolní opravené pasáže.

### 9. [WARNING] Dvě nové věty mají nepřirozený slovosled; třetí spojuje dva různé podměty

**Citace:** `clanky/seo-nastroje-2026.mdx:127`: „Strukturovaná data Google podle své dokumentace používá…“; `clanky/seo-pro-ai.mdx:100`: „Strukturovaná data (jedna z technik GEO) Google podle své dokumentace používá…“; `clanky/e-e-a-t-pro-ai.mdx:136`: „U autora článku Google doporučuje typ a url nebo sameAs a data Organization mu podle dokumentace mohou pomoci… — důvěru ale nevytvoří, pokud za nimi nic není.“

**Problém:** V prvních dvou větách se čtenář k jednajícímu Googlu dostane až za předmět; druhá věta navíc vkládá závorku mezi předmět a podmět. Třetí věta řadí doporučení autora a možný účinek dat organizace za sebe spojkou „a“ a teprve poté neurčitě vrací řeč k důvěře. To je konkrétní syntaktická vada nových vět, ne zákaz odborných slov.

**Přesná náhrada první věty `seo-nastroje-2026.mdx:127`; zbytek odstavce ponechat:**

> Google podle své dokumentace používá strukturovaná data k pochopení obsahu stránky, autora a organizace a doporučuje je kvůli způsobilosti k rozšířeným výsledkům.

**Přesná náhrada celého odstavce `seo-pro-ai.mdx:100`:**

> Google podle své dokumentace používá strukturovaná data k pochopení obsahu stránky, autora a organizace; pro funkce s AI žádná zvláštní data nepožaduje. Strukturovaná data jsou také jednou z technik [GEO](/geo/). Prakticky:

**Přesná náhrada textu `e-e-a-t-pro-ai.mdx:136`:**

> U autora článku Google doporučuje uvést typ a platné url nebo sameAs. Data Organization mu podle dokumentace mohou pomoci pochopit administrativní údaje firmy. Samotný zápis dat důvěru nevytvoří, pokud neodpovídá skutečnému obsahu webu.

Možnost u Organization zůstává možností a u autora se zachovává kontext článku i alternativa url/sameAs.

### 10. [WARNING] V novém odstavci o prokliku zůstal nedokončený dovětek a odkaz na neuvedená čísla

**Citace:** `clanky/produktove-stranky-pro-ai.mdx:153`: „mohou podle dostupných analýz zvýšit míru prokliku… — hvězdičky, cena a dostupnost přímo ve výsledku (uváděná čísla se liší podle studie a pozice…)“.

**Problém:** Za pomlčkou stojí jen výčet bez vysvětlené vazby k první větě. Závorka mluví o „uváděných číslech“, ale upravený odstavec žádné číslo ani konkrétní studii neuvádí. Nežádám nové statistiky nebo další rešerši; stačí odstranit prázdný odkaz a pojmenovat doložený účel, který už blok používá.

**Přesná náhrada celého odstavce na ř. 153:**

> U podporovaných funkcí Googlu mohou správně vyplněná strukturovaná data přispět ke způsobilosti k rozšířeným výsledkům, například se zobrazením ceny, dostupnosti nebo hodnocení. Musí splnit požadavky dané funkce a odpovídat viditelnému obsahu; ani pak Google zobrazení nezaručuje. Vyšší šanci na citaci v AI nákupních odpovědích samotným přidáním těchto dat doloženou nemáme.

### 11. [TIP] Poslední řádek přestavěné produktové tabulky už neodpovídá významu sloupců

**Citace:** `clanky/produktove-stranky-pro-ai.mdx:156` a ř. 158 mají hlavičky „Co má být ve viditelném obsahu“ a „Jak údaje strojově zapsat“. Na ř. 165 však řádek „Vztah k citacím v AI“ obsahuje „Dostupné údaje výběr do odpovědi samy nezaručují“ a „Nárůst citací samotným přidáním dat doložený nemáme“.

**Problém:** První čtyři řádky správně párují viditelný údaj a jeho zápis. Poslední řádek už není ani údaj k zobrazení, ani způsob zápisu. Obsahově potřebné upozornění se lépe čte samostatně.

**Přesná úprava:** Vyjmout pouze objekt řádku „Vztah k citacím v AI“ na ř. 165 z `rows` a za uzavření tabulky na ř. 167 vložit tento odstavec:

> Viditelné údaje samy nezaručují výběr produktu do AI odpovědi. Nárůst citací samotným přidáním strukturovaných dat doložený nemáme.

## Co kontrolou prošlo

- **Formát nadpisů:** Obě skutečně změněné H2 (`ai-seo-audit.mdx:85`, `produktove-stranky-pro-ai.mdx:47`) obsahují požadované `<span class="hl">` i `<strong>`. Změněná H3 `produktove-stranky-pro-ai.mdx:68` je prostý text. Ostatní staré nadpisy nehodnotím plošně.
- **Krátké odpovědi:** Čtyři z pěti změněných `answer` se vejdou do 40–60 slov a začínají definicí. Výjimku uvádí nález 4.
- **FAQ:** Z 16 změněných odpovědí má 15 nejvýše 60 slov. Výjimku uvádí nález 5; samostatný smysl je jiná kontrola a řeší jej nález 6. Žádná navržená náhrada FAQ limit nepřekračuje.
- **Metadata:** Obě změněné `description` splňují 70–160 znaků: `lighthouse-ai-check.mdx:3` má 124 znaků, `person-data-pro-autora.mdx:3` má 151 znaků. `seoTitle`, `title` ani slugy se v bloku nemění; délku nedotčených titulů znovu nehodnotím.
- **Jazyk a typografie:** V nově doplněných větách jsem nenašel chybný pád po náhradě ani nově rozbitou českou uvozovku. Uvozovky vymezující YAML/JSX hodnoty jsou syntaxe, nikoli chyba české sazby. Výrazy povolené slovníkem a citované názvy nejsou samostatné nálezy; název tématu v článku `schema-markup-ai-citace-test` má výslovnou slovníkovou výjimku.
- **Opakování výhrady k dokladům:** Opakované „doložené nemáme“ v `answer`, FAQ a těle samo o sobě nehlásím: každý z těchto útvarů má být čitelný samostatně. Neměnil bych formulaci jen kvůli střídání synonym.
- **Interní odkazy a CTA:** Změny zachovávají relevantní odkazy na návody, pilíř a článek o testu. Žádná změněná pasáž nezavádí generické CTA nebo nový prodejní slib; koncová CTA zůstávají mimo diff a směřují na konkrétní produkty. Dodané texty používají Pack za 1 490 Kč a Audit AI viditelnosti za 3 600 Kč. Shodu s kanonickými produktovými moduly nelze z tohoto balíčku znovu ověřit, protože je neobsahuje.
- **Datum:** Všech 19 výsledných článků má `updated: "2026-11-30"`. Jen 11 změn data v diffu je v pořádku; ostatní články stejné datum již měly.

## Stav vypořádání kola 1

Čísla v této tabulce označují nálezy v `audit1-vysledek.md`, nikoli číslování tohoto auditu. „Zapracováno“ znamená kontrolu opravy v dodaném textu a souvisejících výskytů, nikoli opětovné ověření externí dokumentace.

| Bod kola 1 | Stav a výsledek kontroly |
|---|---|
| 1 — produktové stránky, příčinná tvrzení | **Částečně.** Původní příčinné věty ve FAQ, úvodu, shrnutí a komponentách jsou odstraněné. Nová náhrada na ř. 117 potřebuje podmínky rozšířených výsledků, viz zdejší nález 3. |
| 2 — produktové komponenty a preference ChatGPT | **Zapracováno.** Preference, pořadí významnosti polí pro AI a srovnání „AI hádá / AI přesně čte“ jsou odstraněné; tabulka nyní rozlišuje obsah a zápis. Její poslední řádek má pouze strukturální připomínku v nálezu 11. |
| 3 — Person, answer a FAQ | **Zapracováno věcně.** Připsání účinku AI a záruka propojení přes @id jsou odstraněné. Samostatnost české FAQ řeší nález 6. |
| 4 — Person, komponenty a závěr | **Zapracováno věcně.** Tabulka, postup, chyby a shrnutí rozlišují doporučení Googlu a konzistenci zápisu. Návaznost alternativy url/sameAs na seznam zákazů je nedotažená, viz nález 8. |
| 5 — Perplexity, porozumění strojů a pilíře | **Zapracováno v uvedených větách.** Opravené jsou answer, FAQ, úvod i validace; odstraněnou roli čtvrtého pilíře je ještě nutné promítnout do nadpisů, viz nález 7. |
| 6 — E-E-A-T, ověření identity | **Zapracováno.** Stepper už netvrdí ověřování identity napříč weby a Organization zůstává podmíněnou možností. Syntaxi druhé změněné pasáže řeší nález 9. |
| 7 — srovnávací tabulka Google / ostatní | **Částečně.** Původní nepodložené fungování pro AI a preference zmizely, ale nově doplněné tvrzení o Bingu nemá podmínky, viz nález 2. |
| 8 — audit jako porozumění strojů | **Zapracováno.** Výčet na ř. 44 i upravená třetí vrstva popisují platnost a soulad dat, nikoli validaci jako ověření porozumění AI. |
| 9 — Wikipedia, FAQ a účinek dat | **Zapracováno věcně.** Účinek je omezen na možnou pomoc Googlu, nikoli vyšší četnost AI citací. Chybějící podmínku v samostatně čtené FAQ řeší nález 6. |
| 10 — Bing v článku o Perplexity a jednotná formulace | **Zapracováno.** Na ř. 94 i v záznamu je přesný soulad s viditelným obsahem a omezení záruk. Stejná podmínka ale chybí v novém výskytu podle bodu 7, viz nález 2. |
| 11 — způsobilost versus rozšířený výsledek | **Zapracováno v pilířovém článku.** Ř. 266 uvádí podporovaný typ, požadavky a nezaručené zobrazení. Obdobné omezení je nutné zachovat i v nové produktové větě, viz nález 3. |
| 12 — validace a podporované typy | **Zapracováno.** Oba pokyny rozlišují validátor Schema.org a podporované funkce Googlu; FAQPage už neposílají ověřovat jako podporovaný rozšířený výsledek. |
| 13 — obrázky, očekávání stroje a nutná podmínka | **Zapracováno.** Komponenta odkazuje na podmínky konkrétního typu a věta o rozpoznání tématu jmenuje Google, alt text, obsah stránky a počítačové vidění. |
| 14 — doklad rozhraní | **Odložení přijímám pro tento blok:** širší kontrola obrazovek je jiné téma; konkrétní FAQ s podmínkou dostupnosti reporty doporučuje a nepopisuje ověřený průchod rozhraním. Neznamená to potvrzení správnosti ostatních odložených návodů. |
| 15 — možnost pomoci neurčeným strojům | **Zapracováno.** Hub omezuje účinek na Google a jiné systémy žádá doložit zvlášť; ItemList je popis zápisu, nikoli příslib porozumění AI. Soulad výslovně požaduje i Bing. |
| 16 — stáří a rozsah rešerše | **Zapracováno.** Změněná FAQ hubu uvádí tři poskytovatele, datum 11. 10. 2026 a rozlišuje nenalezení dokladu od nepoužívání dat. Záznam přiznává neopakovanou rešerši a samostatně neověřený Gemini. |
| 17 — zobecnění testu | **Nedotaženo; BLOCKER.** Opravené FAQ a komponenta neodstranily obecný „žádný přínos“ v jiné FAQ, viz nález 1. Odložení vyjasnění počtu kontrol přijímám: bez primární studie nelze rozhodnout a tento blok nemá čísla odhadovat. |
| 18 — pravidla vrácení a OpenAI | **Korelace zapracovaná:** tvrzení o častějším výskytu u citovaných stránek odstraněno ze všech čtyř jmenovaných míst. Ponechání datované věty o OpenAI přijímám pro rozsah tohoto kola, protože záznam uvádí konkrétní starší refresh jako oporu; jeho obsah v balíčku není a nezávisle ho nepotvrzuji. |
| 19 — tabulka podmínek a dokumentace obrázků | **Zapracováno.** Tabulka je doplněná; Z16 už neomezuje strukturovaná data jen na rozšířené výsledky a zmiňuje i preferovaný obrázek. |
| 20 — ohlášené lhůty HowTo | **Odložení přijímám:** jde o jinou, výslovně zapsanou vadu nedotčených pasáží, nikoli o tvrzení opravované tímto blokem. |
| 21 — cizí test označený jako vlastní | **Zapracováno.** Hub na ř. 154 nyní mluví o zahraničním testu a vlastním rozboru, nikoli vlastním experimentu. |
| 22 — podmínky AI funkcí Googlu | **Odložení přijímám:** úplnost podmínek vstupu do AI funkcí je samostatná vada označená do fronty, nikoli schválená oprava v tomto bloku. Její věcnou správnost tím nepotvrzuji. |

## Nejasnosti a omezení

- Balíček neobsahuje původní externí zdroje, primární studii, starší refresh nákupní dokumentace ani kanonické produktové moduly. U bodu 18 lze doložit pouze existenci uvedeného důvodu ponechání věty, nikoli obsah odkazovaného refreshe. Žádný chybějící zdroj ani statistiku jsem nedoplňoval odhadem.
- U kontrolní skupiny studie zůstává záznamem přiznaná nejasnost 4 000 stránek versus tři kontroly ke každé z 1 885 stránek. Důvod odložení přijímám; sám počet nepřepočítávám ani neoznačuji za prokázanou chybu.
- Dodaný stav nestačí k zopakování původních kontrol `jazyk-check.py` a `kontrola-komponent.py` ani buildu webu. Formát změněných nadpisů, textové hodnoty a délky jsem ověřil samostatně; výsledek není potvrzením překladu celého projektu.
- V rámci tohoto bloku zbývá dokončit nález 17 prvního kola, doplnit podmínky do nového výskytu Bingu a do produktové věty a vyřešit zde uvedené jazykové a strukturální připomínky. Výslovně odložené body 14, 20, 22 a část bodu 17 znovu nevydávám za nové vady bloku.
