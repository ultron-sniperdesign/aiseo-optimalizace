# Vypořádání auditů — refresh blokovat-ai-odpovedi-gsc (run 9 série 2, 30. 11. 2026)

## Audit 1 (osa fakta, Codex)

Verdikt „opravit před publikací“: 12 BLOCKER, 2 WARNING. Refresh podle auditora správně opravil nasazování po dávkách
a „jeden vypínač pro celou doménu“; výhrady se týkají přesnosti podmínek. Podklady:
`Dokumenty/CODEX/z-clauda/2026-11-30-audit1-refresh-blokovat-ai-odpovedi-gsc/`.

**Zapracováno**

1. BLOCKER rozhraní — cesta „Nastavení > Generativní AI ve Vyhledávání“ (FAQ 2, sekce ovládání) a upozornění vlastníka
   domény (sekce dědění, Mistake 01) vypuštěny; věta „Článek vychází z dokumentovaného chování ovládání; jeho podobu
   v rozhraní jsem neověřoval“; tabulka jako tři dokumentované volby.
2. BLOCKER územní rozsah CMA — Insight: u bodů 3–8 rozhoduje příjemce výstupu, ne původ webu; povinnost pro výstupy
   v Česku z oznámení neplyne; bod 9 bez výslovného odkazu na bod 2, dosah neposuzuji (FAQ 3, Mistake 04, hranice).
3. BLOCKER dědění a výchozí stavy — služba v režimu dědění, ruční volba zahrnutí i vyloučení, „základní výchozí
   hodnota; služba s nadřazenou službou ale ve výchozím stavu dědí“ (tabulka, FAQ 2, Mistake 01).
4. BLOCKER „po adresářích ano“ — H2 „části webu přes podřízené služby“, předpona URL váže protokol a hostitele
   (bez dlouhého inline kódu kvůli mobilu), rozporná věta v hranicích nahrazena; FAQ 4 a rozhodovací tabulka.
5. BLOCKER kombinace s Google-Extended — předpoklady (dostupnost Googlebotu, indexace, výsledné nastavení) a čtyři
   recepty podle návrhu.
6. BLOCKER absolutní ztráta návštěv — FAQ 1, FAQ 6, lead, tabulka voleb, rozhodovací tabulka a shrnutí omezeny na
   účinně vyloučený rozsah, s výjimkou Merchant Center a Ads a dobou projevení.
7. BLOCKER kliky — „Kliky ani tržby nápověda nepopisuje; nabídku metrik v rozhraní jsem neověřoval“, bez tvrzení,
   co přehled neumí.
8. BLOCKER historie dat — nová zobrazení nepřibývají, smazání historie nápověda neuvádí, uložit výchozí data (Insight,
   Mistake 05, shrnutí, rozhodovací tabulka).
9. BLOCKER preferované zdroje — doména nebo subdoména, volba uživatele, jazyk a lokalita, Hlavní události bez podmínky.
10. BLOCKER shrnutí nosnippet × vyloučení — podle návrhu.
11. BLOCKER bod 8 CMA — přiměřené kroky, přístup ke zdroji, zohlednění uživatelského zážitku, vzhledu a rozmanitosti.
12. BLOCKER Search Content a bod 7 — definice před tabulkou, body 3, 7 a 9 přeformulovány (u bodu 9 i „nebránit
    v použití“).
13. WARNING stránky — „samostatné ovládání pro jednu URL nápověda nepopisuje“ (Insight, FAQ 4, rozhodovací tabulka).
14. WARNING Google-Extended — FAQ 5 s ukotvením, buňka tabulky „Pravidla pro Google-Extended v robots.txt“.

Tabulka podmínek v researchi doplněna o všech osm bodů auditora.

**Nezapracováno**

- `answer` bez výjimky Merchant Center a Ads — `answer` účinek na návštěvy netvrdí (říká, o čem ovládání rozhoduje),
  výjimka je ve FAQ 1, v těle i ve shrnutí; přidání by přesáhlo 60 slov.

**Jazykový průchod:** `jazyk-check.py` 0, `kontrola-komponent.py` 0 (30. 11. 2026, po opravách). FAQ 51–59 slov.

## Audit 2 (jazyk a struktura) — 3 BLOCKER, 6 WARNING

