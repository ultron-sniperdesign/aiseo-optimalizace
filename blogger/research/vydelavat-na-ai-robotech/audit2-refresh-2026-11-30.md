# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit `clanek.mdx`, refresh k **30. 11. 2026**, kolo 2: jazyk, struktura, citovatelnost, SEO, CTA a kontrola vypořádání kola 1. **2 nálezy [BLOCKER], 7 nálezů [WARNING], 2 nálezy [TIP].**

Oba blockery jsou nedokončené opravy z prvního kola. Nové ověřování faktů neproběhlo. Článek ani podklady nebyly změněny, web nebyl použit. Čísla řádků odkazují na dodaný `clanek.mdx`.

## 1. [BLOCKER] Výplatní podmínky Pay Per Crawl jsou doplněné jen zčásti

**Místo:** ř. 27, FAQ „V čem se platí?“; vypořádání kola 1, nález č. 4.

**Citace:**

> Pay Per Crawl vyplácí měsíčně na bankovní účet přes samostatný účet Cloudflare Stripe Connect; existující účet Stripe použít nejde a výplaty mají vypořádací lhůty a minimální limit.

**Vada:** Samostatný účet, měsíční rytmus, lhůty a limit jsou opravené. Chybí ale dvě podmínky výslovně požadované prvním auditem: propojení zřizuje administrátor nebo superadministrátor a výplata vyžaduje řádný stav účasti vydavatele. Nejsou ani jinde v článku. Vypořádání přesto označuje celý nález za přijatý. Obecné „s podmínkami a limity výplat“ v tabulkách tuto mezeru v podrobné FAQ odpovědi nedoplňuje.

**Přesné nové znění pasáže o Pay Per Crawl ve FAQ:**

> Pay Per Crawl vyplácí měsíčně na bankovní účet přes samostatný účet Cloudflare Stripe Connect. Existující účet Stripe použít nelze; propojení zřizuje administrátor nebo superadministrátor. Výplata vyžaduje řádný stav účasti vydavatele a podléhá vypořádacím lhůtám a minimálnímu limitu.

Zbytek odpovědi o ostatních modelech ponechat. Krátké výskyty v tabulkách na ř. 57 a 101 už obsahují požadované upozornění na podmínky a limity; celý seznam se do nich opakovat nemusí.

**Existující doklad:** `zdroje/ai-crawl-control_features_pay-per-crawl_use-pay-per-crawl-as-site-owner_manage-payouts.txt`, části „Create a new Stripe account“ a „Billing lifecycle“; obě podmínky má také tabulka v `research.md`, řádek Pay Per Crawl. Není třeba hledat nové číslo ani zdroj.

## 2. [BLOCKER] Kategorická nedostupnost zůstala mimo opravené shrnutí

**Místo:** ř. 139, úvod části o blokaci tréninku; vypořádání kola 1, nález č. 10.

**Citace:**

> Placení zatím běžně dostupné není, jedna ohlášená změna ale měla konkrétní datum.

**Vada:** Shrnutí na ř. 205–207 už správně rozlišuje omezenou dostupnost některých programů od nevyjasněné dostupnosti Pay Per Use. Tato věta ale dál předkládá obecnou nedostupnost placení jako zjištěný stav. Je to stejný významový problém, který první audit odmítl; změna shrnutí ho neodstranila ze zbytku souboru.

**Přesné nové znění celé věty:**

> Vedle podmínek placení zkontrolujte i nastavení přístupu AI robotů k webu. U blokace tréninku je potřeba rozlišit červencové oznámení Cloudflare od dokumentace aktualizované 2. 11. 2026.

To navazuje přímo na následující odstavec a nezaměňuje nejistotu za prokázanou nedostupnost.

## 3. [WARNING] Krátká odpověď nezačíná definicí a prvních 100 slov těla odkládá výsledek

**Místa:** ř. 4 (`answer`) a ř. 43–45 (úvod těla).

