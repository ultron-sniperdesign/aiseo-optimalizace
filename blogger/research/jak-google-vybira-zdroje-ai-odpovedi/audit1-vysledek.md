# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit věcné správnosti a aktuálnosti k **30. 11. 2026**, kolo 1 ze dvou. Posouzeny jsou `clanek.mdx`, `research.md` a dodané primární podklady v `zdroje/`; web nebyl otevřen. Článek ani podklady nebyly změněny. Ostatní osy se nehodnotí; CTA bylo porovnáno s produktem pouze kvůli možnému blockeru.

**Výsledek: 7 nálezů [BLOCKER] a 1 [WARNING].** Základní shrnutí dokumentace je převážně přesné. Publikaci brání zejména tvrzení o neověřeném rozhraní a vynechané podmínky v samostatných odpovědích nebo praktických doporučeních. Blocker zde neznamená, že byl prokázán opak tvrzení: u rozhraní jde o nedostatečný druh dokladu podle pravidel tohoto kola.

## Nálezy

### 1. [BLOCKER] Popis skutečného vzhledu odkazů má pouze doklad z dokumentace

**Místo a citace:** `clanek.mdx:67`: „Odkazy se ukazují jako ikony přímo v textu, seskupené karty zdrojů nebo rozbalovací karusel s názvem webu, ikonou a titulkem článku.“

**Vada:** Věta tvrdí, co uživatel uvidí ve výsledcích. `research.md:12` přitom výslovně uvádí, že výsledky Vyhledávání ani Search Console nebyly ověřeny. Hlavní zdroj popisuje zamýšlené varianty zobrazení, ale podle pravidel tohoto kola dokumentace nenahrazuje ověření UI. Není doloženo ani to, které varianty jsou dostupné českému čtenáři k datu článku. Netvrdím, že uvedené varianty neexistují.

**Zdroj:** `zdroje/google-attribution-factuality.txt:367–372`, [Attribution and factuality in Search generative AI features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality); hranice dokladu `research.md:11–12`.

**Konkrétní nové znění celého popisu kroku 4:**

> Při výběru podpůrných odkazů a způsobu jejich zobrazení systémy podle dokumentace vyvažují relevanci a kvalitu z řazení Vyhledávání, přehledné rozvržení na počítači i mobilu a různorodost užitečných zdrojů. Aktuální podobu odkazů v českých výsledcích jsme neověřili.

Při prázdném řádku UI vypustit výčet konkrétních prvků rozhraní. Algoritmický popis vyvažovaných signálů lze ponechat.

**Související výskyt:** `clanek.mdx:111`: „Jak přepínač funguje…“ také předpokládá konkrétní typ prvku UI. Nové znění začátku věty: „Jak toto ovládání funguje a kdy může dávat smysl web vyloučit, rozebírá článek…“ Nápověda dokládá možnosti nastavení, nikoli zde nezávisle ověřený přepínač.

### 2. [BLOCKER] Návod opakovaně slibuje konkrétní umístění zpětné vazby v neověřeném rozhraní

**Místa a citace:**

- `clanek.mdx:29`: „odkazem pro zpětnou vazbu přímo pod odpovědí ve výsledcích vyhledávání“;
- `clanek.mdx:31`: „přes zpětnou vazbu pod ní“;
- `clanek.mdx:92`: „hodnocení palcem a nahlášení nepřesnosti“;
- `clanek.mdx:119`: „zpětná vazba odkazem přímo pod odpovědí AI ve výsledcích“;
- `clanek.mdx:150`: „Nejdřív zpětná vazba pod odpovědí a oprava stránky.“;
- `clanek.mdx:167`: „zpětná vazba pod odpovědí“.

**Vada:** Primární zdroj tento postup skutečně popisuje, ale jde stále o dokumentaci. `research.md:12` výslovně přiznává převzetí umístění odkazu bez kontroly UI; `research.md:14` navíc označuje českou podobu odkazu za neověřenou. Ani uvedení „Google doporučuje“ nesplní zdejší požadavek na doklad pro tvrzení o konkrétním prvku obrazovky. Oprava nevyžaduje domýšlet český název tlačítka ani jeho umístění.

