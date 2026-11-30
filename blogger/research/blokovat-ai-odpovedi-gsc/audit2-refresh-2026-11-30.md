# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit refreshe `blokovat-ai-odpovedi-gsc`, kolo 2 ze dvou, stav k 30. 11. 2026. Rozsah: jazyk, struktura, citovatelnost, SEO, CTA a kontrola vypořádání prvního kola. Kontrola vychází jen z dodaných souborů; web ani rozhraní Search Console nebyly otevřeny. Čísla řádků odkazují na aktuální `clanek.mdx`, nikoli na verzi citovanou v prvním auditu.

**3 nálezy [BLOCKER], 6 nálezů [WARNING].** Většina oprav prvního kola sedí. Některá omezení se však znovu ztrácejí v nadpisu, krátké odpovědi nebo vlastnostech komponent. Dalším problémem je čitelnost: článek opakuje výhrady, zatímco některé pojmy vysvětluje až po jejich použití. Níže jsou cílené zásahy, ne přepis článku.

## 1. [BLOCKER] Oprava rozsahu CMA není důsledná v nadpisu a kartě chyby

**Citace:** `clanek.mdx:96`: „Britské rozhodnutí CMA — povinnosti platí ve Spojeném království“. `clanek.mdx:177`: „CMA navíc v bodě 9 zakazuje vydavatele za použití ovládání trestat.“

**Vada:** Vypořádání bodu 2 tvrdí, že územní rozsah i výhradu k bodu 9 zapracovalo také do Mistake 04 (`vyporadani.md:14–15`). H2 ale stále vztahuje zeměpisné omezení obecně na „povinnosti“; rozlišení bodů 3–8 a bodu 9 neobsahuje. Karta zase zůstala bez data účinnosti a bez uvedené výhrady k dosahu bodu 9. Ke dni článku zákaz ještě nenabyl účinnosti. Správný výklad v ř. 108–111 ani datum ve FAQ nenahrazují opravu těchto dalších výskytů. Jde o nedokončené vypořádání nálezu 2 prvního kola, nikoli o nový právní audit.

**Přesné nové znění H2 na ř. 96:**

```mdx
## <span class="hl">Britské rozhodnutí CMA</span> — <strong>první povinnosti od 3. 12. 2026</strong>
```

**Přesné nové znění těla Mistake 04 na ř. 177:**

> Google uvádí, že ovládání není signálem hodnocení ani zahrnutí v ostatních částech Vyhledávání. Jde o tvrzení Googlu o vlastním produktu.

Právní část ponechat v sekci CMA, kde už jsou datum i omezení správně rozepsané. Karta tak nebude potřebovat další právní dovětek.

## 2. [BLOCKER] „I o preferované zdroje“ zůstalo v rozhodovací komponentě bez omezení na dvě AI funkce

**Citace:** `clanek.mdx:156`, hodnota `left`: „Přijdete o zobrazení a návštěvy z obsahu, kterého se ovládání týká, **i o preferované zdroje**; Merchant Center a Ads to nemění“.

**Vada:** Bod 9 je označený za zapracovaný (`vyporadani.md:28`) a odstavec na ř. 140 už správně rozlišuje způsobilost v Přehledu od AI a režimu AI od Hlavních událostí. Komponenta však dál mluví obecně o ztrátě „preferovaných zdrojů“. Ztráta způsobilosti ve dvou AI funkcích se tím opět mění na ztrátu funkce jako celku. To je přetrvávající nález 9 prvního kola v jiném výskytu.

**Přesná náhrada celé hodnoty `left` na ř. 156:**

```js
left: "Porovnejte přínos odhlášení s hodnotou návštěv a konverzí z AI funkcí."
```

Ostatní vlastnosti řádku ponechat. Podmínky ztráty způsobilosti už srozumitelně uvádí ř. 140; rozhodovací tabulka je nemusí opisovat. Tato oprava zároveň odlehčí její nejdelší buňku a odstraní další opakování účinků odhlášení.