**Citace:**

> Nástroje na zpoplatnění AI robotů existují, ale pro běžný český web zatím nejsou snadno dostupné.

> Myšlenka je lákavá a stará jako spor o AI a obsah…

> Tenhle článek je o tom, co z toho dnes reálně jde…

**Vada:** `answer` má **58 slov**, takže délka je v pořádku a nezačíná negací. První věta však oznamuje existenci nástrojů místo vysvětlení, co zpoplatnění znamená. Úvod těla má 105 slov: značnou část spotřebuje na historii, úvahu a oznámení tématu; konkrétní rozdíly v dostupnosti čtenář musí hledat až níže. Délku krátké odpovědi není potřeba „opravovat“ dalším rozšiřováním.

**Přesné nové znění `answer` — 57 slov:**

> Zpoplatnění AI robotů je placení za přístup k obsahu či jeho užití. Pay Per Crawl má uzavřenou betu, Pay Per Use betu s nejasnou dostupností všem českým vydavatelům. Monetization Gateway má uzavřenou betu pro způsobilé účastníky z USA. Google platí osloveným zapojeným webům podle podmínek pilotu. Výnos běžného českého webu doložený nemáme. Stav k 30. 11. 2026.

Zachovává uzavřenost obou příslušných bet, způsobilost a USA u Gateway i zapojení do pilotu Googlu. Úplný seznam podmínek Gateway zůstává v těle, stejně jako v přijatém řešení kola 1.

**Přesné nové znění obou úvodních odstavců:**

> Placení za přístup AI robotů k obsahu nebo za jeho užití existuje, ale doložený výnos běžného českého webu v podkladech nemáme. Pay Per Crawl je v uzavřené betě. Pay Per Use je v betě; dostupnost všem českým vydavatelům není jasná. Uzavřená beta Monetization Gateway je jen pro způsobilé kupující a prodávající z USA s dalšími podmínkami účtu a zóny. Google platí osloveným zapojeným webům podle podmínek pilotu.
>
> Stav k 30. 11. 2026 vychází z dokumentace a oznámení Cloudflare, textu Googlu z 18. 6. 2026 a sekundárních zpráv o jeho pilotu. Níže porovnáme podmínky a postup pro rozhodnutí o blokaci robotů.

## 4. [WARNING] Praktické měření je popsané neurčitě a poslední FAQ neobstojí samostatně

**Místa:** ř. 33 (poslední FAQ), ř. 175 (`Checklist`, první položka) a ř. 211 (popisek interního odkazu).

**Citace:**

> Zjistit si, kolik vás roboti opravdu procházejí a co vám z toho chodí zpátky. Bez toho čísla nemá smysl řešit ani blokování, ani ceník.

> Bez vlastního poměru procházení k návštěvám nemáte co monetizovat ani co bránit.

> kolik vás AI roboti projdou na jednu návštěvu zpět

**Vada:** FAQ začíná infinitivem a nepojmenuje, o jakém rozhodování mluví. „Kolik vás roboti procházejí“ navíc neříká, zda jde o požadavky, stránky, nebo počet robotů. Popisek odkazu přidává kostrbaté „projdou“ a „návštěvu zpět“. Formulace „nemáte co monetizovat ani co bránit“ přehání význam měření: chybějí podklady pro rozhodnutí, nikoli samotný obsah.

**Přesné nové znění poslední FAQ odpovědi:**

> Před rozhodnutím o zpoplatnění nebo blokování AI robotů zjistěte počet jejich přístupů k webu a počet návštěv, které vám přivádějí AI služby. Sledujte také, zda tyto návštěvy vedou k objednávkám nebo poptávkám. Tato data pomohou posoudit přínos přístupu robotů pro váš web.

**Přesné nové hodnoty první položky `Checklist`:**

