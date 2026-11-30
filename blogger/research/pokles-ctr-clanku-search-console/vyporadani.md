# Vypořádání auditů — pokles-ctr-clanku-search-console (run 8 série 2, 30. 11. 2026)

## Audit 1 (osa fakta, Codex)

Verdikt „opravit před publikací“: 5 BLOCKER, 5 WARNING. Auditor spustil `analyza.py` a nezávisle přepočítal součty, podíly,
změny i párování — čísla sedí, výhrady se týkají interpretace a podmínek. Podklady:
`Dokumenty/CODEX/z-clauda/2026-11-30-audit1-pokles-ctr-clanku-search-console/`.

**Zapracováno**

1. BLOCKER — popis obrazovky jen z nápovědy (1 000 řádků, porovnání se sloupcem rozdílu, dimenze přehledu generativní
   AI, „Search Console neodděluje“) → věta o porovnání období v přehledu Výkon z kroku 2 vypuštěna; limit tabulky
   a dimenze přehledu připsané nápovědě s poznámkou o neověřeném rozhraní; „Search Console Přehled od AI po dotazech
   neodděluje“ → „Exporty dotaz–stránka údaj o Přehledu od AI nemají“ (AI sekce, Mistake 04, shrnutí); FAQ 4 „údaj …
   jsme v dokumentaci nenašli“.
2. BLOCKER — chyběla podmínka „bez filtru dotazů“ u anonymizovaných dotazů v součtech → doplněno v textu sekce; FAQ 1
   ji už měla. Nápověda rozlišuje anonymizované a další vynechané řádky — rozlišeno.
3. BLOCKER — stránkování API bez výhrady úplnosti → FAQ 2 a Insight: úplný seznam ani stránkování nezaručí; krok 2:
   stejná služba, typ Web, filtr URL, bez filtru dotazů, zapsat nastavení a počet řádků. Navržená věta o
   `aggregationType` vypuštěna jako příliš technická pro čtenáře; je v tabulce podmínek.
4. BLOCKER — párování neodděluje chování od skladby, souhrnné CTR má jiné váhy → přepočteno se stálými vahami obou let
   (`vahy.py`): posun pozice ≤ 1 pokles při každém vážení (−43 / −34 / −39 %), všechny shodné dvojice závisí na vahách
   (−19 % souhrnně, +21 % s váhami 2025, −30 % s váhami 2026). `answer`, lead, FAQ 3, výsledková sekce (nový H2,
   sloupec se stálými vahami, tři odstavce), krok 4 (výpočet se stálými vahami), Mistake 01 a shrnutí bez „oddělí
   chování od skladby“ a bez příčiny.
5. BLOCKER — přehled generativní AI bez podmínek → zobrazení odkazů na vlastní web, bez Search Labs, nemusí se zobrazit
   při nedostatku zobrazení / vyloučení, dostupnost pro MEGA DETAIL neověřena (AI sekce, FAQ 4).
6. WARNING — „116 → 214“ a „nové články“ → „Počet různých URL v exportech vzrostl ze 130 na 214“, data neukazují nově
   publikované články ani skutečné zmizení; skupiny „jen loni / jen letos“ = přítomnost v exportu (krok 3, tabulka).
7. WARNING — zbytek do součtu podaný jako anonymizované dotazy → věta, že jde o rozdíl dvou exportů, kontrolní součet
   podle zařízení a nevysvětlený rozdíl; nadpis „Řádky s dotazem — jen čtvrtina až třetina zobrazení“.
8. WARNING — „na stejné pozici“ → „s podobnou průměrnou pozicí“, vážená pozice nezaručuje stejné rozložení.
9. WARNING — „rozdíl kolem 1,5 %“ → +1,42 % zobrazení, +0,65 % kliků, důvod nedoložen, směr stejný.
10. WARNING — sezónnost „neodstraní“ → krok 1, FAQ 5 a Mistake 03 přeformulovány („omezíte“, „nezaručíte“).

Tabulka podmínek v `research.md` doplněna o všech sedm bodů auditora (UI jen dokumentace, API, párování a váhy,
porovnání v rozhraní, hromadný export, přehled generativní AI, PT a kanonické URL).

**Nezapracováno**

- Navržená věta o `aggregationType: auto` do kroku 2 — pro čtenáře tutorialu zbytečně technická, v článku používám
  jen nastavení, které má čtenář zachovat (služba, typ, filtr, bez filtru dotazů); detail je v tabulce podmínek.

