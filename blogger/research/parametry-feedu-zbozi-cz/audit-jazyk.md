# C3 — Jazykový audit parametrů ve feedu pro Zboží.cz

**Verdikt: zapracovat před publikací.** Tři zásadní nálezy se týkají formulací, které mění význam praktické rady. Osm drobných nálezů se týká srozumitelnosti, popisků a typografie.

Kontrolovaná verze: `tmp/parametry-feedu-zbozi-cz/draft.mdx`, SHA-256 `2fdbe6c55c23f2d26c920832002d757bf30b7a12836c2095b42a77871c325395`. Čísla řádků odkazují na tuto verzi. Posouzení zahrnuje metadata, krátkou odpověď, FAQ, tělo článku i texty grafiky a ovládacích prvků v MDX. Mechanický průchod `jazyk-check.py` podle projektového slovníku vrátil 0 nálezů. Chování přepínače se čtečkou obrazovky se v tomto průchodu netestovalo.

## Zásadní nálezy

### J01 — Rozsah doporučení o kritických parametrech, ř. 5 a 71

> Začněte chybějícími kritickými hodnotami, které lidé používají při filtrování.
>
> **Začněte kritickými parametry.** Určují, zda nabídka odpovídá zvolenému filtru.

První věta spojuje výběr parametrů s tím, co lidé skutečně používají, a postup pak pracuje s prioritami z katalogu. Druhá věta přisuzuje stejný účinek celé skupině kritických parametrů. Model v článku ukazuje konkrétní vazbu šířky na filtr šířky.

**Krátká odpověď:** „Nejdřív doplňte hodnoty kritických parametrů uvedených pro danou kategorii.“

**Výklad u grafu:** „Začněte kritickými parametry dané kategorie. U letních pneumatik mezi ně patří šířka. Když Seznam údaj o šířce nezná, nabídka nesplní filtr podle šířky.“

### J02 — Výsledek modelu a text dostupný bez přepnutí, ř. 88–109

> Zákazník filtruje šířku 205 mm
>
> Šířka chybí
>
> Rozpoznáno 205 mm
>
> Podmínka filtru splněna
>
> Nabídka může projít filtrem šířky. Záleží i na dalších podmínkách zobrazení.
>
> Přepnutím porovnáte stejnou nabídku před rozpoznáním šířky a po něm. Zkouška v modelu mění jen jednu vlastnost.

Přepínač porovnává dva stavy údaje. Popisek „Šířka chybí“ může označovat chybějící hodnotu v XML i hodnotu, kterou Seznam nerozpoznal. „Může projít filtrem šířky“ zpochybňuje výsledek, který stav už označil jako splněný. Má-li čtenář k dispozici jen doprovodný odstavec u modelu, dočte se, co má přepnout, ale výsledek porovnání v něm chybí.

- Nadpis „Zákazník ve filtru zvolí šířku 205 mm“.
- Volby „Seznam šířku nerozpoznal“ a „Seznam rozpoznal šířku 205 mm“.
- Kladný výsledek „Nabídka splňuje podmínku pro šířku 205 mm. Její zobrazení závisí i na dalších podmínkách.“
- Doprovodný text „Pokud Seznam šířku nezná, nabídka podmínku nesplní. Pokud rozpozná hodnotu 205 mm, nabídka splňuje podmínku pro zvolenou šířku.“

### J03 — Celé číslo patří ke konkrétní ukázce, ř. 117 a 127

> Ve správném `SHOPITEM` pošlete název podle katalogu, hodnotu jako celé číslo a jednotku zvlášť. Příklad je dílčí blok jedné nabídky z kategorie **Letní osobní pneu**.
>
> Další parametr má vlastní blok `PARAM`. Pro jinou kategorii si znovu ověřte název, typ hodnoty a jednotku. Ukázka pokrývá jen šířku.

Pokyn k celému číslu zní jako obecný způsob zápisu. Věta za ukázkou ukládá ověření formátu až při změně kategorie. Čtenář tak může pravidlo pro šířku přenést i na jiné parametry pneumatik.

**Před ukázkou:** „Pro nabídku z kategorie Letní osobní pneu zapište parametr šířky do bloku `PARAM` uvnitř `SHOPITEM`. Do `PARAM_NAME` patří katalogový název `šířka pneu`, do `VAL` číslo `205` a do `UNIT` jednotka `mm`.“

**Za ukázkou:** „Každý další parametr zapište do vlastního bloku `PARAM`. V katalogu příslušné kategorie si pro každý parametr ověřte název, formát hodnoty a případnou jednotku.“

## Drobné nálezy

### J04 — Podle čeho řadit nabídky, ř. 4, 25 a 142

> Seřaďte nabídky podle chybějících kritických parametrů.
>
> Nabídky můžete vyexportovat do CSV a seřadit podle počtu chybějících kritických údajů.

Meta popis může znamenat řazení podle názvu parametru. FAQ a návod uvádějí počet, ale vynechávají souvislost s katalogem kategorie. Krátký krok vysvětluje, kde poznat prioritu, i když ji čtenář nevidí v exportu.

- Meta popis „Seřaďte nabídky podle počtu chybějících kritických parametrů.“
- FAQ „V Centru prodejce otevřete Diagnostiku a vyberte událost ‚Chybí parametry (PARAM)‘. Stáhněte seznam do CSV. Podle katalogu dané kategorie zjistěte, které chybějící parametry jsou kritické.“
- První krok „V Diagnostice otevřete událost ‚Chybí parametry (PARAM)‘ a stáhněte seznam do CSV. Podle katalogu kategorie určete, které z chybějících parametrů jsou kritické. Začněte nabídkou, které jich chybí nejvíc.“

