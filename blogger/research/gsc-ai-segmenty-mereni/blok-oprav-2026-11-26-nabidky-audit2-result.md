VERDIKT: **OPRAVIT PŘED PUBLIKACÍ**

Kolo 2, stav k **30. 11. 2026**. Posouzen je blok oprav ve všech 21 článcích: změněné věty, návaznost odstavců a seznamů po mazání a bezprostředně související nadpisy. Samostatně jsem v celém znění obou dotčených článků ověřil vypořádání nálezu 3 z kola 1, včetně frontmatteru, FAQ a textů komponent.

**Výsledek: 0 blockerů, 7 varování a 1 tip v rozsahu tohoto kola.** Obchodní opravy drží schválené hranice; k dopracování zůstává jazyk, struktura okolních seznamů a dvě obecná CTA. Část níže uvedených vad je převzatá z bezprostředního okolí změn, nikoli nově způsobená blokem. Tento verdikt neposuzuje připravenost celých článků po věcné stránce a neruší otevřené nálezy z prvního kola.

## Nálezy

### 1. [WARNING] Nadpis „nechat poradit nebo implementaci“ má rozbitou vazbu a nepojmenovává téma

**Místa:**

- `clanky/aeo-optimalizace-v-praxi.mdx:448`
- `clanky/ai-search-trendy-cesko-2026.mdx:419`
- `clanky/aio-strategie.mdx:363`
- `clanky/geo-optimalizace.mdx:416`

**Citace, ve všech čtyřech souborech:**

> Kde si nechat poradit nebo implementaci

**Vada:** Sloveso „nechat“ váže infinitiv „poradit“, ale samotné podstatné jméno „implementaci“ k němu takto připojit nelze. Jde o nadpis přímo nad opravovanou nabídkou. Pro skenujícího čtenáře navíc neříká, ke kterému tématu nabídka patří ani co si z ní odnese.

**Přesná nová znění příslušných H2:**

- `aeo-optimalizace-v-praxi.mdx:448`: `## AEO: audit určí priority úprav webu`
- `ai-search-trendy-cesko-2026.mdx:419`: `## AI viditelnost: audit ukáže výchozí stav a priority`
- `aio-strategie.mdx:363`: `## AIO strategie: audit převede záměr do plánu úprav`
- `geo-optimalizace.mdx:416`: `## GEO: audit ukáže mezery a doporučí první úpravy`

Navržené nadpisy odpovídají výchozímu stavu, prioritám a plánu popsaným v `zdroje/audit.ts:233`, `:306` a `:322`. Neslibují provedení implementace v ceně auditu.

### 2. [WARNING] Po změně nabídky na radu nesedí uvození seznamu a dvě formulace ztrácejí význam

**Místa:** `clanky/seo-nastroje-2026.mdx:210`, `:212`, `:213`, `:214`, `:215`.

**Citace:**

> Rozhodují hlavně tyto otázky:
>
> Doporučený stack podle typu webu…
>
> nejdřív ověřte, co pokryje bezplatný výchozí stav a co už ne
>
> druhý SEO nástroj typicky neplatí
>
> Implementační návaznost — stack bez procesu je drahý dashboard

**Vada:** Seznam není soupis otázek; první a poslední bod jsou názvy oblastí. „Výchozí stav“ označuje stav měření, nikoli bezplatné nástroje, které něco pokrývají. „Nástroj neplatí“ nevyjadřuje zamýšlené „nevyplatí se“. Poslední bod končí sloganem místo použitelného kritéria výběru. To jsou konkrétní problémy návaznosti a významu, nikoli zákaz oborového slova „stack“ nebo „dashboard“.

**Přesné nové znění poslední věty na řádku 210 a navazujícího seznamu:**

```markdown
Při výběru si odpovězte na čtyři otázky:

- **Jakou sadu nástrojů potřebujete?** Rozhoduje typ webu, cílový trh, rozpočet a kapacita týmu.
- **Co koupit teď a co odložit?** Než si pořídíte Ahrefs nebo Otterly, ověřte, které potřebné údaje získáte z bezplatných nástrojů a které vám chybí.
- **Vyplatí se další nástroj?** Pokud nemáte vyřešené měření poptávek nebo přiřazení tržeb, další SEO nástroj obvykle není první priorita. Pro web o 20 URL bývá rozsáhlá sada nástrojů na procházení webu zbytečně robustní.
- **Kdo bude s výsledky pracovat?** Určete, kdo bude data vyhodnocovat a převádět zjištění do úprav webu.
```