```jsx
{ title: "1. Změřte počet přístupů AI robotů k webu", desc: "Porovnejte počet přístupů AI robotů s počtem návštěv z AI služeb. Získáte podklad pro rozhodování o blokaci a zpoplatnění. Postup je v samostatném článku o zátěži AI robotů." },
```

**Přesné nové znění odstavce s interním odkazem:**

> Než začnete řešit ceník, změřte [poměr přístupů AI robotů k návštěvám z AI služeb](/blog/ai-roboti-zatez-webu/). Je to jeden z podkladů pro rozhodnutí o blokování a zpoplatnění obsahu.

Nezavádět požadavek na jediný souhrnný poměr jako podmínku každého bezpečnostního rozhodnutí. Článek sám pracuje i s účelem robota, návratností a podmínkami programů.

## 5. [WARNING] Některé H2 mají formátování, ale bez okolního textu neprozradí téma ani závěr

**Místa:** ř. 47, 89, 151, 170, 182 a 203.

**Citace:**

> Čtyři modely, které se pletou — co je co a v jakém stavu

> Kde to naráží — dostupnost, měna a chybějící čísla

> Rozhodovací rámec — komu to dává smysl

> Co s tím dnes dělat — čísla místo ceníku

> Časté chyby — čeho se vyvarovat

> Co si z toho odnést — co je doložené a co zatím nevíme

**Vada:** Všech devět H2 už správně obsahuje `<span class="hl">` i `<strong>` a obě H3 jsou prostý text. U uvedených šesti nadpisů ale zájmena a obecné názvy nefungují při skenování či v obsahu stránky: není jasné, o jaké modely, rozhodování nebo chyby jde. U posledního H2 je věcný dovětek z kola 1 opravený; zde se řeší pouze chybějící pojmenování tématu.

**Přesné náhrady:**

```mdx
## <span class="hl">Platby za obsah pro AI</span> — <strong>tři modely Cloudflare a samostatný pilot Googlu</strong>

## <span class="hl">Platby od AI firem</span> — <strong>existence programu ještě neznamená dostupný příjem</strong>

## <span class="hl">Zpoplatnění obsahu pro AI</span> — <strong>vývoj sledujte hlavně u těžko nahraditelných dat a textů</strong>

## <span class="hl">Přístupy AI robotů</span> — <strong>nejdřív změřte jejich přínos, pak rozhodujte o blokaci</strong>

## <span class="hl">Chyby při zpoplatnění AI robotů</span> — <strong>neplánujte příjem z neověřených výnosů</strong>

## <span class="hl">Výdělek českého webu z AI robotů</span> — <strong>doložený výnos pro běžný web zatím chybí</strong>
```

Ostatní H2 ani prosté formátování H3 není důvod plošně měnit.

## 6. [WARNING] Řádek pilotu Googlu je přetížený atribucí a opakuje podmínku ve dvou buňkách

**Místa:** ř. 60 (první `CompareTable`), související ř. 102 (zkratka zdroje ve druhé tabulce).

**Citace:**

> Podle nápovědy citované Digiday přes Search Engine Roundtable mohou zapojené weby po přijetí podmínek programu získávat platby za významný příspěvek obsahu během generování odpovědi…

> Podle Digiday, citovaného Search Engine Roundtable 14. 9. 2026… Podmínkou zahájení výdělku je přijetí podmínek programu.

> Podle The Information citovaného SER…

**Vada:** Věcné opravy kola 1 tu jsou zapracované. Řádek má ale v obou buňkách dohromady 71 slov, dvakrát popisuje řetězec zdrojů a dvakrát přijetí podmínek. V úzké tabulce se ztrácí rozdíl mezi tím, za co se platí, a tím, kdo může začít vydělávat. „Citované Digiday přes…“ je také kostrbatá česká vazba. Zkratka SER není v článku zavedená.

**Přesné nové znění odstavce bezprostředně před první tabulkou:**

> Tabulka rozlišuje čtyři samostatné modely. Podmínky pilotu Googlu popsal Digiday podle kopie nápovědy; zprávu převzal Search Engine Roundtable 14. 9. 2026.

