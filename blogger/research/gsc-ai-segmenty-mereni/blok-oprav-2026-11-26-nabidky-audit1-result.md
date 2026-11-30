VERDIKT: **OPRAVIT PŘED PUBLIKACÍ**

Posouzeno k **26. 11. 2026**, kolo 1: věcná správnost a aktuálnost. Kontrola zahrnula všech 21 souborů v `clanky/`, jejich frontmatter, FAQ, texty komponent a nabídky mimo změněné odstavce. Všech 21 souborů odpovídá seznamu v diffu; nové strany všech změnových bloků odpovídají dodaným článkům. Články ani zdroje jsem neměnil, web jsem nevyhledával.

**Samotné obchodní opravy (a)–(c) prošly:** nenašel jsem zbylou nabídku nezávazné či 60minutové konzultace, příslib kontroly feedu nebo přesměrování v Auditu AI viditelnosti ani monitoring nabízený bez dovětku „na poptávku“. Nová znění šesti zvlášť sledovaných nabídek auditu mají oporu v jeho kanonickém rozsahu. Celé články však nelze v tomto faktickém kole schválit kvůli dvěma níže doloženým blockerům v jejich zachovaných pasážích o Search Console. Tyto vady nevznikly posuzovaným diffem.

Rozhodnutí z 26. 11. 2026 v `zaznam-bloku.md:5–7` má přednost před starším zněním datových modulů. Rozpory v samotných modulech uvádím odděleně jako návazné opravy; nepřičítám je autorovi změn článků.

## Nálezy

### 1. [BLOCKER] Popis konkrétního rozhraní je doložen jen nápovědou

**Místa a citace:**

- `clanky/gsc-ai-segmenty-mereni.mdx:55–57`: „Nastavení › Generativní AI ve Vyhledávání“ a tři konkrétní volby „Zahrnout“, „Vyloučit“, „Zdědit nastavení z nadřazené služby“.
- Tentýž soubor, `:137–145`: „V Search Console otevřete sekci Výkon…“, „Přepněte mezi zobrazením Vyhledávání… a Discover“, „Filtrujte podle konkrétních URL…“.
- Tentýž soubor, `:25`: „Report ukazuje… Ověřeno v nápovědě Googlu.“ A `:241`: „popis reportu vychází z veřejné nápovědy Search Console“.
- `clanky/blokovat-ai-odpovedi-gsc.mdx:42`: „přepínač není teoretický, existuje… podívejte se do nastavení svého vlastnictví, jestli ho tam už máte“. V `:165` je jako podklad uvedena nápověda, nikoli vlastní test.

**Vada:** Článek vydává navigaci, názvy voleb, přepínání a filtrování za ověřený stav obrazovky, přestože doloženým druhem podkladu je pouze dokumentace. Podle výslovného pravidla tohoto kola je to blocker i tehdy, kdyby popis náhodou odpovídal skutečnosti. V dodané složce není žádný `research.md`, brief s hlavičkou „Co je ověřeno a čím“ ani doklad v kategorii „rozhraní (UI)“. Neznamená to, že report nebo přepínač neexistují; znamená to, že předložený důkaz neunesl tvrzení o rozhraní.

**Zdroj hodnocení:** `zadani-audit1.md:63–68`; přiznaný druh podkladu v `clanky/gsc-ai-segmenty-mereni.mdx:25, 77, 241` a `clanky/blokovat-ai-odpovedi-gsc.mdx:165`.

**Konkrétní oprava bez doplňování nedoložených faktů:**

- Za přesnou cestu a výčet voleb v `gsc-ai-segmenty-mereni.mdx:55–59` vložit: „Popis nastavení vychází z veřejné nápovědy Googlu. Jeho aktuální podobu a dostupnost v konkrétním účtu zde nemáme doloženou.“
- V postupu `:137–149` odstranit neověřené příkazy k jednotlivým obrazovkám; místo nich uvést: „Dostupnost reportu a postup práce s ním ověřte v aktuální nápovědě Search Console. Tento článek nedokládá ověření jeho současného rozhraní.“
- V `blokovat-ai-odpovedi-gsc.mdx:42` nahradit kategorické potvrzení obrazovky: „Popis nastavení vychází z nápovědy Googlu. Dostupnost v konkrétním českém účtu zde není doložena.“
- Stejnou úpravu provést i v souvisejících FAQ a opakovaných tvrzeních o rozhraní; pouhá poznámka na konci článku kategorický návod neopraví. Alternativou je skutečný doklad UI s datem a kontextem účtu, nikoli další odkaz na dokumentaci.

### 2. [BLOCKER] „Mají všechny weby“ vynechává podmínky, které článek sám uvádí

