# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

**Kolo 2, stav k 30. 11. 2026: 3 nálezy [BLOCKER], 5 nálezů [WARNING], 1 nález [TIP].** Vypořádání prvního kola není úplné: krátká odpověď dál slibuje rozlišení příspěvků k poklesu, zkratky o pozici zůstaly na několika místech a FAQ nepřevzalo podmínky přehledu generativní AI. Výsledková část je podstatně opatrnější, ale čtenáři bez statistického vzdělání chybí vysvětlení výpočtu.

Audit hodnotí jazyk, strukturu, citovatelnost, SEO, CTA a skutečné vypořádání kola 1. Nové ověřování faktů ani přepočet analýzy neproběhly. Kontrola vychází výhradně z dodaných souborů; web nebyl otevřen. Čísla řádků odkazují na dodanou verzi článku. Níže jsou cílené návrhy, nikoli přepsaný článek.

## Nálezy

### 1. [BLOCKER] V krátké odpovědi zůstal slib rozlišení toho, co pokles způsobilo

**Citace:** `clanek.mdx:5`, pole `answer`: „…ukáže, jestli míra prokliku klesá i u shodných dvojic s podobnou pozicí, nebo hlavně kvůli dvojicím zachyceným jen v jednom roce. U článků e-shopu MEGA DETAIL klesla v obou pohledech…“

**Problém:** Jde o nedokončené vypořádání bodu 4 kola 1 (`vyporadani.md:21`). „Nebo hlavně kvůli“ stále slibuje rozlišení příspěvků k celkovému poklesu, které článek neprovedl. Dodatek „příčinu párování neurčí“ tento slib neodstraní. „V obou pohledech“ navíc nemá jednoznačný význam: článek používá souhrn i dvě sady stálých vah a u všech shodných dvojic se směr podle vah liší (`clanek.mdx:108`). Krátká odpověď má správných 50 slov, ale bez zbytku článku není dost přesná ani sebestačná. Začíná popisem přínosu, nikoli definicí postupu.

**Přesné nové znění hodnoty `answer` (55 slov):**

> Meziroční srovnání CTR je porovnání míry prokliku stejných dvojic dotaz–stránka v Search Console za stejný měsíc dvou let. Výsledek ověřte i se stálými vahami zobrazení. U článků MEGA DETAIL klesla míra prokliku dvojic s podobnou průměrnou pozicí v souhrnu i s vahami obou let. Analýza zahrnuje jen vrácené řádky s dotazem a neurčuje příčinu poklesu.

Vysvětlení vah patří do těla podle nálezu 4; do krátké odpovědi není nutné vkládat celý výpočet.

### 2. [BLOCKER] Oprava „stejné pozice“ neprošla celým souborem

**Citace:** `clanek.mdx:41`: „Může klesat u stejných dotazů na stejných pozicích…“ Dále `clanek.mdx:5`: „s podobnou pozicí“, `clanek.mdx:97`: „u dvojic s podobnou pozicí pokles při každém vážení“, `clanek.mdx:106`: „U dvojic s podobnou pozicí…“ a `clanek.mdx:118`: „Pokles u dvojic s podobnou pozicí…“

**Problém:** Bod 8 je označen za zapracovaný (`vyporadani.md:32`), ale úvod zachoval původní zkratku v množném čísle a další samostatně čitelné formulace vynechávají slovo „průměrnou“. Závěrečná věta odstavce výsledků už omezení průměrné pozice vysvětluje správně; oprava se musí dostat také do úvodu, nadpisu a tučných vět. Negativní hledání řetězce „stejné pozici“ ve vypořádání množné číslo „stejných pozicích“ nezachytilo (`vyporadani.md:44`).

**Přesné nové znění celého úvodního odstavce na ř. 41:**

> CTR neboli míra prokliku je podíl kliků na zobrazeních, vyjádřený v procentech. Při meziročním poklesu porovnejte stejný měsíc a stejné dvojice dotaz–stránka: stejný hledaný výraz a stejnou adresu článku. Zvlášť vyhodnoťte dvojice s podobnou průměrnou pozicí a výsledek zkontrolujte i se stálými vahami zobrazení. Tím omezíte vliv přesunů zobrazení mezi dvojicemi. Pracujete však jen s řádky, které export vrátí; příčinu poklesu toto srovnání neurčí.

