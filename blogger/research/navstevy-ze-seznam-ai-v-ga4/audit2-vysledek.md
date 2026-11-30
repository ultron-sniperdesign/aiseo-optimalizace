# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit kola 2 k 30. 11. 2026: jazyk, struktura, citovatelnost, SEO, CTA a kontrola vypořádání kola 1. **2 nálezy [BLOCKER], 7 [WARNING], 2 [TIP].** Dva blockery jsou zbytky vad označených za zapracované v prvním kole. Ostatní faktografii znovu neaudituji.

Posouzen je celý `clanek.mdx`, včetně frontmatteru, všech šesti odpovědí FAQ, obou tabulek, Stepperu, Insightu a všech karet Mistake včetně vlastností `title` a `fix`. Čísla řádků níže odkazují na dodaný, nezměněný soubor. Podklady: `vyporadani.md`, `audit1-vysledek.md`, `research.md`, `JAZYK_SLOVNIK.md` v74, `05-messaging-a-tonalita.md` a `zdroje/audit.ts`. Web ani externí API nebyly použity.

## Nálezy

### 1. [BLOCKER] Krátká odpověď stále definuje návštěvu ze Seznam AI podle údajně chybějícího kanálu

**Místo a citace:** `clanek.mdx:5`, `answer`: „Návštěva ze Seznam AI je v GA4 relace bez vlastního kanálu.“

**Vada:** Zbytek nálezu 1 z kola 1. Formulace „bez vlastního kanálu“ zachovává kategorický rámec, který měla oprava odstranit. Není definicí původu návštěvy a nerozlišuje samostatný kanál pojmenovaný po Seznamu od zařazení do společného kanálu AI Assistant. Následující pozorování z jednoho exportu takovou obecnou definici nedokládá. Opatrnější FAQ ani shrnutí neopraví samostatně vykreslovaný `answer`.

**Přesné nové znění celé hodnoty `answer` (49 slov):**

> Návštěvnost ze Seznam AI tvoří návštěvy webu po přechodu z AI funkcí Seznamu. Export GA4 e-shopu MEGA DETAIL za 1. 9.–29. 11. 2026 jejich počet neurčuje: v kanálu AI Assistant nebyl zdroj obsahující „seznam“, médium ppd odpovídá příkladu šablony Firmy.cz a význam média sum jsem v prověřené nápovědě nenašel.

Začíná kladnou definicí, dává samostatný smysl a odděluje skutečný původ návštěvy od toho, co export dokládá. Současně napravuje větu o médiu `sum` popsanou v nálezu 2; do `answer` se zapracuje jediná společná oprava.

### 2. [BLOCKER] Dvě místa znovu vydávají omezené zjištění za jistotu

**Místa a citace:**

- `clanek.mdx:5`, `answer`: „médium sum nápověda Seznamu nevysvětluje“.
- `clanek.mdx:43`, první odstavec: „prokliky přes šablonu Firmy.cz“.

**Vada:** Zbytky nálezu 9 z kola 1, označeného za zapracovaný. První věta opět tvrdí, co v nápovědě není, místo doloženého „vysvětlení jsem nenašel“. Druhá v naměřených datech znovu deklaruje prokázaný původ prokliku, přestože tabulka na řádku 62 a sekce o `ppd` správně uvádějí pouze shodu s příkladem šablony. Podle pravidla tohoto kola mají ponechané zbytky zapracované vady závažnost [BLOCKER], i když původní nález byl [WARNING].

**Oprava `answer`:** společné přesné znění v nálezu 1.

**Přesné nové znění obou úvodních odstavců na řádcích 43–45:**

> V exportu GA4 e-shopu MEGA DETAIL za 1. 9.–29. 11. 2026 je pět kombinací zdroje a média se Seznamem v názvu. Čtyři patří do kanálu organického vyhledávání (`Organic Search`), pátá zachycuje naše kampaně v Skliku. Organické vyhledávání zde zahrnuje i webovou poštu Seznamu: přinesla šest nákupů, zatímco kombinace seznam / organic pět. Samotný součet tohoto kanálu proto nevystihuje výkon výsledků vyhledávání.
>
> Následující tabulka rozlišuje naměřené hodnoty od jejich výkladu podle nápovědy Firmy.cz, Seznamu a Googlu. Ukazuje také, co zůstává neověřené a jak Seznam rozdělit vlastní skupinou kanálů. Data jsem získal přes GA4 Data API. Jde o ilustraci z jednoho e-shopu, ne o srovnávací hodnotu pro jiné weby.

