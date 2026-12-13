# VERDIKT: PUBLIKOVAT

**Závěrečná kontrola C5 — druhá fáze, 13. 12. 2026.**

**Otevřené nálezy ve finální verzi: 0 BLOCKER, 0 WARNING, 0 TIP.** Všech devět dosavadních položek je vypořádaných: F1, J01–J07 a T1. Nezůstává zásadní ani drobná vada vyžadující změnu článku.

Auditor: aiseo-blogger / OpenAI Codex.

## Kontrolovaná verze a postup

Přečteny celé soubory `audit-fakta.md`, `audit-jazyk.md`, `audit-fakta-c5b.md`, `vyporadani.md`, aktualizovaný `research.md` a celý finální `tmp/kliky-ai-search-console/clanek.mdx`. Kontrola zahrnovala frontmatter, krátkou odpověď, všechna FAQ, celé tělo, tabulky, texty komponent i celý odstavec CTA. Každé vypořádání bylo porovnáno s aktuálním textem, včetně hledání původní vady mimo místo jmenované původním auditorem.

Finální SHA-256 článku:

`469d642bee012cb26bc211d3f34a0ca4d1b3f02f6f11e71a8fe46dab665e51a7`

První samostatná fáze C5 byla provedena bez znalosti předchozích auditů nad verzí `170e55041ec7689657c073538d6a057decf4c860575bb0423a3de07c74651abc`. Její samostatný report `audit-final-samostatne.md` zůstává zachovaný.

Rozsah jediné změny po první fázi byl ověřen i kontrolním součtem: po nahrazení jediného nového odkazu `[přehled generativní AI](https://support.google.com/analytics/answer/19061024?hl=en)` původním prostým textem vznikne přesně SHA-256 první fáze. Nový odkaz má v celém článku jeden výskyt. Mezi oběma verzemi článku tedy nevznikla jiná textová změna ani ztráta podmínky.

## Kontrola všech vypořádání