**Zdroj:** `zdroje/google-attribution-factuality.txt:398–401,445–447`, [Attribution and factuality in Search generative AI features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality); `research.md:12,14`.

**Konkrétní nové znění FAQ na řádku 29:**

> Chybnou atribuci v Přehledu od AI nebo v režimu AI Google doporučuje nahlásit prostřednictvím zpětné vazby k dané odpovědi. Podle dokumentace posoudí, zda je zásah potřebný a proveditelný; opravu neslibuje. Aktuální umístění ovládacího prvku v českém rozhraní jsme neověřili. Pokud chyba vychází z vaší stránky, opravte ji a můžete požádat o opětovné procházení.

**Opravy dalších výskytů:**

- Řádek 31, poslední věta: „Chybnou atribuci v samotné odpovědi Google doporučuje nahlásit prostřednictvím zpětné vazby k dané odpovědi.“
- Řádek 92, popis postupu: „uživatelská hlášení nepřesností; Google je podle dokumentace posoudí a souhrnnou zpětnou vazbu předá týmům“.
- Řádek 119, doporučení: „nahlásit chybnou atribuci prostřednictvím zpětné vazby k dané odpovědi podle doporučení Googlu“.
- Řádek 150, atribut `fix`: „Chybnou atribuci nahlaste zpětnou vazbou; pokud chyba vychází z vaší stránky, opravte ji.“
- Řádek 167, začátek výčtu: „zpětná vazba k odpovědi, oprava vlastní stránky, pokud je problém v ní“.

Poslední dvě úpravy zároveň zachovávají podmínku, že oprava vlastní stránky se týká problému na vlastní stránce; nemusí vyřešit chybu vytvořenou samotnou odpovědí.

### 3. [BLOCKER] Samostatný `answer` a zvýrazněná poučka vypouštějí omezení kroku s úryvky na webové vyhledávání

**Místa a citace:** `clanek.mdx:5`: „U Přehledu od AI dostane model podle dokumentace z 24. 11. 2026 úryvky z výsledků hledání…“; `clanek.mdx:75`: „U Přehledu od AI je výchozím materiálem úryvek z výsledků hledání.“

**Vada:** Zdroj tento první krok výslovně popisuje pro **Přehled od AI při vyhledávání na webu**. Tato podmínka je v `research.md:30` a v článku správně na řádcích 25, 55 a 135, ale chybí v uvedených samostatných tvrzeních. Omezení uvedené později neopravuje samostatný `answer`. Nevyvozuji z toho, že by jiné prostředí úryvky určitě nepoužívalo; pouze to dodaná dokumentace v této pasáži nepotvrzuje.

**Zdroj:** `zdroje/google-attribution-factuality.txt:353–363`, [Attribution and factuality in Search generative AI features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality); `research.md:14,30`.

**Konkrétní nové znění `answer`:**

> Přehled od AI a režim AI čerpají z indexu Vyhledávání Google. U Přehledu od AI při vyhledávání na webu model dostává úryvky výsledků, může dohledávat související dotazy a odkazuje na podpůrné zdroje. Podpůrný odkaz vyžaduje indexaci, způsobilost k úryvku, splnění technických požadavků a zahrnutí webu do generativních AI funkcí. Splnění podmínek zobrazení nezaručuje.

**Konkrétní nové znění řádku 75:**

> U Přehledu od AI při vyhledávání na webu dokumentace popisuje předání úryvků z výsledků modelu. Samostatně uvádí podmínky pro podpůrný odkaz: indexaci, způsobilost k zobrazení s úryvkem, splnění technických požadavků a zahrnutí webu do funkcí s generativní AI.

Toto znění řeší i nepodložené příčinné propojení z nálezu 8.

### 4. [BLOCKER] „Stejné podmínky jako ve Vyhledávání“ zakrývají samostatné zahrnutí do AI a výchozí stav neplatí bez ohledu na dědění

**Místa a citace:**