## 3. [BLOCKER] Rozsah odhlášení se v samostatných textech znovu mění na celý web; důvod výjimky pro `answer` neobstojí

**Citace:**

- `clanek.mdx:4`: „Ovládání generativní AI v Search Console odhlásí web z Přehledu od AI a režimu AI.“
- `clanek.mdx:5`: „nastavení v Search Console, které rozhoduje, jestli se obsah webu smí zobrazovat…“; odpověď neuvádí samostatnost Merchant Center a Google Ads.
- `clanek.mdx:44`: „Odhlásit web […] jde […] **jedním nastavením** v Search Console.“
- `clanek.mdx:180`: „Po vyloučení nemají přibývat nová zobrazení z AI funkcí“.
- `vyporadani.md:40–41`: „`answer` účinek na návštěvy netvrdí […] přidání by přesáhlo 60 slov.“

**Vada:** Nálezy 3, 4 a 6 prvního kola byly zaměřené na skutečný rozsah nastavení a samostatné odpovědi. Text na ř. 75 už správně vysvětluje, proč vyloučení domény nezaručí vyloučení všech částí webu; úvodní „jedním nastavením“ tuto představu znovu vyvolává. Karta 05 zase neomezuje konec nových zobrazení na dotčený obsah a příslušné funkce. Popis pro vyhledávání a samostatný `answer` mají stejný problém se zobecněným účinkem.

**Důvod nezapracování nepřijímám:** Výjimka Merchant Center a Ads se netýká jen návštěvnosti, ale také rozsahu rozhodování o zobrazování obsahu, o němž `answer` mluví. Limit 60 slov není překážkou: následující úplná náhrada má **50 slov**. Datum dostupnosti a vedlejší informaci o hodnocení lze ponechat v těle a FAQ.

**Přesná náhrada `answer` na ř. 5:**

```yaml
answer: "Ovládání generativní AI ve Vyhledávání je nastavení v Search Console pro zahrnutí či vyloučení odkazů a obsahu v Přehledu od AI, režimu AI a generativních funkcích Objevit. Výsledný rozsah určuje nastavení služeb včetně dědění a ručních výjimek. Nastavení nemění účast v Merchant Center ani Google Ads a neřeší trénink modelů."
```

**Přesná náhrada `description` na ř. 4 — 143 znaků:**

```yaml
description: "Odhlásit web z Přehledu od AI: co řídí Search Console, jak funguje dědění mezi službami a proč nastavení nemění Merchant Center ani Google Ads."
```

**Přesná náhrada úvodních odstavců na ř. 44–46 — 94 slov:**

> Ovládání generativní AI ve Vyhledávání je nastavení v Search Console, kterým lze odhlásit odkazy a obsah z Přehledu od AI, režimu AI a generativních funkcí Objevit. Od 31. 8. 2026 je dostupné všem webům.
>
> Nastavuje se pro služby, tedy vymezené rozsahy webu v Search Console. Služby mohou nastavení dědit nebo mít vlastní volbu; vyloučení domény proto nemusí zahrnout všechny části webu. Změna se obvykle projeví za několik dní, u části obsahu později. Účast v Merchant Center a Google Ads nemění. Podobný obsah z jiných webů se může zobrazovat dál. Stav k 30. 11. 2026.

Tím budou prvních přibližně 100 slov samostatnou odpovědí, která také vysvětlí termín „služba“. Současných prvních 77 slov obsahuje obecné představení článku a po nich následuje historie změn, nikoli vysvětlení nastavení.

**Přesná náhrada těla Mistake 05 na ř. 180:**

> Před změnou si uložte výchozí data. Po projevení vyloučení nemají odkazy ani obsah ze skutečně vyloučeného rozsahu získávat nová zobrazení z příslušných AI funkcí Vyhledávání. Účast v Merchant Center a Google Ads nastavení nemění.

FAQ 1 a opravené vysvětlení dědění v ř. 73–75 není třeba znovu přepisovat: podstatu opravy už obsahují.

## 4. [WARNING] „Ukotvení“ je vysvětlené pozdě a příprava tabulky kombinací je příliš hutná

