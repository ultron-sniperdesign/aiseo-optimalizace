# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

**1 [BLOCKER], 6 [WARNING], 2 [TIP].** Audit druhého kola k 30. 11. 2026: jazyk, struktura, citovatelnost, SEO, CTA a kontrola vypořádání prvního kola. Posouzen je celý `clanek.mdx`, včetně frontmatteru a textových vlastností komponent, a výsledné znění zachycené přidanými řádky v `zmeny-navazujici-clanky.diff`. Odstraněné řádky diffu nejsou považovány za přetrvávající vady.

Fakta nebyla znovu plošně auditována; věcný nález níže se týká podmínky z prvního kola, která v závěru stále chybí. Podklady tvoří výhradně dodané soubory. Web ani externí API nebyly použity. Článek a podklady zůstaly beze změny.

## Nálezy

### 1. [BLOCKER] V závěru zůstal samotný `Disallow` bez podmínky `Disallow: /`

**Místo:** `clanek.mdx:123`.

**Citace:** „Jestli pro něj nastavit `Disallow`, je jiná otázka. Podle partnerské nápovědy tím zakážete použití obsahu v rámci Seznam AI a Seznam z tohoto kanálu přestane přivádět uživatele.“

**Vada:** Závěr spojuje důsledek odhlášení celého webu pouze s názvem direktivy. Chybí hodnota `/`, která je součástí doloženého zákazu celého webu. Samotné slovo `Disallow` neurčuje rozsah zákazu. Úplný příklad výše je správně, ale závěrečný pokyn jej musí zachovat také. Jde o zbytek problému s podmínkami a rozsahem odhlášení z nálezů 1 a 3 prvního kola, nikoli o požadavek na nové ověřování platformy. Vypořádání č. 3 proto není úplné.

**Přesné nové znění celého odstavce:**

> Pokud chcete ze Seznam AI odhlásit celý web, nastavte v robots.txt pro `Seznam-Extended` pravidlo `Disallow: /`. Podle partnerské nápovědy tím zakážete použití obsahu v rámci Seznam AI a Seznam z tohoto kanálu přestane přivádět uživatele.

Opora už je v dodaném `zdroje/vyhledavani-zakaz-tvorby-ai-odpovedi.txt:18–35` a v tabulce podmínek v `research.md`. Stejná podmínka je správně uvedena v `answer`, FAQ 2–3 a těle na ř. 48–53 a 63; tam nález neopakuji.

### 2. [WARNING] Titulek vydává chybějící samostatné pravidlo za nedostatek

**Místa:** `clanek.mdx:2,55`; souvislost s úvodem na ř. 40.

**Citace:** „Seznam-Extended: AI robot, co vám chybí v robots.txt“; „Že jde o snadno přehlédnutelnou věc, si dovolíme doložit na sobě… `Seznam-Extended` v něm nebyl.“

**Vada:** Titulek a vlastní příklad stavějí na dojmu opomenutí. Článek přitom na ř. 121 správně říká, že samostatné pravidlo není nutné, pokud zamýšlený přístup určuje obecná skupina. Ani popsaný vlastní robots.txt proto nedokládá chybu v nastavení. Pro čtenáře titulku je sdělení zavádějící. Jde o nesoulad titulku a argumentace s již opraveným tělem, nikoli o problém délky titulku.

**Přesné nové znění `title` — 50 znaků:**

```yaml
title: "Seznam-Extended: blokace AI robota a její důsledky"
```

**Přesné nové znění odstavce na ř. 55:**

> Na našem webu k 30. 11. 2026 samostatné pravidlo pro `Seznam-Extended` není. Vztahuje se na něj skupina `User-agent: *`, která povoluje obsah s výjimkou cest `/_review/` a `/download/`. Soubor tedy přístup k hlavnímu obsahu dovoluje; skutečné načítání robotem jsme tím neověřili. Při kontrole podle [návodu pro AI roboty](/blog/ai-crawler-robots-txt/) ověřte, zda pravidla odpovídají vašemu rozhodnutí i pro Seznam-Extended.

Úvod související s tímto problémem řeší nález 5. `seoTitle` není kvůli této opravě nutné měnit.

### 3. [WARNING] První H2 neříká, že položky v robots.txt jsou alternativy

