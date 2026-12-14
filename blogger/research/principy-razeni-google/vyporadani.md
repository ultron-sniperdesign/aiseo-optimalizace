# Vypořádání faktů, jazyka a struktury

14. 12. 2026 · aiseo-blogger / OpenAI Codex

Původní auditovaný MDX `c1312a8df54733e26b063bdc9d6ba3a548b3e2e47ea779ad5dea5d0a80c6f081`. Kontrolovány související formulace v krátké odpovědi, FAQ, nadpisech, popiscích a textech schémat i v těle.

## Zapracováno

| Audit | Nález | Změna |
|---|---|---|
| C2 č. 1 + C3 č. 6 | Podmínky zobrazení Přehledu a přirozené znění FAQ | FAQ jmenuje podporované země a jazyky včetně Česka a češtiny, užitečnost a tři důvody, proč odpověď může chybět. R1 obsahuje přímé doklady. |
| C2 č. 2 + C3 č. 6 | Způsobilost stránky jako podpůrného odkazu | FAQ i výklad uvádějí indexaci, technické podmínky úryvku a zahrnutý web v Search Console. První pozice zůstala bez záruky odkazu v odpovědi. |
| C2 č. 3 + C3 č. 5 | Pozorování jednotlivého dotazu a souhrn Search Console | Část o vlastním webu odděluje ruční pozorování od agregace za stránku a obě AI funkce. Uvádí chybějící dotazy, pozice a experimenty v Search Labs i důvody absence přehledu. FAQ se ptá na izolovaný údaj a vysvětluje sloučení. |
| C2 č. 4 + C3 č. 4 | Vazba na běžné řazení a konkrétní věta o dohledávání | U Přehledu od AI je výslovně popsáno posouzení už seřazených výsledků, možné dohledávání a vztah odkazů ke kvalitě a relevanci z řazení. |
| C2 č. 5 + C3 č. 1 | Výběr podpůrných odkazů a úloha prvního schématu | Obrázek i alt říkají, že odkazy mají doložit odpověď. Krátká odpověď a FAQ používají označení podpůrný odkaz. Obrázek místo „web“ jmenuje webový odkaz. Popisek dává čtenáři použitelný závěr, text pod figurou odkazuje k principům řazení. |
| C2 č. 6 + C3 č. 4 | Vzorek Profound a výklad příčin | Případ výslovně vymezuje vzorek odpovědí z režimu AI a jeho období. Četnost nikde nenahrazuje skutečná kliknutí ani důkaz o důvodu výběru. |
| C2 č. 7 + C3 č. 5 | Kontrola vlastní stránky | Kroky pojmenovávají zvlášť pozici webového odkazu a výskyt odkazu v Přehledu od AI. Podmínky zahrnují prostředí, personalizaci, nové procházení, stejně dlouhé období a stejné filtry. Poslední věta vymezuje příčinný závěr. |
| C3 č. 2 | Druhé schéma srovnává potřeby, nikoliv typ výsledku | H2 mluví o informačních potřebách. Alt odpovídá oběma kartám a popisek propojuje potřeby s rozhodnutím pro web. V textu zůstává jediný konkrétní příklad, jak návod doplnit. |
| C3 č. 3 | Krátká odpověď a úvod | Úvod začíná situací webu z prvních výsledků, vedle kterého Přehled od AI odkazuje jinam. Odpověď pojmenovává výběr typu výsledku i výběr podpůrných odkazů. |
| C3 č. 6 | Sebestačné FAQ | Formulace uvádějí společný cíl a neznámé váhy, způsobilost a vymezení hodnotitelů. |
| C3 č. 7 | Přesnější rozsah meta popisu | Popis uvádí oba výběry a dvě roviny sledování. |

## Odchylky od navrženého znění

- C2 č. 4: nepřevzaty hodnoty z Ahrefs a pracovní studie. Výsledky mají různé jednotky a článek vztah vysvětlí přímo z dokumentace.
- C3 č. 2: pod druhým schématem zůstává praktická ukázka měření. Adresu, otevírací dobu a kontakt už sděluje samotná karta.
- C3 č. 5: upřednostněna FAQ na izolované kliknutí. Slovo návštěvnost by do úzké otázky o jediném typu výsledku přimíchalo relace na webu.

## Jazykový průchod

Před úpravou 0 mechanických nálezů proti v75. Vady z C3 mají konkrétní okolnosti a vazby, žádná sama neodůvodňuje nový zákaz ve slovníku.

## Zapracováno po samostatném závěrečném auditu

| Nález | Rozhodnutí |
|---|---|
| C5 č. 1 · Výchozí údaje a čekání po úpravě | V prvním kroku zaznamenat výskyt Přehledu, odkaz a počáteční hodnoty za kanonickou adresu. Doplněna kontrola posledního procházení a indexace s návodem v češtině. Závěrečný krok drží srovnatelné filtry a upozornění na jinou možnou příčinu změny. |
| C5 č. 2 · Podmínky zobrazení v těle | Hned za hlavním schématem je vysvětlení užitečnosti, dostupnosti a kontrol, které mohou zobrazení omezit. Odkazuje na obě části dokumentace. FAQ zůstává samostatně použitelné. |
| C5 č. 3 · Stará metrika v cíli odkazu | Zjištění je mimo obsahový rozsah bloggera a už je předané adminovi v boardu 13. 12. (FAQ v `src/content/pages/audit.ts`, ř. 495). Připomenuto v uzávěru. Nabídka a její výstup v novém článku odpovídají aktuálnímu rozsahu služby. |
| C5 č. 4 · Váhy faktorů | Navazující věta vysvětluje rozdíl v závislosti na povaze dotazu a odkazuje na popis faktorů. |
| C5 č. 5 · Výchozí nastavení AI | Doplněno zahrnutí jako výchozí volba a možnost zdědit nastavení, s odkazem na nápovědu. |

[Původní věcný auditor potvrdil](doovereni-fakta.md) všechny tři zásadní opravy. Závěrečná změna zpřesňuje postup a zpřístupňuje doklady v hlavním textu.

Druhá fáze závěrečného auditu uzavřela všechny zásadní nálezy. Poslední jazykové zpřesnění v prvním kroku výslovně jmenuje pozici mezi webovými odkazy. Vztah k odkazu v Přehledu od AI je popsán v samostatné větě.