**Citace:** `clanek.mdx:26` a `clanek.mdx:58`: „ukotvení“ bez vysvětlení; definice je až na `clanek.mdx:83`: „tedy dohledání aktuálních informací v indexu při odpovídání“. `clanek.mdx:85`: „pro způsobilost ve Vyhledávání musí být obsah dostupný Googlebotu a nesmí být vyloučený z indexace, a v Search Console rozhoduje výsledné nastavení…“

**Vada:** Termín z dokumentace je legitimní; problém je pořadí vysvětlení. Čtenář ho musí znát už při čtení první tabulky a samostatného FAQ. V ř. 85 pak jedno souvětí spojuje tři různé podmínky. Není třeba vracet se k přesnosti opravených podmínek, ale je potřeba je rozdělit.

**Přesné doplnění na konec odstavce na ř. 54, před první tabulku:**

> Ukotvení znamená dohledání aktuálních informací ve vyhledávacím indexu při tvorbě odpovědi.

**Přesná náhrada první věty FAQ 1 na ř. 26; zbytek odpovědi ponechat:**

> Ovládání generativní AI ve Vyhledávání podle Googlu řídí zobrazení obsahu a jeho použití jako podkladu pro odpovědi v Přehledu od AI, režimu AI a generativních funkcích Objevit.

**Přesná náhrada první věty na ř. 83, aby se definice neopakovala:**

> Google v dokumentaci z 24. 11. 2026 rozlišuje dvě použití obsahu: trénink budoucích modelů a ukotvení odpovědí.

**Přesná náhrada části ř. 85 začínající „Dokumentace uvádí čtyři kombinace“:**

> Čtyři kombinace v tabulce popisují povolené použití obsahu, nikoli záruku zobrazení. Pro způsobilost ve Vyhledávání musí mít vyhledávací robot Googlebot k obsahu přístup a obsah nesmí být vyloučený z indexace, tedy zařazení do vyhledávacího indexu. V Search Console rozhoduje výsledné nastavení daného rozsahu po započtení dědění a ručních výjimek.

Předchozí dvě věty o Google-Extended ponechat. „Služba“ je správný termín české nápovědy; po vysvětlení v úvodu podle nálezu 3 ji nenahrazovat „vlastnictvím“ ani anglickým `property`.

## 5. [WARNING] Opakování výhrad zatěžuje závěr; dvě věty jsou navíc stylisticky slabé

**Citace:** `clanek.mdx:69` a `clanek.mdx:186`: opakované „rozhraní Search Console jsem neověřoval“; neověřená nabídka metrik se připomíná také na ř. 136. `clanek.mdx:144`: „jejich srovnání samo samostatný dopad […] neurčí“ a „je pořád víc než dojem“. `clanek.mdx:190`: „Filtr výše je nejdál, kam se dá dojít bez znalosti vašich čísel.“

**Vada:** U FAQ je opakování výhrady oprávněné, protože odpověď musí fungovat samostatně. V souvislém těle však úvodní upozornění a závěrečná sekce opakují stejnou věc. „Samo samostatný“ je kostrbaté a poslední dvě hodnotící věty nepřidávají použitelnou informaci.

**Přesná náhrada ř. 144:**

> Po vyloučení nemají pro dotčený obsah přibývat nová zobrazení z těchto funkcí. Nápověda neuvádí, že by se tím smazala historická data; při nedostatku zobrazení ale přehled nemusí být dostupný. Výchozí data si proto uložte před změnou. Jejich srovnání samo neurčí, jak se odhlášení projevilo na návštěvách a tržbách.

**Přesná náhrada odstavců na ř. 186–190:**

> Článek vychází z dokumentace Googlu a oznámení CMA. Rozhraní Search Console jsme neověřovali. Samostatné ovládání po jednotlivých stránkách pro výstupy uživatelům mimo Spojené království dodané zdroje neslibují. Obchodní přínos odhlášení je potřeba posoudit podle dat konkrétního webu.

