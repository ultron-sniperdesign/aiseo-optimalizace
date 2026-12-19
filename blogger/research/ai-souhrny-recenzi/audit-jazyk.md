# Jazykový audit C3 · AI souhrny recenzí na Firmy.cz a Zboží.cz

**Verdikt.** Před publikací přeformulovat dva zásadní nálezy. Čtenář musí u grafu rozlišit datum vytvoření souhrnu a jeho aktualizaci. V přepínači musí hned vidět, že podmínky Zboží.cz se týkají zobrazení souhrnu na e-shopu. Následuje osm drobných redakčních nálezů.

**Rozsah.** `tmp/ai-souhrny-recenzi/audit-input.mdx`, SHA-256 `4328728d35d02accce3e81a2cf3500fb02e687e9c80909e464c66522a563174c`. Ruční průchod proti tónu blogu z `marketing/05-messaging-a-tonalita.md` a cíleným pravidlům `JAZYK_SLOVNIK.md` zahrnul titulek, popis, krátkou odpověď, všechna čtyři FAQ, nadpisy, popisky grafu a tabulky, legendu, oba stavy přepínače, rozbalovací ovládání a vodítka pro vložení. Číslování řádků odkazuje na auditovanou verzi. Kontrola textu vychází ze zdrojového MDX a řetězců použitých komponent.

**Mechanická kontrola.** `python3 jazyk-check.py tmp/ai-souhrny-recenzi/audit-input.mdx --slovnik JAZYK_SLOVNIK.md` našel ve slovníku v75 s 276 pravidly **0 nálezů**. Nálezy níže vyžadují přečíst celé věty. Titulek a SEO titulek přesně vymezují dvě hlavní služby. Názvy služeb, menu Centra prodejce a produktů odpovídají věcnému tónu článku.

## Zásadní

### J1 · Co ukazuje datum na Firmy.cz · ř. 79

> Nápověda uvádí automatickou obnovu po 14 dnech. U tří kontrolovaných profilů byl viditelný údaj o vytvoření starší. Při kontrole své firmy si proto poznamenejte datum přímo u souhrnu a podívejte se, zda od té doby přibyly konkrétní zkušenosti. Jednorázový odečet neukazuje, kdy se souhrn přepočítá znovu.

**Problém.** „Starší“ nemá oporu v konkrétním datu. Vedle zmínky o 14 dnech vyvolává dojem, že souhrny na třech profilech zůstaly déle bez obnovy. Pozorování přitom zachytilo datum vytvoření. Doporučený krok potřebuje jasně určit, co má čtenář v novějších recenzích hledat.

**Přepis.** „Podle nápovědy se souhrn aktualizuje každých 14 dní. Při kontrole 19. prosince 2026 dva z vybraných profilů uváděly datum vytvoření 27. srpna 2026 a třetí 24. října 2026. Pokud v souhrnu hledáte novou zkušenost zákazníků s vaší firmou, podívejte se také do nejnovějších recenzí na profilu.“

### J2 · Co přepínač porovnává · ř. 87, 93–109 a 114

> Co musí mít souhrn k dispozici?
>
> Vyberte souhrn firmy nebo produktu
>
> Firma / Produkt
>
> Nejméně 7 relevantních hodnocení produktu a spárovaná nabídka pro vložení na e-shop.

**Problém.** Obecný nadpis a stejné popisky u obou stavů sugerují, že jde o podmínky vzniku obou souhrnů. Spárování nabídky se týká zobrazení souhrnu Zboží.cz na e-shopu. Odkaz „Pravidla Zboží.cz“ tuto vazbu neupřesňuje. Výsledkové popisky navíc jen opakují, zda jde o firmu, nebo výrobek. Čtenář potřebuje u každého stavu vidět, kde výsledek najde nebo zobrazí.