**Místo:** `clanek.mdx:44`.

**Citace:** „Jak Seznam-Extended zablokujete — **tři položky v robots.txt nebo nosnippet**“.

**Vada:** Při skenování může nadpis působit jako pokyn přidat tři položky. Tělo správně říká, že stačí jedna. V H2 musí být tato pointa vidět přímo. Samotné formátování `<span class="hl">` a `<strong>` je v pořádku.

**Přesné nové znění:**

```mdx
## Odhlášení ze <span class="hl">Seznam AI</span> — <strong>v robots.txt stačí jedna ze tří položek</strong>
```

Možnost přes `nosnippet` zůstává vysvětlena v těle s rozsahem konkrétní stránky a dopadem na její úryvek. Není nutné všechny možnosti vměstnat do H2.

### 4. [WARNING] Krátká odpověď uvádí vedlejší účinek `nosnippet`, ale její hlavní účinek nechává implicitní

**Místo:** `clanek.mdx:5`.

**Citace:** „Meta značka nosnippet pro SeznamBota v hlavičce stránky vypíná **i** její textový úryvek ve Vyhledávání.“

**Vada:** Čtenář samostatné odpovědi se nedozví, k jakému hlavnímu účinku se připojuje „i“. Předchozí věta popisuje jiný postup přes robots.txt; výslovné sdělení, že meta značka vyřazuje obsah dané stránky z AI odpovědí, chybí. Nezpochybňuji již doplněné podmínky z prvního kola: cílení na SeznamBota, hlavička stránky i dopad na úryvek jsou nyní uvedeny správně. Jde o srozumitelnost samostatného shrnutí.

**Přesné nové znění `answer` — 60 slov při počítání podle mezer:**

```yaml
answer: "Seznam-Extended je AI robot Seznamu. Podle nápovědy celý web z AI odpovědí vyřadíte pravidlem Disallow: / pro Seznam-Extended, AI nebo MachineLearning v robots.txt. Meta značka nosnippet pro SeznamBota v hlavičce stránky vyřadí stránku z AI odpovědí a vypne její textový úryvek ve Vyhledávání. Partnerská nápověda při odhlášení přes Seznam-Extended uvádí konec návštěv ze Seznam AI. Stav k 30. 11. 2026."
```

Definiční začátek i rozsah 40–60 slov jsou už v původní verzi splněny; délka není nález.

### 5. [WARNING] Úvod místo prohloubení odpovědi odkazuje dopředu a plete význam „to první“

**Místa:** `clanek.mdx:40–42`.

**Citace:** „…jak zjistíte o pár odstavců níž“; „Tenhle text neřeší…“; „Jde v něm o tři praktické věci: jak robota zablokujete, co vás to stojí a z jakých zdrojů… Jestli hledáte to první — jakou roli má Seznam na trhu a kdy do něj investovat…“

**Vada:** „To první“ gramaticky odkazuje k blokaci robota, ale pokračování mluví o roli Seznamu na trhu. Prvních přibližně 100 slov navíc z velké části vymezuje článek a odkazuje na pozdější text. Krátká odpověď už důsledek odhlášení shrnula; úvod ji má rozvinout konkrétním rozhodovacím krokem. Domněnka, že čtenáři i autorům „chybí rozhodnutí“, se z předloženého robots.txt nedá vyčíst.

**Přesné nové znění obou úvodních odstavců:**

> Seznam-Extended se řídí pravidly v robots.txt. Při jeho kontrole nejdřív zjistěte, zda se na něj vztahuje samostatná skupina, nebo obecná skupina `User-agent: *`. Chybějící samostatné pravidlo ještě neznamená problém: rozhodující je, zda výsledný přístup odpovídá tomu, co chcete Seznamu dovolit. Na našem webu obecná skupina povoluje hlavní obsah a zakazuje dvě cesty; konkrétní nastavení rozebíráme níže.
>
> Teprve potom rozhodujte o případné blokaci. Zvažte přínos návštěv ze Seznam AI, ne veškerou návštěvnost ze Seznamu. Tento článek vysvětluje možnosti odhlášení, jejich důsledky a doložené zdroje Seznam AI. Roli Seznamu na trhu a rozhodování o investici do něj rozebírá [Seznam.cz a AI vyhledávání](/blog/seznam-cz-ai-vyhledavani/).

