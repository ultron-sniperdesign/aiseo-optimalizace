# Vypořádání auditů — refresh seznam-asistent-sellma (30. 11. 2026)

## Audit 1 (Codex, osa fakta) — OPRAVIT PŘED PUBLIKACÍ

4 blockery, 6 varování. Nálezy ověřeny proti `zdroje/`; přijato vše, jedno varování vyřešeno doložením zdroje. Každé místo
níže ověřeno po opravě (Python grep na staré formulace, viz konec).

### Zapracováno

| # | Závažnost | Nález | Co se změnilo (kde) |
|---|---|---|---|
| 1 | BLOCKER | `answer` bez `Disallow: /`, bez cíle meta značky a dopadu na úryvky | `answer` zněním auditora s úpravou: meta značka „pro SeznamBota v hlavičce stránky vypíná i její textový úryvek“ (rozsah podle nálezu 3); 59 slov |
| 2 | BLOCKER | Náš robots.txt bez výjimek `/_review/` a `/download/` | odstavec zněním auditora („skupina User-agent: *… s výjimkou cest /_review/ a /download/… skutečné načítání robotem jsme tím neověřili“) |
| 3 | BLOCKER | Zákaz celého webu × meta značka stránky; zobecnění na Google a Cloudflare | FAQ 2 („takový zákaz platí pro celý web… meta značka… v hlavičce konkrétní stránky“); FAQ 3 poslední věta zněním auditora; sekce 1 („z jediné meta značky ale odhlášení celé domény dovozovat nelze“); odstavec o Googlu a Cloudflare zněním auditora + neutrální odkazy („jejich pravidla rozebírají samostatné články“); závěr zněním auditora („zakážete použití obsahu v rámci Seznam AI…“) |
| 4 | BLOCKER | Sponzorované informace bez podmínky relevance | věta zněním auditora („…pokud jsou relevantní k dotazu uživatele. Samotná úplata… nelze přímo ovlivňovat nebo koupit“) |
| 5 | WARNING | Chybí Gemma 4 MoE a interní provoz od léta 2026; „model se měnil několikrát“ | bod „Listopad 2026“ zněním auditora; FAQ 6 doplněno („od začátku léta 2026 běží výhradně na interně provozovaných modelech… meetup 3. 11. 2026“); text karty 04 zněním auditora; doplněno, že interně provozované ≠ výhradně vlastní (Gemma) |
| 6 | WARNING | Relativní vliv zdrojů a modelu nedoložen | úvod sekce zdrojů („Pro správce webu doporučujeme začít u dostupnosti obsahu a zdrojů…“); H2 „SeLLMa a Gemma podle nápovědy“; závěr sekce modelu zněním auditora; karta 04 (fix i text) |
| 7 | WARNING | Návštěvnost ze Seznamu × ze Seznam AI | karta 02, `fix` i text zněním auditora |
| 8 | WARNING | „Týká se hlavně webů v Newsfeedu“ nedoloženo | odstavec o monetizaci zněním auditora |
| 9 | WARNING | Podíl na trhu a „deset bodů“ bez dokladu | závěr: „zahrňte do kontroly i Seznam-Extended. Samostatný řádek… není nutný, pokud…“ (zněním auditora, H2 závěru upraven); v `jak-se-dostat-do-ai-odpovedi` věta zněním auditora („Podíl Seznamu v českém vyhledávání rozebírá samostatný článek.“) |

### Nezapracováno + důvod

| Návrh auditora | Proč jinak |
|---|---|
| Č. 10: vypustit v `seznam-cz-ai-vyhledavani` větu o nápovědě k optimalizaci | věta je doložená nápovědou Vyhledávání „Optimalizace“ (o-seznam.cz/napoveda/vyhledavani/optimalizace/, načtena znovu 30. 11. 2026: psát přirozeně pro uživatele, nevkládat text do obrázků, nezahlcovat klíčovými slovy); stránka chyběla jen v podkladech auditu, pro C5b doplněna do `zdroje/` |
| Č. 10: doplnit větu o pravidlech řazení a pořadí zdrojů | navazující oprava má zůstat krátká; podmínka je zapsaná v tabulce podmínek a článek o pořadí nic netvrdí |

### Jazykový průchod

Mechanický checker (`jazyk-check.py`, slovník v74): všechny tři články (refresh a dvě navazující opravy) v draftu i po opravách
0 nálezů. LLM průchod ze skillu se nepoužívá (OpenAI API vypnuté rozhodnutím z 30. 10. 2026); náhradou jazykový audit kola 2.