Ř. 69 vypustit bez náhrady; informaci nově nese tento závěrečný odstavec. Ř. 136 ponechat: výhrada k nabídce metrik vysvětluje konkrétní hranici dokladů a nelze ji nahradit obecným upozorněním na neověřené rozhraní. Stejně ponechat podmínky účinného rozsahu, výjimku Merchant Center a Ads i omezení CMA tam, kde přímo vymezují tvrzení; jejich opakování v samostatných odpovědích není vata.

## 6. [WARNING] Některé H2 mají téma, ale pointu schovávají za obecný příslib

**Citace:** `clanek.mdx:52`: „Ovládání generativní AI — co podle nápovědy dělá“; `clanek.mdx:71`: „Dědění mezi službami — části webu přes podřízené služby“; `clanek.mdx:147`: „Rozhodovací filtr — pro koho odhlášení dává smysl“.

**Vada:** Při skenování se čtenář dozví, o čem bude řeč, ale ne hlavní závěr. U „rozhodovacího filtru“ je klíčový pojem až ve druhé části. Nejde o chybějící H3: článek žádné H3 nemá a není důvod je doplňovat jen kvůli hierarchii.

**Přesná nová znění těchto tří H2 v uvedeném pořadí:**

```mdx
## <span class="hl">Ovládání generativní AI</span> — <strong>řídí zobrazení a použití obsahu v odpovědích</strong>

## <span class="hl">Dědění v Search Console</span> — <strong>podřízená služba může zvolit jinak</strong>

## <span class="hl">Odhlášení z AI funkcí</span> — <strong>porovnejte přínos odhlášení s hodnotou návštěv</strong>
```

H2 k tréninku na ř. 81 a ke srovnání nástrojů na ř. 114 už pojem i sdělení obsahují. Opravu H2 k CMA řeší pouze nález 1, zde se nepočítá znovu.

## 7. [WARNING] FAQ o hodnocení potřebuje vlastní předmět; FAQ o vhodnosti má rozbitý výčet

**Citace:** `clanek.mdx:30`: „Podle nápovědy Googlu se ovládání nepoužívá…“; `clanek.mdx:36`: „dává smysl spíš webům, jejichž produktem je samotná informace: placenému obsahu, předplatnému nebo obsahu, který se licencuje“.

**Vada:** Odpověď na ř. 30 začíná neurčitým „ovládání“ a samostatně neříká, které nastavení posuzuje. Právní exkurz navíc přerušuje přímou odpověď; potřebný výklad už má vlastní sekci. Na ř. 36 výčet gramaticky navazuje na „webům“, ale vyjmenovává obsah a obchodní modely. Zároveň lze místo kategorického doporučení použít formulaci odpovídající rozhodovacímu charakteru článku.

**Přesná náhrada celé odpovědi na ř. 30:**

> Ovládání generativní AI v Search Console se podle Googlu nepoužívá jako signál hodnocení ani zahrnutí v ostatních částech Vyhledávání. Jde o tvrzení Googlu o vlastním produktu. Vyloučený web ale ztrácí způsobilost být preferovaným zdrojem v Přehledu od AI a režimu AI; u Hlavních událostí dokumentace podmínku zahrnutí v tomto ovládání nestanoví.

Nejde o opakování nálezu k CMA: v této odpovědi datum i výhrada už opravené jsou. Jejich vypuštění je návrh na zpřehlednění FAQ, nikoli označení správné opravy za chybu.

**Přesná náhrada celé odpovědi na ř. 36:**

> Odhlášení z AI funkcí Vyhledávání Google může dávat smysl webům, které prodávají samotné informace, například formou předplatného nebo licencí k obsahu. Přínos odhlášení je potřeba poměřit se ztrátou zobrazení a návštěv z odkazů a obsahu ve skutečně vyloučeném rozsahu, jakmile se změna projeví. Účast v Merchant Center a Google Ads nastavení nemění.

FAQ 4 na ř. 32 již rozlišuje rozsah služby od jediné URL a FAQ 5 na ř. 34 rozlišuje jednotlivé nástroje. Jejich vyřešené věcné nálezy neotevírám znovu.

