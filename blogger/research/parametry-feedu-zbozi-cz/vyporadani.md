# Vypořádání C4 — Parametry ve feedu pro Zboží.cz

Opravený návrh má SHA-256 `50756b41217ad7ef3f1afc28f7515c1f6007bd0ac6be5bd0090a1e8d63508dfb`. Kontrola zahrnula frontmatter, všechny nadpisy a odkazy, obsah infografik, rozbalovací bloky, popisky formulářových prvků i texty kroků.

## Věcný audit

| ID | Stav | Úprava |
|---|---|---|
| F1 · zásadní | Opraveno | V postupu je ověření skutečného zařazení varianty na Zboží.cz a podmíněná kontrola celé hodnoty CATEGORYTEXT s odkazem na specifikaci. XML pochází z adresy přiřazené téže provozovně. Podmínka je v krátké odpovědi, kroku, seznamu i odkazu u platforem. |
| F2 · zásadní | Opraveno | FAQ i první krok vážou CSV na případ, kdy diagnostika skutečně chybějící údaje hlásí. Kontrola rozpoznání vychází z odkázané nápovědy. Text neslibuje účinek opravy ani přesnou podobu přihlášeného rozhraní. Veřejný filtr je samostatná kontrola. |
| F3 · drobný | Opraveno | Výklad u grafu dává prioritu kategorii a používá konkrétní šířku jako příklad podmínky filtru. Přepínač a shrnutí zmiňují výhradně shodu šířky. Další podmínky zobrazení jsou uvedené v kladném stavu. |
| F4 · drobný | Opraveno | Veřejný katalog CSV/JSON uvádí povolené parametry a formáty hodnot. CSV z diagnostiky zaznamenává chybějící údaje u vlastních nabídek. První krok kombinuje oba zdroje, FAQ je výslovně rozlišuje. |

## Jazykový audit

| ID | Stav | Úprava |
|---|---|---|
| J01 · zásadní formulace | Opraveno | Priorita závisí na kategorii. V odpovědi i výkladu příkladu je shoda omezena na konkrétní filtr. |
| J02 · zásadní formulace | Opraveno | Nadpis říká, jakou šířku zákazník vybral. Volby rozlišují neznámou šířku a rozpoznaných 205 mm. Oba výsledky má čtenář v HTML i bez obsluhy přepínače. |
| J03 · zásadní formulace | Opraveno | Celé číslo se vztahuje jen k šířce v ukázce. Název, typ hodnoty a případnou jednotku si čtenář ověří pro každý další parametr. |
| J04 · drobný | Opraveno | Přidán počet do meta popisu. První krok a FAQ propojují podmíněný export se seznamem priorit pro kategorii. |
| J05 · drobný | Opraveno | Titulek používá jméno kategorie a celkový počet. Popisek legendy rozlišuje počty a příklady, zkráceno na „např.“ kvůli šířce mobilu. Odkaz říká, že jde o seznam parametrů podle kategorií v JSON. |
| J06 · drobný | Opraveno | Samostatné věty pro doporučení, kategoriální výjimku a obsah bloku PARAM. |
| J07 · drobný | Opraveno | FAQ uvádí konkrétní položky nabídky a kontrolu feedu po uložení. Dvě hodiny se ve výkladu vztahují k exportu Shoptetu, následná kontrola k načtení Seznamem. |
| J08 · drobný | Opraveno | Třetí krok používá název s jasnou akcí. Seznam ověřuje zařazení varianty, název a hodnotu v XML včetně případné jednotky a rozpoznání po načtení. |
| J09 · drobný | Opraveno | Jasný pokyn zapnout filtr a hledat vlastní nabídku. U produktové karty má čtenář otevřít seznam obchodů. |
| J10 · drobný | Opraveno | Text přímo vysvětluje, proč má stejný údaj jinou prioritu podle kategorie. Závěrečný odkaz uvádí registraci, feed a párování. |
| J11 · drobný | Opraveno | V nadpisu, ovládacím prvku, výstupu, rozbalovacím bloku i textu odkazu je u 205 mm nezlomitelná mezera. URL a XML používají původní hodnoty. |

Všechny nálezy zapracovány. Podmínky F1 a F2 předány auditorovi k doověření. Strojová kontrola této revize vrátila 0 nálezů při 1 115 slovech.

## Závěrečný audit C5

| ID | Stav | Úprava |
|---|---|---|
| C5.1 · zásadní | Opraveno | Samostatná odpověď o Shoptetu uvádí až dvě hodiny na obnovení XML podle nápovědy, kontrolu konkrétní nabídky v novém XML a samostatné následné načtení Seznamem. Tělo článku omezuje dvě hodiny stejně. |
| C5.2 · drobný | Opraveno | FAQ uvádí, že export už obsahuje důležitost chybějících parametrů. Krok popisuje sestupné řazení podle jejich počtu bez názvů sloupců; veřejný katalog slouží k ověření zápisu. Podmínka aktivního hlášení z auditu F2 zůstala. |
| C5.3 · drobný | Opraveno | Krátká odpověď, třetí krok a seznam cílí na hodnotu mezi rozpoznanými parametry stejné nabídky. Umístění pod PARAM v záložce „Nabídky“ je výslovně připsané nápovědě. Veřejný filtr prověřuje dohledatelnost, hodnotu ověřuje kontrola v Centru prodejce. |
| C5.4 · drobný | Opraveno | Upgates vede i na doložené předdefinované vlastní pole pro parametry a formát názvu, hodnoty a jednotky. Po vygenerování nové verze se údaj kontroluje ve feedu správné provozovny. |

Technická úprava ubrala mezeru mezi panelem přepínače a jeho doprovodným výkladem. Na 320 px stačí prostor pod hlavičkou i pro vyšší stav celého bloku. Obsah a měřítko grafiky se touto úpravou nemění.

Konečný návrh k ověření má SHA-256 `12ab60d8ded6bfd120cc14c1ebb15c411f1e8f2383af8478101b462f6db26466`.