Tím nahradit dosavadní úvod na ř. 49. Atribuce zůstane přímo u tabulky, nikoli až v jiné sekci.

**Přesné nové hodnoty buněk řádku pilotu:**

```jsx
left: "Platby za významný příspěvek obsahu při generování odpovědi v Gemini, Přehledu od AI nebo režimu AI. Pouhé potvrzení faktů ani odkaz po vytvoření odpovědi nestačí.",
right: "Pilot v rané fázi: Google vybírá a oslovuje weby. Výdělek lze zahájit až po přijetí podmínek programu.",
```

Zůstávají všechny rozhodující podmínky: výběr a oslovení, přijetí podmínek, fáze generování, konkrétní služby a obě vyloučení. Zkrácení nenahrazovat obecným „Google platí za citace“.

**Přesné nové znění pravé buňky „Kolik to nese“ na ř. 102:**

> Cloudflare částky neuvádí. Podle The Information prostřednictvím Search Engine Roundtable byly platby u několika menších a středních webů pod 0,1 % jejich příjmů z reklamy; výnosy účastníků se výrazně liší.

Plné atribuce ve FAQ a v samostatné části o Googlu ponechat: tyto odpovědi mají fungovat samostatně. Neodstraňovat je plošně jen kvůli opakování názvů médií.

## 7. [WARNING] Podmínky Gateway jsou úplné, ale v souvislém odstavci se špatně kontrolují

**Místo:** ř. 66, odstavec za první tabulkou.

**Citace:**

> Prodávající musí přijmout podmínky služby, mít uloženou platební kartu a ověřený e-mail, účet starší než 60 dní a projít bezpečnostními kontrolami účtu. Zóna musí být vedena přes proxy Cloudflare, být starší než 30 dní a projít bezpečnostními kontrolami zóny.

**Vada:** Nejde o návrat faktického nálezu č. 3. Jeho oprava je úplná. Čtenář však musí v jedné větě rozlišit podmínky prodávajícího a účtu a následně další podmínky zóny. Zde je lepší změnit formu než vynechat podmínku. Pojem „zóna“ při prvním výskytu navíc nemá české vysvětlení.

**Přesné nové znění celého odstavce jako krátkého seznamu:**

> Monetization Gateway je v uzavřené betě. Kupující i prodávající musí sídlit v USA; samotné sídlo ale přístup nezaručuje. Prodávající musí splnit také tyto podmínky:
>
> - **Podmínky služby a platební údaje:** přijmout podmínky služby, mít uloženou platební kartu a ověřený e-mail.
> - **Účet:** musí být starší než 60 dní a projít bezpečnostními kontrolami účtu.
> - **Doména, v Cloudflare označená jako zóna:** musí být vedena přes proxy Cloudflare, být starší než 30 dní a projít bezpečnostními kontrolami zóny.

Vložit jako běžný odstavec a markdownový seznam. Neslučovat stáří účtu a zóny do neurčitého „dostatečně starý účet“ a nenahrazovat dvojí bezpečnostní kontroly jedinou obecnou kontrolou.

## 8. [WARNING] Dvě technická označení nemají vysvětlenou roli

**Místa:** ř. 57 (levá buňka Pay Per Crawl), ř. 64 (výjimky účtování).

**Citace:**

> Cloudflare je Merchant of Record…

> Blokace robota přes WAF nebo Bot Management má před zpoplatněním přednost.

**Vada:** Názvy služeb a skutečných nastavení se překládat nemají. „Merchant of Record“ však označuje obchodní roli, kterou text českému provozovateli nevysvětlí, a zkratka WAF se objeví bez uvedení, že jde o bezpečnostní nástroj. V části o výdělku čtenář potřebuje rozumět hlavně tomu, kdo zajišťuje transakci a že bezpečnostní blokaci platba nepřekoná.