## 8. [WARNING] Tabulky správně uchovávají podmínky, ale některé buňky opisují okolní výklad

**Citace:** `clanek.mdx:56`: záhlaví „Kdy platí výchozí“; `clanek.mdx:58`: „základní výchozí hodnota; služba s nadřazenou službou ale ve výchozím stavu dědí“. `clanek.mdx:89–92`: čtyři dlouhé varianty „Povolit/Vyloučit AI funkce Vyhledávání…“. `clanek.mdx:157`: rozhodovací buňka současně vysvětluje službu a absenci dokumentovaného ovládání jediné stránky.

**Vada:** Problém není počet tabulek, ale souvětí v buňkách a opakování týchž definic. První tabulka potřebuje především srozumitelné záhlaví. U kombinací lze ponechat podmínky před tabulkou a v řádcích porovnat dvě nezávislé volby. Rozhodovací komponenta má vést k rozhodnutí; technický výklad už proběhl výše.

**Přesná náhrada ř. 56:**

```md
| Volba | Co znamená | Kdy je výchozí |
```

**Přesná náhrada poslední buňky na ř. 58:**

> pokud služba nemá nadřazenou službu; jinak je výchozí dědění

Podmínku „pokud služba nadřazenou službu má“ na ř. 60 ponechat. Tím zůstane zachovaná oprava výchozích stavů z prvního kola.

**Přesná náhrada celé tabulky na ř. 87–92, s ponecháním podmínek z ř. 85:**

```md
| AI funkce Vyhledávání | Trénink a ukotvení řízené Google-Extended | Co nastavit |
|---|---|---|
| Povolit | Povolit | Výsledné zahrnutí v Search Console; Google-Extended nezakazovat |
| Vyloučit | Povolit | Výsledné vyloučení v Search Console; Google-Extended nezakazovat |
| Povolit | Omezit | Výsledné zahrnutí v Search Console; Google-Extended zakázat |
| Vyloučit | Omezit | Výsledné vyloučení v Search Console; Google-Extended zakázat |
```

„Řízené Google-Extended“ výslovně odkazuje na omezený okruh použití vysvětlený před tabulkou, nikoli na veškeré AI produkty Googlu. Označení „výsledné“ ve všech čtyřech řádcích zachovává dědění a ruční přepsání. Nezkracovat ř. 85 na obecné „stačí povolit“.

**Přesná náhrada hodnoty `left` na ř. 157:**

```js
left: "Zvažte vyloučení jejího rozsahu přes podřízenou službu v Search Console."
```

Výhradu k jediné URL ponechat v samostatném Insightu na ř. 77–79 a ve FAQ 4; zde o podpoře jediné URL nově nic netvrdíme. Opravu buňky na ř. 156 řeší pouze nález 2.

Tabulka CMA na ř. 100–106 má věcný důvod být podrobnější, zejména bod 8. Jeho podmínky nekrátit na pouhé „jasné uvádění zdrojů“. První CompareTable na ř. 118–130 má funkční členění „co řídí / rozsah“ a nepotřebuje další přestavbu. Posouzení zde vychází ze zdrojového obsahu; přetečení nebo skutečnou čitelnost na mobilu bez komponent a vykreslení neprohlašuji za ověřenou.

## 9. [WARNING] CTA má správné produkty, ale hlavní nabídku oddaluje dlouhá podmínka

**Citace:** `clanek.mdx:200`: „Pokud je pro vás hlavní problém právě to, že přínos návštěv z AI odpovědí neumíte z vlastních dat odhadnout…“; dále „Takové měření […] nabízíme zatím jen na poptávku“.

**Vada:** Odstavec odpovídá tématu i ceně Auditu, ale v jedné dlouhé pasáži střídá problém, popis měření, výhradu a tři produkty. Zbytečné „hlavní problém právě to“ zpomaluje čtení. Nejde o chybějící CTA ani o chybnou cenu: cena je správně mimo text odkazu a nabídka Monitoringu je výslovně na poptávku. Zkrátit a rozdělit podle účelu produktů.