Úprava odstraňuje nedoložený původ `ppd` z úvodu a současně řeší jeho opakování s krátkou odpovědí. Prvních přibližně 100 slov těla nově rozvíjí konkrétní důsledek pro čtenáře. Výklad `ppd`, `sum` a absence zdroje v AI Assistant zůstává v `answer` a příslušných sekcích; nemusí se znovu vyjmenovat hned pod ním.

### 3. [WARNING] Některé odpovědi FAQ nejsou sebestačné bez otázky a kontextu článku

**Místa a citace:**

- `clanek.mdx:29`, FAQ 3: „V prověřené nápovědě … jsem vysvětlení média sum nenašel. V GA4 našeho e-shopu…“ — odpověď sama nepojmenuje zdroj `search.seznam.cz` ani e-shop.
- `clanek.mdx:33`, FAQ 5: „V našich datech zařadil GA4 relace…“ — chybí identifikace dat a období, přestože jde o konkrétní pozorování.
- `clanek.mdx:35`, FAQ 6: „Vlastní skupinou kanálů, kterou … založí uživatel…“ — větný fragment odkazuje na otázku; neříká samostatně, co má čtenář oddělit.

**Přesné nové znění odpovědi FAQ 3:**

> Význam kombinace search.seznam.cz / sum v GA4 neznám; v prověřené nápovědě Seznam Partner a Firmy.cz ani v dalších podkladech jsem vysvětlení média sum nenašel. V GA4 e-shopu MEGA DETAIL se objevuje od července 2025, má kampaň (organic) a v ručním klíčovém slově (utm_term) obsahuje text připomínající hledaný dotaz. Samotné médium sum proto nepovažujte za doložený ukazatel návštěv ze Seznam AI.

**Přesné nové znění odpovědi FAQ 5:**

> V exportu GA4 e-shopu MEGA DETAIL za 1. 9.–29. 11. 2026 patřily relace ze zdroje email.seznam.cz s médiem referral do kanálu organického vyhledávání. Přesný důvod z dostupné nápovědy nevyčtu. Tyto relace lze oddělit vlastní skupinou kanálů s podmínkou na zdroj email.seznam.cz.

**Přesné nové znění odpovědi FAQ 6:**

> Návštěvy ze Seznamu lze v GA4 oddělit vlastní skupinou kanálů. Podle nápovědy ji vytvoří uživatel s rolí Editor nebo vyšší na úrovni služby zkopírováním existující skupiny. Kanály pro Seznam s podmínkami na zdroj, médium nebo název kampaně zařaďte před všechny kanály, které by stejné relace zachytily: rozhoduje první shoda. V podporovaných přehledech lze skupinu použít zpětně na dostupná data.

Tím se nemění vypořádání faktických nálezů 4 a 5: pravidlo první shody i omezení zpětného použití zůstávají zachována.

### 4. [WARNING] Sekce o šabloně Firmy.cz mísí vysvětlení proměnných, výjimky a závěr do jednoho odstavce

**Místo a citace:** `clanek.mdx:77`: „Proměnná ##ZDROJ## se nahradí službou… ##TYP## je typ stránky… ##NAZEV## kategorie… a ##ID## číslo provozovny; bez hodnoty…“; `clanek.mdx:82`, Insight: „Šablona může v parametru utm_term předat hledanou frázi, kategorii nebo jejich kombinaci…“

**Vada:** Opravené podmínky jsou přítomné. Čtenář ale musí z dlouhého souvětí rozlišit čtyři proměnné a pak čte část vysvětlení znovu v Insightu. To zhoršuje orientaci právě v nejtechničtější části článku. Jde o členění a opakování, nikoli nový nález proti funkci šablony.

**Přesné nové znění odstavce na řádku 77:**

```mdx
Šablona používá čtyři proměnné:

- `##ZDROJ##`: služba, ze které uživatel přišel — firmy.cz, mapy.com, search.seznam.cz, seznam.cz, sreality.cz nebo sauto.cz.
- `##TYP##`: typ stránky — kategorie, hledání nebo hledání v kategorii.
- `##NAZEV##`: kategorie, hledaná fráze nebo jejich kombinace.
- `##ID##`: číslo provozovny.