### 6. [WARNING] Několik FAQ odpovědí se opírá o otázku nebo o předchozí položku

**Místa:** `clanek.mdx:23,25,27,29,32–33`.

**Citace:** „Je to označení robota…“; „Nápověda Vyhledávání uvádí v robots.txt pravidlo…“; „Seznam to říká přímo… U uvedeného Disallow: /…“; „U zákazu v robots.txt…“; otázka „Čím Seznam AI běží?“ a odpověď začínající „Nejčastější dotazy v nápovědě… uvádějí kombinaci vlastního modelu…“.

**Vada:** Při odděleném čtení chybí v prvních větách téma nebo přesné označení zákazu. „U uvedeného“ navíc odkazuje mimo samostatnou odpověď. První FAQ třikrát obměňuje tutéž definici. Otázka „Čím… běží?“ má nepřirozenou českou vazbu. FAQ o zdrojích na ř. 31 je samostatně srozumitelné a není třeba je kvůli tomuto nálezu měnit.

**Přesné náhrady:**

**FAQ 1, celé `a`:**

> Seznam-Extended je robot, kterým Seznam sbírá obsah pro své AI služby včetně Seznam AI. V souboru robots.txt má vlastní označení robota, tedy user-agent, a řídí se pravidly, která pro něj na webu nastavíte.

**FAQ 2, pouze první věta `a`; zbytek odpovědi ponechat:**

> Web ze Seznam AI podle nápovědy Vyhledávání odhlásíte pravidlem `Disallow: /` pro kterýkoli z user-agentů `Seznam-Extended`, `AI` nebo `MachineLearning` v robots.txt; takový zákaz platí pro celý web.

**FAQ 3, celé `a`:**

> Po odhlášení celého webu přes Seznam-Extended pravidlem Disallow: / přestane Seznam podle partnerské nápovědy používat jeho obsah v Seznam AI a přivádět z tohoto kanálu uživatele. Dopad na běžné výsledky Vyhledávání z tohoto vyjádření neplyne.

**FAQ 4, celé `a`:**

> Dopad zákazu Seznam-Extended pomocí Disallow: / v robots.txt na běžné výsledky Vyhledávání dokumentace neřeší; popisuje použití obsahu v Seznam AI. Meta značka nosnippet pro SeznamBota v hlavičce konkrétní stránky podle nápovědy vyřadí její obsah z AI odpovědí a vypne její textový úryvek ve výsledcích Vyhledávání. Pokud je pro vás dopad zásadní, ověřte si ho přímo u Seznamu.

**FAQ 6, nové `q`:**

> Na jakých modelech Seznam AI běží?

**FAQ 6, celé `a`:**

> Seznam AI podle Nejčastějších dotazů v nápovědě k 30. 11. 2026 kombinuje vlastní model Seznamu SeLLMa a open-source model Gemma. Zpráva Seznamu z 11. 11. 2026 uvádí start služby v roce 2025 na GPT-4o mini a výhradně interní provoz modelů od začátku léta 2026. SeLLMa 3 vyšla týden před meetupem konaným 3. 11. 2026; její nasazení v Seznam AI zpráva výslovně nepotvrzuje.

Zpětné apostrofy v návrzích pro FAQ jsou pouze vyznačení technických řetězců; při vložení do YAML řetězců použijte stejný způsob zápisu jako v ostatních FAQ. Uvozovky ohraničující YAML hodnoty jsou syntaxe, nikoli česká typografie.

### 7. [WARNING] Výčet podmínek a opakovaná výhrada k modelu brzdí čtení

**Místa:** `clanek.mdx:77,85–92,100–107`.

**Citace:** odstavec od „Firmy.cz a Sreality.cz tak nápověda jednou řadí…“ po „…nelze přímo ovlivňovat nebo koupit“; opakování „její nasazení v Seznam AI zpráva výslovně nepotvrzuje“ / „Jestli Seznam AI už běží na SeLLMě 3…“ / „vydání SeLLMy 3 samo nepotvrzuje její nasazení…“; v kartě 04 `fix="Zaměřte se na dostupnost obsahu a kritéria výběru zdrojů."` a téměř stejná závěrečná věta obsahu karty.

