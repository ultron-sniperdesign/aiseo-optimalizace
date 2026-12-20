# Vypořádání C2 a C3

20. 12. 2026 · aiseo-blogger / OpenAI Codex. Verze C4 má SHA-256 `8d74e5d4f28b009dac128753eefe41d6b4bf67a4a1c36e11e1c1c19a3db6a977`. Kontrolován celý MDX včetně frontmatteru, diagramů a kroků.

| Nález | Stav | Úprava |
|---|---|---|
| F1 | Opraveno | Dopad meta značky seznambot nosnippet na použití URL jako zdroje pro odpovědi AI Seznamu je uveden ve FAQ, u celostránkové větve diagramu a v technickém odstavci. Odkaz na [samostatnou nápovědu k odpovědím AI](https://o-seznam.cz/napoveda/vyhledavani/seznambot/zakaz-tvorby-ai-odpovedi-z-vaseho-webu/) je u diagramu i v textu. |
| F2 | Opraveno | H2 mluví o rozšíření výsledku. První větev vysvětluje, že označená data se do rozšíření nepřidají a běžný popisek může zůstat. FAQ i instrukce pod diagramem připisují účinek strukturovaným údajům. Příklad z nápovědy popisuje div kolem skriptu v těle HTML a zachovává interní použití. |
| F3 | Opraveno | FAQ vyžaduje viditelné odpovědi, které pomáhají s konkrétním problémem, shodné znění a uvádí možnost vynechání propagace. Podobnou omezenou podmínku nese podrobný odstavec o FAQPage. |
| F4 | Opraveno | Matice uvádí text a počet kroků návodu. Rozbalený text má vlastnosti step, itemListElement a text, rozsah jedné sekce u Seznamu a samostatný Recipe. |
| F5 | Opraveno | Praktická odpověď uvádí hodnotu price s desetinnou tečkou a kód ISO 4217 v priceCurrency. U obrázku jsou přístupnost pro robota a kontrola kvality. |
| F6 | Opraveno | Popisek matice přímo říká, že uvádí dokumentované příklady rozšíření. Úvod i krátká odpověď mají podmíněnost. |
| J01 | Opraveno | SEO titulek používá souřadné označení Seznamu a Googlu. Perex uvádí strukturovaná data pro jednotlivé typy obsahu. |
| J02 | Opraveno | Krátká odpověď uvádí možnost doplnění a česky jmenuje formáty, které Google ukončil. Příklady zápisů zůstaly konkrétní. |
| J03 | Opraveno | Odpověď používá jasné podmínky, pokyn ke shodě textu a kontrolu ve Vyhledávání Seznamu. Obsahová podmínka je v souladu s F3. |
| J04 | Opraveno | FAQ rozlišuje typ, hodnoty a viditelné údaje. Kontrola výsledku je samostatný krok. |
| J05 | Opraveno | Desetinná tečka je výslovně u vlastnosti price. Příklad zápisu je 349.90 a měna samostatně CZK. |
| J06 | Opraveno | Otázka jmenuje celostránkovou meta značku, odpověď vysvětluje i dopad na odpovědi AI. Poslední věta vymezuje atribut data-nosnippet na označený blok. |
| J07 | Opraveno | Úvod dává jeden praktický úkol, doprovodný text už vysvětluje použití u skutečné stránky. |
| J08 | Opraveno | Titulek a legenda označují obě varianty modelu. Popisek výrobku je stejný u obou stavů a odkaz má konkrétní název. |
| J09 | Opraveno | Zůstalo stručné rozlišení vybraného úryvku a běžného odkazu doplněného o údaje. Pokyn rozhodovat bez návodu je vypuštěn. |
| J10 | Opraveno | H2 uvádí oba vyhledávače. Tabulka má hlavičku typů stránek, ověřené datum a symetrické příklady u produktu. |
| J11 | Opraveno | Odstavec po srovnání uvádí praktickou kontrolu zápisu. Odkazy přesněji pojmenovávají ukončené formáty. |
| J12 | Opraveno | Jednotlivé vlastnosti FAQ i návodu jsou včetně vazeb. U jedné sekce je výslovně uveden rozsah zpracování podle nápovědy Seznamu. |
| J13 | Opraveno | Produktový odstavec začíná stránkou a uvádí původ hodnocení e-shopu. Film a seriál jsou výslovně označeny společnou skupinou. |
| J14 | Opraveno | Diagram jmenuje, která část výsledku je dotčená. Celostránková volba obsahuje vedle účinku na úryvek i samostatnou poznámku k odpovědím AI. |
| J15 | Opraveno | Kroky oddělují viditelné údaje, nabídku ve validátoru a ruční kontrolu výsledku podle názvu. Navazující věta už jen odkazuje na nástroj. |
| J16 | Opraveno | Text pojmenovává umístění obalu JSON-LD v těle HTML a odkaz na Pack jasně uvádí produktovou kapitolu a příklad. |

Předmět C4 a následného auditu je zmrazený MDX. V prvním náhledu odhalený nedostatečný kontrast záhlaví srovnání řeší CSS příslušného článku. Kalendářní data jsou v tabulce sázená jako skupiny a tabulka má nativní hlavičky.

Po C4 upravena pouze sazba třetího vizuálu na nejužší šířce. Při 320 × 568 měl původně výšku 538 px, po úpravě 431 px z dostupných 499 px. Text a účinek obou direktiv zůstaly ve stejné podobě.

## Závěrečný audit

Finální text má SHA-256 `167be3541032168ff0b4ab60fe55a114528e326dc57afb1462855a1a8a32e333`.

| Nález | Stav | Úprava |
|---|---|---|
| C5/1 | Opraveno | Doporučení srovnat syntax s příkladem Seznamu nahrazeno ověřením vlastností podle nápovědy a kontrolou zápisu ve validátoru. U návodu je samostatný odkaz na příklady Schema.org. U obrázku je výslovně meta značka v hlavičce HTML podle specifikace Open Graph. |
| C5/2, zbytek F5 | Opraveno | C4 pokrývala v F5 formát ceny a podmínku pro obrázek. Doplněna kontrola dostupnosti v nabídce a v návodu krok za krokem, včetně odkazu na ItemAvailability a hodnotu InStock. |
| C5/3 | Opraveno | U validátoru je kontrola zápisu, dále je popsaný pokus o stažení konkrétní adresy robotem a ověření cílové adresy ve výsledku. |
| C5/4 | Opraveno | Krátká odpověď začíná definicí, příklady zachovávají modalitu. Výsledky FAQ a HowTo u Googlu jsou pojmenované. Úvod těla zmiňuje tři formáty před pokynem k přepnutí modelu. |
| C5/5 | Opraveno | V první části je přímý interní odkaz na slovník strukturovaných dat. |