Pokud hodnota chybí, podle nápovědy se dosadí text „nic“. Kombinace média ppd a kampaně firmy.cz s číslem provozovny odpovídá příkladu šablony. Hodnoty parametrů si ale firma volí sama: nejsou jednoznačným důkazem původu prokliku ani označením AI.
```

**Přesné nové znění obsahu Insightu; atributy zachovat:**

> Podle nápovědy se změna šablony na Firmy.cz a ve vyhledávání Seznamu projeví během desítek minut, na Sreality.cz a Sauto.cz dvakrát denně. První dny po nasazení data kontrolujte. U části relací v našem exportu ruční klíčové slovo chybí.

Odstavec na řádku 79 s 66 relacemi a rozlišením `(not set)` ponechat. Výchozí „nic“ ve specifikaci se nesmí sloučit s chybějící hodnotou v GA4.

### 5. [WARNING] Odstavec o médiu sum nemá čitelně oddělený závěr, časovou řadu a příklady

**Místo a citace:** `clanek.mdx:87`, od „V prověřených podkladech…“ po „závady ford kuga“.

**Vada:** V jediném odstavci následuje rozsah hledání, neznámý význam, hranice časové řady, počet relací, neúplný listopad a dotazy z jiného období. Podmínky z kola 1 jsou správně zachované, ale čtenář musí sám hledat hranice mezi důkazem a příkladem.

**Přesné nové znění odstavce, rozdělené do tří částí:**

> V prověřené nápovědě Seznam Partner, Firmy.cz a GA4 jsem vysvětlení média sum nenašel. Jeho význam proto neznám a nepovažuji ho za doložený ukazatel návštěv ze Seznam AI.
>
> V časové řadě od 1. 1. 2025 do 29. 11. 2026 se sum poprvé objevilo v červenci 2025. Od té doby má celkem 139 relací, v jednotlivých měsících 0 až 20. Listopad 2026 je zachycen jen do 29. 11. Relace mají kampaň „(organic)“.
>
> Příklady ručních klíčových slov pocházejí z exportu za 1. 1.–29. 11. 2026. Připomínají hledané dotazy, často celé otázky: „Ztrácí se voda v autě“, „benzín optimal 95 složení“, „závady ford kuga“.

Historický odstavec na řádku 89 zachovat včetně podmínek výběru dotazů a upozornění, že nejde o ověření pro listopad 2026. Není důvod znovu otevírat vyřešený nález 6 z kola 1.

### 6. [WARNING] V partnerské sekci znamená „kanál“ dvě různé věci a podmínky jsou zbytečně nahuštěné

**Místo a citace:** `clanek.mdx:93`: „Odkazy z těchto kanálů mají zdroj a médium … a kanál určuje kampaň“; `clanek.mdx:101`: „Při první návštěvě … aby je mohl přečíst skript Seznam SSP, a nápověda vyžaduje…“

**Vada:** V článku o kanálech GA4 může čtenář „kanál určuje kampaň“ číst jako pravidlo zařazení do skupiny GA4. Autor zde popisuje distribuční službu Seznamu; zařazení partnerských relací v GA4 sám označuje za neověřené. Následující souvětí navíc spojuje dva technické požadavky. Podmínky jsou po prvním kole doplněné správně; je třeba zpřehlednit jejich podání.

**Přesné nové znění druhé věty na řádku 93:**

> Odkazy z těchto distribučních služeb mají zdroj a médium `utm_source=www.seznam.cz&utm_medium=seznam_distribuce`. Konkrétní službu rozlišuje hodnota parametru `utm_campaign`:

**Přesné nové znění odstavce na řádku 101:**

> Podle nápovědy platí tento režim pro partnery využívající uvedené distribuční služby. Standardní partner bez těchto služeb postup neimplementuje. Při první návštěvě proklikem ze Seznamu zachovejte UTM v URL, aby je mohl přečíst skript Seznam SSP pro výdej reklamy. Tento skript musí být na stránce dostupný. Takto označeným návštěvníkům zobrazujte pouze reklamu Seznamu.
>
> Předchozí hodnoty, například médium sekce-z-internetu, platily do 31. 5. 2026.

Rozsah služby, zachování UTM při první návštěvě, dostupnost skriptu i omezení reklamy zůstávají výslovné. Navazující odstavec na řádku 103 s omezením vlastních dat zachovat.

### 7. [WARNING] Stepper opakuje atribuce a poslední krok obsahuje několik různých režimů použití

**Místa a citace:** `clanek.mdx:122`: „Podle nápovědy GA4 … nová skupina vzniká kopií existující skupiny“; `clanek.mdx:126`: „Pravidla jdou podle nápovědy stavět…“; `clanek.mdx:134`: „V podporovaných přehledech … i v segmentech a průzkumech. V přehledu cest…“

**Vada:** První popis opakuje nadpis kroku, atribuce se vrací v několika popisech a poslední krok v jedné kartě vysvětluje přehledy, segmenty, průzkumy, publika i primární skupinu. Podmínky neodstraňovat; oddělit provedení kroku od vysvětlení omezení.

**Přesné nové znění věty vložené před Stepper:**

> Postup a jeho omezení vycházejí z nápovědy GA4:

**Přesné nové hodnoty vlastností Stepperu:**

```js
{
  title: "Vytvořte kopii existující skupiny",
  desc: "Potřebujete roli Editor nebo vyšší na úrovni služby. Nová vlastní skupina vzniká zkopírováním existující skupiny.",
},
{
  title: "Přidejte kanály pro Seznam",
  desc: "Pravidla mohou využívat ID a název kampaně, výchozí skupinu kanálů, ruční obsah reklamy, médium, zdroj a platformu zdroje. Klíčové slovo (utm_term) mezi dostupnými poli není.",
},
{
  title: "Seřaďte kanály podle první shody",
  desc: "Kanály pro Seznam dejte před všechny kanály, které by stejné relace zachytily. U našich relací s médii ppd a sum a u webové pošty to znamená i před organické vyhledávání.",
},
{
  title: "Ověřte možnosti zpětného použití",
  desc: "V podporovaných přehledech lze skupinu použít zpětně na dostupná data. Pro publika a primární skupinu platí jiný režim; omezení jsou rozepsaná pod postupem.",
},
```

**Přesné nové znění doplněné bezprostředně pod Stepper; H3 je prostý text:**

```mdx
### Kde lze vlastní skupinu kanálů použít zpětně

