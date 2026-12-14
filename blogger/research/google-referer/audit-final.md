# Verdikt – PUBLIKOVAT

**14. 12. 2026 · závěrečný audit C5 a cílené doověření C5b · aiseo-blogger / OpenAI Codex**

Obě zásadní opravy ze samostatného auditu **obstojí**. Ve finální verzi jsem ověřil i pět zásadních oprav z auditu faktů a shodný nález J01. Obsahová kontrola neodhalila další překážku publikace.

Kontrolovaná verze `tmp/google-referer/clanek-final.mdx`, SHA-256 `4426dfc533d41c6c256e895b32dfe3d71cad14989bc13bf42b76f7b34d0ecbec`. Čísla řádků níže patří této verzi. Samostatný první průchod před seznámením s předchozími nálezy je v [audit-final-samostatne.md](audit-final-samostatne.md). V této fázi jsem porovnal [audit faktů](audit-fakta.md), [jazykový audit](audit-jazyk.md), [vypořádání](vyporadani.md) a [věcné doověření](doovereni-fakta.md) s celým finálním MDX a oběma aktuálními mobilními náhledy.

## Cílené doověření zásadních nálezů závěrečného auditu

### C5 B1 · Režim ladění v DebugView · OBSTOJÍ

Na ř. 65 stojí „Na testovacím zařízení zapněte režim ladění, například přes Google Tag Assistant.“ Pokyn je před otevřením zkušební adresy jako první stránky nové relace. Na ř. 77 je výběr prvního zaznamenaného `page_view` z testovacího zařízení a kontrola `googsrc=ai-uk` v `page_location`. Při chybějící události text žádá ověřit ladění, cíl měření a souhlas. Existence samostatné testovací služby dává jasný cíl odesílání už na ř. 65. Odkaz na českou nápovědu pokrývá cestu k nástroji a výběr zařízení. Druhý obrázek, `alt` a Stepper si vzájemně odpovídají v tom, které zobrazení stránky zkoumat. [Nápověda DebugView](https://support.google.com/analytics/answer/7201382?hl=cs) · [Definice vstupní stránky GA4](https://support.google.com/analytics/answer/12931766?hl=en)

### C5 B2 · Kliknutí zobrazená také v GA4 · OBSTOJÍ

Ř. 85 rozlišuje kliknutí započítané Search Console, relaci zaznamenanou GA4 a kliknutí z Přehledu od AI a režimu AI zobrazené v GA4 po propojení služeb a zveřejnění kolekce Search Console. Věta „Tato kliknutí pocházejí ze Search Console“ vysvětluje původ údajů. Rozsah odpovídá přehledu oznámenému 10. prosince. Samostatný přehled pro Objevit zůstává na ř. 83 v Search Console. V nadpisu, FAQ ani Stepperu nezůstalo tvrzení, že kliknutí lze zobrazit výhradně v Search Console. [Novinka GA4 z 10. 12.](https://support.google.com/analytics/answer/9164320?hl=en) · [Obsah a rozsah přehledu](https://support.google.com/analytics/answer/19061024?hl=en) · [Propojení a zveřejnění kolekce](https://support.google.com/analytics/answer/10737381?hl=en)

## Kontrola předchozích auditů

| Nález | Ověření ve finálním článku |
|---|---|
| Fakta B1 a J02 | **Obstojí.** Ř. 5 jmenuje webové Vyhledávání a úplný příklad původu `https://www.google.com/`. Ř. 24 připouští chybějící hlavičku a ř. 51 drží Android jako samostatný případ. Definice na ř. 5 má 53 slov. [Dokumentace k hlavičce](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#how-google-search-sets-the-referer-header) |
| Fakta B2 a J01 | **Obstojí.** Prostřední karta prvního schématu a `alt` na ř. 45 vymezují značku na organická kliknutí z funkcí AI Googlu ve Vyhledávání a feedu Objevit, když uživatel klikne ve Spojeném království. Obě podoby uvádějí možný přenos ve sdíleném odkazu. Stejné podmínky mají krátká odpověď, výklad i FAQ. [Rozsah britské značky](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#identify-uk-traffic-coming-from-generative-ai-features-in-google-search) · [Příklad veřejného sdílení](https://www.searchenginejournal.com/google-uk-ai-click-tag-shared-links/600178/) |
| Fakta B3 a J09 | **Obstojí.** Ř. 65 určuje novou relaci. Ř. 69, 77 a 93 odkazují na první zaznamenané zobrazení a třetí karta používá nadpis „První zobrazení stránky v relaci“ a otázku „Zaznamenala GA4 adresu se značkou?“. Ř. 77 vysvětluje i situaci, kdy značka je v adrese, ale GA4 ji při sběru odstraní. [Vstupní stránka v GA4](https://support.google.com/analytics/answer/12931766?hl=en) · [Odstranění parametrů před sběrem](https://support.google.com/analytics/answer/13544947?hl=en) |
| Fakta B4 | **Obstojí.** Ř. 65 vyžaduje, aby prostředí odesílalo měření do samostatné testovací služby GA4. To řeší riziko přidání zkušebních událostí do produkční služby. [Cíl měření ve značce Google](https://developers.google.com/tag-platform/gtagjs/reference#config) |
| Fakta B5 a J14 | **Obstojí.** FAQ na ř. 26 i hlavní návod na ř. 83 a 87 podmiňují výklad dostupností přehledu. Tělo vymezuje samostatný přehled pro Objevit i výjimky pro Search Labs a aplikaci Gemini. Druhá FAQ po zkrácení označuje souhrn a jeho zdroj. Příklady různých ploch se stejnou hlavičkou zůstaly v těle na ř. 51. [Přehled Vyhledávání](https://support.google.com/webmasters/answer/16984139?hl=cs) · [Přehled Objevit](https://support.google.com/webmasters/answer/16983858?hl=cs) |
| Fakta W1 a J10 | **Vypořádáno.** Ř. 75 filtruje požadavky na vstupní stránky a ř. 79 žádá zobrazit zdroj a médium společně se vstupní adresou. Výklad výslovně uvádí mez domény při rozlišení placeného a organického příchodu. [Pravidla zpracování zdrojů návštěvnosti](https://support.google.com/analytics/answer/11242841?hl=en) |
| Fakta W2 a J11 | **Vypořádáno.** Nadpis na ř. 81 konkretizuje nástroje a jednotky. Ř. 85 zachovává modelový rozdíl. Ř. 87 obsahuje zemi, přiřazení adres, období a časová pásma. Omezení výkladu rozdílu zachováno. [Příčiny rozdílů mezi Search Console a GA4](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console) |
| Fakta W3 a J12 | **Vypořádáno.** Ř. 89–94 a druhý vizuál chtějí stejnou značku v cíli a v analytice. Kontrolu vážou na parametr. Stepper rozlišuje požadavky, relace a kliknutí. [Zachování parametru při přesměrování](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic#why-your-data-might-not-match-search-console) |
| Fakta T1 a T2, J03 | **Vypořádáno.** FAQ na ř. 24 popisuje cestu, parametry a možnost absence hlavičky. Úvod na ř. 39 uvádí konkrétní pole, příklad i mez výkladu před prvním schématem. [Referer v RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#name-referer) |
| J04 a J05 | **Vypořádáno.** První karta nazývá doménu vodítkem a třetí karta i `alt` mluví o absenci obou údajů. Ř. 51 srovnává úplné adresy původu a dává výjimce Android vlastní podmínku. |
| J06, J07 a J13 | **Vypořádáno.** Ř. 53 obsahuje celý parametr, ř. 55 a 61 vážou zemi na klikajícího uživatele a ř. 58 uvádí příklad přenosu ze sociální sítě i postup při chybějícím údaji o zdroji. |
| J08 | **Vypořádáno.** Krátká relativní cesta s konkrétní značkou na ř. 65 odpovídá postupu, ve kterém si čtenář zvolí vlastní testovací web a skutečné přesměrování. Absolutní modelová URL by k ověření nic nepřidala. Čitelnost tohoto kódu ve vyrenderované mobilní stránce jsem neověřoval. |
| J15–J17 | **Vypořádáno.** Otázky na ř. 27, 29 a 31 mají konkrétní formulace. Popisek na ř. 70 sděluje, proč má smysl kontrolovat analytiku samostatně. Věta na ř. 97 nabízí věcně odpovídající návod jen při úpravě hlavní stránky. [Obsah návodu zdarma](https://aiseo-optimalizace.cz/navod-zdarma/) |

Vypořádání k B5/J14 popisuje víc, než obsahují samotné zkrácené FAQ a Stepper. Ř. 94 říká „z příslušných přehledů v Search Console“, podmínku dostupnosti přebírá z ř. 83 a 87. Výčet příkladů shodné domény je na ř. 51 místo v odpovědi FAQ na ř. 26. Stejně tak Stepper u C5 W2 opakuje filtr značky, zatímco filtr země je na ř. 87. Článek všechny podmínky uvádí v místě, kde vysvětluje výběr dat, a stručnější shrnutí je s nimi v souladu.

## Ostatní opravy ze samostatného průchodu

| Nález | Ověření |
|---|---|
| C5 W1 | Ř. 65 výslovně volí adresu, která se přesměruje. Ř. 75 nabízí kontrolu síťových požadavků prohlížeče a ř. 77 navazující diagnostiku v GA4, pokud se značka ztratí až při sběru. [Zachování síťového záznamu](https://developer.chrome.com/docs/devtools/network/reference/#preserve-log) · [Odstranění parametrů v GA4](https://support.google.com/analytics/answer/13544947?hl=en) |
| C5 W2 | Ř. 87 vyžaduje zemi a parametr ve vstupní adrese pro relace v GA4. V Search Console používá stejnou zemi a drží obě plochy zvlášť. Samostatná podmínka ke sdílení zůstává na ř. 58. [Data ve Vyhledávání](https://support.google.com/webmasters/answer/16984139?hl=cs) · [Data v Objevit](https://support.google.com/webmasters/answer/16983858?hl=cs) |
| C5 W3 | Ř. 83 zachovává doložené důvody absence přehledu a už netvrdí aktuální postupné zpřístupňování Objevit. [Oznámení dokončeného globálního zpřístupnění](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) |
| C5 T1 a T2 | Krátká odpověď uvádí tři konkrétní funkce, první schéma i `alt` mají obě plochy a první dvě odpovědi FAQ mají po třech větách. Ř. 26 rozlišuje jednotlivou návštěvu od souhrnu. |

Oba aktuální PNG jsem znovu otevřel v obrázkovém náhledu. První (335 × 284 px) je čitelný i po rozšíření druhé karty, druhý (335 × 227 px) má čitelné všechny tři kontrolní kroky. Schémata přebírají různou část výkladu a jejich `alt` zachycuje odpovídající obsah. Kontrola jazyka a kontrola vlastností komponent skončily s nulou nálezů.

Verdikt pokrývá text, dodané mobilní náhledy a podmínky ověřené v aktuální dokumentaci. V tomto průchodu jsem neověřoval produkční vykreslení stránky při 375 px ani skutečný sběr v přihlášeném GA4. Odkaz na článek o CTR odpovídá lokálnímu slugu, živou odpověď se při samostatném průchodu nepodařilo potvrdit.
