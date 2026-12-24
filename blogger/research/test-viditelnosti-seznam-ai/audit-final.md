# C5 · Závěrečný audit po zapracování

**Verdikt — PUBLIKOVAT.** Zásadní F1 z C2 je vypořádaný. Samostatný závěrečný průchod objevil čtyři drobná doporučení, žádný nový zásadní nález. Finální ověření sazby a souborů probíhá v publikační kontrole.

24. 12. 2026 · aiseo-blogger / OpenAI Codex. Zkontrolovaný `tmp/test-viditelnosti-seznam-ai/c4.mdx`, SHA-256 `0353a7d79e21633de29b05ce2a36116657c2fe3e52ffd0cdcc3685ff1ced5add`. Druhý průchod porovnal článek se soubory `audit-fakta.md`, `audit-jazyk.md`, `vyporadani.md` a cíleným `doovereni-fakta.md`. Samostatná zjištění jsou v `audit-final-samostatne.md`.

## Ověření vypořádání

| Nález | Výsledek ve zmrazeném C4 |
|---|---|
| F1 | **Vypořádáno.** Ř. 5, 21–22 a 70–72 uvádějí osobní nekomerční podmínku pro veřejnou službu a oddělují firemní použití. Podmínka je doložená platným textem veřejně odkazovaných podmínek. Pokus je označený jako osobní, příklady jsou modelové, CTA vede na šablony pro poskládání vlastních stránek. Cílené doověření F1 obstálo ke stejnému SHA. |
| F2 | **Vypořádáno.** Ř. 24 a 72 rozlišují dostupnost použití a následný záznam stavu přihlášení. Změnu režimu lze vyhodnotit odděleně nebo začít další sérii. Návod nepřisuzuje plošný přístup konkrétním uživatelům. |
| F3 | **Vypořádáno.** Ř. 26, 81–85 a 88 uvádějí čísla z datovaného přehledu a přiznávají rozpor s obecným FAQ. Dodatečné zpřesnění okruhu uživatelů popisuje S03 v samostatném C5. |
| F4 | **Vypořádáno.** Ř. 30, 118, 146 a 156 mají samostatný stav pro chybějící údaje a pravidlo pro nulový jmenovatel. Důvod pokusu bez odpovědi se zapisuje, pokud je známý. Alternativní příklad při chybějícím seznamu nabízí S01. |
| F5 | **Vypořádáno.** Ř. 28 a 116 vážou vysvětlení panelu na běžnou konverzaci. Přechod z Vyhledávání na ř. 72 se týká vstupní cesty do zkoušky. Článek z něj nedělá výrok o všech formátech odkazů ve Vyhledávání či partnerském rozhraní. |
| F6 | **Vypořádáno.** Ř. 116 určuje sledovanou doménu nebo přesnou stránku před zkouškou. Ř. 145 a rozbalená hlavička uvádějí skutečnou adresu nalezeného zdroje, cizí firemní profil se počítá samostatně. |
| F7 | **Vypořádáno.** Ř. 78 a názvy na ř. 81–82 vysvětlují relativní využití vlastního limitu. Technické hodnoty prvku `meter` odpovídají viditelným hodnotám. |
| F8 | **Vypořádáno v MDX.** Ř. 54 používá existující `--color-rule`, dohledanou v globálním stylesheetu. Čitelnost oddělení při různých šířkách ověřuje publikační kontrola. |
| J01 | **Vypořádáno.** Ř. 77–85 přiřazují 30 dotazů každému ze tří dnů a vysvětlují denní strop při všech 90 pokusech v jednom dni. |
| J02 | **Vypořádáno.** Ř. 78, 81 a 82 dávají viditelně i přístupně správný základ pro každý pruh. |
| J03 | **Vypořádáno.** Viz F6, článek používá sledovanou doménu nebo konkrétní URL, adresu nalezeného zdroje a samostatnou evidenci externích profilů. |
| J04 | **Vypořádáno.** Ř. 146 a 156 určují oba čitatele i oba jmenovatele a postup, když nelze hodnotit žádný pokus. |
| J05 | **Vypořádáno.** Ř. 118 a FAQ na ř. 29–30 oddělují stav „ne“, stav „nelze posoudit“ a pokus bez odpovědi. |
| J06 | **Vypořádáno.** FAQ na ř. 24 odpovídá přímo a ř. 72 přiznává rozdíl mezi přehledem limitů a návodem k používání. |
| J07 | **Vypořádáno.** Perex, úvod a 48slovná krátká odpověď vysvětlují dvojí pozorování s různými důsledky. První věta krátké odpovědi označuje sledovaný web. |
| J08 | **Vypořádáno.** Pokyny na ř. 90 a 143–145 používají konkrétní popis výběru dotazů, rozhraní, přihlášení a případně účtu. |
| J09 | **Vypořádáno.** Ř. 103–110 uvádějí čtyři možné výsledky se samostatnou podmínkou dostupnosti zdrojů. |
| J10 | **Vypořádáno.** Ř. 151–153 používají rozhraní a stav přihlášení ve sloupcích a nespojují modelový záznam s přezdívkou nebo e-mailem účtu. |
| J11 | **Vypořádáno.** Ř. 158 určuje podmínky srovnání včetně stavů a počtů samostatně hodnotitelných odpovědí. |
| J12 | **Vypořádáno.** Ř. 160 vede na Pack a jasně pojmenovává jeho použití pro přípravu webových stránek. |
| J13 | **Vypořádáno v MDX.** Stejná oprava jako F8. |
| J14 | **Vypořádáno.** Ř. 14–19 obsahují pět souvisejících klíčových frází. |

Ověřené veřejné zdroje nelze zaměnit za potvrzení živé dostupnosti konverzace při konkrétním přihlášení. Samostatný audit zkontroloval nápovědu, strukturu a výpočty vizuálů. Živý přístup ke konverzaci jsem v tomto auditu netestoval.

[Podmínky Seznam AI](https://o-seznam.cz/napoveda/seznam-ai/podminky-pro-pouzivani-seznam-ai/) · [Limity pro konverzace](https://o-seznam.cz/napoveda/seznam-ai/limity-pro-konverzace/) · [Používání Seznam AI](https://o-seznam.cz/napoveda/seznam-ai/pouzivani-seznam-ai/) · [Zdrojování](https://o-seznam.cz/napoveda/seznam-ai/jak-seznam-ai-funguje/)

aiseo-blogger / OpenAI Codex