**Přesné nové znění druhé věty levé buňky Pay Per Crawl:**

> Cloudflare zajišťuje prodej a platby v roli Merchant of Record a vyplácí měsíčně přes samostatný účet Stripe Connect, s podmínkami a limity výplat.

První větu o akci Charge, jedné ceně a úspěšném placeném stažení ponechat beze změny.

**Přesné nové znění poslední věty odstavce na ř. 64:**

> Blokace robota bezpečnostními nástroji Cloudflare (WAF nebo Bot Management) má před zpoplatněním přednost.

Jde o vysvětlení role, nikoli požadavek překládat názvy produktů či přepisovat technické identifikátory.

## 9. [WARNING] Viditelný popisek používá ISO datum a v tabulce chybí čárka

**Místa:** ř. 143 (`Insight`, vlastnost `label`), ř. 100 (`CompareTable`, pravá buňka „Kdo platí“).

**Citace:**

> label="Opraveno 2026-08-02"

> Google platí, ale sám vybírá komu a kolik.

**Vada:** ISO datum v popisku je text pro čtenáře, nikoli strojové datum frontmatteru. Dodaný slovník v74 v části typografie žádá český zápis. Ve druhé citaci chybí čárka před vedlejší větou.

**Přesné náhrady:**

```jsx
label="Opraveno 2. 8. 2026"
```

> Google platí, ale sám vybírá, komu a kolik.

Hodnoty `published` a `updated` ponechat v ISO formátu. Česká typografická uvozovací znaménka v samotné próze jsou v pořádku; rovné uvozovky kolem YAML hodnot a vlastností komponent jsou syntaxe a neopravují se.

## 10. [TIP] Samostatný `seoTitle` může dát klíčovou frázi na začátek výsledku vyhledávání

**Místo:** ř. 2, frontmatter; `seoTitle` chybí.

**Citace:**

> title: "Může web vydělávat na AI robotech? Zatím spíš ne"

**Posouzení:** Titulek má **48 znaků**, nepřekračuje limit 60 a není potřeba ho krátit. Frázi „vydělávat na AI robotech“ předchází „Může web“. Samostatný titulek pro vyhledávání umožní frázi přesunout dopředu a doplnit rok refreshe, aniž by se musel měnit nadpis na stránce.

**Přesné navržené doplnění — 55 znaků:**

```yaml
seoTitle: "Vydělávat na AI robotech? Co může český web v roce 2026"
```

Původní `title` ponechat. Nejde o blocker ani o tvrzení, že článek bez tohoto pole nemá titulek.

## 11. [TIP] V rozhodovací části zůstala věta o zadání článku

**Místo:** ř. 153, úvod rozhodovací tabulky.

**Citace:**

> Zadání znělo rozhodnout, komu to dává smysl a komu ne. Tady je odpověď co nejstručněji.

**Vada:** Čtenář nepotřebuje znát interní zadání. Věta navíc neposkytuje kritérium, podle kterého má tabulku číst.

**Přesné nové znění:**

> Sledování placeného přístupu k obsahu má větší smysl u těžko nahraditelných dat a odborných textů. Následující tabulka pomůže rozhodnout, zda tomuto vývoji věnovat čas.

## Co je v pořádku