### 3. [WARNING] Dvě upravované výzvy stále končí pouze obecným kontaktem

**Místa a citace:**

- `clanky/seo-nastroje-2026.mdx:210`: „Pokud nevíte, který stack zvolit, [napište nám](/kontakt/).“
- `clanky/seo-pro-eshopy-ai-era-2026.mdx:221`: „Hodně štěstí. Pokud byste se k jednotlivým bodům potřebovali poradit konkrétně pro váš e‑shop, [napište nám](/kontakt/).“

**Vada:** Odstranění příslibu konzultace je správně. Samotné „napište nám“ však nesplňuje požadavek tohoto kola na konkrétní produktový krok. U článku o e-shopech sice audit zůstává výše v nabídce, poslední výzva čtenáře opět přesměruje na obecný kontakt. Nejde o opakování věcného nálezu z kola 1: kontakt nic zakázaného neslibuje, problémem je účel a konkrétnost CTA.

**Přesná oprava v článku o nástrojích:** Na řádku 210 vypustit pouze citovanou větu s odkazem na kontakt; uvození seznamu upravit podle nálezu 2. Za odstavec na řádku 217 vložit:

```markdown
Před další investicí do nástrojů si můžete nechat zmapovat stav svého webu. [Audit AI viditelnosti](/audit/) za 3 600 Kč bez DPH ukáže výchozí stav viditelnosti v AI odpovědích a dá prioritní seznam úprav.
```

**Přesná náhrada celého řádku 221 v článku o e-shopech:**

```markdown
Chcete si úpravy nejdřív projít sami? Začněte [návodem zdarma](/navod-zdarma/). Pro konkrétní plán úprav vašeho e-shopu je k dispozici [Audit AI viditelnosti](/audit/) za 3 600 Kč bez DPH: výchozí stav viditelnosti v AI odpovědích a prioritní seznam úprav.
```

Cena zůstává v běžném textu mimo odkaz; návrhy neobnovují odstraněnou konzultaci ani neslibují výběr nástrojů v rámci auditu.

### 4. [WARNING] Nová otázka o produktech má dvojznačný slovosled

**Místo:** `clanky/produktovy-feed-gtin.mdx:173`.

**Citace:**

> Chcete vědět, jestli vaše produkty zmiňují AI odpovědi?

**Vada:** „Vaše produkty“ lze přečíst jako podmět: produkty něco zmiňují. Tvar „AI odpovědi“ také nerozliší podmět od předmětu. Zamýšlený význam je sice dohledatelný z další věty, ale úvodní CTA má být srozumitelné při prvním přečtení. Následující věta tutéž otázku o zmiňování téměř opakuje.

**Přesná náhrada prvních dvou vět odstavce:**

```markdown
Chcete vědět, jestli se vaše produkty objevují v AI odpovědích? **[Audit AI viditelnosti](/audit/)** za 3 600 Kč bez DPH ověří zmínky u dotazů na váš sortiment, projde strukturovaná data i texty produktů a kategorií a pojmenuje, co opravit.
```

Následující větu „Produktový feed audit nekontroluje.“ i nabídku Packu zachovat.

### 5. [WARNING] Seznam u odstraněné konzultace obsahuje nevysvětlený „framework“ a anglické vazby

**Místa:** `clanky/mereni-seo-vykonu-2026.mdx:313`, `:315`, `:316`, `:317`.

**Citace:**

> konkrétní pain point z měření a reportingu
>
> audit measurement frameworku
>
> překlad SEO metrik do business outcomes
>
> kvartální business impact

**Vada:** Jde o uvození a seznam přímo před odstraněnou konzultací. „Measurement framework“ nemá v této nabídce vysvětlení a dvě další vazby přebírají anglická jádra místo pojmenování obchodního výsledku. Zákaz nevysvětleného „frameworku“ je výslovný v zadání i v tonalitě. Samotná slova „dashboard“ a „reporting“ nehlásím.

**Přesná nová znění:**

- Na řádku 313 nahradit „pokud řešíte konkrétní pain point z měření a reportingu“ textem „pokud řešíte konkrétní problém s měřením a reporty“.
- Řádek 315:

```markdown
- **Pokud máte data, ale ne jasnou hierarchii ukazatelů** — revize systému měření, návrh ukazatelů podle typu podnikání a rozlišení přehledu pro tým a reportu pro vedení
```

- Řádek 316:

```markdown
- **Pokud reportujete SEO, ale vedení z něj nevidí obchodní dopad** — propojení SEO metrik s obchodními výsledky, například se sběrem poptávek, asistovanými konverzemi a nárůstem vyhledávání značky
```

- Řádek 317:

```markdown
- **Pokud chcete oddělit dashboard pro tým a report pro vedení** — dva pohledy na data: denní přehled pro práci SEO týmu a kvartální vyhodnocení obchodního dopadu pro vedení
```

Tyto náhrady pouze zpřesňují jazyk stávajícího seznamu. Nepřevádějí nabídku těchto prací pod produkt Audit AI viditelnosti.

### 6. [WARNING] Nabídka práce s pilířovým obsahem obsahuje hybridní vazby místo popisu výstupu

**Místa:** `clanky/jak-strukturovat-pillar-content.mdx:312`, `:313`, `:315`.

**Citace:**

> kde je intent gap a duplicita
>
> pilíř + 5–10 cluster článků
>
> rozšíření intentu, FAQ doplnění, schema validace

**Vada:** Toto je seznam bezprostředně před odstraněnou větou. Zejména „cluster článků“, „FAQ doplnění“ a „schema validace“ skládají slova podle anglického vzoru. „Rozšíření intentu“ navíc neříká, co se bude rozšiřovat v textu. Srozumitelný výstup služby se dá popsat bez těchto vazeb.

**Přesná nová znění dotčených položek:**

```markdown
- **Audit stávajícího pilířového obsahu** — co funguje, které záměry hledajících obsah nepokrývá a kde se opakuje
- **Návrh mapy tematických shluků** — pilířová stránka a 5–10 souvisejících článků s jasným prolinkováním
- **Revize jednoho stávajícího pilíře** — kontrola struktury a návrh úprav: doplnění odpovědí na další záměry hledajících, doplnění častých dotazů a ověření strukturovaných dat
```

Položka „Osnova pro konkrétní téma“ na řádku 314 zůstává mezi druhou a třetí zde uvedenou položkou.

### 7. [WARNING] Dvě položky lokální nabídky mají nepřirozený slovosled a nepřeložený úkon

**Místa:** `clanky/local-seo-cesko-2026.mdx:318`, `:319`.

**Citace:**

> NAP konzistence napříč top 10 katalogy, audit Seznam Firmy záznamu, Kontrola pozic v mapách pro top 10 oborových KW
>
> NAP cleanup a katalogizace

**Vada:** Seznam přímo sousedí s odstraněnou konzultací. „Audit Seznam Firmy záznamu“ má anglický slovosled, „NAP cleanup“ nepojmenovává úkon česky a velké „Kontrola“ uprostřed výčtu nemá důvod. Nejde o námitku proti zavedenému „Local SEO“ ani proti zkratce NAP samotné.

**Přesná nová znění obou položek:**

```markdown
- **Vstupní audit lokálního SEO** — kontrola firemního profilu u Googlu, shody názvu, adresy a telefonu v deseti hlavních katalozích, kontrola zápisu na Firmy.cz a pozic v mapách pro deset hlavních oborových klíčových slov
- **Sjednocení kontaktních údajů a zápisů v katalozích** — oprava starých záznamů a duplicit a sjednocení názvu, adresy a telefonu napříč katalogy
```

Počty odpovídají stávajícímu znění; žádný další rozsah služby se nepřidává.

### 8. [TIP] „AI viditelnostní strategie“ je zbytečně těžkopádné označení

**Místo:** `clanky/geo-optimalizace.mdx:418`.

**Citace:**

> GEO optimalizace dává největší smysl jako součást širší AI viditelnostní strategie.

**Vada:** Nově ponechaný odstavec začíná nepřehledným řetězcem přívlastků. Význam je čitelný, ale jednodušší vazba lépe odpovídá edukativnímu hlasu webu.

**Přesné nové znění první věty:**

> GEO optimalizace dává největší smysl jako součást širší strategie viditelnosti v AI.

## Co kontrolou prošlo