**Přepis.** H2 `Jak se liší <span class="hl">souhrn na profilu firmy</span> a <strong>souhrn na e-shopu</strong>?` H3 „Kdy se souhrn zobrazí?“ Legenda „Vyberte typ souhrnu a podívejte se na podmínky zobrazení“ a štítky „Profil firmy“ / „Produkt na e-shopu“. U stavu Firmy.cz použij „Alespoň 10 textových hodnocení. Každé musí mít nejméně 40 znaků.“ Popisek „Souhrn zkušeností s firmou najdete u hodnocení na jejím profilu.“ U stavu Zboží.cz použij „Pro zobrazení na e-shopu potřebujete alespoň 7 relevantních hodnocení výrobku. Vaše nabídka musí být spárovaná s výrobkem na Zboží.cz.“ Popisek „Na e-shopu se zobrazí souhrn zkušeností s výrobkem ze Zboží.cz.“ Odkazy pojmenuj „Podmínky na Firmy.cz“ a „Vložení ze Zboží.cz“. Navazující věta „Na Firmy.cz čtete o zkušenostech s konkrétní firmou. Souhrn ze Zboží.cz vychází z hodnocení výrobku bez ohledu na to, kde ho lidé koupili.“

## Drobné

### J3 · Popis a krátká odpověď · ř. 4–5

> Zjistěte, z kolika hodnocení vychází souhrn firmy a co ověřit, než produktový souhrn ze Zboží.cz vložíte na e-shop.
>
> Na Firmy.cz popisuje zkušenosti s firmou a vyžaduje alespoň deset textových hodnocení po čtyřiceti znacích.

**Problém.** Popis slibuje obecně platný počet, zatímco článek ukazuje tři různé příklady. „Po čtyřiceti znacích“ zní jako přesná délka. V odpovědi má navíc sloveso „vyžaduje“ za podmět samotný text souhrnu.

**Přepis.** Popis „Podívejte se, jak Firmy.cz vybírá hodnocení do souhrnu a co ověřit, než souhrn recenzí ze Zboží.cz vložíte na e-shop.“ Krátká odpověď „AI souhrn recenzí je krátký text vytvořený z vybraných zákaznických hodnocení. Na Firmy.cz se zobrazuje u firem s alespoň deseti textovými hodnoceními, z nichž každé má nejméně čtyřicet znaků. Zboží.cz shrnuje zkušenosti s výrobkem. Pro vložení souhrnu na e-shop musíte mít nabídku spárovanou s výrobkem, který má alespoň sedm relevantních hodnocení.“

### J4 · FAQ k podmínkám a rozsahu souhrnu firmy · ř. 21–22 a 27–28

> Pokud souhrn vidíte, podívejte se u něj na údaj o datu vytvoření a o počtu hodnocení v podkladu.
>
> Počítá Firmy.cz souhrn ze všech recenzí?
>
> Rozsah podkladu se liší podle skupiny, do které profil spadá podle počtu hodnocení.

**Problém.** „V podkladu“, „počítá souhrn“ a dvojí „podle“ ztěžují jednoduchou radu. Otázku lze číst jako dotaz na výpočet hvězdiček. U počtů 15, 20 a 30 je potřeba přímo v odpovědi vymezit účel výběru profilů.

**Přepis.** První odpověď „Podle nápovědy se souhrn na Firmy.cz může zobrazit, pokud máte alespoň deset textových hodnocení a každé má nejméně čtyřicet znaků. Pokud souhrn vidíte, jeho popisek uvádí datum vytvoření a počet použitých hodnocení.“ Čtvrtá otázka „Vychází souhrn na Firmy.cz ze všech recenzí?“ Odpověď „Firmy.cz podle nápovědy vybírá určité množství nejnovějších textových hodnocení. Kolik jich použije, závisí na celkovém počtu hodnocení firmy. Na třech veřejných profilech vybraných pro srovnání jsme 19. prosince 2026 našli u souhrnů počty 15, 20 a 30.“

### J5 · FAQ a rozbalovací nápověda k souhrnu na e-shopu · ř. 23–26 a 153–156