- **SEO:** `description` má **158 znaků**, tedy splňuje 70–160. Slug odpovídá tématu. Klíčová slova nejsou do prózy mechanicky vkládaná. V článku jsou čtyři interní odkazy s tematicky relevantními cíli; jeden popisek potřebuje jazykovou opravu podle nálezu č. 4. Žádný popisek interního odkazu neobsahuje cenu. Chybějící další produktový či pilířový odkaz sám o sobě není vadou tohoto článku.
- **Struktura:** žádné přeskakování úrovní H2/H3; devět H2 má požadované `hl` i `strong`, dvě H3 jsou prostý text. Článek dává praktický výstup: porovnat dostupnost programů, přínos robotů a teprve poté rozhodovat o přístupu a placení.
- **Slovník:** ve viditelném textu nejsou zakázané výrazy „schema markup“, „answer block“, „hub-and-spoke“, nevysvětlený „framework“ ani „backlink profil“. Technické názvy produktů a nastavení nejsou automaticky jazykovou chybou. „Crawler“ v položce `keywords` není nevysvětlený výraz v próze; název komponenty `Insight` není slovo určené čtenáři.
- **FAQ:** otázky odpovídají skutečným potřebám provozovatele webu. Odpovědi o protokolu, výplatách, výnosech a blokaci pojmenovávají své téma i bez otázky. U výplat je nutné dokončit opravu č. 1; nejvíc kontextu ztrácí poslední odpověď, řešená nálezem č. 4.
- **CTA:** závěr vede na konkrétní **Audit AI viditelnosti**, odkaz `/audit/`, **3 600 Kč bez DPH**, prioritní seznam úprav do **pěti pracovních dní od úhrady**. To odpovídá `zdroje/audit.ts`, zejména `hero`, `heroForm` a `processSteps`. Nabídka kontroly zmínek a přístupu robotů podle účelu má oporu v popisu služby. Cena stojí mimo odkaz. Tón je věcný a bez nátlaku; nejsou tu garance doporučování AI ani generické „kontaktujte nás“. CTA nepotřebuje povinný přepis. Pro případné doplnění konzultace platí rozsah **30–60 minut** z produktového zdroje, nikoli automaticky 60 minut ze staršího messagingu.

## Stav vypořádání kola 1

Zkontrolováno všech **14 řádků** vypořádání proti celému souboru: frontmatteru, FAQ, nadpisům, tělu i hodnotám `CompareTable`, `Stepper`, `Mistake` a `Insight`. Všechny položky jsou označené jako přijaté; žádná nemá uvedený důvod pro nezapracování.