- Nová strana všech změnových bloků v `zmeny.diff` odpovídá dodaným 21 souborům. Po mazání nezůstal prázdný seznam ani nadpis bez obsahu.
- Šest přepsaných nabídek auditu zůstává v rozsahu schváleném kolem 1. Kontrola feedu a přesměrování se nevrací; v článku o feedu a v článku o migraci jsou výluky výslovné. Tyto výluky jsou v kontextu užitečné.
- Všech pět produktových zmínek o monitoringu obsahuje „zatím jen na poptávku“, včetně FAQ v `ai-seo-b2b.mdx:30`. Žádná z nich neslibuje měsíční report.
- V posuzovaných změnách nejsou chybně uzavřené české uvozovky. Rovné uvozovky vymezující YAML řetězce nebo atributy komponent nejsou typografická chyba textu pro čtenáře.
- V žádném markdownovém textu odkazu v dodaných článcích není cena. Ceny u opravovaných CTA stojí mimo odkazy. Název produktu ve skloňovaném tvaru „AI SEO Wireframe Packu“ je v české větě v pořádku.
- Upravená odpověď ve FAQ `ai-seo-b2b.mdx:30` dává smysl i samostatně: uvádí platformy, postup kontroly citací i stav monitoringu. Požadavek 40–60 slov patří krátké odpovědi článku, nikoli každé odpovědi ve FAQ.

## Nejasnosti a hranice kontroly

- Podkladem vypořádání je závěrečná tabulka v `zaznam-bloku.md`; samostatný `vyporadani.md` v balíčku není. Jeho funkci tato tabulka plní.
- `seoTitle`, description, slug, krátká odpověď článku ani úvodních přibližně 100 slov nejsou tímto blokem měněny. Jejich plošný audit ani plošná revize H2/H3 nejsou součástí tohoto výsledku. Frontmatter obou článků k nálezu 3 jsem přesto prošel kvůli zbytkům původních tvrzení.
- Mechanický checker skillu `cestina-audit` s dodaným `JAZYK_SLOVNIK.md` v74 vrátil u všech 21 článků nulu nálezů. Ruční kontrola přesto našla výše uvedené vady vazeb, významu a struktury; nula z checkeru není potvrzením bezvadné češtiny. Kontrola proběhla lokálně, bez externího modelu a bez odesílání obsahu.
- Podklady k Packu, návodu zdarma ani cílová stránka monitoringu nejsou v této složce. Neprovádím proto nové věcné schválení jejich úplného popisu. Znění produktů a ceny zůstávají v rámci tohoto kola podle schválení kola 1; nové návrhy neslibují další obsah Packu ani návodu.
- Dokument tónu obsahuje starší rozporné příklady, například „framework“ v doporučeném claimu a cenu Packu „bez DPH“. Tyto příklady nejsou důvodem měnit správné nové znění: přednost má výslovné zadání a vypořádaná obchodní rozhodnutí. Web jsem nevyhledával a vstupní soubory jsem neměnil.

## Stav vypořádání kola 1

| Nález kola 1 | Kontrola a rozhodnutí |
|---|---|
| **3 — zapracováno v `blokovat-ai-odpovedi-gsc`** | **Přijato.** Na řádku 182 stojí „Samostatný přínos AI odpovědí Googlu ale takovým měřením neurčíme.“ Tvrzení je omezeno na popsané měření. Výrok o žádném měření ani odpovídající univerzální soud o všech dodavatelích nezůstal jinde v souboru. |
| **3 — zapracováno v `mereni-ai-mode-limity`** | **Přijato.** Na řádku 161 stojí „Samostatný výkon AI Mode tímto postupem nezměříme.“ Výrok „to dnes neumí nikdo“ ani jeho univerzální obdoba v souboru nezůstaly. Ostatní pasáže vztahují omezení k běžně dostupným datům a konkrétním zdrojům; nepovažuji je za neprovedenou opravu tohoto nálezu. |
| **1 a 2 — nezapracováno, odloženo** | **Důvod přijímám pro tento blok:** zachované pasáže o Search Console jsou výslovně vyňaty ze zadání kola 2 a záznam uvádí jejich předání do fronty; tím nejsou věcně uzavřené. |
| **4 — nezapracováno, odloženo** | **Důvod přijímám pro tento blok:** rozpor dat u popisu Search Console byl předán do stejné fronty a není součástí obchodních oprav. |
| **5 — přijato a předáno mimo články** | **Postup přijímám:** rozpory ve zdrojových modulech jsou samostatná návazná práce; předání neopravňuje označit je za dokončené a jejich opravu tento balíček nedokládá. |
| **6 — přijato a rozhodnutí vysvětleno** | **Důvod přijímám:** záznam potvrzuje výslovný pokyn odstranit nabídky konzultací i přes starší znění kontaktu; návrat této nabídky není úkolem kola 2. |

**Vypořádání nálezu 3 je v obou článcích skutečně provedeno. Nenašel jsem přetrvávající znění vydávané za opravené, které by podle zadání zakládalo blocker.**