**Přesná náhrada odstavce na ř. 200:**

> Pro průběžné vyhodnocování nabízíme na poptávku **[Monitoring AI viditelnosti](/sluzby/monitoring-ai/)**. Spojuje sledování zmínek v AI odpovědích, zobrazení v Search Console a návštěv a konverzí v GA4. Samostatný přínos AI odpovědí Googlu tím neurčíme.
>
> Výchozí stav — co o vás AI odpovědi říkají a z jakých stránek čerpají — zjistí **[Audit AI viditelnosti](/audit/)** za 3 600 Kč bez DPH. Získáte také prioritní seznam úprav pro svůj web.
>
> Pro vlastní úpravy najdete hotové vzory stránek v [AI SEO Wireframe Packu](/pack/).

Název, cenu a výstup Auditu podporuje `zdroje/audit.ts:61`, ř. 98–100 a 233–242. Odkazy na Pack a Monitoring tentýž modul obsahuje na ř. 425 a 491. Cenu Packu není nutné do této vedlejší nabídky přidávat; rozpor mezi dodanými podklady k DPH řeší poznámka na konci auditu.

## Co je v pořádku

- **SEO délky:** `seoTitle` na ř. 3 má **56 znaků**, cílovou frázi „Odhlásit web z Přehledu od AI“ vepředu a konkrétní prostředek v druhé části. Původní `description` má **155 znaků**. Nález 3 mění její obsah, nikoli délkový limit. Délku `title` neposuzuji, protože `seoTitle` existuje. H1 s tématem a hranicemi ovládání není důvod zkracovat jen kvůli jeho 75 znakům.
- **Krátká odpověď:** původní `answer` má **59 slov** a začíná definicí. Nedostává nález za délku ani za začátek negací; nález 3 řeší jeho rozsah. Navržená náhrada má 50 slov.
- **Tón a názvosloví:** text nemá zakázané sliby výsledků, manipulativní naléhavost ani zakázané výrazy typu „schema markup“ nebo „answer block“. „Služba“ odpovídá dodané české nápovědě (`zdroje/gsc-ovladani-generativni-ai-cs.txt:29–31`); potřebuje vysvětlení, nikoli přejmenování.
- **Typografie:** ve čtenářském textu jsem nenašel chybně uzavřené české uvozovky. Rovné uvozovky ohraničující YAML a vlastnosti komponent nejsou typografická chyba a nesmějí se plošně nahrazovat.
- **Odkazy a slug:** pět odkazovaných článků je v balíčku dohledatelných podle slugů a jejich zaměření odpovídá okolním odstavcům. Produktové cíle odpovídají dodanému modulu. Existující slug `blokovat-ai-odpovedi-gsc` dává smysl; refresh není důvod jej měnit. Dodaný modul také dokládá relevantní pilíř `/prehled-od-ai/`, na který lze při nejbližší redakční úpravě odkázat z prvního pojmenování funkce, ale absence dalšího odkazu není překážka publikace.

## Stav vypořádání prvního kola

Číslování odpovídá `vyporadani.md:11–34`. Prověřeny byly také frontmatter, H2, FAQ, obě CompareTable a texty i vlastnosti Mistake.

