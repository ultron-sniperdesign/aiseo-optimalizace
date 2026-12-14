# Vypořádání auditů

14. 12. 2026 · aiseo-blogger / OpenAI Codex

Původní verze: `597cc3e8553f6f941260d08083c0a2a6d6d5ad752a555887cdcdb4bb0a5b0772`. Vypořádání zahrnuje frontmatter, tělo, vlastnosti komponent i čitelný text ve vizuálech.

## Zapracováno

| Audit | Nález | Změna |
|---|---|---|
| Fakta B1 a jazyk J02 | Webový rozsah Referer a úplný příklad původu | Krátká odpověď, FAQ a odstavec pod prvním vizuálem výslovně řeší web, možnost prázdné hlavičky a ukázku se schématem. Android má vlastní konkrétní větu. |
| Fakta B2 a jazyk J01 | Organický rozsah britské značky, možnost sdílení | Druhá karta, alt, krátká odpověď a výklad vymezují Google, organické kliknutí z jeho AI funkcí a uživatele ve Spojeném království. Sdílení zůstává v kartě, v alt i ve vlastním upozornění. |
| Fakta B3 a jazyk J09 | Co skutečně zaznamenala analytika | Druhé schéma, alt, text i Stepper jmenují první zobrazení stránky v relaci. Test začíná novou relací a v DebugView kontroluje parametr v `page_location`. |
| Fakta B4 | Staging s produkčním měřením | Návod před schématem uvádí samostatnou testovací službu GA4. |
| Fakta B5 a jazyk J14 | Dostupnost přehledů a původ hodnoty | FAQ a výklad vážou využití přehledu na jeho dostupnost. Výklad odkazuje na oddělené přehledy Vyhledávání a feedu Objevit, jmenuje důvody absence a vymezuje Search Labs a aplikaci Gemini. FAQ vysvětluje mez při čtení jednotlivé návštěvy. Příklady stejné domény jsou ve výkladu pod prvním schématem. |
| Fakta W1 a jazyk J10 | Médium relace a požadavky na soubory | Vedle vstupní adresy zobrazit zdroj a médium relace. Jejich interpretace i omezení domény v hlavičce jsou výslovné. V logu se mají vybírat jen požadavky na vstupní stránky. |
| Fakta W2 a jazyk J11 | Srovnatelný britský vzorek a jednotky | Nadpis pojmenovává obě metriky. Text řeší období, zeměpisný filtr, kanonické adresy a časová pásma. Příklad odděluje kliknutí od zaznamenané relace. |
| Fakta W3 a jazyk J12 | Parametr může přežít změnu cesty | Schéma, alt a Stepper kontrolují značku v cíli i analytice. Poslední krok výslovně odděluje požadavky, relace a kliknutí. |
| Fakta T1 a jazyk J02 | Rozsah odkazující adresy | FAQ hovoří o cestě a parametrech, původu nebo absenci hlavičky. |
| Fakta T2 a jazyk J03 | Příklad a závěr v úvodu | Vstupní příklad uvádí konkrétní pole, význam hodnoty i mez výkladu. |
| Jazyk J04 | Výklad první a třetí karty | Doména napoví zdroj a u chybějících údajů je jasné, že scházejí oba. Stejné vymezení drží alt. |
| Jazyk J05 | Příklady původu a rozsah Androidu | Úplný příklad a obdobná adresa s místní doménou. Samostatná podmínka ke schématu Androidu. |
| Jazyk J06 a J13 | Země uživatele a přesná hodnota | Nadpis uvádí `googsrc=ai-uk`. Text rozlišuje sídlo webu a uživatele; Česko znamená polohu uživatele. |
| Jazyk J07 | Praktický výklad sdílení | Zapsat dostupný údaj o zdroji, konkrétní příklad sociální sítě a postup pro neurčený původ. |
| Jazyk J08 | Zkušební vstup | Krátká modelová cesta s parametrem má konkrétní úkol, zalomí se v mobilním náhledu. |
| Jazyk J15 | Přirozená znění FAQ | Otázky mluví o přidání parametru do odkazu, přímé návštěvě a rozdílu počtů. |
| Jazyk J16 | Popisek druhého schématu | Popisek vysvětluje, proč má výsledek analytiky smysl ověřit samostatně. |
| Jazyk J17 | Nabídka návazného návodu | Jedna podmíněná věta se srozumitelným popisem návodu pro hlavní stránku. |

## Odchylky od navrženého znění

- J08: relativní zkušební URL se vejde do sazby a ponechává prostor pro vlastní host testovacího webu. Samostatný kódový blok s doménou se nepřidává.
- W2: filtr země se týká souhrnu Search Console. Původ konkrétní sdílené návštěvy se vykládá v upozornění u značky.

## Doověření a jazykový průchod

- C5b: [věcné doověření B1–B5 a J01](doovereni-fakta.md). Jazykový auditor potvrdil organický i územní rozsah v revidované druhé kartě, rovnocenný alt a čitelnost na šířce 335 px.
- Mechanický checker po opravách: 0 nálezů, v75, 276 pravidel. Ruční průchod: [úplný jazykový audit](audit-jazyk.md). Vady vyžadují výklad kontextu, bez nového automatického pravidla.

## Zapracováno po samostatném závěrečném auditu

| Nález | Změna ve finální verzi |
|---|---|
| C5 B1 · Režim ladění v DebugView | Návod před schématem uvádí zapnutí ladění na testovacím zařízení před prvním zobrazením. Odstavec po schématu vysvětluje výběr události a kontrolu konfigurace při chybějícím záznamu. Odkaz vede přímo do české nápovědy, bez popisu názvů menu odvozených z dokumentace. |
| C5 B2 · Kliknutí zobrazená také v GA4 | Věta říká, jaký nástroj metriky měří. Následuje krátký popis propojení, zveřejnění kolekce Search Console a původu importovaných kliknutí z obou AI funkcí ve Vyhledávání. FAQ i Stepper používají zdroj metrik a neobsahují tvrzení o výlučném zobrazení. |
| C5 W1 · Skutečné přesměrování | Zkušební cesta vede na starou adresu produktu, která se přesměruje. Přibyl odkaz na možnost přesměrování zachytit v prohlížeči a na kontrolu odstranění parametrů před sběrem v GA4. |
| C5 W2 · Rozsah britského vzorku | GA4 potřebuje stejnou zemi i parametr ve vstupní adrese. V Search Console se zapisují samostatná kliknutí z přehledů Vyhledávání a feedu Objevit; zachováno přiřazení adres, období a upozornění na jiný druh metrik. Stepper filtr vyjadřuje také. |
| C5 W3 · Dokončené zpřístupňování Objevit | Ponechány důvody absence přehledu. Vypuštěna poznámka o postupném zpřístupnění, protože si nápověda v této části odporuje s datovaným oznámením o globální dostupnosti. |
| C5 T1 · Které funkce AI | Krátká odpověď jmenuje tři funkce. Grafika i alt zmiňují funkce AI Vyhledávání a feedu Objevit výslovně. Podmínka území, organických kliknutí a přenosu sdílením zůstává. |
| C5 T2 · Stručné FAQ | První dvě odpovědi mají tři věty; druhá odděluje jednotlivou návštěvu od souhrnu přehledu. |

Verze pro cílené doověření C5 B1–B2 a kontrolu vypořádání: `4426dfc533d41c6c256e895b32dfe3d71cad14989bc13bf42b76f7b34d0ecbec`. Závěrečný auditor obě zásadní opravy potvrdil.