| ID a původní závažnost | Skutečný stav finálního textu | Výsledek |
|---|---|---|
| **F1 — zásadní BLOCKER** | Ř. 5: „Data zahrnují Přehled od AI a režim AI mimo experimenty v Search Labs.“ Ř. 23: stejné vymezení obou funkcí a Search Labs, navíc „Aplikaci Gemini přehled nepokrývá.“ Ř. 43: „Přehled nezahrnuje experimenty v Search Labs, aplikaci Gemini ani jiné produkty Googlu mimo Vyhledávání.“ | **Vypořádáno ve všech třech požadovaných místech.** Rozsah krátké odpovědi už není zobecněný na všechny AI produkty Googlu. |
| **J01 — drobný WARNING** | Ř. 107: „Počet všech objednávek proto nedělte počtem kliknutí z AI a výsledek nenazývejte konverzním poměrem AI.“ Navazuje vysvětlení jiných skupin návštěv a výčet dalších zdrojů objednávek. | **Vypořádáno.** Varování míří na relevantní podíl objednávky / kliknutí a správně vysvětluje nesoulad skupin. Obrácená původní formulace není jinde v článku. |
| **J02 — drobný WARNING** | Ř. 115: „Do jedné tabulky můžete dát kliknutí z AI ze Search Console a relace z organického Googlu v GA4, ale uveďte, že jde o různé údaje.“ Závěr konkrétně říká, že takové srovnání neumožňuje přiřadit návštěvy a nákupy ke kliknutím z AI. | **Vypořádáno.** Odpovědnost za popis nese autor přehledu a předmět přiřazení je pojmenovaný. „Přehled vedle sebe“ ani „spojení návštěvníků“ nezůstaly v žádné části souboru. |
| **J03 — drobný WARNING** | Ř. 113: „lze metriky Search Console kombinovat jen s některými údaji, například se vstupní stránkou, zemí a zařízením“. Následuje věta, že samotná shoda adresy nepřiřazuje jednotlivé nákupy. | **Vypořádáno.** Nejasné „vymezené rozměry“ zmizely; příklady i hranice výkladu zůstaly. |
| **J04 — drobný WARNING** | Ř. 95: „Nový údaj o kliknutích neukazuje, ze které AI funkce nebo ze kterého jednotlivého dotazu kliknutí pochází.“ Odstavec dál uvádí omezení API a společné vykazování obou funkcí. | **Vypořádáno.** Hlediska členění jsou konkrétní, původní „rozpad všech AI odpovědí“ se nikde nevyskytuje. FAQ rovněž nezaměňuje skupiny za jednotlivé dotazy. |
| **J05 — drobný WARNING** | Ř. 29 ve FAQ: „tuto samostatnou funkci postupně zpřístupňuje jen některým webům po celém světě“. Ř. 97 v těle: „je Google postupně zpřístupňuje jen některým webům po celém světě“. Obě místa odlišují skupiny dotazů od úplného seznamu přesných dotazů. | **Vypořádáno významově i v obou výskytech.** Konkrétní znění pro weby odstraňuje dvojznačnost a zachovává postupné a omezené zpřístupňování. Doslovná definice všech služeb Search Console zde není potřebná. |
| **J06 — drobný TIP** | Ř. 51 začíná přímo doloženým celosvětovým zpřístupněním od 31. srpna 2026 a dál zachovává podmínku dostatečných zobrazení, možné vyloučení webu i přiznání nekontrolovaného přihlášeného rozhraní. | **Vypořádáno.** Izolovaná „britská výjimka“ byla odstraněna bez ztráty podmínek dostupnosti. |
| **J07 — drobný TIP** | Ř. 68: „Vyšší míra prokliku sama o sobě nedokládá růst počtu kliknutí. V modelovém příkladu jich naopak ubylo.“ Zachovány jsou možnosti odlišných příčin a závěr, že je samotná tabulka nerozliší. | **Vypořádáno.** Místo neurčitého objemu je výslovně pojmenovaný počet kliknutí. Původní „dobrá zpráva o zbývajících zobrazeních“ ani „růst objemu“ jinde nezůstaly. |
| **T1 z první fáze C5 — drobný TIP** | Ř. 110, třetí Insight: slova „přehled generativní AI“ vedou přímo na `https://support.google.com/analytics/answer/19061024?hl=en`. Nový zdroj je v `research.md` evidovaný jako S9. Obecná citace podmínek propojení na ř. 113 zůstala. | **Vypořádáno přesně podle návrhu.** Přesnější primární zdroj je připojen přímo k příslušnému tvrzení; význam okolního textu zůstal zachován. |

## Rozhodující věcné kontroly

### F1 — soulad opravy s primárním důkazem