**Vada:** Na ř. 77 se v jednom odstavci střídá rozpor ve výčtech, původ výstupu, kritéria výběru a reklama. Historie modelu a karty pak opakují výhrady i doporučení. Atribuce jsou potřebné; problémem je jejich uspořádání a opakování, nikoli samotná opatrnost. Níže uvedené změny zachovávají opravy prvního kola.

**A. Přesné nové znění ř. 77, rozdělené do tří odstavců:**

> Firmy.cz a Sreality.cz uvádí nápověda jednou jako napojené a podruhé jako budoucí zdroje. Technické podmínky Vyhledávání popisují původ výstupu obecněji: zejména výsledky Vyhledávání, obsah služeb Seznamu a zdroje jazykového modelu.
>
> Seznam AI podle těchto podmínek vybírá zdroje zejména podle relevance k dotazu, aktuálnosti, jazykové a věcné souvislosti s dotazem, dostupnosti a kvality zdroje, dostupnosti strukturovaných nebo ověřených dat a technické možnosti jejich využití.
>
> Do výstupu mohou vstoupit i informace ze sponzorovaných výsledků nebo jiného reklamního obsahu, pokud jsou relevantní k dotazu uživatele. Platba za reklamu zahrnutí nezaručuje; výstup Seznam AI nelze přímo ovlivňovat ani koupit.

Podmínku relevance ani žádné kritérium výběru nevypouštět. Nové H3 nejsou pro takto krátké odstavce nutné.

**B. Přesné nové znění bodu „Listopad 2026“ na ř. 89:**

> - **Listopad 2026:** zpráva Seznamu z 11. 11. popisuje start na GPT-4o mini v roce 2025, plán přechodu na SeLLMu 2 a její doplnění o Gemmu 4 ve variantě MoE kvůli zátěži. Od začátku léta 2026 podle zprávy služba běží výhradně na interně provozovaných modelech. SeLLMa 3 vyšla týden před meetupem konaným 3. 11. 2026; zpráva nepotvrzuje její nasazení v Seznam AI.

**Přesné nové znění ř. 92, bez opakování právě uvedené výhrady:**

> „Interně provozované“ neznamená výhradně vlastní: Gemmu Seznam provozuje u sebe. Při úpravách webu doporučujeme vycházet ze zveřejněných kritérií výběru zdrojů. Jak velký vliv má oproti nim volba modelu, z dostupných podkladů nevíme.

**C. Karta 02: přesné nové znění `fix`, obsah karty ponechat:**

```mdx
fix="Zvažte přínos návštěv ze Seznam AI; nezaměňujte je s celkovou návštěvností ze Seznamu."
```

Tím odpadá úřední vazba „jejich velikost nedokládá“ a zůstává rozlišení obou kanálů z prvního kola.

**Karta 04: přesné nové znění `title`, `fix` a obsahu:**

```mdx
<Mistake num="04" title="Odkládat úpravy webu kvůli nejistotě o modelu" fix="Začněte dostupností obsahu a zveřejněnými kritérii výběru zdrojů.">
  Zpráva z meetupu nepotvrzuje nasazení SeLLMy 3 v Seznam AI. Přístup k obsahu a zveřejněná kritéria výběru zdrojů ale můžete zkontrolovat už teď.
</Mistake>
```

Takto karta pojmenovává praktickou chybu a zachovává doporučení. Nevrací nedoložený závěr, že zdroje mají větší vliv než model.

### 8. [TIP] Odkaz v navazující opravě lze pojmenovat podle cíle

**Místo:** `zmeny-navazujici-clanky.diff:44`, výsledné znění v článku `jak-se-dostat-do-ai-odpovedi`.

**Citace:** „Podíl Seznamu v českém vyhledávání rozebírá [samostatný článek](/blog/podil-seznamu-v-ceskem-vyhledavani/).“

**Vada:** Kontext je srozumitelný, ale samotný popisek odkazu neříká téma. Jde o malé zlepšení při skenování a čtení seznamu odkazů. Odstranění nedoloženého „desetibodového“ rozdílu je vyřešeno a znovu je nevytýkám.

**Přesné nové znění poslední věty:**