Výsledek: `audit2-refresh-2026-11-30.md`. Zapracováno všech devět nálezů (23 náhrad, zápis až po kontrole všech).

**Zapracováno**

1. BLOCKER CMA v H2 a Mistake 04 — H2 „první povinnosti od 3. 12. 2026“, karta 04 bez právního dovětku (výklad
   bodů 3–8 a bodu 9 zůstává jen v sekci CMA).
2. BLOCKER „i o preferované zdroje“ v rozhodovací tabulce — buňka podle návrhu, podmínky zůstávají v odstavci
   o preferovaných zdrojích.
3. BLOCKER rozsah v samostatných textech — `answer` (50 slov) a `description` (143 znaků) podle návrhu, Mistake 05
   podle návrhu. Úvod přepsán se stejným obsahem jako návrh (služba, dědění, doba projevení, Merchant Center a Ads,
   podobný obsah, stav k datu), ale začíná cílovou frází „Odhlásit … jde od 31. 8. 2026“ a odkazem na pilíř
   `/prehled-od-ai/`; „jedním nastavením“ odstraněno. Výhradu k `answer` z kola 1 stahuji, auditor má pravdu.
4. WARNING ukotvení — definice před první tabulkou, FAQ 1 a věta o dvou použitích obsahu podle návrhu, předpoklady
   kombinací rozděleny do tří vět.
5. WARNING opakování výhrad — věta pod tabulkou voleb vypuštěna, Insight o výchozích datech a sekce Hranice podle
   návrhu (zachována první osoba jednotného čísla jako ve zbytku článku).
6. WARNING H2 — první dva podle návrhu. Třetí zní „Rozhodnutí o odhlášení — porovnejte přínos s hodnotou návštěv“:
   navržený span „Odhlášení z AI funkcí“ už nese shrnutí, dva stejné spany by kolidovaly.
7. WARNING FAQ 3 a FAQ 6 — podle návrhu (FAQ 3 bez exkurzu k CMA, s rozlišením Hlavních událostí).
8. WARNING tabulky — záhlaví „Kdy je výchozí“, první řádek, matice kombinací ve třech sloupcích, buňka 🗂️.
9. WARNING CTA — rozděleno do tří odstavců podle účelu (Monitoring na poptávku, Audit s cenou mimo text odkazu, Pack).

**Kontrola po opravách:** `jazyk-check.py` 0, `kontrola-komponent.py` 0; FAQ 51–59 slov (FAQ 1 zkrácena
o dobu projevení, ta je v úvodu a v těle); Z17 grep na „jedním nastavením“, „i o preferované zdroje“,
„povinnosti platí ve Spojeném království“, „samo samostatný“, „Rozhodovací filtr“ = 0.

## C5b (doověření auditorem faktů, navázané vlákno) — 12 obstojí, 2 neobstojí

Výsledek: `c5b-refresh-2026-11-30.md`. Obě zbývající vady opraveny přesně podle návrhu auditora:

- **B1 (nález 4)** — věta o předponě URL zobecňovala protokol („služba pro verzi bez `www` neřeší … `http://`“) →
  „Předpona URL v Search Console zahrnuje protokol, hostitele a cestu. Například služba pro adresář blogu na HTTPS
  bez `www` automaticky nepokrývá odpovídající adresy na HTTP ani na hostiteli s `www`.“
- **B2 (nález 2)** — FAQ 4 a Insight v sekci dědění: požadavek CMA na ovládání po stránkách doplněn o územní podmínku
  („…pro výstupy uživatelům ve Spojeném království“). FAQ 4 kvůli délce zkrácena o „Samostatné … pro“ (60 slov,
  smysl nálezu 13 zachován: „Ovládání jedné URL nápověda nepopisuje“).
- **Poznámka k podkladům** — v tabulkách researche opraveny dva starší řádky: přehled výkonu („jen zobrazení“ není
  potvrzená vlastnost rozhraní) a bod 9 CMA (dosah neposuzuji).

Nové části (definice ukotvení, doba projevení, Hlavní události ve FAQ 3, H2 k CMA) obstály. Po opravách
`jazyk-check.py` 0, `kontrola-komponent.py` 0.