Znovu ověřen oddíl „Co je zahrnuto“ v [české nápovědě](https://support.google.com/webmasters/answer/16984139?hl=cs) i odpovídající „What's included“ v [anglické nápovědě](https://support.google.com/webmasters/answer/16984139?hl=en). Obě verze popisují Přehledy od AI a režim AI a vylučují Search Labs, aplikaci Gemini a další produkty mimo Vyhledávání. Finální článek tuto hranici zachovává.

V samostatně vykresleném `answer` postačuje konkrétní výčet obou funkcí a výslovné vyloučení Search Labs. Text tak neobsahuje původní neomezené označení AI funkcí Googlu; není nutné krátkou odpověď zatěžovat ještě celým negativním výčtem. První FAQ a tělo navíc výslovně vylučují Gemini. Tento vlastní závěr souhlasí s výsledkem dřívějšího `audit-fakta-c5b.md`; není jen převzetím jeho verdiktu.

Celosouborová kontrola našla přesně tři výskyty Search Labs na ř. 5, 23 a 43 a dva výskyty Gemini na ř. 23 a 43. Žádné z požadovaných míst opravy nechybí.

### J05 — posouzení odchylky od navrženého doslovného znění

Přijatý cíl nálezu byl odstranění dvojznačnosti „vybraná část služeb“, nikoli povinnost zavést definici všech typů Search Console properties. Finální „jen některým webům po celém světě“ má jednoznačný předmět a drží rozsah tohoto článku o webech. Zároveň zachovává omezenou podmnožinu i postupné zavádění, které uvádí [prosincové oznámení Googlu](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights).

Stejné oznámení zahrnuje také platformové služby. Definovat obecně všechny služby pouze jako weby nebo jejich části by tedy bylo širší a méně přesné tvrzení, než článek potřebuje. Vlastní znění autora považuji za řádné přijetí významu nálezu. Není to neodůvodněné odmítnutí a není důvod vyžadovat další kolo opravy.

### T1 — shoda odkazu a zdroje s tvrzením

[Samostatná nápověda přehledu GA4](https://support.google.com/analytics/answer/19061024?hl=en), zejména oddíl „Data availability and limitations“, potvrzuje, že AI metriky pocházejí ze Search Console a zobrazují se samostatně od aktivních uživatelů, relací a klíčových událostí GA4. Přímý odkaz je proto věcně vhodný. Nová citace nemění přenos metrik v příslib přiřazení konkrétní objednávky.

## Kontrola konzistence celého článku

- **Původní vady:** V celém souboru nejsou původní formulace J02–J07. Jediné „nedělte“ je na ř. 107 a má správný směr podílu. Výklad stejné vady se nevrací ve FAQ, krátké odpovědi ani v komponentách.
- **Výpočty:** Oba modely zůstaly stejné a správné: 2 % proti 3 % při poklesu kliknutí 200 → 150; souhrn dvou řádků 95 / 9 100 ≈ 1,04 %. Příklady jsou stále výslovně modelové a článek z nich nevyvozuje klientský výkon ani příčinu změny.
- **Meze reportu:** Článek nadále odlišuje skupiny od přesných dotazů, společný přehled obou AI funkcí od jednotlivých produktů, část AI výkonu od celkových Web kliknutí a kliknutí od objednávek. Podmínky srovnatelných filtrů, dostupnosti a historie nezmizely.
- **SEO a krátká odpověď:** `seoTitle` má 50 znaků, description 140 znaků a `answer` 50 slov. Předchozí posouzení první fáze zůstává platné; přidaný odkaz tyto části nemění.
- **CTA:** Znovu porovnáno s aktuálními pasážemi `../src/content/pages/audit.ts`: jednorázová kontrola technické a obsahové připravenosti, Audit AI viditelnosti, 3 600 Kč bez DPH, prioritní seznam úprav, online konzultace na 30 minut a výstup do pěti pracovních dní od předání přístupů do Search Console a Analytics. Článek neslibuje průběžné měření, implementaci analytiky ani přiřazení objednávek.
- **Značka a publikum:** Sniper Design zůstává nesklonný. Nenachází se nepravdivý příslib výsledku ani zakázaná klientská výkonová čísla. Českému čtenáři je jasné, že jde o popis dokumentace, nikoli pozorování jeho účtu.

## Soulad vypořádání a auditní stopy

`vyporadani.md` věrně popisuje skutečné opravy. Jeho součet odpovídá původním osmi nálezům C2 a C3 a jednomu pozdějšímu tipu C5. Žádná položka není formálně označená jako hotová, aniž by byla ve finálním článku dokončena. U J05 je odchylka vysvětlená a její cíl naplněný.

Starší kontrolní součet `170e550…` ve vypořádání a v C5b označuje verzi před doplněním odkazu T1. Je to dohledatelný mezistav. Finální verdikt v tomto dokumentu se vztahuje výhradně k aktuálnímu součtu `469d642…`; shoda textu po odpojení jediného odkazu byla ověřena výpočtem.

**Výsledek druhé fáze: všechna vypořádání obstojí a finální text lze publikovat.**

Článek ani jiné soubory nebyly v této fázi upraveny. Vznikl pouze tento závěrečný report. `audit-final-samostatne.md` zůstal beze změny. Tato kontrola neposuzuje build, vykreslení stránky ani přihlášené rozhraní konkrétního účtu a nespouštěla publikaci.
