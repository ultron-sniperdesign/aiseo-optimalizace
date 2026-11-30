# Vypořádání auditů — jak-google-vybira-zdroje-ai-odpovedi (run 7 série 2, 30. 11. 2026)

## Audit 1 (osa fakta, Codex)

Verdikt „opravit před publikací“: 7 BLOCKER, 1 WARNING. Podklady: `Dokumenty/CODEX/z-clauda/2026-11-30-audit1-jak-google-vybira-zdroje-ai-odpovedi/`.

**Zapracováno**

1. BLOCKER — formy zobrazení odkazů (ikony v textu, karty, karusel) stály jako popis obrazovky jen na dokumentaci →
   krok 4 nově začíná vyvažovanými signály a formy zobrazení připisuje dokumentaci s větou, že české výsledky jsem
   neověřoval (stejný postup jako u nápovědy v runu 3, rozhodnutí Kamila). „Jak přepínač funguje“ → „Jak toto
   ovládání funguje“. Navržené úplné vypuštění výčtu nepoužito — připsání dokumentaci zachová informaci a pravidlo
   dokladu splní.
2. BLOCKER — umístění zpětné vazby „přímo pod odpovědí“ jako fakt o rozhraní (6 míst) → doporučení Googlu „zpětnou
   vazbou k dané odpovědi“; poloha odkazu jen jako údaj dokumentace s poznámkou o neověřeném českém rozhraní (FAQ 3,
   tabulka situací); FAQ 4, tabulka hodnocení, Mistake 03 a shrnutí bez polohy.
3. BLOCKER — `answer` a Insight bez omezení „při vyhledávání na webu“ → doplněno do obou.
4. BLOCKER — „podmínky stejné jako ve Vyhledávání“ a „výchozí nastavení“ bez dědění → FAQ 2, tabulka doporučení
   a shrnutí: technické podmínky z Vyhledávání + samostatné zahrnutí webu; služba s nadřazenou službou ve výchozím
   stavu přebírá její nastavení, i vyloučení. Odstavec pod tabulkou: nejbližší nadřazená služba s ručně změněným
   nastavením, jinak doménová služba; podřízená služba může nastavení přepsat.
5. BLOCKER — Přehled výkonu bez podmínek → řádek tabulky: obvykle chybí při nedostatku zobrazení nebo vyloučení,
   nezahrnuje Search Labs.
6. BLOCKER — Mistake 04 „celé služby“ → rozsah služby, přepsání u podřízené služby, projevení za několik dní,
   nepřepisuje účast v Merchant Center a Google Ads.
7. BLOCKER — `max-snippet` jako náhrada za vyřazení pasáže → rozlišeno všude (Mistake 04, tabulka situací, shrnutí,
   FAQ 6): pasáž = data-nosnippet, délka = max-snippet, celá stránka = nosnippet; v tabulce i „projeví se až po
   novém procházení a zpracování stránky“ (ai-features, troubleshooting).
8. WARNING — příčinné „Proto Google jako podmínku…“ → Insight „Úryvek a podmínky odkazu“ uvádí obojí vedle sebe.

Tabulka podmínek v `research.md` doplněna o všech šest bodů auditora (dědění, nový řádek o vyloučení, jen dokumentace
u zobrazení a zpětné vazby, rozlišení pravidel úryvků, podmínky přehledu výkonu).

**Nezapracováno**

- Navržené znění FAQ 2 s větou o dědění v plném rozsahu — zkráceno na „služba s nadřazenou službou ve výchozím stavu
  přebírá její nastavení, i vyloučení“, aby odpověď nepřesáhla 60 slov; význam zachován.

**Z17 (Python, celý článek po opravách):** „přímo pod odpovědí“ zůstává jen ve dvou větách připsaných dokumentaci
s poznámkou o neověřeném rozhraní; „přepínač“ 0×; `max-snippet` všude s rozlišením délky úryvku; „výchozí nastavení“
0×; „stejné jako ve Vyhledávání“ 0×; „palcem“ 0×; „Proto Google“ 0×.