- `clanek.mdx:27`: „Podmínky jsou stejné jako ve Vyhledávání: … web musí být v Search Console zahrnutý do funkcí s generativní AI, což je výchozí nastavení.“
- `clanek.mdx:106`: „web musí být v Search Console zahrnutý do funkcí s generativní AI; je to výchozí nastavení“;
- `clanek.mdx:166`: „Podmínky jsou stejné jako pro Vyhledávání: indexace, způsobilost k úryvku a zahrnutí webu do funkcí s generativní AI v Search Console.“

**Vada:** Technické požadavky jsou podle starší stránky stejné, ale účinné zahrnutí do generativních AI funkcí je samostatná podmínka: web může zůstat v ostatním Vyhledávání a být z těchto funkcí vyloučen. Nová dokumentace tuto podmínku výslovně přidává. Anglická nápověda dále uvádí, že u služby s nadřazenou službou je výchozí volbou **dědění**; lze tedy zdědit také vyloučení. Samostatná odpověď FAQ nesmí čtenáři sugerovat, že nepřepnutá podřízená služba je vždy zahrnutá. Řádek 111 dědění zmiňuje, ale neodstraňuje nepřesnost samostatného FAQ ani tvrzení o totožnosti všech podmínek.

**Zdroj:** `zdroje/google-ai-features.txt:379–386`; `zdroje/google-attribution-factuality.txt:419–423`; `zdroje/gsc-search-generative-ai-control-en.txt:32–43`. Konkrétní odkazy: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), [podmínky podpůrných odkazů](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality), [Search generative AI control – anglická nápověda](https://support.google.com/webmasters/answer/16908024?hl=en). Tabulka briefu: `research.md:29`.

**Konkrétní nové znění FAQ na řádku 27:**

> Google pro Přehled od AI ani režim AI nevyžaduje zvláštní strukturovaná data ani zvláštní optimalizaci. Pro podpůrný odkaz musí být stránka indexovaná, způsobilá k zobrazení s úryvkem a splňovat technické požadavky Vyhledávání. Web zároveň musí být zahrnutý do generativních AI funkcí. Zahrnutí je výchozí stav, ale podřízená služba standardně dědí nastavení nadřazené služby, tedy i případné vyloučení, dokud není nastavení ručně přepsáno. Splnění podmínek zobrazení nezaručuje.

**Konkrétní nové znění poznámky na řádku 106:**

> web musí být účinně zahrnutý do generativních AI funkcí; podřízená služba standardně dědí nastavení nadřazené služby, které může znamenat i vyloučení

**Konkrétní nové znění řádku 166:**

> **Technické podmínky vycházejí z Vyhledávání:** stránka musí být indexovaná a způsobilá k úryvku a splňovat technické požadavky. Zároveň musí být web zahrnutý do generativních AI funkcí; u podřízené služby záleží na zděděném nebo ručně nastaveném stavu. Zobrazení to nezaručuje a zvláštní optimalizaci Google nevyžaduje.

### 5. [BLOCKER] Doporučení přehledu výkonu vynechává podmínku jeho dostupnosti a výjimku Search Labs

**Místo a citace:** `clanek.mdx:109`: „Přehled výkonu v generativní AI v Search Console | nápověda k přehledu popisuje zobrazení v Přehledu od AI a v režimu AI“.

**Vada:** Rozsah dvou jmenovaných funkcí je správný, ale doporučení pro čtenářův web neuvádí podmínku dostupnosti přehledu. Podle nápovědy se přehled obvykle nezobrazuje, pokud web nemá dostatečný počet zobrazení; jedním z možných důvodů je vyloučení webu z AI funkcí. Nápověda dále výslovně vylučuje data z experimentů Search Labs. Pouhé „pro všechny weby“ z datovaného oznámení zavedení tyto podmínky neruší. Bez nich čtenář neví, že absence přehledu ani absence určitých dat neprokazuje nulový výskyt. Tabulka `research.md:42` tyto podmínky vůbec nezachycuje.

**Zdroj:** `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt:19–35`, zejména 25–27 a 33; [Přehled výkonu v generativní AI (Vyhledávání)](https://support.google.com/webmasters/answer/16984139?hl=cs). Jde o doklad z nápovědy, nikoli o kontrolu konkrétního účtu.

**Konkrétní nové znění řádku tabulky:**

> | Sledování | podle nápovědy slouží Přehled výkonu v generativní AI ke sledování zobrazení v Přehledu od AI a režimu AI | nápověda upozorňuje, že přehled obvykle není dostupný při nedostatku zobrazení, například při vyloučení webu; nezahrnuje experimenty Search Labs; aktuální rozhraní jsme neověřili |

Nedoplňovat smyšlený číselný práh „dostatečného počtu“. Dodaná nápověda žádný neuvádí. Rovněž není podklad pro závěr, že přehled nemůže obsahovat jinou metriku jen proto, že ji dodaný text nejmenuje.

### 6. [BLOCKER] Vyloučení „celé služby“ nepočítá s přepsáním nastavení u podřízené služby ani s prodlevou

**Místo a citace:** `clanek.mdx:155`: „Vyloučení v Search Console odebere z funkcí s generativní AI odkazy i obsah celé služby, ne jednu pasáž.“

**Vada:** Vyloučení se podle nápovědy řídí hierarchií a účinným nastavením služby. Podřízená služba může dědění přerušit a nastavení přepsat. Paušální „celé služby“ proto nesmí slibovat, že vyloučení nadřazené služby bez výjimky pokryje každý podřízený rozsah. Změna se navíc nemusí projevit okamžitě: nápověda uvádí obvykle několik dní, zpravidla 1–2 dny po aktivaci, u části obsahu kvůli mezipaměti a šíření i déle. Pozdější zobrazení tedy samo o sobě ještě neprokazuje nefunkčnost nastavení. Dokumentace také omezuje účinek tohoto ovládání vůči samostatné účasti v Merchant Center a Google Ads.

**Zdroj:** `zdroje/gsc-search-generative-ai-control-en.txt:37–43,103–105`, [Search generative AI control](https://support.google.com/webmasters/answer/16908024?hl=en); český protějšek `zdroje/gsc-ovladani-generativni-ai-cs.txt:34–40,100–102`. Anglická verze má při rozporu přednost.

**Konkrétní nové znění řádku 155:**

> Podle nápovědy Search Console se vyloučení týká odkazů i obsahu v rozsahu, pro který platí příslušné nastavení, nikoli jediné pasáže. Podřízená služba může zděděné nastavení přepsat. Vyloučení se obvykle projeví během několika dní; kvůli mezipaměti a šíření změny může část obsahu zmizet později. Toto ovládání nepřepisuje samostatná rozhodnutí o účasti v Merchant Center a Google Ads.

Není nutné v tomto článku rozepisovat všechny možnosti ovládání. Uvedené podmínky ale musí doprovodit příslib úplného odstranění obsahu určitého rozsahu.

### 7. [BLOCKER] `max-snippet` je nabídnutý jako náhrada za označení konkrétní zakázané pasáže

**Místa a citace:** `clanek.mdx:154`, atribut `fix`: „Pasáž omezte pravidlem data-nosnippet nebo max-snippet.“; `clanek.mdx:167`: „u části stránky data-nosnippet nebo max-snippet“.

**Vada:** Tyto dvě možnosti nesplňují stejný úkol. Dodaný přehled ovládání rozlišuje omezení délky úryvku a vyloučení konkrétní pasáže. Samotné doporučení `max-snippet` bez tohoto rozlišení nedokládá, že se právě vybraná pasáž nezobrazí. Čtenář tak může dostat nesplněný příslib ochrany konkrétního textu. Nejde o požadavek doplnit konkrétní počet znaků; žádnou univerzální hodnotu z podkladů odvodit nelze.

**Zdroj:** `zdroje/google-gen-ai-controls.txt:395–403,432–434`, [Control how your content is used for generative AI at Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls); obecný rozsah úryvkových pravidel `zdroje/google-attribution-factuality.txt:465–469`. Konkrétní oficiální rozcestník k významu pravidel: [robots meta tag a atribut data-nosnippet](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag). Poslední odkaz je cílový dohledatelný zdroj pro případné podrobnosti implementace; při tomto auditu nebyl otevřen.

**Konkrétní nové znění atributu `fix` na řádku 154:**

> Konkrétní pasáž označte atributem data-nosnippet; max-snippet použijte k omezení délky úryvku.

**Konkrétní nové znění příslušné části řádku 167:**

> u konkrétní pasáže data-nosnippet, pro omezení délky úryvku max-snippet

**Doplnění bezprostředně k této praktické radě:**

> Tato pravidla ovlivňují i úryvky v ostatních výsledcích Vyhledávání. Podle dokumentace se změna může projevit až po opětovném procházení a zpracování stránky.

Poslední podmínku dokládá `zdroje/google-ai-features.txt:431–442`. Výčet všech tří pravidel v řádcích 35 a 124 není sám o sobě chybný: tam se obecně popisují různé způsoby omezení textu. Problém je jejich zaměnění u konkrétní pasáže.

### 8. [WARNING] „Proto Google jako podmínku uvádí…“ přidává příčinné vysvětlení, které zdroj neuvádí

**Místo a citace:** `clanek.mdx:75`: „Proto Google jako podmínku pro odkaz uvádí indexaci a způsobilost k zobrazení s úryvkem…“

**Vada:** Dokumentace popisuje práci s úryvky a na jiném místě stanoví podmínky podpůrného odkazu. Výslovné vysvětlení, že právě první skutečnost je příčinou druhé, neobsahuje. Jde o rozumnou interpretaci autora, ale zadání požaduje shrnout zdroj a nic nepřidávat. Nadto se popis kroku s úryvky vztahuje jen k vymezenému použití Přehledu od AI, zatímco podmínky podpůrných odkazů mají širší působnost.

**Zdroj:** `zdroje/google-attribution-factuality.txt:353–358,419–423`, [Attribution and factuality in Search generative AI features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality); omezení zadání zachycuje `research.md:21`.

**Konkrétní nové znění:** použít celé nové znění řádku 75 z nálezu 3. Klíčová změna je „Samostatně uvádí podmínky…“ namísto „Proto…“. Tento nález hodnotí sílu dokladu pro příčinné tvrzení, nikoli styl věty.

## Co je v pořádku

- **Datum a stáří podkladů:** doplnění dvou nových stránek 24. 11. 2026 potvrzuje `zdroje/google-changelog-search-updates.txt:152–166`; hlavní stránka nese datum poslední aktualizace 24. 11. 2026 (`zdroje/google-attribution-factuality.txt:472`). Článek má stav výslovně k 30. 11. 2026 a nepoužívá neukotvené „letos“ nebo „příští rok“. Starší podklad je transparentně datovaný; jeho stáří samo o sobě nedokazuje neplatnost technických doporučení.
- **Jádro výběru zdrojů:** upravený Gemini, napojení na index a systémy Vyhledávání, možnost souvisejících vyhledávání, ukotvení a doložení i vyvažované signály odpovídají `zdroje/google-attribution-factuality.txt:346–372`. Článek správně ponechává „může“ u query fan-out. Krok s úryvky výslovně nepřisuzuje režimu AI a na řádku 135 tuto hranici správně vysvětluje; problémem jsou omezené výskyty popsané v nálezu 3.
- **Kontroly a opravy:** vyšší laťka u citlivých témat, YMYL a čerstvých zpráv s malým pokrytím, kontrola proti webovým výsledkům, datovým zdrojům a Knowledge Graphu, průběžné hodnocení a typy zásahů mají oporu v `zdroje/google-attribution-factuality.txt:377–414`. Článek z nich nedělá záruku bezchybnosti.
- **Hranice poznání:** nejsou vymyšlené váhy signálů ani čísla o přesnosti. Věta o chybějících číslech je omezená na dokumentaci; netvrdí, že žádná chyba neexistuje ani že žádné měření nemůže existovat. Rozlišení hlavního zdroje od jiných AI platforem je zachováno.
- **Řešení problémů:** oprava vlastní stránky a další procházení, syndikace a DMCA jako možnost odpovídají `zdroje/google-attribution-factuality.txt:448–464`. U nástroje Odstranění je správně přibližně šest měsíců a dopad na celé Vyhledávání. Dokumentace skutečně neslibuje, že každou zpětnou vazbu vyřeší opravou.
- **Datum stránky a zvláštní značkování:** doporučení neměnit datum bez podstatné změny odpovídá hlavnímu zdroji (`zdroje/google-attribution-factuality.txt:430–432`); absence požadavku na zvláštní strukturovaná data je doložena starší stránkou (`zdroje/google-ai-features.txt:403–404`).
- **FAQ a CTA:** samostatné FAQ o syndikaci, DMCA a změně data mají věcnou oporu; FAQ o úryvkových pravidlech správně uvádí i dopad mimo AI funkce. CTA na `clanek.mdx:171` má existující produkt, správný název, cenu 3 600 Kč bez DPH i popsané součásti. Doklad: `zdroje/audit.ts:53–74,99–100,159–165,248–265,289–294`. Neslibuje kontrolu nastavení klientovy Search Console. V CTA nenalezen blocker.

## Co chybí nebo potřebuje zpřesnit tabulka podmínek v `research.md`

Tabulka **existuje** (`research.md:25–42`), není však úplná. Problém není v absenci tabulky jako celku:

1. **Řádek 29 – účinné zahrnutí a dědění:** doplnit, že pro podřízenou službu je výchozí volbou dědění, lze zdědit vyloučení a rozhoduje nejbližší nadřazená služba s ručně nastaveným stavem. Dědění neplatí jen ve dvojici doména → předpona URL; může se týkat i vnořených předpon a doménových služeb pro subdomény. Zdroj: `zdroje/gsc-search-generative-ai-control-en.txt:32–34,41–59`.
2. **Samostatný řádek pro vyloučení v Search Console chybí:** přidat rozsah odkazy / obsah / ukotvení, přepsání dědění u podřízené služby, čas do projevení změny a možné delší trvání kvůli mezipaměti. Doplnit hranice: bez vlivu na trénink, bez použití jako hodnoticího či zahrnovacího signálu v ostatních částech Vyhledávání a bez přepsání účasti v Merchant Center a Google Ads. Zdroj: `zdroje/gsc-search-generative-ai-control-en.txt:37–43,103–105`. Tyto hranice se mají propsat do článku podle rozsahu tvrzení; není třeba z něj dělat úplný návod ke všem opt-outům.
3. **Řádek 33 – popis zobrazení:** doplnit do omezení dokladu „jen dokumentace, UI neověřeno“. Výčet prvků obrazovky z této tabulky nelze podle pravidel kola automaticky převzít do článku.
4. **Řádek 36 – zpětná vazba:** oddělit dokumentované doporučení odeslat zpětnou vazbu od neověřeného umístění a českého názvu prvku. V nynější podobě tabulka zaznamenává polohu odkazu jako fakt bez omezení typu dokladu.
5. **Řádek 40 – omezení textu:** rozlišit konkrétní pasáž a délku úryvku; doplnit nutnost opětovného procházení a zpracování změny. Zachovat již uvedený dopad i na ostatní výsledky Vyhledávání. Zdroje: `zdroje/google-gen-ai-controls.txt:395–403,432–434`, `zdroje/google-ai-features.txt:431–442`.
6. **Řádek 42 – přehled výkonu:** doplnit podmínku dostatečného počtu zobrazení, možnou nedostupnost při vyloučení webu, výjimku Search Labs a to, že generativní AI ve feedu Objevit má samostatný přehled. U věty „kliky ani dotazy nápověda neuvádí“ zachovat právě tuto sílu tvrzení; neměnit ji na kategorické „přehled kliky ani dotazy nemá“. Zdroj: `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt:25–35`.

**Nejasnosti a hranice tohoto auditu:** ověření českého UI chybí a bez dalšího dokladu nelze rozhodnout, jaké prvky konkrétní uživatel uvidí. U přehledu výkonu je dodána jen česká nápověda s upozorněním na možný AI překlad (`zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt:68`); anglický protějšek zde není, takže případný jazykový rozpor nelze posoudit. U ovládání Search Console jsou dodány obě verze a podmínky výše vycházejí přednostně z anglické. Odkazované interní články nejsou ve složce, jejich obsah tedy nebyl nezávisle ověřen. Žádná z těchto mezer neopravňuje tvrdit opak nedoloženého tvrzení nebo doplňovat odhadnutá čísla.