| Nález kola 1 | Stav v aktuálním článku |
|---|---|
| 1 — Dashboard Cloudflare | **Vyřešeno.** Ř. 58 nepopisuje neověřené rozhraní; tvrzení o navigaci ani dashboardu nezůstalo jinde. |
| 2 — Panel Search Console | **Vyřešeno.** Ř. 60 a 133 už nepopisují panel; autor výslovně uvádí, že rozhraní neviděl. Jiný popis panelu v článku není. |
| 3 — Způsobilost Gateway | **Vyřešeno.** Úplné podmínky účtu a zóny jsou na ř. 66. Krátké popisy dostupnosti používají způsobilost, USA a uzavřenou betu, případně upozornění na další podmínky. Zkrácení v `answer` odpovídá výslovné výjimce ve vypořádání. Nový nález č. 7 řeší pouze čitelnost úplného seznamu. |
| 4 — Výplaty Pay Per Crawl | **Částečně vyřešeno → [BLOCKER] č. 1 tohoto auditu.** FAQ a tabulky mají samostatný Stripe Connect, měsíční rytmus a limity; nikde však není oprávnění administrátora/superadministrátora ani řádný stav účasti vydavatele. |
| 5 — Akce Charge a výjimky placení | **Vyřešeno.** Ř. 57 omezuje cenu na akci Charge a úspěšné placené stažení; ř. 64 obsahuje bezplatné cesty, chyby a přednost bezpečnostní blokace. Původní „robot platí za každé stažení“ nezůstalo jinde. |
| 6 — Přístup a hlášení Pay Per Use | **Vyřešeno.** Ř. 87 obsahuje povolení vydavatele, úplné hlášení vyžadované podmínkami i případná omezení tréninku. Ř. 68 také uvádí povinnost úplného hlášení. |
| 7 — Podmínky pilotu Googlu | **Vyřešeno.** Ř. 60 obsahuje fázi generování i obě vyloučení a přijetí podmínek; FAQ 1, druhá tabulka a bod o účasti přijetí podmínek zachovávají. Krátká shrnutí neprezentují oslovení jako automatický nárok na platbu. |
| 8 — „Kontroluje jen“ | **Vyřešeno.** Ř. 68 rozlišuje doloženou kontrolu přiřazení od nepopsaného ověřování úplnosti. Nepodložené „jen“ u kontrol nezůstalo. |
| 9 — Zobecnění částek pod 0,1 % | **Vyřešeno.** FAQ 4, tabulka a bod o výnosech mluví o několika webech. Krátké výskyty v `answer` a `Mistake` 01 mají „u některých menších webů“. FAQ zachovává výrazně odlišný případ i nereprezentativnost údajů. |
| 10 — Kategorická nedostupnost a četnost plateb | **Částečně vyřešeno → [BLOCKER] č. 2 tohoto auditu.** H2 a shrnutí na ř. 203–207 jsou opravené. Věta na ř. 139 ale dál kategoricky tvrdí, že placení běžně dostupné není. Tvrzení „platby jsou výjimka“ odstraněno. |
| 11 — USDC „jen“ u Gateway | **Vyřešeno.** FAQ 3 a tabulka rozlišují doložené USDC u Gateway, bankovní výplatu Pay Per Crawl a neupřesněnou měnu Pay Per Use. Ř. 194 uvádí stablecoin u Gateway, ale netvrdí jeho vyloučení u všech ostatních modelů. |
| 12 — Nemožnost jednání s Googlem přes Cloudflare | **Vyřešeno.** Ř. 111 výslovně odděluje pilot Googlu od neznámé identity kupců Pay Per Use; původní kategorická nemožnost nezůstala jinde. |
| 13 — Pořadí vydání zdroje a vypořádání | **Vyřešeno.** Poslední krok `Stepper` na ř. 78 rozlišuje autorizaci, přípravu odpovědi, vypořádání a následné doručení zdroje. |
| 14 — Zaručené zmizení z AI odpovědí po blokaci | **Vyřešeno.** Tělo `Mistake` 04 na ř. 198 výslovně odmítá tento automatický závěr; stejný výrok o zmizení z odpovědí nezůstal ani v jiných částech souboru. Vlastnost `fix` mluví o přínosu návštěv, nikoli o odstranění zmínek z AI odpovědí; nepovažuji ji za návrat původního nálezu. |

**Celkem: 12 nálezů kola 1 vyřešeno, 2 vyřešeny jen částečně.** Opravené faktické nálezy nejsou znovu otevírány jako nové vady. Zkrácení navržená v tomto auditu nesmějí při zapracování odstranit přijaté podmínky.

## Meze a nejasnosti

- Jazyk byl posouzen redakčně podle dodaného `JAZYK_SLOVNIK.md` **v74**. Mechanický checker není v instalaci skillu dostupný; nepřebírám proto údaj „jazyk-check 0“ z vypořádání jako vlastní ověření. Délky textů, nadpisy a výskyty formulací byly zkontrolovány přímo v souboru. Slovník ani jiné podklady se neměnily.
- Zdrojové komponenty a šablona článku nejsou součástí dodávky. Šířky tabulek ani vykreslení stránky nebyly vizuálně ověřeny. Nález k prvním 100 slovům se týká vlastního MDX těla; není doloženo, jak jej šablona kombinuje s `answer`.
- Samostatné produktové soubory Packu a bezplatného návodu nejsou dodané. Článek je nenabízí, takže to nebrání kontrole jeho CTA; rozhodující je dostupný `zdroje/audit.ts`. Starší obecný messaging nepřebíjí konkrétní cenu, lhůtu ani rozsah aktuálního produktového podkladu.
- Podklady staršího auditu blokace tréninku odkazuje research mimo tuto složku. V souladu s omezením druhého kola jsem tuto již posuzovanou věcnou část znovu neověřoval a absenci příloh nepočítám jako nový nález.