Tento úvod zároveň dává samostatný smysl a vysvětluje základní pojmy v prvních přibližně 100 slovech těla.

**Další přesné náhrady:**

- Ř. 5 vyřeší nové `answer` z nálezu 1.
- Celý H2 na ř. 97: `## <span class="hl">Míra prokliku dvojic</span> — <strong>u podobné průměrné pozice pokles ve třech porovnáních</strong>`
- Úvodní tučná věta na ř. 106: `**U dvojic s podobnou průměrnou pozicí klesla míra prokliku v souhrnu i s oběma sadami stálých vah.**`
- Úvodní tučná věta na ř. 118: `**Pokles u dvojic s podobnou průměrnou pozicí příčinu neurčí.**`

Ostatní vysvětlení průměrné pozice na ř. 29, 92, 102, 106 a 149 ponechat. Nejde o nový přezkum metriky, ale o kontrolu rozsahu slíbené opravy.

### 3. [BLOCKER] FAQ o Přehledu od AI stále vynechává podmínky zapracované do těla

**Citace:** `clanek.mdx:31`: „Přehled výkonu v generativní AI popisuje nápověda jako zobrazení odkazů na váš web v Přehledu od AI a režimu AI po stránkách, zemích, datech a zařízeních; dimenzi dotaz neuvádí.“

**Problém:** Bod 5 vypořádání výslovně uvádí opravu i ve FAQ 4 (`vyporadani.md:26`). FAQ ale stále neuvádí vyloučení experimentů Search Labs ani podmínku dostupnosti při dostatečném počtu zobrazení. Tyto podmínky doplnil jen hlavní text na ř. 117. FAQ se má dát citovat samostatně, proto nestačí, že jsou jinde v článku.

**Doklad v dodaných podkladech:** `research.md:54`; `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt:25`, `:33` a `:35`. Jde přímo o podmínky z prvního kola, nikoli o nový faktický nález.

**Přesné nové znění celé odpovědi FAQ 4:**

> Údaj o klicích ztracených kvůli Přehledu od AI jsme v dokumentaci Search Console nenašli. Nápověda k přehledu výkonu v generativní AI popisuje zobrazení odkazů na váš web v Přehledu od AI a režimu AI; dimenzi dotaz neuvádí. Data z experimentů Search Labs nezahrnuje. Přehled se nemusí zobrazit při nedostatku zobrazení, například u webu vyloučeného z AI funkcí. Dostupnost pro MEGA DETAIL jsme v rozhraní neověřovali.

Věta o zahrnutí AI funkcí do typu vyhledávání Web zůstává v hlavním textu na ř. 116; ve FAQ ji lze vypustit, aby odpověď unesla nezbytné podmínky bez dalšího natahování.

### 4. [WARNING] Stálé váhy jsou klíčem k výsledku, ale chybí návod, co přesně násobit a dělit

**Citace:** `clanek.mdx:92`: „…každou dvojici započítejte s loňským počtem zobrazení.“ `clanek.mdx:108`: „U všech shodných dvojic rozhodují váhy.“ FAQ na `clanek.mdx:29`: „…míru prokliku spočítejte i se stálými vahami zobrazení, třeba loňskými.“

**Problém:** Čtenář se dozví, že má vážit, ale nepozná, zda násobit kliky, míru prokliku, nebo počty řádků. Není ani výslovně řečeno, že souhrnná míra prokliku není prostý průměr procent jednotlivých dvojic. Slovo „váhy“ je české a správné; vadou je nevysvětlený postup. Výsledky ani jejich faktickou interpretaci zde znovu nenapadám. Výpočet je už obsažen v dodaném `zdroje/vahy.py:9` a `:15`, stačí jej převést do srozumitelného návodu.

**Přesné doplnění za Stepper, před výsledkovou sekci (za ř. 95):**