| Bod kola 1 | Stav po kontrole aktuálního článku |
|---|---|
| 1 — Neověřené rozhraní | **Zapracováno.** Cesta v nastavení ani příslib upozornění nezůstaly. Neověření rozhraní je přiznané. |
| 2 — Územní rozsah CMA | **Částečně.** Ř. 108–111, 188 a FAQ 3 rozlišují rozsah správně. Nadpis a Mistake 04 zůstaly nedůsledné; viz nález 1. |
| 3 — Dědění a výchozí hodnoty | **Vlastní oprava zapracována** v tabulce, ř. 73–75, FAQ 2 a Mistake 01. Úvodní „jedním nastavením“ ale stále vyvolává dojem celého webu; společná oprava rozsahu je v nálezu 3. |
| 4 — Část webu přes podřízenou službu | **Zapracováno** v příslušném výkladu, H2, FAQ 4 a tabulce; protokol a hostitel jsou uvedeny. Dřívější popření celosvětové adresářové možnosti odstraněno. Úvodní zkratku řeší nález 3. |
| 5 — Kombinace s Google-Extended | **Zapracováno.** Ř. 85 obsahuje předpoklady; tabulka uchovává výsledné zahrnutí i vyloučení. Nález 8 je úprava čitelnosti, nikoli opakovaný věcný nález. |
| 6 — Absolutní ztráta návštěv a rozsah funkcí | **Částečně.** FAQ 1, FAQ 6 a shrnutí mají omezený rozsah a výjimku. V samostatném `answer` zůstala přiznaná výjimka, jejíž důvod nepřijímám; další zkratky viz nález 3. |
| 7 — Kliky a obsah přehledu | **Zapracováno.** Ř. 136 odlišuje obsah nápovědy od neověřené nabídky metrik. Tvrzení „přehled nemá kliky“ v auditovaném souboru nezůstalo. |
| 8 — Historie dat | **Zapracováno.** Ř. 144 nepředstírá smazání historie; ř. 158, 180 a 196 už netvrdí nemožnost porovnání. Příliš široký rozsah věty na ř. 180 je zahrnut v nálezu 3, nepočítá se jako návrat tvrzení o smazané historii. |
| 9 — Preferované zdroje | **Částečně.** Podmínky jsou na ř. 140 správně; neomezené „i o preferované zdroje“ zůstalo ve vlastnosti komponenty na ř. 156. Viz nález 2. |
| 10 — Nosnippet není vyloučení celé služby | **Zapracováno.** Shrnutí na ř. 195 rozlišuje omezení úryvků a použití textu od vyloučení celé služby. |
| 11 — Bod 8 CMA | **Zapracováno.** Ř. 105 zachovává přiměřené kroky, otevření zdroje i relevantní hlediska. |
| 12 — Search Content a bod 7 CMA | **Zapracováno.** Definice stojí před tabulkou; metriky v bodě 7 jsou omezené na AI funkce vyhledávání a ř. 106 obsahuje zákaz bránit v použití ovládání. |
| 13 — Jednotlivé stránky | **Zapracováno.** Text píše „nápověda nepopisuje“, nikoli „nejde“; ověřeno v Insightu, FAQ i komponentě. |
| 14 — Google-Extended | **Zapracováno.** FAQ 5 zahrnuje trénink i ukotvení; první CompareTable už netvrdí jediný možný rozsah „celý web“. |

**Závěr kontroly vypořádání:** Nevracet vyřešené věcné nálezy. Doopravit jejich zbývající výskyty podle nálezů 1–3 a zkracovat formulace tak, aby nezmizely právě doplněné podmínky.

## Omezení podkladů a nejasnosti

- Použit byl dodaný `JAZYK_SLOVNIK.md`, verze 75, a ruční jazykový průchod. Mechanický checker uvedený ve skillu nebyl v dostupné instalaci nalezen; údaj „jazyk-check.py 0“ z `vyporadani.md:43` proto nepředkládám jako výsledek vlastního spuštění. Žádná data nebyla odeslána externímu modelu. Slovník, log ani článek nebyly upraveny.
- Chybí zdrojové komponenty a sestavená stránka. Přehlednost tabulek hodnotím podle jejich textu a členění, nikoli jako ověřený výsledek zobrazení na mobilu. Živou dostupnost interních cest jsem podle zadání netestoval.
- Samostatné kanonické moduly `pack.ts` a `navod-zdarma.ts` v balíčku nejsou. Navíc `05-messaging-a-tonalita.md` v části „Pro Pack“ uvádí 1 490 Kč bez DPH, zatímco `zdroje/audit.ts:416` uvádí 1 490 Kč včetně DPH. Článek cenu Packu neuvádí, takže tento rozpor nevytváří jeho chybu a není důvod ji do CTA nyní přidávat. Cena Auditu 3 600 Kč bez DPH má v dodaném modulu oporu.
