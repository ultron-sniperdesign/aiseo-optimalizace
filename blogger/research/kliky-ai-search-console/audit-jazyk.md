# Jazykový audit C3 — kliky-ai-search-console

**VERDIKT: OPRAVIT PŘED PUBLIKACÍ.**

**Počty:** 0 BLOCKER, 5 WARNING, 2 TIP. Celkem 7 nálezů.

Datum: 13. prosince 2026. Auditor: aiseo-blogger / OpenAI Codex, nezávislá role C3.

Posuzovaný soubor: `tmp/kliky-ai-search-console/clanek.mdx`, SHA-256 `5fc93f9261c11fd70191a77e3fda1f4d033413c68ecaa8d80d9da41847f3a6f1`.

Přečetl jsem celý článek, `auditor-system.md`, `marketing/05-messaging-a-tonalita.md` a skill `cestina-audit`. Slovník `JAZYK_SLOVNIK.md` v75 jsem prohledával cíleně podle posuzovaných výrazů. Nulový výsledek mechanického checkeru přebírám ze zadání; tento report zachycuje samostatný redakční průchod. Hodnotím češtinu, srozumitelnost, vnitřní logiku formulací, tonalitu, metadata a strukturu. Úplné ověření prosincových změn Googlu a obchodních parametrů produktu je předmětem auditora faktů C2, nikoli tohoto jazykového verdiktu.

## Nálezy

### J01 — [WARNING] Upozornění na konverzní poměr uvádí obrácený podíl

**Místo:** řádek 107, oddíl „Kliknutí a objednávky měřte jako různé události“.

**Přesná citace:**

> Nová AI kliknutí proto nedělte počtem všech objednávek a výsledek nenazývejte konverzním poměrem AI. V čitateli i jmenovateli byste měli jiné skupiny.

**Problém:** Hlavní myšlenka o nesrovnatelných skupinách je správně srozumitelná až z dalších vět. První věta ale varuje před podílem kliknutí / objednávky. Čtenář, který chce z dostupných dat odhadnout podíl nákupů, by počítal opačně: objednávky / kliknutí. Text pak může vyvolat dojem, že stačí obrátit dělení a problém zmizí. Původní věta nesprávný vzorec nedoporučuje, proto nejde o blocker; metodické upozornění však míří na jiný výpočet, než který chce odstavec zpochybnit.

**Návrh v kontextu:**

> Počet všech objednávek proto nedělte počtem kliknutí z AI a výsledek nenazývejte konverzním poměrem AI. V čitateli a jmenovateli byste měli údaje za jiné skupiny návštěv. Celkové objednávky mohou zahrnovat placenou reklamu, přímé návštěvy i další zdroje, které AI přehled nepokrývá.

### J02 — [WARNING] „Přehled vedle sebe“ a „spojení návštěvníků“ zatemňují hlavní závěr

**Místo:** řádek 115, konec oddílu o objednávkách.

**Přesná citace:**

> U vlastního vyhodnocení označte zdroj každého sloupce. Jedna tabulka může obsahovat AI kliknutí ze Search Console a relace z organického Googlu v GA4, musí to ale jasně přiznat. **Přehled vedle sebe je užitečné srovnání; vydávat ho za přesné spojení návštěvníků by bylo nepodložené.**

**Problém:** „Přehled vedle sebe“ je nedokončená vazba: vedle sebe leží údaje, nikoli jeden přehled. „Přesné spojení návštěvníků“ potom neříká, co by se vlastně mělo spojovat — osoby, návštěvy, nebo nákupy s kliknutími. Právě zde článek vyvozuje hlavní praktické omezení, takže potřebuje výslovně pojmenovat přiřazení nákupů ke kliknutím. „Tabulka musí přiznat“ je navíc zbytečná personifikace; činnost má udělat autor přehledu.

**Návrh v kontextu:**

> U vlastního vyhodnocení označte zdroj každého sloupce. Do jedné tabulky můžete dát kliknutí z AI ze Search Console a relace z organického Googlu v GA4, ale uveďte, že jde o různé údaje. Takové srovnání je užitečné; samo však neumožňuje přiřadit konkrétní návštěvy a nákupy ke kliknutím z AI.

### J03 — [WARNING] „Vymezené rozměry“ nevysvětlují, s jakými údaji lze metriky kombinovat

**Místo:** řádek 113, odstavec pod blokem o GA4.