```md
### Jak spočítat souhrnnou míru prokliku a stálé váhy

Souhrnnou míru prokliku získáte tak, že sečtete kliky všech vybraných dvojic, vydělíte je součtem jejich zobrazení a výsledek vynásobíte stem. Dvojice s více zobrazeními tak ovlivní výsledek více. Když se zobrazení mezi dvojicemi přesunou, může se změnit i souhrnná míra prokliku, přestože míra prokliku každé dvojice zůstane stejná.

Stálé váhy tento přesun při výpočtu vyloučí: každé dvojici ponecháte v obou letech stejný podíl na výsledku. Pro váhy z roku 2025 postupujte takto:

1. Pro každou shodnou dvojici spočítejte míru prokliku zvlášť za říjen 2025 a říjen 2026.
2. Každou z těchto dvou hodnot vynásobte počtem zobrazení dané dvojice z října 2025.
3. Součiny sečtěte zvlášť za každý rok. Oba součty vydělte stejným číslem: součtem zobrazení vybraných dvojic z října 2025.

Pokud míru prokliku v prvním kroku počítáte v procentech, vyjdou v procentech i oba výsledky. Pro váhy z roku 2026 použijte v obou letech počty zobrazení z října 2026. Kontrolujete tím vliv přesunů zobrazení mezi dvojicemi; příčinu změny míry prokliku tento výpočet neurčí.
```

**Sebestačná odpověď FAQ 3 místo ř. 29:**

> Pokles míry prokliku u stejných dotazů prověřte srovnáním stejných dvojic dotaz–stránka za stejný měsíc dvou let. Vyberte dvojice s posunem průměrné pozice nejvýš o jedno místo. Souhrnnou míru prokliku vypočítejte ze součtu kliků a zobrazení. Pro kontrolu zachovejte každé dvojici v obou letech stejný podíl na výsledku podle zobrazení z jednoho zvoleného roku. Tím omezíte vliv přesunů zobrazení mezi dvojicemi; příčinu poklesu neurčíte.

### 5. [WARNING] „Řádky s dotazem“ a „zbytek do součtu“ se čtou dřív, než čtenář pochopí jejich význam

**Citace:** `clanek.mdx:63`: „Zobrazení v řádcích s dotazem“; `clanek.mdx:66`: „Míra prokliku zbytku do součtu“; `clanek.mdx:68`: „Zbytek je jen rozdíl dvou exportů…“

**Problém:** Výhrada z kola 1 je správně doplněná. Jazykově ale není před tabulkou jasné, co je jedním řádkem, vůči čemu se počítají podíly v závorkách a jak vzniká míra prokliku zbytku. „Vrácené“ je navíc popis práce API, nikoli běžná orientace čtenáře. Nepožaduji označit zbytek za anonymizované dotazy; to by zrušilo správnou opravu kola 1.

**Přesné doplnění před tabulku na ř. 61:**

> Řádek s dotazem v našem exportu obsahuje jeden hledaný výraz, adresu článku a jejich údaje o výkonu za vybraný měsíc. „Vrácené řádky“ jsou ty, které nám API poskytlo; nejde o úplný seznam. Procenta v závorkách v tabulce ukazují, jakou část celkových zobrazení nebo kliků ze součtů podle dnů tyto řádky zachycují.

**Přesná náhrada popisku na ř. 66:**

> Míra prokliku vypočtená z rozdílu součtů

**Přesné nové znění odstavce na ř. 68:**

> Od celkových kliků a zobrazení ze součtů podle dnů jsme odečetli kliky a zobrazení zachycené v řádcích s dotazem. Z rozdílů jsme vypočítali poslední řádek tabulky. Není to ověřená skupina anonymizovaných dotazů. Kontrolní součet podle zařízení vyšel stejně jako součet řádků s dotazem; proč se oba liší od součtu podle dnů, nevíme. Míra prokliku klesla u řádků s dotazem i u tohoto vypočteného zbytku. Další srovnání dvojic zahrnuje pouze řádky poskytnuté API: v říjnu 2026 zachycovaly zhruba čtvrtinu celkových zobrazení článků.

### 6. [WARNING] Výsledková tabulka spojuje příliš mnoho rozměrů a neoznačuje podmnožinu

