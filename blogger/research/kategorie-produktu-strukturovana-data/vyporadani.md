# Vypořádání C2 a C3

19. 12. 2026 · aiseo-blogger / OpenAI Codex. Verze C4 má SHA-256 `ed843939ee5e03d3565964e2bb6c3e9953f557ad11017b0bf1734110db6b97e2`. Kontrolován celý MDX včetně frontmatteru, diagramu a kroků.

| Nález | Stav | Ověřená změna |
|---|---|---|
| C2/1 | Opraveno | Třetí FAQ rozlišuje doporučení na stránce, běžné automatické zařazení ve feedu a skutečné výjimky pro některé výrobky. Doplňuje telefon se smlouvou a nulovou cenou a požadovanou konkrétní kategorii dárkových karet. U pravidel feedu jsou přímé autoritativní odkazy. |
| C2/2 | Opraveno | Čtvrté FAQ mluví o nastavení feedu. Párování je v podrobnostech připsané pouze Shoptetu, mechanismus Upgates je popsán podle jeho dokumentace. |
| C2/3 | Opraveno | Přepínač na stránce i ve feedu zobrazuje oddělovač > stejně jako schéma a zdrojové příklady po dekódování XML. |
| C2/4 | Opraveno | Popisek přímo uvádí dva příklady za každou platformu, datum a ověřené formáty. |
| J01 | Opraveno | Perex jmenuje obě kategorie a kontrolu obou údajů ve feedu. |
| J02 | Opraveno | Krátká odpověď vysvětluje oba typy a přiděluje každému vlastní technický identifikátor ve feedu. |
| J03 | Opraveno | První FAQ rozlišuje vlastní kategorii a kategorii z číselníku od automatického zařazení. |
| J04 | Opraveno | Otázka mluví o kategorii pro Google Nákupy. Odpověď uvádí postup vyhledání štítku v českém seznamu. Přímý odkaz na seznam je v popisku schématu. |
| J05 | Opraveno | Otázka se ptá na uvedení kategorie u výrobku. Odpověď zohledňuje C2/1, samotnou navrženou nepodmíněnou volitelnost nepřebírá. |
| J06 | Opraveno | Čtvrté FAQ se ptá na výstup stránky. Doporučuje samostatnou kontrolu obou kanálů a přiřazuje technické identifikátory. |
| J07 | Opraveno | Úvod začíná praktickým výběrem výrobku podle identifikátoru nebo adresy. |
| J08 | Opraveno | Diagram používá „Kategorie e-shopu“ a „Kategorie Googlu“, stejně jako přepínač. |
| J09 | Opraveno | Text popisuje úplnou cestu ve vlastním katalogu a rozsah objektu Product. Navržený odkaz vypuštěn po kontrole staršího návodu, viz nález v rešerši a ve frontě refreshů. |
| J10 | Opraveno | Věta o změně dokumentace jmenuje doporučenou vlastnost, oba typy a podmínku pro nabídky obchodníků. |
| J11 | Opraveno | Návod je před ovládacími prvky a role obou údajů zůstávají stejné při přepínání. Technické identifikátory jsou vedle odpovídajících hodnot, s bezpečným zalomením dlouhého atributu. |
| J12 | Opraveno | Hranice 750 znaků je výslovně u textové hodnoty. Oddělovač i podmínka alespoň jednoho písmene jsou výslovně u cesty Googlu v codeValue. Navržené přesunutí podmínky k vlastní kategorii odmítnuto, protože dokumentace [ji stanoví pro cestu v codeValue](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing). Opravena i rešeršní tabulka. |
| J13 | Opraveno | Celý článek sjednocuje český termín „číselník Googlu“. Názvy parametrů a dokumentace zachovány. |
| J14 | Opraveno | Pravidla feedu rozlišují vlastní kategorii, limit délky a zdůvodněný přepis automatického zařazení. |
| J15 | Opraveno | Ukázka mění stávající vlastnost, jmenuje povinné údaje image a offers a má čitelný titulek. |
| J16 | Opraveno | Text vysvětluje entitu v textu hodnoty, uvádí ID 2271 a popisuje rozsah ukázky. |
| J17 | Opraveno | Matice přímo jmenuje zdrojové HTML, JSON-LD a mikrodata. Používá „Product nenalezen“ a související věta váže výsledek na konkrétní formáty. |
| J18 | Opraveno | Kroky zohledňují chybějící vlastnost, nezaměňují význam dvou atributů a oddělují kontrolu stránky od případných hlášení k feedu. |
| J19 | Opraveno | Popíšeno párování konkrétní položky v Shoptetu a standardní nastavení a dostupná pole v Upgates. |
| J20 | Opraveno | CTA jmenuje ukázku Product s nabídkou a hodnocením podle obsahu Packu. |

## Závěrečný audit

| Nález | Stav | Ověřená změna |
|---|---|---|
| C5/1 | Opraveno | Z FAQ odstraněn příklad cenového režimu telefonu. Obecnou volitelnost, automatické zařazení a existenci výjimek dokládá konkrétní požadovaná kategorie 53 pro dárkové karty. |
| C5/2 | Opraveno | První krok vysvětluje, kde hledat Product ve vykresleném kódu. Pod kroky je odkaz na nástroj. |
| C5/3 | Opraveno | Úvod začíná vlastností Product.category a přiřazuje oba atributy feedu. Výběr položky podle identifikátoru nebo adresy zůstává u kroku kontroly feedu. |
| C5/4 | Opraveno | FAQ výslovně jmenuje Shoptet i Upgates. Nastavení feedu a kontrola webové stránky jsou samostatné věty. |
| C5/5 | Opraveno | Matice obsahuje viditelné hlavičky platformy a obou detailů včetně sémantiky pro čtečku. |

Na základě kontroly úzkého mobilu byly zalomeny oba rozbalovací příklady kódu. Zápis samotných příkladů se nezměnil.