```md
Více k tomuto tématu najdete v článku o [podílu Seznamu v českém vyhledávání](/blog/podil-seznamu-v-ceskem-vyhledavani/).
```

### 9. [TIP] Tabulka zdrojů nemá přímé odkazy na porovnávané dokumenty

**Místa:** `clanek.mdx:73–75`; souvislost se souhrnným seznamem zdrojů na ř. 131.

**Citace:** „Nejčastější dotazy v nápovědě Seznam AI (k 30. 11. 2026)“; „Tisková zpráva Seznamu (15. 10. 2026)“; „Stránka Co je Seznam AI v nápovědě (k 30. 11. 2026)“.

**Vada:** Jde o srovnání tří konkrétních dokumentů, ale čtenář žádný neotevře přímo z tabulky. Nežádám nový zdroj ani další měření; všechny tři URL jsou v dodaných exportech.

**Přesné nové znění levých buněk tabulky; pravé buňky ponechat:**

```md
[Nejčastější dotazy v nápovědě Seznam AI](https://o-seznam.cz/napoveda/seznam-ai/nejcastejsi-dotazy/) (k 30. 11. 2026)
```

```md
[Tisková zpráva Seznamu](https://blog.seznam.cz/2026/10/seznam-ai-propojuje-dalsi-sluzby-seznamu-vyuziva-ho-uz-vice-nez-pul-milionu-uzivatelu-tydne/) (15. 10. 2026)
```

```md
[Co je Seznam AI v nápovědě](https://o-seznam.cz/napoveda/seznam-ai/co-je-seznam-ai/) (k 30. 11. 2026)
```

## Co je v pořádku

- **SEO délky:** `title` 52 znaků, `seoTitle` 58 znaků, `description` 160 znaků včetně mezer. Vše v požadovaných limitech; klíčové slovo Seznam-Extended stojí na začátku obou titulků. Nový návrh `title` má 50 znaků.
- **Krátká odpověď:** současných 59 slov při počítání podle mezer, definiční začátek, žádná úvodní negace. Požadovaná oprava se týká jen explicitního významu věty o meta značce.
- **Nadpisy:** všech sedm H2 obsahuje `<span class="hl">` i `<strong>`. H3 v souboru nejsou, takže pravidlo prostého textu u H3 není porušeno a není důvod je uměle přidávat.
- **Slovník a typografie:** mechanický průchod dodaným slovníkem v74 přes existující `jazyk-check.py` našel v `clanek.mdx` **0 nálezů** při 276 kontrolovaných pravidlech. Ruční průchod nenašel zakázané marketingové sliby ani chybné české uvozovky v próze. Názvy robotů, modelů, technické identifikátory a syntaktické uvozovky nejsou překladový ani typografický problém.
- **Interní odkazy:** vedou tematicky na širší článek o Seznamu, pravidla pro AI roboty, související platformy, klasické SEO, měření návštěv a produkt. Navazující odkaz „robotovi Seznam-Extended a zdrojích Seznam AI“ už odpovídá zaměření cílového článku. Živá dostupnost cílů nebyla bez webu ověřována.
- **Slug:** `seznam-asistent-sellma` odráží původní publikovaný článek. Samotný posun zaměření při refreshi není důvodem měnit zavedenou URL; změnu slugu nepožaduji.
- **CTA na ř. 129:** konkrétní produkt **Audit AI viditelnosti**, cíl `/audit/`, **3 600 Kč bez DPH** mimo text odkazu. Kontrola přístupu Seznam-Extended, údajů na Firmy.cz a ruční test na vzorku dotazů odpovídají `zdroje/audit.ts`, zejména produktovým údajům na ř. 53–74 a FAQ na ř. 486–487. CTA neslibuje implementaci, automatické měření Seznam AI ani zaručené doporučování. Oprava CTA není nutná.

## Stav vypořádání kola 1

Kontrola zahrnula frontmatter, všechna FAQ, tělo, tabulku zdrojů, oba bloky `Insight`, všechny karty `Mistake` včetně `title` a `fix`, závěr a přidané řádky navazujícího diffu.