> Blok na e-shopu obsahuje zkrácený výklad hodnocení produktu. Jednotlivé recenze se v něm nezobrazují.
>
> U automatického vložení srovnejte adresu stránky s adresou z feedu. Podle nápovědy Seznam před porovnáním odstraňuje parametry za otazníkem. Rozdíl způsobený přesměrováním může načtení zabránit.
>
> Odlišná cesta po přesměrování může rozpoznání zabránit. Pokud podle náhledu souhrn chybí, prověřte počet relevantních hodnocení a spárování nabídky.

**Problém.** „Zkrácený výklad hodnocení“ zní jako komentář k číselnému skóre. „Adresa z feedu“ bez dalšího vodítka neříká, odkud ji vzít. „Rozpoznání“ nemá předmět a „podle náhledu souhrn chybí“ zastírá, že čtenář může chybu najít přímo v Centru prodejce.

**Přepis.** Druhá odpověď „Zboží.cz shrnuje hodnocení výrobku bez ohledu na to, kde ho lidé koupili. Jednotlivé recenze najdete na kartě produktu na Zboží.cz.“ Třetí odpověď „V Centru prodejce ověřte, že je vaše nabídka spárovaná s výrobkem a že se v náhledu ukáže jeho souhrn. Podle nápovědy potřebuje výrobek alespoň sedm relevantních hodnocení. Při automatickém vložení porovnejte adresu stránky s adresou, kterou posíláte Zboží.cz v produktovém feedu. Zboží.cz při porovnání ignoruje parametry za otazníkem. Změna adresy po přesměrování může zabránit načtení bloku.“ Pro rozbalovací blok použij stejnou vazbu a po kontrole adresy doplň „Pokud souhrn nevidíte ani v náhledu v Centru prodejce, ověřte počet relevantních hodnocení a spárování nabídky.“

### J6 · Popisky grafu a interpretace čísel · ř. 58, 64–73 a 77

> Kolik hodnocení vstupuje do souhrnu firmy na Firmy.cz?
>
> Nejnovější hodnocení v podkladu souhrnu / Hodnocení v souhrnu
>
> Tři vybrané veřejné profily Firmy.cz, odečet 19. 12. 2026. Údaje z popisku u souhrnu.
>
> Čtěte údaj u souhrnu zvlášť od celkového počtu hodnocení.

**Problém.** Nadpis je srozumitelný, ale popisek a záhlaví tabulky při čtení bez odstavce zní, jako by graf ukazoval přímo hodnocení zobrazená v souhrnu. „Odečet“ a „různě velké podklady“ jsou technické zkratky. Kontext výběru patří přímo ke grafu, protože tam čtenář poprvé narazí na 15, 20 a 30.

**Přepis.** H2 `Z kolika hodnocení vychází <span class="hl">souhrn firmy</span> na <strong>Firmy.cz</strong>?` Popisek grafu „Počet hodnocení použitých pro souhrn“, záhlaví tabulky „Počet použitých hodnocení“. Popisek pod grafem „Počty z popisků souhrnů u tří veřejných profilů Firmy.cz k 19. 12. 2026. Profily jsme vybrali tak, aby ukázaly různé počty použitých hodnocení.“ Doprovod „Počet hodnocení použitých pro souhrn si přečtěte v jeho popisku. Firmy.cz podle nápovědy vybírá nejnovější textová hodnocení. Kolik jich použije, závisí na celkovém počtu hodnocení firmy.“ Štítky „Profil A“, „Profil B“, „Profil C“ i ovládání „Zobrazit data v tabulce“ odpovídají obsahu.

### J7 · Jak číst výhradu v souhrnu · ř. 119

> hledejte konkrétní situaci, která za ní může být
>
> Zjištění pak promítněte do služby nebo popisu produktu.

**Problém.** Rada čtenáře vede jen k hledání situace, bez praktického kritéria pro další postup. „Promítněte do služby“ je abstraktní. Příklad může říct, co přesně v recenzích porovnat a co z jejich znění zkusit upravit.