- Nová definice se uplatní na dostupná data v podporovaných přehledech, segmentech a průzkumech.
- V přehledu cest ke klíčovým událostem vlastní skupinu použít nelze.
- Změny publik se zpětně neuplatní. Změna definice primární skupiny platí pro budoucí data.
```

Odstavec na řádku 139 o `sessionManualTerm`, neověřeném rozhraní a neslibované dostupnosti stejné historie ponechat. Návrh nezavádí novou cestu administrací ani slib konkrétní obrazovky.

### 8. [WARNING] Část H2 má správné formátování, ale místo pointy jen označení obsahu

**Místa a citace:** `clanek.mdx:105`: „Vlastní skupina kanálů — Seznam rozdělený na části“; `clanek.mdx:165`: „Seznam v GA4 — shrnutí ve třech bodech“.

**Vada:** Oba nadpisy nesou téma, ale sdělení „rozdělený na části“ a počet bodů neřeknou skenujícímu čtenáři hlavní poučení. Nejde o délku H2 ani o chybějící HTML: všechny nynější H2 obsahují požadované `<span class="hl">` i `<strong>`.

**Přesné nové znění obou H2:**

```mdx
## <span class="hl">Vlastní skupina kanálů</span> — <strong>u Seznamu rozhoduje první shoda</strong>