**Místa a citace:**

- `clanky/gsc-ai-segmenty-mereni.mdx:33`: „ho má i každý český web“.
- Tentýž soubor, `:46, 50, 230`: „ho mají všechny weby [na světě / po celém světě]“.
- Tentýž soubor, `:137`: ve stejné větě po plošném slibu následuje „web nemá dost zobrazení, je z funkcí s generativní AI vyloučený, nebo služba čeká na zpřístupnění“.
- Tentýž soubor, `:222`: naopak radí nečekat na zpřístupnění a jako další možnou překážku uvádí „neověřená služba“.
- Stejný bezpodmínečný slib zůstává v `clanky/mereni-seo-vykonu-2026.mdx:34, 304` a v `clanky/mereni-ai-mode-limity.mdx:163` („plošně pro všechny weby“).

**Vada:** Plošné zavádění produktu nelze zaměnit s jistotou, že se report zobrazí u každého konkrétního vlastnictví. Samotný dodaný článek uvádí překážky a navíc dva rozdílné seznamy. Nemusím rozhodnout, který seznam je pravdivý, abych mohl odmítnout současné bezpodmínečné tvrzení. Jde o chybějící podmínky u tvrzení o cizí platformě, tedy podle zadání o blocker. **Tabulka podmínek v podkladech chybí**, takže nelze potvrdit ani úplnost uvedených výjimek.

**Zdroj hodnocení:** vnitřní rozpor `clanky/gsc-ai-segmenty-mereni.mdx:33, 137, 222`; pravidlo `zadani-audit1.md:69–70`. Konkrétní dohledatelný odkaz na nápovědu už je dodán v `clanky/seo-nastroje-2026.mdx:228`: <https://support.google.com/webmasters/answer/16984139>. Při tomto běhu nebyl otevřen; neoznačuji jeho současný obsah za ověřený.

**Konkrétní nové znění místo plošného slibu:**

> Dostupnost reportu je potřeba ověřit pro konkrétní vlastnictví. Bez ověření aktuálních podmínek nelze slíbit jeho zobrazení každému webu.

Tímto nahradit příslušné části FAQ, úvodu a shrnutí i obě převzatá tvrzení v dalších článcích. Ve větě `:137` odstranit také neověřený seznam příčin a rozpor s `:222`; bezpečný dovětek je: „Pokud report chybí, ověřte podmínky přístupu v aktuální nápovědě Search Console.“ Není poctivé sestavit údajně úplný seznam jen sloučením dvou rozporných seznamů z článku.

### 3. [WARNING] Omezení vlastního postupu se mění v tvrzení o všech měřeních a dodavatelích

**Místa a citace:**

- `clanky/blokovat-ai-odpovedi-gsc.mdx:182`, nově změněná věta: „Přínos samotných AI odpovědí Googlu ale z běžně dostupných dat neoddělí žádné měření.“
- `clanky/mereni-ai-mode-limity.mdx:161`, zachovaná část změněného odstavce: „to dnes neumí nikdo“.

**Vada:** Dodané podklady popisují limity konkrétních dat a postupů. Nedokládají prověření všech existujících měření nebo všech dodavatelů k 26. 11. 2026. Navíc „oddělit AI Mode“ a „oddělit obchodní přínos samotných AI odpovědí“ nejsou totožné úlohy. Z nedoložené možnosti nelze udělat prokázanou univerzální nemožnost.

**Zdroj hodnocení:** `zdroje/audit.ts:289–293` omezuje interpretaci vlastního měření; `clanky/mereni-ai-mode-limity.mdx:50–58` popisuje tři konkrétní zdroje dat. Ani jeden podklad nedokládá výrok „nikdo“. Pravidlo tohoto kola výslovně rozlišuje nedoloženost a prokázanou nulu.

**Konkrétní nové znění:**

- `blokovat-ai-odpovedi-gsc.mdx:182`: „Samostatný obchodní přínos jednotlivých AI funkcí Googlu tímto postupem neurčíme.“
- `mereni-ai-mode-limity.mdx:161`: „Samostatný výkon AI Mode tímto postupem nezměříme.“

Tato oprava nevyžaduje nové číslo ani hypotetický zdroj o celém trhu.

### 4. [WARNING] Datum deklarovaného stavu předchází použitým podkladům

**Místo a citace:** `clanky/mereni-ai-mode-limity.mdx:163`: „plošně pro všechny weby od 31. 8. 2026, ověřeno 17. 9. 2026… Stav k 18. 7. 2026.“ Frontmatter přitom v `:12` uvádí aktualizaci 17. 9. 2026.