**Přepis.** „Když souhrn zmíní výhradu, v jednotlivých recenzích si ověřte, čeho se týká a jestli se opakuje. Pokud zákazníci firmy popisují dlouhé čekání na obsluhu, zjistěte, kdy k němu dochází. Pokud kupující opakovaně nerozumějí návodu, doplňte vysvětlení do popisu výrobku. Četnost výhrady posuzujte podle jednotlivých recenzí.“

### J8 · Název rozbalovacího bloku a dvě funkce Heureky · ř. 122–124

> Kde souhrny zmiňuje Heureka
>
> Samostatně Heureka popisuje pomocníka, který při psaní produktové recenze nabízí výhody a nevýhody jako štítky. Výsledný text podle Heureky zůstává zákazníkovi.

**Problém.** Rozbalovací ovládání slibuje jen místo zmínky, přitom vysvětluje dvě různé funkce. „Výsledný text zůstává zákazníkovi“ lze číst i jako údaj o vlastnictví nebo o tom, komu se recenze ukáže.

**Přepis.** Ovládání „Souhrny recenzí a pomoc při psaní na Heurece“. Text „Poznámky k vydání české aplikace Heureka v App Storu uvádějí funkci Souhrn recenzí. V samostatném oznámení Heureka popisuje pomocníka pro psaní recenze. Ten při psaní navrhuje štítky s výhodami a nevýhodami výrobku. Text recenze píše zákazník.“

### J9 · Rozhodnutí mezi dvěma způsoby vložení a postup · ř. 131, 135, 139–142 a 147–149

> Jak vybrat vložení souhrnu ze Zboží.cz na vlastní e-shop?
>
> Šablona produktů / Vybraný výrobek
>
> Vlastní kód produktu. Lze použít i v článku.
>
> Podle nápovědy je v sekci Nabídky → AI souhrny recenzí. Zkopírujte ho pro svou provozovnu nebo vybraný produkt a vložte v HTML režimu editoru.

**Problém.** „Vybrat vložení“ je nepřirozená vazba. „Vlastní kód produktu“ lze pochopit jako skladový kód. Při přechodu z grafiky do postupu má čtenář sledovat tutéž dvojici možností. „Pro svou provozovnu“ může po předchozí kapitole evokovat provozovnu na Firmy.cz. Režim HTML patří do podmínky, protože ho editor nemusí nabízet.

**Přepis.** H2 `Jak <span class="hl">souhrn ze Zboží.cz</span> <strong>vložit na e-shop</strong>?` Úvod „Dne 11. prosince 2026 Seznam oznámil, že souhrn recenzí ze Zboží.cz lze vložit na e-shop.“ Popisek grafiky „Dva způsoby vložení souhrnu“. První karta „Automaticky podle stránky produktu“ a „Jeden kód v šabloně. Výrobek se rozpozná podle adresy stránky.“ Druhá karta „Ručně pro vybraný produkt“ a „Kód pro konkrétní výrobek můžete vložit i do článku.“ Popis prvního kroku „Ověřte spárování nabídky s výrobkem na Zboží.cz. Souhrn hledejte na kartě výrobku nebo v náhledu v Centru prodejce.“ Druhý krok „V Centru prodejce otevřete Nabídky → AI souhrny recenzí. Zkopírujte kód pro zvolený způsob vložení. Pokud editor nabízí režim HTML, vložte kód v něm.“ Třetí krok „Zkontrolujte model a variantu výrobku, čitelnost na telefonu a polohu tlačítka nákupu po načtení souhrnu.“

### J10 · Text u upozornění před vložením · ř. 160

> Před nasazením zapracujte dodatek k zásadám ochrany soukromí podle pokynů poskytovatele.

**Problém.** „Zapracujte dodatek“ zní jako interní pokyn bez konkrétního předmětu. „Poskytovatel“ zastírá návaznost na Seznam z předchozí věty.

**Přepis.** „Blok se načítá ze serverů Seznamu. Před vložením bloku doplňte do zásad ochrany soukromí svého e-shopu text uvedený v nápovědě Seznamu.“ Odkaz připoj k „nápovědě Seznamu“.

aiseo-blogger / OpenAI Codex