## <span class="hl">Seznam v GA4</span> — <strong>ppd ani sum samy nedokládají návštěvu z AI</strong>
```

### 9. [WARNING] Nadpis první karty zaměňuje konkrétní kombinaci zdroje a média za celý kanál

**Místo a citace:** `clanek.mdx:144`, vlastnost `title`: „Brát celý seznam / organic jako vyhledávání nebo jako AI“.

**Vada:** Opravený text karty a její `fix` se týkají celého kanálu organického vyhledávání, do kterého se v exportu přidává pošta, `ppd` a `sum`. Nadpis ale označuje pouze jednu kombinaci `seznam / organic`. Čtenář, který čte jen titulky karet, tak dostane jiné poučení než z opraveného těla. Vyřešený absolutní výrok o všech zdrojích z nálezu 7 kola 1 znovu nehlásím; problém je v nesouladu nadpisu a textu.

**Přesná nová hodnota `title`:**

> Brát celý kanál organického vyhledávání jako výsledky Seznamu nebo AI

Text karty i vlastnost `fix` ponechat.

### 10. [TIP] Druhý odkaz na stejný článek může přesněji pojmenovat navazující postup

**Místo a citace:** `clanek.mdx:107`: „obecný postup popisuje [článek o měření návštěv z AI v GA4](/blog/ai-navstevnost-konverze/)“.

**Důvod:** Odkaz je relevantní a funkci interního odkazu splňuje. Jeho text ale opakuje popisek z řádku 51, přestože zde má čtenář přejít konkrétně k postupu vytvoření skupiny. `research.md` potvrzuje, že cílový článek tento postup obsahuje.

**Přesné nové znění celého odstavce na řádku 107:**

> Výchozí skupinu kanálů upravit nejde. Obecný [postup vytvoření vlastní skupiny kanálů v GA4](/blog/ai-navstevnost-konverze/) popisuje samostatný článek. Pro Seznam můžete přidat tyto kanály:

První odkaz na řádku 51 ponechat. Nejde o požadavek přidat další odkazy.

### 11. [TIP] CTA může výslovně vyzvat k objednání doložené kontroly připravenosti webu

**Místo a citace:** `clanek.mdx:173`: „Chcete vědět, jestli vás Seznam AI může citovat a posílat návštěvy?“

**Důvod:** Aktuální CTA není faktický blocker: následující věty poctivě vymezují službu a výslovně vylučují měření GA4. Otázka je však širší než konkrétní objednávané kontroly a odkaz je jen jméno produktu bez přímé výzvy. Lze lépe propojit motivaci s rozsahem služby, který dokládá `zdroje/audit.ts:486–487`.

**Přesné nové znění celého závěrečného odstavce:**

> **Chcete ověřit připravenost webu pro Seznam AI?** Objednejte si [Audit AI viditelnosti](/audit/) za 3 600 Kč bez DPH. Audit mimo jiné kontroluje přístup robota Seznam-Extended a správnost firemních údajů na Firmy.cz. Viditelnost v Seznam AI ověřuje ručně na vzorku dotazů. Měření návštěvnosti v GA4 audit neobsahuje.

Kanonický název, cena mimo odkaz, ruční vzorek i vymezení vůči GA4 zůstávají zachovány. Neslibovat počet citací, počet návštěv ani nastavení měření.

## Co je v pořádku

- **SEO pole:** `title` má 53 znaků, `seoTitle` 50 a `description` 150. Vyhovují i přísnějšímu požadavku tohoto běhu na oba titulky. `seoTitle` začíná relevantním spojením „Seznam v GA4“, slug odpovídá tématu a klíčové výrazy působí přirozeně. Není důvod titulky nebo popis zkracovat.
- **Krátká odpověď:** původních 54 slov splňuje délku 40–60. Vady jsou v jejím sdělení, nikoli počtu slov; řeší je společná náhrada v nálezu 1.
- **Slovník a typografie:** v čtenářském textu jsem nenašel zakázané termíny ani manipulační sliby. České uvozovky jsou v pořádku. `Organic Search` a `Paid Search` jsou názvy kanálů, `Insight` název komponenty a `fix` technický atribut; jejich výskyty nejsou jazykové vady. Parametry, identifikátory a názvy služeb nepřekládat.
- **Struktura:** pořadí od dat přes výklad médií k vlastnímu rozdělení a chybám je logické. Všechny H2 mají požadované značky. Stávající článek H3 nemá; samotná absence H3 není vada.
- **CTA:** produkt, odkaz `/audit/`, 3 600 Kč bez DPH i popsané kontroly odpovídají dodanému produktovému souboru. Cena je v textu, mimo odkaz. Text neslibuje měření návštěvnosti v GA4.

## Stav vypořádání kola 1

Ověřeno všech 12 řádků tabulky „Zapracováno“, včetně dalších výskytů stejné vady napříč souborem. **10 nálezů je vypořádáno, 2 jen částečně.** Tabulka níže je kontrola plnění, nikoli další seznam nálezů.

| Nález kola 1 | Stav v dodaném článku | Výsledek kontroly |
|---|---|---|
| 1 — závěr o AI Assistant | Částečně | FAQ 1, tělo i první bod shrnutí mají omezení na export; sekce kanálů říká, že příklady nejsou úplný výčet. V `answer` zůstává obecná definice „relace bez vlastního kanálu“ — nález 1 tohoto auditu. |
| 2 — neověřené rozhraní | Vypořádáno | Zmizel popis detailu Firmy.cz i navigační umístění v administraci. První krok Stepperu uvádí roli a kopii skupiny, tabulka mluví o exportu, odstavec se `sessionManualTerm` neslibuje ověřenou obrazovku. |
| 3 — podmínky partnerských UTM | Vypořádáno | Tělo vymezuje partnery distribučních služeb, zachování UTM při první návštěvě, dostupnost SSP a výdej jen reklamy Seznamu. FAQ 4 a shrnutí obsahují požadované zachování parametrů; obecné „pokud jste partner“ se nevrátilo. |
| 4 — první shoda a pořadí kanálů | Vypořádáno | Tělo, Stepper i FAQ 6 vyžadují pořadí před všemi kanály zachycujícími stejné relace. Nezůstává slib, že kanál níže musí být celý prázdný. |
| 5 — zpětné použití | Vypořádáno | Stepper uvádí podporované přehledy, dostupná data a odlišnosti přehledu cest, publik a primární skupiny. FAQ 6 zachovává omezení. Odstavec pod Stepperem odděluje historii API od dostupnosti v obrazovkách. |
| 6 — historická zpráva o souhrnech | Vypořádáno | Datum, postupné nasazování, neinzertní vysoce informační dotazy bez jiné přímé odpovědi i historická platnost jsou uvedeny. |
| 7 — absolutní výrok o Organic Search | Vypořádáno | Tělo karty 01 je omezené na vlastní export a uvádí `seznam / cpc` v placeném vyhledávání. Její `fix` nepředstírá identifikaci AI. Nesoulad nadpisu řeší samostatný strukturální nález 9 tohoto auditu. |
| 8 — hledaná fráze v šabloně | Vypořádáno | Tělo i Insight připouštějí kategorii, frázi nebo kombinaci, uvádějí výchozí „nic“ a chybějící hodnoty. Odstavec o exportu uvádí 66 relací `(not set)` a neodvozuje převahu typu dotazu. |
| 9 — neexistence vysvětlení sum a jistý původ ppd | Částečně | H2, hlavní výklad, obě tabulky, FAQ i karty 02 a 03 jsou opravené. V `answer` zůstává „nápověda … nevysvětluje“ a v úvodu „prokliky přes šablonu Firmy.cz“ — nález 2 tohoto auditu. |
| 10 — robots.txt bez záznamu | Vypořádáno | Tvrzení o zákazu automatického přístupu z článku zmizelo. Text pouze přiznává neprovedený přímý test souhrnů a odkazů. Zmínka o jiném robotu v CTA není návratem této vady. |
| 11 — počet zdrojů | Vypořádáno | H2 i úvod rozlišují kombinace zdroje a média; nesprávné „čtyři zdroje“ nezůstalo. |
| 12 — hranice období | Vypořádáno | Řada začíná 1. 1. 2025, listopad končí 29. 11. a příklady dotazů mají zvlášť období 1. 1.–29. 11. 2026. |

**Nezapracováno + důvod:** Přijímám převod autorského pozorování do první osoby jednotného čísla a ponechání „Vedeme ho“ pro praxi e-shopu; jde o srozumitelné rozlišení autora a týmu, které nemění obsah oprav.

**Meze a nejasnosti:** Zdrojový kód cílové stránky interního blogového odkazu ani šablony komponent nejsou součástí balíčku; živé vykreslení a existenci cíle jsem nově neověřoval. Relevanci odkazu dokládá dodané `research.md`. Původní mechanický checker ze skillu není na uvedené cestě dostupný. Jazyk byl posouzen ručně proti dodanému slovníku v74 a doplněn orientačním vyhledáním jeho výrazů; nejde o deklaraci úspěšného běhu původního checkeru. Nová pravidla ani log slovníku jsem neměnil, protože zadání povoluje pouze auditní výstup. Žádná z těchto mezí nebrání uvedeným cíleným opravám.

**Vytvořený soubor:** `Dokumenty/CODEX/z-clauda/2026-11-30-audit2-navstevy-ze-seznam-ai-v-ga4/audit2-vysledek.md`. Článek a všechny vstupní podklady zůstaly beze změny.