**Vada:** Červencový stav nemůže zahrnovat ověření ze září. U článku o limitech rychle se měnícího měření musí být rozlišeno období výzkumu a datum kontroly produktu. Ani zářijové ověření nelze bez dalšího vydávat za aktuální listopadový stav. Nejde o požadavek automaticky posunout `updated` při této obchodní opravě; jeho neposouvání je v záznamu výslovně stanovené.

**Zdroj hodnocení:** vlastní časové údaje článku `:12, 163`; `zaznam-bloku.md:10` pro rozhodnutí o `updated`.

**Konkrétní nové znění časového dovětku po odstranění plošného slibu podle nálezu 2:**

> Popis Search Console je v tomto článku uváděn jako ověřený k 17. 9. 2026; citovaná analýza Ahrefs se týká USA a září 2025. Novější stav rozhraní zde doložen není.

Datum 26. 11. 2026 nepřidávat jako datum věcného ověření Search Console: v tomto běhu k němu nedošlo.

### 5. [WARNING] Odkazované popisy služeb stále prezentují monitoring jako existující měsíční službu

**Místa a citace v dodaných zdrojích:**

- `zdroje/audit.ts:491`: „Monitoring… je měsíční služba“.
- `zdroje/sluzby.ts:358–360`: `type: "Měsíční služba"` u „Monitoring AI viditelnosti“ a „Sledujeme, kde vás zmiňují…“.
- `zdroje/sluzby.ts:457`: „Pro dlouhodobé sledování nabízíme měsíční monitoring AI viditelnosti.“
- `zdroje/sluzby.ts:489`: samotná volba „Monitoring AI viditelnosti“ bez upřesnění stavu.

**Vada:** Články už správně říkají „na poptávku“, ale dodané moduly cílových stránek stále potvrzují hotovou měsíční službu. Přednost má rozhodnutí z 26. 11. 2026, ne starší modul. Záznam v `zaznam-bloku.md:42` už část problému předává k opravě mimo články; **nezmiňuje však další výslovný měsíční příslib v `sluzby.ts:457`**. Samotná možnost poslat poptávku v `:489` není příslibem měsíčního reportu, ale upřesnění názvu by odstranilo rozpor se zbytkem opravy.

**Zdroj hodnocení:** primární rozhodnutí (c), `zaznam-bloku.md:7`; uvedené řádky datových modulů. Z dodané kopie nevyvozuji, co je právě nasazené na živém webu. Proto jde v tomto auditu bloku článků o návazné varování, nikoli o nalezený zbytek v některém z 21 článků.

**Konkrétní nové znění pro následnou opravu zdrojových stránek:**

- FAQ v `audit.ts:491`: „Audit je jednorázový snímek a plán: kde stojíte dnes a co upravit. Monitoring AI viditelnosti je zatím pouze na poptávku; pevnou frekvenci měření ani podobu reportu zde neslibujeme.“
- Položka v `sluzby.ts:358–360`: `type: "Na poptávku"`, popis „Monitoring AI viditelnosti je zatím na poptávku. Rozsah a podmínky případného sledování je potřeba nejprve dohodnout.“
- Poslední věta v `sluzby.ts:457`: „Monitoring AI viditelnosti je zatím pouze na poptávku.“
- Volba v `sluzby.ts:489`: „Monitoring AI viditelnosti — na poptávku“.

Články není třeba vracet ke starému tvrzení jen proto, aby souhlasily se zastaralými moduly.

### 6. [WARNING] Kontaktní podklad odporuje novému rozhodnutí o nezávazné konzultaci

**Místa a citace:**

- `zdroje/contact.ts:170`: „30 minut zdarma a nezávazně“; `:172` slibuje společné projití e-shopu a konkrétní doporučení, `:182` opakuje nezávaznost.
- Tentýž soubor, `:348`: „Nezávazně probrat situaci ale jde i bez něj.“
- Primární rozhodnutí v `zaznam-bloku.md:5` naopak říká zmínky o nezávazné konzultaci přes `/kontakt/` odstranit.

**Vada:** Starší podklad kontaktu není důkazem, že se má odstraněná nabídka v článcích obnovit. Rozpor se netýká jen délky 60 minut: podklad stále výslovně nabízí bezplatné nezávazné setkání s konkrétním obsahem. Současně samotné „napište nám“ ve dvou článcích žádný takový produkt ani podmínky neslibuje a odpovídá existujícímu e-mailovému kontaktu.

**Zdroj hodnocení:** novější rozhodnutí (a), `zaznam-bloku.md:5`; starší modul `zdroje/contact.ts:118–130, 166–183, 347–348`.