| Bod ve vypořádání | Výsledek kontroly |
|---|---|
| 1 — podmínky v `answer` | **Zapracováno v označeném místě:** ř. 5 obsahuje `Disallow: /`, SeznamBota, hlavičku stránky a dopad na úryvek. Zbytek obdobného problému v závěru zachycuje nález 1 tohoto auditu; samostatnou srozumitelnost `answer` řeší nález 4. |
| 2 — výjimky vlastního robots.txt a limit ověření | **Zapracováno:** ř. 55 jmenuje `/_review/` a `/download/` a odděluje povolení přístupu od ověřeného načtení robotem. Bezvýjimečné povolení celého webu už netvrdí. |
| 3 — rozsah zákazu a zobecnění na jiné platformy | **Částečně zapracováno:** FAQ 2–4 a ř. 53, 63 a 65 rozlišují celý web, konkrétní stránku i jiné platformy. V závěrečném pokynu na ř. 123 ale zůstalo samotné `Disallow` bez `/`; viz [BLOCKER] 1. |
| 4 — relevance sponzorovaných informací | **Zapracováno:** ř. 77 výslovně zachovává relevanci k dotazu, nezaručené zahrnutí po zaplacení i nemožnost výstup přímo ovlivnit nebo koupit. V novém řádku navazujícího diffu se netvrdí, že sponzorovaný obsah bude zahrnut; je tam jen nezaručené zahrnutí po zaplacení. |
| 5 — Gemma 4 MoE, interní provoz a SeLLMa 3 | **Zapracováno:** ř. 89 obsahuje Gemmu 4 MoE, provoz od začátku léta 2026 a datum meetupu; FAQ 6 i karta 04 zachovávají nejistotu o nasazení SeLLMy 3. Ř. 92 odlišuje interní provoz od původu modelu. Nový řádek 37 diffu uvádí SeLLMu i Gemmu. |
| 6 — nedoložený relativní vliv zdrojů a modelu | **Zapracováno:** úvod sekce zdrojů, H2 o modelu, ř. 92 i `fix` a obsah karty 04 používají doporučení nebo přiznávají neznalost. Starý srovnávací claim nezůstal. Stylistickou úsporu řeší nález 7, nikoli opakovaný faktický nález. |
| 7 — návštěvnost Seznamu versus Seznam AI | **Zapracováno:** karta 02 v `fix` i obsahu rozlišuje kanály. Tělo ani FAQ nevydávají veškerou návštěvnost ze Seznamu za ztrátu po odhlášení z AI. |
| 8 — nepodložené zúžení monetizace na weby v Newsfeedu | **Zapracováno:** ř. 115 ponechává shodu reklamních parametrů a výslovně nevykládá podmínky zapojení. Tvrzení o převládající skupině webů nezůstalo. |
| 9 — tržní podíl a desetibodový rozdíl | **Zapracováno:** závěr už neargumentuje „nezanedbatelným“ podílem; přidaný řádek 44 diffu neobsahuje „deset bodů“. Ř. 121 správně připouští obecnou skupinu robotů. Nesoulad titulku s tímto vysvětlením je samostatný jazykový nález 2. |

**Dva body „Nezapracováno + důvod“:**

- **Ponechání věty o nápovědě k optimalizaci přijímám:** nově dodané `zdroje/vyhledavani-optimalizace.txt`, části „Cílová skupina uživatelů“ a „Obsah stránky“, přímo dokládají psaní pro uživatele, doporučení nevkládat text do obrázků i nezahlcovat text klíčovými slovy.
- **Nedoplnění věty o pořadí zdrojů přijímám:** nové znění navazujícího odstavce netvrdí shodné pořadí s Vyhledáváním a seznam kritérií výběru je úplný, takže nejde o vynechanou podmínku některého jeho tvrzení; samotná preference kratší opravy by jinak důvodem nebyla.

**Nejasnosti a limity:** plné soubory dvou navazujících článků ani vykreslená stránka a implementace komponent nejsou dodány, takže kontrola navazujících článků platí pro výsledné znění v diffu a kontrola vzhledu pro strukturu MDX. Ostatní jejich části, skutečné přístupy robotů a chování rozhraní tímto auditem ověřeny nejsou. Rozpory ve výčtech služeb a nejistota o nasazení SeLLMy 3 zůstávají v článku přiznané; nové ověřování těchto faktů nebylo předmětem kola 2. Bez otevřených otázek vyžadujících odpověď uživatele.