**Citace:** `clanek.mdx:99`: „Skupina (vrácené řádky s dotazem) | Dvojic | Zobrazení 10/2025 → 10/2026 | Souhrnná míra prokliku | Se stálými vahami 2025“. `clanek.mdx:102`: „Shodné, posun průměrné pozice nejvýš o 1“.

**Problém:** Pět sloupců obsahuje dlouhé názvy skupin a dvojice hodnot v jediné buňce. Čtenář musí současně sledovat skupinu, dva roky a způsob výpočtu. U posledních dvou sloupců je pořadí let jen odvozené z vedlejší hlavičky. Není výslovně označeno, že 410 dvojic patří do předchozích 1 314; skenující čtenář může skupiny sčítat. Bez komponent a CSS nelze tvrdit, že je mobilní vykreslení rozbité. Obsahově je ale vhodnější rozdělit tabulku do tří menších přehledů se třemi sloupci.

**Přesná náhrada ř. 99–104:**

```md
Výsledky níže platí pouze pro řádky s dotazem poskytnuté API. Skupina 410 dvojic s podobnou průměrnou pozicí je součástí všech 1 314 shodných dvojic; počty se nesčítají.

### Všech 1 314 shodných dvojic

| Ukazatel | Říjen 2025 | Říjen 2026 |
|---|---|---|
| Zobrazení | 58 282 | 22 457 |
| Souhrnná míra prokliku | 3,00 % | 2,43 % |
| Míra prokliku se stálými vahami z roku 2025 | 3,00 % | 3,64 % |
| Míra prokliku se stálými vahami z roku 2026 | 3,46 % | 2,43 % |

### Z toho 410 dvojic s posunem průměrné pozice nejvýš o jedno místo

| Ukazatel | Říjen 2025 | Říjen 2026 |
|---|---|---|
| Zobrazení | 13 015 | 6 552 |
| Souhrnná míra prokliku | 7,91 % | 4,47 % |
| Míra prokliku se stálými vahami z roku 2025 | 7,91 % | 5,19 % |
| Míra prokliku se stálými vahami z roku 2026 | 7,34 % | 4,47 % |

### Dvojice zachycené jen v jednom exportu

Každý sloupec této tabulky popisuje jinou skupinu: dvojice zachycené pouze v daném roce.

| Ukazatel | Jen říjen 2025 | Jen říjen 2026 |
|---|---|---|
| Počet dvojic | 7 567 | 5 425 |
| Zobrazení | 24 109 | 45 931 |
| Souhrnná míra prokliku | 3,10 % | 1,62 % |
```

Hodnoty s vahami roku 2026 jsou již v textu na ř. 106 a 108; nejde o nová data. H3 zůstávají prostým textem. Po přesunu do tabulek lze v odstavcích ponechat hlavně interpretaci, aby se všechna čísla neopakovala podruhé.

### 7. [WARNING] Některé H2 pojmenovávají formu sekce místo její pointy

**Citace:** `clanek.mdx:45`: „Celkový pokles — víc zobrazení, méně kliků“; `clanek.mdx:74`: „Srovnání dvojic — postup ve čtyřech krocích“; `clanek.mdx:122`: „Časté chyby při srovnání — čemu se vyhnout“; `clanek.mdx:146`: „Srovnání stejných dotazů — shrnutí ve třech bodech“.

**Problém:** První nadpis neříká, co přesně klesá. „Postup ve čtyřech krocích“, „čemu se vyhnout“ a „shrnutí ve třech bodech“ neprozrazují, co si čtenář odnáší. Při skenování se ztrácí právě význam stálých vah a omezení závěru.

**Přesné nové znění H2:**

- Ř. 45: `## <span class="hl">Pokles CTR článků</span> — <strong>víc zobrazení, méně kliků</strong>`
- Ř. 74: `## <span class="hl">Srovnání dvojic dotaz–stránka</span> — <strong>stejné období a kontrola vah zobrazení</strong>`
- Ř. 122: `## <span class="hl">Chyby při srovnání míry prokliku</span> — <strong>samotný souhrn ani neúplné exporty nestačí</strong>`
- Ř. 146: `## <span class="hl">Srovnání stejných dotazů</span> — <strong>ukáže pokles, příčinu neurčí</strong>`