### J05 — Samostatně čitelná legenda grafu, ř. 60–67

> 14 parametrů pro letní osobní pneumatiky
>
> Kritické / 4 · šířka pneu
>
> Důležité / 8 · přilnavost na mokru
>
> Doplňkové / 2 · použití duše
>
> Katalog Seznamu v JSON

Pruh s čísly má `aria-hidden="true"`, takže text v legendě nese informaci samostatně. Oddělovač neříká, co číslo počítá a že za ním stojí jeden příklad. „Katalog Seznamu v JSON“ navíc zní šířeji než odkazovaný seznam parametrů.

- Titulek „14 parametrů v kategorii Letní osobní pneu“.
- Legenda „Kritické — 4 parametry, například šířka pneu“. Stejný vzor pro „Důležité — 8 parametrů, například přilnavost na mokru“ a „Doplňkové — 2 parametry, například použití duše“.
- Text odkazu „Seznam parametrů podle kategorií (JSON)“.

### J06 — Pravidlo v odpovědi na povinnost značky, ř. 23

> Specifikace Zboží.cz uvádí PARAM jako doporučenou značku s výjimkou kategorií zbraní a střeliva, u kterých je povinná. Uvnitř každého bloku PARAM jsou povinné PARAM_NAME a VAL. Značka UNIT je podle specifikace nepovinná.

Čtenář čeká na podstatnou výjimku až na konci dlouhé věty. V krátkých větách se snáze rozliší povinnost značky od povinných položek uvnitř bloku.

„Ve většině kategorií je značka PARAM doporučená. V kategoriích zbraní a střeliva ji Zboží.cz vyžaduje. Každý blok PARAM musí obsahovat značky PARAM_NAME a VAL. Značka UNIT je nepovinná.“

### J07 — Konkrétní kontrola po změně v Shoptetu, ř. 27 a 157

> Po úpravě ověřte skutečný export a počkejte, až ho Seznam načte.
>
> Změna se do XML může propsat až za dvě hodiny. Další čas může potřebovat Seznam ke stažení a zobrazení.

„Skutečný export“ nepojmenovává, co má čtenář zkontrolovat. Druhá citace zaměňuje načtení feedu a zobrazení výsledné změny tím, že obě slovesa nechává bez předmětu. Odpověď v FAQ zároveň lépe funguje, když pojmenovává každý bod cesty v menu jako položku rozhraní.

- FAQ „V Shoptetu otevřete ‚Propojení‘ → ‚Seznam‘. Na záložce ‚Seznam Nákupy‘ najdete v sekci ‚XML feed‘ volby pro popisné a filtrační parametry. Po uložení otevřete XML feed a ověřte, že se v něm parametry objevily. Pak počkejte, až Seznam aktualizovaný feed načte.“
- Text v rozbalovacím bloku „Podle nápovědy Shoptetu se změna v XML může objevit až za dvě hodiny. Centrum prodejce zkontrolujte po dalším načtení feedu Seznamem.“

### J08 — Kontrolní seznam potřebuje popsat stav, ř. 143–150

> Zkontrolujte název, hodnotu i jednotku uvnitř bloku PARAM.
>
> Ověřte rozpoznání po zpracování
>
> Kategorie a varianta odpovídají údajům ve feedu.
>
> Hotové XML obsahuje správný PARAM.

„Ověřte rozpoznání“ je abstraktní titulek. První zaškrtávací položka neříká, s čím čtenář kategorii a variantu porovnává, a druhá nevymezuje správnost. FAQ přitom vysvětluje, že jednotka je v obecné specifikaci nepovinná.

- Druhý krok „V bloku PARAM zkontrolujte název, hodnotu a případnou jednotku.“
- Název třetího kroku „Ověřte hodnotu po načtení feedu“.
- Kontrolní seznam „Kategorie i varianta ve feedu odpovídají opravované nabídce.“ a „Blok PARAM obsahuje správný název, hodnotu a případnou jednotku.“

### J09 — Pokyn pro kontrolu ve výsledcích, ř. 163

> U filtru se dívejte na nabídku konkrétního prodejce. Produktová karta může obsahovat nabídky více obchodů.

„U filtru se dívejte“ neříká, kterou akci má čtenář v rozhraní udělat. Důležité je, zda ve výsledku najde vlastní nabídku, i když karta sdružuje více obchodů.

„Na Zboží.cz zapněte příslušný filtr. Pokud ve výsledcích najdete produktovou kartu, otevřete ji a v seznamu obchodů hledejte nabídku svého e-shopu.“

### J10 — Kostrbaté vazby v pořadí oprav a v odkazu na návod, ř. 73 a 165

> Pořadí práce si určujte **podle kategorie a nabídky**.
>
> Přehled registrace, feedu a párování popisuje [návod k Zboží.cz](/blog/zbozi-cz-pro-ai/).

„Podle nabídky“ je neurčité, protože rozhodují její chybějící parametry. „Přehled popisuje návod“ spojuje dvě slova pro podobný typ textu.

- „Při řazení nabídek k opravě zohledněte, které kritické parametry jim v jejich kategorii chybějí.“
- „Registraci, nastavení feedu a párování nabídek popisuje návod k Zboží.cz.“

### J11 — Číslo s jednotkou na jednom řádku, ř. 88, 95, 115 a 127

> 205 mm

Na úzkém displeji se může číslo oddělit od jednotky v nadpisu, volbě přepínače i odkazu.

„205 mm“ s nezlomitelnou mezerou mezi číslem a jednotkou ve viditelných textech.

---

`aiseo-blogger / OpenAI Codex`
