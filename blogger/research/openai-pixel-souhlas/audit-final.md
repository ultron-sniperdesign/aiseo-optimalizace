# C5, krok 2 — OPRAVIT PŘED PUBLIKACÍ

17. 12. 2026 · aiseo-blogger / OpenAI Codex

Vypořádání je ověřené proti zmrazenému textu `tmp/openai-pixel-souhlas/final-audit-input.mdx`, SHA-256 `ab11e1c209f7bf93dae75f61597a3f078673ceb531e420bc952f57f3f3a1fe29`. Čísla řádků v tomto kroku odkazují na tuto verzi. Samostatný první průchod je uložený zvlášť. [C5, krok 1](audit-final-samostatne.md)

## Faktické nálezy a jejich vypořádání

| Nález | Závažnost | Stav ve zmrazeném textu |
|---|---|---|
| F1. Pořadí souhlasu | Zásadní [BLOCKER] | **Obstálo.** Ř. 141 a 146–153 nahradí původní `init`, popíší `false` pro neznámou nebo odmítnutou volbu, přenos hodnoty před inicializací na každé stránce i změnu volby na otevřené stránce. FAQ a model dávají odvolání do souvislosti s předáním volby. |
| F2. `order_created` u vlastní instalace | Zásadní [BLOCKER] | **Obstálo.** Ř. 136 a 155 uvádějí dokončený nákup, povolené měření, `type: "contents"` a podmínku pro částku a měnu. Ř. 159 přidává kontrolu před ruční instalací vedle doplňku. |
| F3. Test odmítnutí a odvolání | Zásadní [BLOCKER] | **Částečně.** Ř. 167 a 171–173 zavádějí skutečnou zkušební akci, pozitivní kontrolu i oba hostitele. Ř. 171 a 177 vynechávají ověření měřicích cookies před volbou a po odmítnutí. Ř. 179 lze odškrtnout bez důkazu o zastavení přenosu ještě na otevřené stránce. |
| F4. Rozhraní a meze testu | Zásadní [BLOCKER] | **Obstálo.** Ř. 24, 172 a 183 vymezují zdroj, testovací adresu, kartu, původ stránky, půlhodinový limit a vzorkování či zpoždění. Rešerše eviduje rozhraní jako nepřímo ověřené. Odstranění pevné cesty z článku přijímám, odkaz vede na postup výrobce. Pořadí kroků má samostatnou drobnou připomínku z C5. |
| F5. Příjem vs. přiřazení | Zásadní [BLOCKER] | **Částečně.** Ř. 5, 28, 79–88 a 96 správně oddělují UTM, zdroj, přiřazení a kontrolu přesměrování. Ř. 88 říká jen „spojit s proklikem“. Ve vypořádání uvedený **způsobilý** proklik a spojení podle dostupných měřicích signálů ve zmrazeném textu chybějí. Samostatný C5 doložil další časovou podmínku. Aktualizovaný řádek 27 rešerše už správně odděluje propojení zdroje s účtem a výběr události v kampani. |
| F6. Upgates | Zásadní [BLOCKER] | **Obstálo.** Ř. 24 a 159 omezují Pixel ID na vlastní instalaci. U doplňku má čtenář ověřit reakci lišty a případný přenos ze serveru, účet potřebuje přístup k příslušným funkcím. Na ř. 171 je pro obecný test výslovně doplněná i návštěva před volbou. |
| F7. Serverový přenos a deduplikace | Zásadní [BLOCKER] | **Oddělení přenosů a deduplikace obstály.** Ř. 172 a 187 přidávají samostatnou serverovou kontrolu, odpověď služby, odložené a opakované pokusy i shodu identifikátorů. Doověření faktů toto přijalo. Samostatný C5 ponechal otevřený důkaz, že při jednotlivých nepovolených stavech odešly ze serveru nulové požadavky. Jde o zpřesnění téhož okruhu. |
| F8. Rozpor u konverzí po zobrazení | Drobný [WARNING] | **Obstálo.** Rešerše na ř. 27 eviduje oba protichůdné výklady. Ř. 82 a 88 vymezují článek na situaci po prokliku. |
| F9. Objednávka, událost a rozšířené párování | Drobný [WARNING] | **Obstálo.** Popis, FAQ, model, H2 a kontrolní seznam pojmenovávají událost o nákupu. Zkušební objednávka zůstává názvem testované akce. Ř. 185 popisuje automatické párování i doložený výchozí stav. |

Podklady pro všechny nálezy jsou v prvním auditu a doověření stejné verze. [Audit faktů](audit-fakta.md), [doověření faktů](doovereni-fakta.md), [vypořádání](vyporadani.md)