Výsledkový H2 řeší nález 2. Nadpis o řádcích s dotazem na ř. 57 již pojem i konkrétní pointu nese. V dodaném článku nejsou autorské H3; jejich chybění není vada a není důvod je přidávat mimo konkrétní vysvětlení a rozdělení tabulek výše.

### 8. [WARNING] Několik formulací zvyšuje náročnost bez přidané informace

**Citace a přesné opravy:**

- `clanek.mdx:33`: „…doporučuje týdenní nebo měsíční granularitu kvůli vlivu dne v týdnu.“ Slovo „granularita“ není v této odpovědi vysvětlené. Nahradit poslední větu FAQ 5: **„Nápověda Search Console při porovnávání období navíc doporučuje zobrazovat údaje po týdnech nebo měsících, aby se omezil vliv dne v týdnu.“** Předchozí dvě věty ponechat; správně omezují slib o sezónnosti.
- `clanek.mdx:84`: „Stáhněte součty podle dnů a řádky s dimenzemi dotaz a stránka, my přes API.“ Věta střídá pokyn s nedokončeným popisem vlastní práce. Nahradit celý `desc` kroku 2: **„V obou obdobích vyberte v Search Console stejný web, typ vyhledávání Web a stejný filtr adres stránek; u nás URL obsahuje /a/. Filtr dotazů nepoužívejte. Přes Search Console API stáhněte součty podle dnů a data rozdělená podle dotazu a stránky. Zapište si nastavení i počet řádků, které API poskytlo.“** Technické názvy identifikátorů se tím nemění; jde o čtenářský popis.
- `clanek.mdx:110`: „Kolik z toho jsou nově publikované články, ani jestli dvojice chybějící v jednom exportu tehdy neměla zobrazení, data neukazují.“ Dvojí zápor a spojení dvou různých omezení brzdí čtení. Nahradit tuto větu dvěma: **„Z dat nepoznáme, kolik z těchto URL patří nově publikovaným článkům. Pokud dvojice v jednom exportu chybí, neznamená to, že v daném měsíci neměla žádná zobrazení.“**
- `clanek.mdx:55`: „Zobrazení přibylo, kliky ubyly. Z toho ale ještě neplyne…“ Odstavec opakuje úvod i právě přečtenou tabulku. **Celý odstavec vypustit; nepřidávat náhradní text.** Omezení závěru zůstane v úvodu, výsledcích i shrnutí.

České uvozovky v běžném textu jsou správně. Rovné uvozovky ohraničující YAML a vlastnosti komponent jsou syntaxe, nikoli typografická chyba. Zápisy procent, tisíců a „−1,4 procentního bodu“ jsou v pořádku; relativní pokles „asi o 43 %“ není důvod převádět na procentní body. U názvů produktů, API a technického parametru `startRow` nenavrhuji mechanické počešťování.

### 9. [TIP] SEO titulek může začínat přímo cílovým spojením „pokles CTR“

**Citace:** `clanek.mdx:3`: „Klesá CTR článků? Srovnejte stejné dotazy v Search Console“.

**Posouzení:** Titulek má 58 znaků, takže délku splňuje. Významově je relevantní a obsahuje CTR blízko začátku; nejde o překážku publikace. Přesné cílové spojení lze dát úplně dopředu bez prodlužování.

**Přesná volitelná náhrada `seoTitle` (51 znaků):**

> Pokles CTR článků: srovnání dotazů v Search Console

`description` má 159 znaků, tedy povolenou délku. Délku `title` neposuzuji, protože samostatný `seoTitle` existuje. Slug je smysluplný. Oba interní odkazy odpovídají dodaným článkům a odkaz na `/pack/` vede ke konkrétnímu produktu; další interní odkaz není nutné přidávat jen kvůli počtu.

## CTA a nejasnosti v podkladech

**CTA na `clanek.mdx:154` obstojí:** kanonický název AI SEO Wireframe Pack, cena 1 490 Kč včetně DPH, sedm typů stránek i uvedené materiály odpovídají `zdroje/pack.ts:50`, `:63`, `:94` a `:205`. Cena je mimo text odkazu. CTA neslibuje obnovení CTR, měření příčiny ani zaručené citace. Není důvod jej nahrazovat generickým kontaktem nebo přidávat službu mimo obsah Packu.