**Konkrétní následná oprava kontaktního podkladu:** odstranit nabídku schůzky „zdarma a nezávazně“ včetně příslušné rezervace jako nabídky této stránky; místo nabídky v `:170–182` použít: „Napište nám e-mailem nebo zavolejte. Rozsah případné spolupráce domluvíme podle vašeho dotazu.“ V FAQ `:348` ponechat možnost ozvat se s dotazem a odstranit větu slibující nezávazné probrání situace.

Jde o rozpor ve zdroji mimo opravované články. Odkazy „napište nám“ v `clanky/seo-nastroje-2026.mdx:210` a `clanky/seo-pro-eshopy-ai-era-2026.mdx:221` jsou v pořádku a není důvod je odstranit.

## Nejasnosti a hranice doložení

- **Chybí briefy, tabulky podmínek a rozdělení důkazů dokumentace / UI / měření / nelze ověřit.** Neoznačuji proto údaje o cizích platformách za nezávisle ověřené jen na základě toho, že článek cituje svou vlastní předchozí kontrolu. Konkrétní dopad tohoto nedostatku je popsán v nálezech 1 a 2.
- **Samostatná cílová stránka `/sluzby/monitoring-ai/` není součástí dodaných souborů.** Její skutečné přepnutí na „na poptávku“ nelze z tohoto balíčku potvrdit. Rozpory, které lze doložit přímo v dodaných modulech, uvádí nález 5.
- **Podrobná kontrola doporučených polí v `hasmerchantreturnpolicy-schema.mdx:157`:** `audit.ts:251` zahrnuje strukturovaná data Product a Organization, `:310–311` konkrétní technické problémy a doporučené opravy. Proto samotné pojmenování chybějících či rozporných polí nepovažuji za prokázaný slib mimo rozsah auditu. Podklad ale nedokládá kompletní specializovaný audit všech pravidel vrácení nebo jejich právní správnosti; takové rozšíření v CTA nesmí přibýt. V posuzované větě slíbené není.
- **Změna data `updated`:** jeho neposunutí při tomto obchodním bloku není samostatná vada. To však neodstraňuje výslovný rozpor červencového a zářijového data v nálezu 4.

## Co je v pořádku

- **Audit — všech šest zvlášť vyžádaných míst:** `ai-mode-a-eshopy.mdx:157`, `ai-seo-migrace-redesign.mdx:174`, `hasmerchantreturnpolicy-schema.mdx:157`, `interni-prolinkovani-pro-ai.mdx:169`, `nakupovani-pres-ai.mdx:121`, `produktovy-feed-gtin.mdx:173` zůstávají v rámci vrstev a výstupů `zdroje/audit.ts:233–277, 296–328`. Kontrola produktových a kategoriálních textů je výslovně v `:262`, zdroje AI odpovědí v `:241`, indexace a kanonické adresy v `:252`. Nejde o nově domyšlené služby.
- **Výslovné výluky:** článek o migraci správně říká, že audit přesměrování nekontroluje; článek o feedu správně vylučuje produktový feed. Ve zbytku celých 21 článků jsem nenalezl opačný příslib navázaný na tento produkt. Obecné návody ke kontrole feedu, přesměrování či odkazů nejsou nabídkou jejich kontroly v placeném auditu.
- **Monitoring — všech pět zmínek:** `ai-seo-b2b.mdx:30` včetně FAQ ve frontmatteru, `blokovat-ai-odpovedi-gsc.mdx:182`, `gsc-ai-segmenty-mereni.mdx:239`, `mereni-ai-mode-limity.mdx:161`, `roi-ai-seo.mdx:159` obsahují „na poptávku“ a neslibují měsíční frekvenci ani dodání reportu.
- **Konzultace:** v celém korpusu není „nezávaz…“. Dvě zbývající zmínky o konzultaci (`aio-strategie.mdx:116` a `caste-chyby-v-seo-2026-update.mdx:269`) jsou obecný kontext, nikoli odstraněná nabídka. Meeting 30–60 minut jako součást zaplaceného auditu je výslovně doložený v `audit.ts:326–327, 360–362` a není zbytkem zakázané konzultace.
- **Ceny a výstupy:** Audit AI viditelnosti za 3 600 Kč bez DPH a Pack za 1 490 Kč včetně DPH odpovídají `audit.ts:99–100` a `pack.ts:61–70`. Prioritní tabulka, 30denní plán, termín do pěti pracovních dní od úhrady a navazující nacenění implementace mají oporu v `audit.ts:306–327, 354–362, 506–507`.
- **Návaznost po mazání:** kontrolované závěrečné sekce zůstaly s uvozovacím textem a obsahem. Nenalezl jsem seznam bez uvození ani vyprázdněný nadpis po odstraněné konzultaci. V `seo-nastroje-2026.mdx:210–215` nové uvození zachovává smysl seznamu.