**Z17 grep po opravách** (Python, oba upravené články): „Je to volba za celý web, u které“, „Web pak Seznam nepoužije“,
„Seznam pak web nepoužije“, „pokaždé jde o volbu za celý web“, „viditelnost dáte pryč“, „zaplacená reklama ale podle podmínek“,
„důležitější než parametry modelu“, „viditelnost ale určují zdroje“, „rozhodují spíš zdroje“, „hýbou zdroje“, „Model se během
roku měnil“, „spočítejte, kolik návštěv ze Seznamu“, „takže se to týká hlavně webů“, „nezanedbatelný podíl“, „rozcházejí o deset
bodů“, „které obsah webu povoluje“, „chybí vám tam řádek“ — 0 výskytů. `kontrola-komponent` 0, `answer` 59 slov.

## Audit 2 (Codex, osa jazyk a struktura) — OPRAVIT PŘED PUBLIKACÍ

1 blocker, 6 varování, 2 tipy. Kontrola vypořádání kola 1: 8 z 9 vypořádáno, 1 částečně (č. 3 → blocker 1 tohoto kola); oba body
„Nezapracováno + důvod“ auditor přijal. Vše přijato doslovně.

| # | Závažnost | Nález | Co se změnilo (kde) |
|---|---|---|---|
| 1 | BLOCKER | Závěr se samotným `Disallow` bez `/` (zbytek kola 1, č. 3) | odstavec zněním auditora („Pokud chcete ze Seznam AI odhlásit celý web, nastavte v robots.txt pro `Seznam-Extended` pravidlo `Disallow: /`…“) |
| 2 | WARNING | Titulek vydává chybějící pravidlo za nedostatek | `title` „Seznam-Extended: blokace AI robota a její důsledky“ (50 znaků); odstavec o našem robots.txt zněním auditora; kvůli změně titulku a staré tmavé sérii bez nadpisu (Z6) přegenerován OG obrázek |
| 3 | WARNING | První H2 nepoví, že položky jsou alternativy | „Odhlášení ze Seznam AI — v robots.txt stačí jedna ze tří položek“ |
| 4 | WARNING | `answer` nechává hlavní účinek nosnippet implicitní | `answer` zněním auditora (60 slov) |
| 5 | WARNING | Úvod odkazuje dopředu, „to první“ ukazuje jinam | oba odstavce úvodu zněním auditora, doplněno „(dříve Seznam Asistent)“ |
| 6 | WARNING | FAQ 1, 2, 3, 4 a 6 nesebestačné | odpovědi zněním auditora; otázka FAQ 6 „Na jakých modelech Seznam AI běží?“ |
| 7 | WARNING | Hutný odstavec o zdrojích, opakovaná výhrada k modelu | odstavec o zdrojích rozdělen na tři (A); bod „Listopad 2026“ a závěr sekce modelu zněním auditora (B); karta 02 `fix`, karta 04 `title`, `fix` i text zněním auditora (C) |
| 8 | TIP | Popisek odkazu v navazující opravě | „Více k tomuto tématu najdete v článku o [podílu Seznamu v českém vyhledávání](…)“ |
| 9 | TIP | Tabulka zdrojů bez odkazů | levé buňky s odkazy na Nejčastější dotazy, tiskovou zprávu a Co je Seznam AI |

**Z17 grep po opravách** (Python, oba upravené články): „Jestli pro něj nastavit `Disallow`“, „co vám chybí v robots.txt“, „tři
položky v robots.txt nebo nosnippet“, „Je to označení robota“, „Seznam to říká přímo“, „U zákazu v robots.txt dokumentace“, „Čím
Seznam AI běží“, „o pár odstavců níž“, „Jestli hledáte to první“, „Firmy.cz a Sreality.cz tak nápověda jednou řadí“, „Jestli Seznam
AI už běží na SeLLMě 3“, „Zajímat se hlavně o to, jaký je to model“, „jejich velikost nedokládá“, „[samostatný článek](/blog/podil“,
„Že jde o snadno přehlédnutelnou věc“, „U uvedeného Disallow“ — 0 výskytů. `jazyk-check` 0, `kontrola-komponent` 0, `answer` 60 slov.

## C5b (Codex, vlákno auditora 1)

Všech 10 oprav kola 1 **OBSTOJÍ**, včetně ponechané věty o nápovědě k optimalizaci (doklad `vyhledavani-optimalizace.txt`);
nové části (`title`, `answer` s účinkem nosnippet, úvod o naší obecné skupině, odkazy v tabulce zdrojů) obstojí, nový [BLOCKER]
žádný. Plné znění `c5b-refresh-2026-11-30.md`.