Podklady obsahují rozpor: `05-messaging-a-tonalita.md:60` uvádí u Packu „bez DPH“, zatímco kanonický `zdroje/pack.ts:63` a `:70` výslovně potvrzuje konečnou cenu včetně DPH. Pro audit článku má přednost kanonický produktový soubor podle zadání; správnou cenu v článku proto neoznačuji za vadu. Podklady nebyly upraveny.

Mobilní chování tabulek nelze potvrdit bez šablony stránky a stylů. Nález 6 je posouzení čitelnosti a návrh struktury, nikoli tvrzení o prokázané chybě vykreslení.

Původní mechanický checker skillu `cestina-audit` na uvedené cestě není dostupný. Proběhl redakční průchod proti celému dodanému slovníku verze 75 a samostatné měření délek; nepotvrzuji nový výsledek „checker 0“. Článek nebyl odeslán do externího API. Slovník ani auditní log skillu nebyly měněny, protože zadání povoluje pouze tento výstup.

## Stav vypořádání kola 1

Kontrola zahrnula frontmatter, FAQ, nadpisy, tabulky, tělo i čtenářské vlastnosti komponent `Stepper`, `Insight` a `Mistake`.

| Bod vypořádání | Stav v dodaném článku |
|---|---|
| 1. Dokumentace versus neověřené rozhraní | Přijato. Tvrzení o limitu jsou připsaná nápovědě (ř. 27, 71), FAQ uvádí neověřené rozhraní a popis generativního přehledu je dokumentačně vymezený (ř. 117). Kategorické tvrzení o celé Search Console nezůstalo. |
| 2. Anonymizované dotazy a filtr dotazů | Vyřešeno v těle i FAQ (ř. 59, 25). Podmínka bez filtru dotazů je zachovaná. |
| 3. API a nezaručená úplnost stránkování | Vyřešeno v FAQ a upozornění (ř. 27, 71); krok 2 zachovává společné nastavení. |
| 4. Párování, váhy a nepodložený rozklad příčin | Částečně. Výsledky a komponenty jsou opravené, ale `answer` zachoval „nebo hlavně kvůli…“. Nález 1 je [BLOCKER]; srozumitelnost výpočtu řeší nález 4. |
| 5. Podmínky přehledu generativní AI | Částečně. Hlavní text podmínky doplnil (ř. 117), FAQ 4 je stále vynechává (ř. 31). Nález 3 je [BLOCKER]. |
| 6. Počty URL a nedoložené nové články/dvojice | Vyřešeno. Je uvedeno 130 → 214 a přítomnost v exportech se nezaměňuje za vznik článku či dvojice (ř. 88, 103, 104, 110). Jazykové uhlazení ř. 110 v nálezu 8 tuto věcnou opravu neruší. |
| 7. Zbytek do součtu není ověřený soubor anonymizovaných dotazů | Vyřešeno věcně (ř. 68). Nález 5 požaduje jen vysvětlit označení a výpočet, nikoli měnit správné omezení. |
| 8. Stejná versus podobná průměrná pozice | Částečně. Zkratky zůstaly v úvodu, `answer`, H2 a tučných větách. Nález 2 je [BLOCKER]. |
| 9. Rozdíl součtů | Vyřešeno: 1,42 % zobrazení, 0,65 % kliků, důvod nedoložený (ř. 53). |
| 10. Omezení sezónnosti | Vyřešeno v kroku 1, FAQ 5 i komponentě chyby 03 (ř. 80, 33, 133–134). |

**Nezapracovaná věta o `aggregationType: auto`: důvod přijímám.** Článek nepředkládá hotový API požadavek, detail nastavení zůstává doložený v tabulce podmínek (`research.md:50`) a jeho vynechání v čtenářském shrnutí zde nevytváří opačný technický pokyn.

**Celkově:** sedm bodů kola 1 je vypořádáno a tři jen částečně. Před publikací dokončit tyto tři opravy a zpřístupnit výpočet i výsledkovou tabulku cílovému čtenáři.