**Z17 (Python, celý článek po opravách):** „viditelných dotazů“ 0× (tabulka přejmenována), „stejné pozici“ 0×,
„oddělí chování“ 0×, „nové dvojice“ 0×, „116“ 0×, „Rychlý pohled“ 0×, „1,5 %“ 0×, „neodděluje“ 0×.

**Jazykový průchod:** `jazyk-check.py` 0, `kontrola-komponent.py` 0 (30. 11. 2026, po opravách). `answer` 50 slov,
FAQ 42–58 slov, description 159 znaků.

## Audit 2 (osa jazyk a struktura, Codex)

Verdikt „opravit před publikací“: 3 BLOCKER, 5 WARNING, 1 TIP. Sedm bodů kola 1 vypořádaných, tři jen částečně —
všechny tři dokončeny tady. Důvod u nezapracované věty o `aggregationType` auditor přijal. Podklady:
`Dokumenty/CODEX/z-clauda/2026-11-30-audit2-pokles-ctr-clanku-search-console/`.

**Zapracováno**

1. BLOCKER — `answer` dál sliboval rozlišení příspěvků („nebo hlavně kvůli…“, „v obou pohledech“) → nové znění podle
   návrhu: definice srovnání, kontrola stálými vahami, výsledek u dvojic s podobnou průměrnou pozicí, jen vrácené
   řádky, příčinu neurčuje (55 slov).
2. BLOCKER — „stejné pozice“ v úvodu a „s podobnou pozicí“ bez „průměrnou“ → úvod („na podobných průměrných pozicích“
   + definice CTR), výsledkový H2, tučná věta výsledku a odrážka v AI sekci. Návrh přepsat celý úvodní odstavec
   nepoužit — opakoval by `answer`; stačila oprava pozice a definice CTR.
3. BLOCKER — FAQ 4 bez podmínek přehledu generativní AI → doplněno (Search Labs, nemusí se zobrazit při nedostatku
   zobrazení / vyloučení), věta o typu Web z FAQ vypuštěna (je v textu).
4. WARNING — chyběl návod na výpočet stálých vah → nové H3 „Jak spočítat souhrnnou míru prokliku a stálé váhy“ se
   třemi kroky; FAQ 3 podle návrhu.
5. WARNING — „řádky s dotazem“ a „zbytek do součtu“ nevysvětlené → věta před tabulkou (co je řádek, co znamenají
   procenta), popisek „Míra prokliku vypočtená z rozdílu součtů“, odstavec o výpočtu zbytku.
6. WARNING — výsledková tabulka s pěti sloupci → tři tabulky pod H3 (všechny shodné dvojice, z toho 410, dvojice jen
   v jednom exportu) včetně vah 2026; věta, že 410 je podmnožina a počty se nesčítají.
7. WARNING — H2 bez pointy → „Pokles CTR článků“, „Srovnání dvojic dotaz–stránka — stejné období a kontrola vah
   zobrazení“, „Chyby při srovnání míry prokliku — samotný souhrn ani neúplné exporty nestačí“, „Srovnání stejných
   dotazů — ukáže pokles, příčinu neurčí“.
8. WARNING — náročné formulace → „granularita“ ve FAQ 5 nahrazena, krok 2 přepsán, dvojí zápor rozdělen na dvě věty,
   opakující odstavec pod první tabulkou vypuštěn.
9. TIP — `seoTitle` „Pokles CTR článků: srovnání dotazů v Search Console“ (51 znaků).

**Nezapracováno:** úplné přepsání úvodu (bod 2, důvod výše).

**Poznámka k podkladům:** auditor upozornil na rozpor `05-messaging-a-tonalita.md` („bez DPH“ u Packu) × `pack.ts`
(„včetně DPH“) — známá věc pro admina, článek drží kanonický `pack.ts`.

**Jazykový průchod:** `jazyk-check.py` 0, `kontrola-komponent.py` 0 (30. 11. 2026, po auditu 2).

## C5b (vlákno auditora 1, 30. 11. 2026)

Všech 10 oprav kola 1 **OBSTOJÍ**, nový [BLOCKER] žádný. Auditor spustil `analyza.py` i `vahy.py` a vážené výsledky
nezávisle přepočítal z obou exportů (−18,99 / +21,36 / −29,84 % u 1 314 dvojic; −43,44 / −34,38 / −39,09 % u 410
dvojic); „zhruba o 34 až 43 %“ i „se stálými vahami asi o 34 až 39 %“ obstojí. Postup v H3 odpovídá `vahy.py`.

Navíc po C5b: příchozí odkaz z `propad-navstevnosti-eshopu-ai` (sekce o článcích, navigační věta, `updated` beze změny).