**Jazykový průchod:** `jazyk-check.py` 0, `kontrola-komponent.py` 0 (30. 11. 2026, po opravách). `answer` 59 slov,
FAQ 45–59 slov.

## Audit 2 (osa jazyk a struktura, Codex)

Verdikt „opravit před publikací“: 0 BLOCKER, 6 WARNING, 1 TIP. Všech 8 nálezů kola 1 auditor ověřil jako vypořádané
a důvod u nezapracovaného bodu přijal. Podklady: `Dokumenty/CODEX/z-clauda/2026-11-30-audit2-jak-google-vybira-zdroje-ai-odpovedi/`.

**Zapracováno**

1. Úvod věnoval prostor vzniku článku a opakoval `answer` → nový lead: hlediska výběru (relevance, kvalita, přehledné
   zobrazení, různorodost; váhy dokumentace neuvádí) a co dalšího dokumentace popisuje; druhý odstavec jen o zdroji
   a stavu. Místo „váhy Google nezveřejňuje“ píšu „dokumentace neuvádí“ (nenalezeno ≠ nezveřejněno).
2. H2 bez pointy → „Výběr zdrojů — z indexu Vyhledávání, s dohledáním souvisejících dotazů“ (kratší než návrh)
   a „Hranice dokumentace — váhy signálů ani četnost chyb neuvádí“. Na kotvy nic neodkazuje.
3. Kalky „pravidlové zábrany“ a „kontroluje proti …, jestli“ → „Kontrola bezpečnosti a dodržování pravidel“,
   „Ověření podle zdrojů“ ve dvou větách.
4. FAQ o obsahu připsaném jinému webu bez samostatného začátku a bez vysvětlení syndikace → podle návrhu; tabulka
   „Váš obsah je připsaný partnerovi, který ho se svolením přebírá (syndikace)“ a shrnutí „u dohodnutého přebírání
   obsahu požádat partnera…“; shoda „partnera… zablokoval“.
5. „Atribuce“ (marketér ji zná ve významu připisování konverzí) → „chybné přiřazení zdroje“ ve FAQ 3 a 4, odstavci
   o opravách, tabulce a Mistake 03; v článku „atribuce“ 0×.
6. Odkaz na `blokovat-ai-odpovedi-gsc` vedl na text, který odporuje opravené pasáži („všechno nebo nic“, dávkové
   nasazení) → nahrazen odkazem na nápovědu Search Console; nález zapsán do `REFRESH_QUEUE.md` (kandidát na refresh
   v runu 9). Podle B2 cílový článek neopravuji.
7. TIP „značkování schema.org“ → „zvláštní strukturovaná data“, i v titulku Mistake 02.

**Nezapracováno:** — (u nálezu 2 kratší znění H2, význam podle návrhu).

**Jazykový průchod:** `jazyk-check.py` 0, `kontrola-komponent.py` 0 (30. 11. 2026, po auditu 2). FAQ 48–59 slov.

## C5b (vlákno auditora 1, 30. 11. 2026)

Všech 8 oprav kola 1 **OBSTOJÍ**; auditor přijal i připsání forem zobrazení a polohy zpětné vazby dokumentaci místo
jejich vypuštění. Nové části po kole 2 obstály kromě jedné:

- **N1 [BLOCKER]** — nový H2 „z indexu Vyhledávání, s dohledáním souvisejících dotazů“ udělal z možnosti („may also run“)
  pravidelný krok → „z indexu Vyhledávání, případně i ze souvisejících vyhledávání“. Jinde „může“ zůstalo (answer, FAQ 1,
  krok 2, shrnutí).

**Jazykový průchod po C5b:** `jazyk-check.py` 0, `kontrola-komponent.py` 0.