**Přesná citace:**

> Podle [nápovědy k propojení](https://support.google.com/analytics/answer/10737381?hl=en) se metriky Search Console kombinují jen s vymezenými rozměry, například vstupní stránkou, zemí a zařízením.

**Problém:** „Vymezené rozměry“ působí jako doslovný převod analytického pojmu a v běžné češtině označují spíš velikost nebo rozsah. Z věty se čtenář musí teprve přes příklady dovtípit, že jde o údaje, podle kterých data třídí. Není nutné odmítat zavedený termín „dimenze“; buď jej vysvětlete, nebo zde použijte prosté „údaje“. Citovaný úsek není doslovná citace rozhraní.

**Návrh v kontextu:**

> Podle [nápovědy k propojení](https://support.google.com/analytics/answer/10737381?hl=en) lze metriky Search Console kombinovat jen s některými údaji, například se vstupní stránkou, zemí a zařízením. Když vedle sebe u stejné stránky vidíte kliknutí z AI a nákupy, samotná shoda adresy ještě nepřiřazuje jednotlivé nákupy těmto kliknutím.

### J04 — [WARNING] „Rozpad všech AI odpovědí“ nepojmenovává, co přehled nerozlišuje

**Místo:** řádek 95, začátek oddílu o hranicích nových dat.

**Přesná citace:**

> Kliknutí nepřinesla automaticky rozpad všech AI odpovědí.

**Problém:** Oborové slovo „rozpad“ samo o sobě není vada. V této vazbě ale chybí hledisko členění a předmětem se stávají „všechny AI odpovědi“. Čtenář nepozná, zda má jít o seznam konkrétních odpovědí, rozlišení funkcí, nebo jednotlivých dotazů. Podmětem jsou navíc kliknutí, přestože změnou je zpřístupnění metriky. Následující dvě věty potřebná hlediska uvádějí; úvod je může pojmenovat přesněji.

**Návrh v kontextu:**

> Nový údaj o kliknutích neukazuje, ze které AI funkce nebo ze kterého jednotlivého dotazu kliknutí pochází. Prosincová [dokumentace API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) výslovně neuvádí jednotlivé dotazy ani průměrnou pozici mezi podporovanými údaji. Přehled pro Vyhledávání navíc nadále zahrnuje Přehled od AI a režim AI společně.

### J05 — [WARNING] „Vybraná část služeb“ připouští dva různé výklady dostupnosti

**Místa:** řádek 29 ve FAQ a řádek 97 v těle.

**Přesné citace:**

> Google nově nabízí tematické skupiny dotazů v Přehledech, ale tuto samostatnou funkci zpřístupňuje postupně vybrané části služeb po celém světě.

> Podle prosincového oznámení je Google zpřístupňuje postupně vybrané části služeb celosvětově.

**Problém:** Spojení „vybrané části služeb“ lze číst jako některé celé služby Search Console i jako vybrané části uvnitř jednotlivých služeb. Slovo „služba“ jako název sledovaného webu v Search Console může zůstat; vadou není oficiální termín, ale tato vazba a chybějící vysvětlení pro čtenáře. Pro vyjádření omezené dostupnosti je přesnější „jen u některých služeb“. FAQ musí být soběstačné, takže význam slova vysvětlete i tam.

**Návrh pro FAQ v kontextu:**

> Detailní přehled generativní AI nemá rozpad po jednotlivých dotazech. Google nově nabízí tematické skupiny dotazů v Přehledech, ale tuto samostatnou funkci postupně zpřístupňuje jen u některých služeb Search Console — tedy sledovaných webů nebo jejich částí — po celém světě. Skupina není úplný seznam přesných dotazů.

**Návrh pro tělo v kontextu:**

> Odlišnou novinkou jsou **tematické skupiny dotazů v Přehledech Search Console**. Podle prosincového oznámení je Google postupně zpřístupňuje jen u některých služeb Search Console po celém světě. Službou se zde rozumí sledovaný web nebo jeho část. To není totéž jako kompletní seznam přesných otázek ani příslib, že tuto kartu už má každý účet.

### J06 — [TIP] „Britská výjimka“ otevírá neobjasněný vedlejší spor

**Místo:** řádek 51, odstavec o dostupnosti přehledu.

**Přesná citace:**

> Změna není popsaná jako britská výjimka. Samotný přehled Google podle nápovědy zpřístupnil celosvětově už 31. srpna 2026.

**Problém:** Spojené království se v článku předtím neřeší. První věta proto zní jako odpověď na spor, který čtenář nezná, a na okamžik odvádí pozornost od dostupnosti pro český web. Nejde o výhradu k pravdivosti; další věta už mezinárodní rozsah vyjadřuje konkrétně.

**Návrh v kontextu:** Vypustit pouze první větu a ponechat přímý popis s podmínkami:

> Samotný přehled Google podle nápovědy zpřístupnil celosvětově už 31. srpna 2026. Dostupnost u konkrétního webu ale závisí i na tom, zda má dost zobrazení a není z generativních funkcí vyloučený.

### J07 — [TIP] Důležitou poučku zbytečně oslabují neurčité výrazy „dobrá zpráva“ a „objem“

**Místo:** řádek 68, výklad prvního modelového výpočtu.

**Přesná citace:**

> **Vyšší poměr může být dobrá zpráva o zbývajících zobrazeních, ale není důkazem růstu objemu.** Pro rozhodnutí o další práci potřebujete obě informace.

**Problém:** „Dobrá zpráva o zbývajících zobrazeních“ neurčuje, v čem mají být zobrazení lepší. „Růst objemu“ zase neříká, zda jde o kliknutí, zobrazení, nebo návštěvy. V článku, který tyto veličiny důsledně rozlišuje, je vhodné i hlavní poučku říct konkrétně. Následující věty správně připouštějí různé příčiny změny; ty mohou zůstat.

**Návrh v kontextu:**

> **Vyšší míra prokliku sama o sobě nedokládá, že kliknutí přibylo. V modelovém příkladu jejich počet naopak klesl.** Pro rozhodnutí o další práci potřebujete obě informace. Stránka může být při menším dosahu přesvědčivější; může se také zobrazovat v jiných situacích. Samotná tabulka příčinu nerozliší.

## Ověřené části bez nálezu

- `seoTitle` má 50 znaků a začíná hlavní entitou „Search Console“. Je v limitu 60 znaků. Délku `title` samostatně neposuzuji.
- Description má 140 znaků, splňuje interval 70–160 a popisuje skutečný obsah se dvěma modelovými výpočty.
- `answer` má 48 slov, stojí samostatně a začíná přímou informací o obsahu přehledu. Nemá odkazy na okolní text.
- Dva úvodní odstavce rozvíjejí `answer` modelovou situací a otázkou vyhodnocení; neopakují jeho definici ani data oznámení.
- Všech šest H2 má `span.hl` i `strong`. Pořadí témat je logické: novinka, výklad CTR, souhrnný výpočet, hranice, objednávky a první praktické vyhodnocení. H3 nejsou pro tento rozsah nutné.
- FAQ je ve frontmatteru, není ručně zdvojené v těle. Otázky míří na konkrétní čtenářské problémy. Jazyková připomínka k dostupnosti je výslovně zachycena v J05.
- Článek čtenáři vyká, nevytváří naléhavost a neslibuje garantovaný výkon. Závěrečné CTA vede na konkrétní Audit AI viditelnosti a název Sniper Design je beze skloňování. Cena je v běžném textu, nikoli v nadpisu nebo odkazu.
- Výrazy „kliknutí“, „prokliky“, „CTR“, „relace“, „modelový výpočet“ a „procentní bod“ jsou v tomto kontextu přijatelné. Stejně tak ponechávám oficiální názvy Search Console, GA4, Discover, Přehled od AI, režim AI a Přehledy. Samotné oborové „rozpad“ ani název rozhraní „služba“ neoznačuji za zakázaný žargon.
- Článek otevřeně označuje modelová data a odděluje kliknutí, návštěvy a objednávky. Nevydává příklady za klientské výsledky. Výpočty 2 % → 3 % při 200 → 150 kliknutích a 95 / 9 100 ≈ 1,04 % jsou vnitřně konzistentní.

## Doporučení k vypořádání

Před publikací upravit J01–J05; J06 a J07 jsou drobná doporučení ke zjednodušení. Návrhy je potřeba převzít v celých větách a zachovat okolní podmínky dostupnosti. Nové pravidlo do mechanického slovníku zde nenavrhuji: nálezy závisejí na významu a vztahu okolních vět, nikoli na samostatně závadném výrazu.