**F3 a J2 vyžadují společnou opravu.** Před volbou i po odmítnutí ověř, že se reklamní cookies neuložily. Pro okamžité odvolání zvol měřenou akci, která během téže otevřené stránky při souhlasu prokazatelně odešle událost. Zopakuj ji hned po odvolání a před obnovením stránky. Pokud je k dispozici jen nákup s přechodem na jinou stránku, zaznamenej okamžitou blokaci jako neověřenou i v kontrolním seznamu. Odstranění dříve uložených cookies a kontrolu po obnovení vykazuj jako samostatná pozorování. Odůvodnění volby jiné akce v `vyporadani.md` tím obstojí. [Souhlas a blokace v Pixelu](https://developers.openai.com/ads/measurement-pixel#control-measurement-consent), [cookies Pixelu](https://developers.openai.com/ads/measurement-pixel#what-the-sdk-handles-automatically), [kontrola cookies v Chromu](https://developer.chrome.com/docs/devtools/application/cookies)

**F5 vyžaduje doplnění podmínek do článku.** Do ř. 88 vlož „OpenAI ji musí v příslušném časovém okně na základě dostupných signálů spojit se způsobilým proklikem.“ Připojení odpovídající konverzní události před zahájením návštěvnosti a ověření na nové aktivitě po opravě patří k doplnění ze samostatného C5. [Přiřazování konverzí](https://help.openai.com/en/articles/20001409-measuring-conversions-for-chatgpt-ads), [měření výkonu kampaně](https://help.openai.com/en/articles/20001214-measuring-campaign-performance-in-ads-manager)

## Jazyk, struktura a ověření vypořádání

| Nález | Původní závažnost | Stav ve zmrazeném textu |
|---|---|---|
| J1. Podmínka ukázky `false` | Vysoká | **Obstálo.** Předpoklady jsou před ukázkou i po ní na ř. 146–153. Ř. 141 je s pořadím volání v souladu. |
| J2. Skutečně vyvolaná akce při testu | Vysoká | **Částečně, [BLOCKER] společný s F3.** Ř. 167 a 171–172 zkoušejí stejný typ akce i před souhlasem a po odmítnutí. U okamžitého odvolání ř. 173 a 179 zbývá průkaznost potvrzení popsaná u F3. |
| J3. Předmět kontroly v titulku, popisu a H2 | Střední | **Obstálo.** Ř. 3–4 a 164 mluví o reklamním měření a události o nákupu. |
| J4. Druh souhlasu a meze UTM | Střední | **Obstálo.** Ř. 5 podmiňuje Pixel souhlasem s reklamním měřením a omezuje UTM na zachycené návštěvy. Stejná mez je u schématu na ř. 82. |
| J5. Dřívější nákup a technický stav měření | Střední | **Částečně, [BLOCKER] vypořádání.** FAQ na ř. 25–26 je opravené. Obrat „Vypnutý souhlas zastaví měřicí události.“ zůstal na ř. 141. Stejné rozlišení volby a technického stavu je potřeba provést i tam. |
| J6. Význam UTM v FAQ | Střední | **Obstálo.** Ř. 28 určuje původ návštěvy a jmenuje zdroj a konverzní nastavení. Zúžení formulace na měření vlastním webovým zdrojem má drobnou připomínku ze samostatného C5. |
| J7. Nadpis a schéma UTM | Střední | **Obstálo.** Ř. 69 se ptá na funkci a ř. 74, 79–82 rozlišují zdroj návštěvy, událost a podmínku fungujícího sběru. Popisek větve může přesněji znít „Pixel po souhlasu s reklamním měřením“. Zarovnání na telefonu je součástí ověření hotové stránky. |
| J8. Přijetí události a její přiřazení | Střední | **Obstálo v jazyce.** Ř. 86–88 pojmenují oba kroky. Věcná podmínka je otevřená v F5. |
| J9. Příklad adresy s parametry | Střední | **Obstálo.** Ř. 96 jasně určuje přechod z `?` na `&` při existujícím dotazu v adrese. |
| J10. Stavy a výsledky modelu | Střední | **Obstálo.** Ř. 109–129 popisují stavy souhlasu, odeslání události a podmínku, že lišta odvolání předá. |
| J11. Kontrola doplňku | Střední | **Obstálo.** Ř. 159 výslovně požaduje ověřit měření při volbách v liště a před ruční instalací zkontrolovat existující přenos. |
| J12. Přijetí události v kontrolním seznamu | Střední | **Obstálo.** Ř. 172 a 178 vážou kontrolu ke správnému Pixel ID, `order_created` a případně k částce a měně. Kontrolní seznam výslovně mluví o přijetí události. |
| J13. Výsledek testovací relace | Střední | **Obstálo.** Ř. 183 uvádí reklamní analytiku a konkrétní čas zkušební objednávky. |
| J14. Popisek předání souhlasu | Nízká | **Obstálo.** Ř. 144 mluví o předání volby, ř. 153 o volání příkazu. |
| J15. Podmínka odstranění cookies | Nízká | **Obstálo.** Ř. 30 obsahuje přímé volání a názvy cookies v kódové sazbě. |
| J16. Panel Síť a první potvrzení | Nízká | **Obstálo.** Ř. 171 popisuje zachování záznamu při přechodu na další stránku. Ř. 177 uvádí oba stavy a používá formulaci bez první osoby. |
| J17. Význam serverové události | Nízká | **Obstálo v jazyce.** Ř. 187 jmenuje nákupní události a rozhraní. Důkaz o chování serveru řeší F7 a samostatný C5. |
| J18. Přechod k Packu | Nízká | **Obstálo.** Ř. 189 přirozeně navazuje kontrolou produktové stránky při zkušebním nákupu. Rozsah odpovídá produktovému modulu. |

[Jazykový audit](audit-jazyk.md), [vypořádání](vyporadani.md), [osa jazyk a struktura](../../auditor-osa-jazyk-struktura.md), [produktový modul](../../../src/content/pages/pack.ts#L297)

**J5 vyžaduje lokální změnu.** Na ř. 141 použij „Při hodnotě `false` Pixel neodesílá měřicí požadavky.“ To odpovídá zárukám SDK i rozlišení mezi vyvoláním události na e-shopu a jejím odesláním. Jde o drobnou formulaci. Závažnost `[BLOCKER]` zde vyplývá z pravidla pro neuzavřené vypořádání. [Řízení souhlasu v Pixelu](https://developers.openai.com/ads/measurement-pixel#control-measurement-consent), [osa kontroly vypořádání](../../auditor-osa-jazyk-struktura.md)

> Odmítnuté doporučení ponechat v článku přesnou cestu v Ads Manageru má doložený důvod. Text vede na dokumentaci výrobce a nezaměňuje ji za přímou kontrolu přihlášeného účtu.

`seoTitle` začíná výrazem OpenAI Pixel a má 56 znaků, popis má 137 znaků. Krátká odpověď začíná definicí a má 43 slov. FAQ jsou srozumitelné samostatně. Kontrola jazyka i vlastností komponent má 0 nálezů. Sedm zásadních faktických nálezů, dva drobné faktické nálezy a všech 18 jazykových nálezů jsou výše. Drobná doporučení z vlastního auditu platí pro stejnou verzi v [samostatném záznamu C5](audit-final-samostatne.md).

## C5b — Obě nové zásadní opravy obstály

Doověření proběhlo proti `tmp/openai-pixel-souhlas/candidate.mdx`, SHA-256 `b774e7ef7efeb08acbfbe1e6e310c863e0e043b5d38deb418e1126bc4206d8e5`. Verdikty níže se vztahují ke dvěma podmínkám ze samostatného C5. Tabulky vypořádání výše zachycují stav před opravami.

1. **Připojení konverzní události před návštěvností — obstálo.** FAQ na ř. 28 stanoví časovou podmínku přímo. Text u schématu na ř. 88 připojuje událost před spuštěním kampaně, po opravě požaduje ověření na nových návštěvách a uvádí absenci zpětného doplnění starších událostí z chybně nastavené kampaně. Ř. 90 zachovává přijetí u propojeného zdroje, shodu nastavené konverze, časové okno a způsobilý proklik s dostupnými signály. Rešerše ř. 27 podmínky zaznamenává. [Měření výkonu kampaně](https://help.openai.com/en/articles/20001214-measuring-campaign-performance-in-ads-manager), [přiřazování konverzí](https://help.openai.com/en/articles/20001409-measuring-conversions-for-chatgpt-ads)
2. **Samostatný důkaz pro serverový přenos — obstálo.** Ř. 194 požaduje dohledat konkrétní zkušební objednávky podle času a ID v záznamech serveru i odesílací frontě. Před volbou, po odmítnutí a po odvolání se ověřuje absence požadavků včetně opakovaných pokusů. U povoleného přenosu postup kontroluje odpověď služby a před odloženým odesláním znovu ověřuje aktuální volbu. Čtvrtá položka seznamu váže výsledek na projití serverové kontroly, pokud je Conversions API použito. Rešerše ř. 31 zachovává kontrolu fronty při odkladu i opakování. [Souhlas a testování na serveru](https://help.openai.com/en/articles/20001604-troubleshooting-conversion-tracking-for-chatgpt-ads), [odesílání událostí přes Conversions API](https://developers.openai.com/ads/conversions-api#send-events)
