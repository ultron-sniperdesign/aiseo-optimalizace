# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit věcné správnosti a aktuálnosti k **30. 11. 2026**, kolo 1 ze dvou. Zjištěno **5 nálezů [BLOCKER] a 5 nálezů [WARNING]**. Číselné jádro analýzy je reprodukovatelné, ale závěr o oddělení chování od skladby je silnější než použitá metoda. Další překážky publikace tvoří tvrzení o neověřeném rozhraní a vynechané podmínky dokumentovaných funkcí.

Posuzoval jsem pouze dodané soubory. Web ani rozhraní Search Console jsem neotevíral. Spustil jsem `python3 -I zdroje/analyza.py zdroje` a nezávisle přepočítal součty denních polí, podíly, změny, unikátní URL a kontrolu se stálými vahami zobrazení. Podklady ani článek jsem neměnil. Čísla řádků níže odkazují na původní soubory.

## Nálezy

### 1. [BLOCKER] Článek popisuje obrazovku, přestože vrstva „rozhraní“ nemá doklad

**Citace:** `clanek.mdx`, ř. 27: „Tabulka v přehledu Výkon podle nápovědy Search Console ukáže nejvýš 1 000 řádků.“ Obdobně ř. 71. Ř. 84: „Rychlý pohled dá i porovnání dvou období v přehledu Výkon, podle nápovědy se sloupcem rozdílu…“ Ř. 31 a 115 popisují, co ukazuje přehled generativní AI; ř. 114, 136 a 148 kategoricky vymezují, co Search Console neodděluje.

**Vada:** `research.md`, ř. 11, výslovně říká, že rozhraní nikdo neotevřel. Doložena je dokumentace, nikoli aktuální obrazovka či dostupnost funkce na konkrétní službě. Dovětek „podle nápovědy“ tuto záměnu důkazních vrstev podle pravidla tohoto kola neodstraňuje. Ze seznamu dimenzí v nápovědě lze popsat rozsah dokumentace; nelze z něj udělat ověřený popis toho, co čtenář uvidí, ani plošný důkaz absence možnosti ve všech částech služby.

**Zdroj:** `research.md`, ř. 10–11; `zdroje/gsc-troubleshooting-discrepancies-en.txt`, ř. 30–33; `zdroje/gsc-advanced-filtering-comparison-en.txt`, ř. 107–118; `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt`, ř. 25–27 a 37–43. Dohledatelné dokumenty: [nesrovnalosti v datech](https://support.google.com/webmasters/answer/17010575), [porovnávání](https://support.google.com/webmasters/answer/17011165), [generativní AI](https://support.google.com/webmasters/answer/16984139?hl=cs). Podporují popis dokumentace, nikoli ověření UI.

**Konkrétní nové znění:** Z ř. 84 odstranit celou větu začínající „Rychlý pohled“. Pro ř. 27 a 71 použít místo tvrzení o obrazovce tento základ, doplněný omezením API z nálezu 3:

> Pro tuto analýzu jsme použili export přes Search Console API s dimenzemi dotaz a stránka. Rozhraní Search Console jsme neověřovali; postup proto stavíme na exportovaných datech a dokumentaci API.

Pro popis dimenzí na ř. 31 a 115:

> Dodaná nápověda k přehledu výkonu v generativní AI vyjmenovává dimenze stránka, země, datum a zařízení; dimenzi dotaz neuvádí. Z našich exportů ani z tohoto popisu nelze zjistit, u kterých dotazů se zobrazil Přehled od AI.

Kategorické „Search Console … neodděluje“ na ř. 114, 136 a 148 nahradit vymezením skutečného dokladu:

> Použité exporty dotaz–stránka nemají údaj o výskytu Přehledu od AI. Příčinu ztracených kliků z nich neurčíme.

Pouhé doplnění stejné dokumentace do řádku „Rozhraní“ není oprava. V rámci tohoto běhu je proveditelnou opravou odstranit tvrzení o obrazovce a ponechat popis dokumentace a měření.

### 2. [BLOCKER] V hlavním textu chybí podmínka pro zahrnutí anonymizovaných dotazů do součtů

**Citace:** `clanek.mdx`, ř. 59: „V součtech grafu jsou, v řádcích s dotazem ne.“

**Vada:** Platí to pro anonymizované dotazy jen tehdy, pokud není použit filtr dotazů. Podmínka je v tabulce v `research.md`, ř. 46, i v FAQ článku na ř. 25, ale v samostatně čitelném vysvětlení chybí. Filtr „dotazy obsahující“ i „dotazy neobsahující“ mění platnost výroku. Zájmeno „jsou“ navíc navazuje i na interně neuchované řádky; nápověda takto výslovně popisuje anonymizované dotazy, nikoli záruku zahrnutí každého druhu vynechaných dat.

**Zdroj:** `zdroje/gsc-dimensions-and-data-groupings-en.txt`, ř. 28–29; česká verze `zdroje/gsc-dimenze-a-seskupeni-cs.txt`, ř. 25–26; `zdroje/gsc-troubleshooting-discrepancies-en.txt`, ř. 31–35. [Primární nápověda](https://support.google.com/webmasters/answer/17011259).

**Konkrétní nové znění ř. 59** — současně omezit tvrzení na dokumentovaný princip, v návaznosti na nález 1:

> Nápověda rozlišuje anonymizované dotazy vynechané kvůli soukromí a další řádky vynechané kvůli interním limitům. U anonymizovaných dotazů výslovně uvádí zahrnutí do součtů grafu pouze bez filtru dotazů. Naše exporty mají filtr URL obsahující `/a/`, nikoli filtr dotazů.

### 3. [BLOCKER] Stránkování API je uvedeno bez podmínky, že nezaručuje úplnost

**Citace:** `clanek.mdx`, ř. 27: „Přes Search Console API dostanete až 25 000 řádků na jeden požadavek a další stránkováním.“ Obdobně ř. 71; ř. 84 nabízí API a hromadný export jako zdroje dvojic.

**Vada:** Limit jednoho požadavku a možnost stránkování jsou správně. Chybí však zásadní omezení: API kvůli interním limitům nezaručuje všechny řádky, ale vrací zejména nejvýznamnější. Čtenář může postup pochopit tak, že stránkování odstraní neúplnost. Ani příznak `has_more: false` v dodaném exportu nedokazuje úplnost vůči všem skutečným dotazům. Tabulka podmínek v research na ř. 48 uvádí anonymizaci, ale tuto výslovnou výhradu API opomíjí.

**Zdroj:** `zdroje/api-searchanalytics-query.txt`, ř. 76–80, 243–268 a 269–280; `zdroje/gsc-dimensions-and-data-groupings-en.txt`, ř. 28–29; metadata obou `qp-*.json`, ř. 1. [Dokumentace metody searchanalytics.query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query).

**Konkrétní nové znění pro ř. 27 a 71:**

> Search Console API dovoluje nastavit `rowLimit` až na 25 000 řádků na požadavek; další dostupné řádky lze načítat pomocí `startRow`. Ani po dokončení stránkování ale API nezaručuje úplný seznam řádků, protože podléhá interním limitům Search Console. Nápověda označuje hromadný export za zdroj nejúplnějšího seznamu dotazů; samotné stránkování API anonymizaci ani interní omezení neodstraní.

**Cílené doplnění ř. 84 pro reprodukovatelnost:**

> V obou obdobích zachovejte stejnou službu, typ vyhledávání `web` a filtr stránky obsahující `/a/`, bez filtru dotazů. Pro řádky použijte dimenze `query` a `page`; při filtru nebo seskupení podle stránky dokumentace API požaduje `aggregationType: auto` a nepovoluje agregaci podle služby. Zaznamenejte nastavení i rozsah vrácených dat.

Výsledky v článku označovat jako výsledky **vrácených řádků s dotazem**, nikoli jako úplný seznam všech neanonymizovaných dotazů.

### 4. [BLOCKER] Párování neodděluje čistý vliv proklikávání od skladby a nedokazuje změnu chování

**Citace:** `clanek.mdx`, ř. 5: „…oddělí dvě příčiny poklesu…“ Ř. 29: „Když jejich míra prokliku klesá, mění se chování u stejných dotazů, ne jen skladba dotazů.“ Ř. 41: „Rozliší to až srovnání…“ Ř. 106: „Stejné dotazy se proklikávají méně.“ Ř. 123: „Rozdělte pokles…“ Ř. 147: „Párování dvojic dotaz–stránka oddělí chování od skladby.“

**Vada:** Skript správně vytváří průnik a oba rozdíly množin a správně počítá souhrnné CTR jako součet kliků / součet zobrazení. U shodných dvojic ale v každém roce používá jiné váhy zobrazení. Souhrnné CTR proto může měnit i skladba uvnitř stejného seznamu dvojic. Filtr absolutního posunu průměrné pozice do jednoho místa tuto změnu vah neodstraňuje a nekontroluje změny zařízení, zemí či rozložení pozic. „Změna chování“ je navíc vysvětlení, které z agregovaných exportů neplyne.

**Kontrolní výpočet nad dodanými daty:** U všech 1 314 shodných dvojic vychází publikovaný souhrn 3,00 % → 2,43 %. Pokud se však pro oba roky zachovají váhy zobrazení jednotlivých dvojic z roku 2025, vyjde 3,00 % → **3,64 %**. Nejde o důkaz opačné příčiny; ukazuje to, že výsledek závisí na vahách. U 410 dvojic s posunem pozice ≤ 1 pokles zůstává i při těchto stálých vahách: 7,91 % → **5,19 %**, přibližně −34,4 %. Publikovaných −43,4 % je správná změna původních souhrnných CTR, nikoli čistý účinek změny proklikávání.

Kontrola používá pro každou dvojici `CTR = clicks / impressions` a pro oba roky stejnou váhu `impressions_2025 / součet impressions_2025`. Ani tato kontrola neprokazuje příčinu a neodstraňuje ostatní rozdíly mezi obdobími.

**Zdroj:** `zdroje/analyza.py`, ř. 7–10, 11–22 a 30–39; `zdroje/analyza-vystup.txt`, ř. 4–13; celé `zdroje/qp-2025-10.json` a `zdroje/qp-2026-10.json`, každý ř. 1. Vymezení průměrné pozice: `zdroje/gsc-performance-overview-en.txt`, ř. 37–40. Samotný research na ř. 13 uznává, že příčina ověřena není; úvod a shrnutí článku tuto hranici nedodržují.

**Konkrétní nové znění `answer` na ř. 5:**

> Meziroční srovnání dvojic dotaz–stránka v exportech Search Console popíše změnu souhrnné míry prokliku u shodných dvojic a rozdíl mezi dvojicemi zachycenými v jednom nebo obou obdobích. U článků MEGA DETAIL kleslo v říjnu 2026 souhrnné CTR shodných dvojic. Samotné párování ale neodděluje změnu vah zobrazení ani neprokazuje příčinu poklesu.

**Konkrétní nové znění závěru FAQ na ř. 29 a odpovídajících slibů v úvodu:**

> Pokles souhrnného CTR této skupiny popisuje výsledek u shodných dvojic s podobnou průměrnou pozicí. Může ho však ovlivnit i změna jejich podílů na zobrazeních; samotný souhrn neprokazuje změnu chování uživatelů.

**Konkrétní nové znění ř. 106:**

> U skupiny 410 shodných dvojic s absolutní změnou průměrné pozice nejvýš o jedno místo kleslo souhrnné CTR ze 7,91 % na 4,47 %, přibližně o 43 %. Tento výsledek zahrnuje i změny vah jednotlivých dvojic a neurčuje příčinu poklesu.

Ř. 123 změnit na „Porovnejte souhrnné výsledky shodných dvojic a dvojic zachycených jen v jednom období.“ Ř. 147 změnit na:

> Párování popisuje shodné i odlišné dvojice v exportech. U skupiny s podobnou průměrnou pozicí kleslo souhrnné CTR ze 7,91 % na 4,47 %; dvojice zachycené jen v říjnu 2026 měly CTR 1,62 %. Nejde o rozklad příčin poklesu.

### 5. [BLOCKER] U přehledu generativní AI chybí podmínky dostupnosti a rozsah měření

**Citace:** `clanek.mdx`, ř. 31 a 115: „Přehled výkonu v generativní AI ukazuje podle nápovědy zobrazení v Přehledu od AI a režimu AI po stránkách, zemích, datech a zařízeních…“

**Vada:** Dodaná nápověda uvádí, že se přehled nemusí zobrazit při nedostatečném počtu zobrazení webu v AI funkcích; zmiňuje i vyloučení webu z těchto funkcí. Měřená zobrazení představují **zobrazení odkazů na vlastní web**, nikoli každý výskyt AI odpovědi u dotazů relevantních pro web. Data z experimentů Search Labs nejsou zahrnuta. Tyto podmínky v článku i v tabulce podmínek chybějí. U čtenáře, který si chce ověřit ztracené kliky, zásadně mění interpretaci a očekávání dostupnosti dat.

**Zdroj:** `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt`, ř. 19, 25–35 a 37–47; `research.md`, ř. 49. [Přehled výkonu v generativní AI](https://support.google.com/webmasters/answer/16984139?hl=cs).

**Konkrétní doplnění k dokumentačně vymezenému popisu z nálezu 1:**

> Nápověda se vztahuje na zobrazení odkazů na vlastní web v Přehledech od AI a režimu AI, nikoli na všechny AI odpovědi u sledovaných dotazů. Data z experimentů Search Labs nezahrnuje. Uvádí také, že přehled nemusí být dostupný při nedostatečném počtu zobrazení webu v AI funkcích, například pokud je z nich web vyloučen. Dostupnost pro MEGA DETAIL jsme v rozhraní neověřovali.

Datum 31. 8. 2026 v nápovědě označuje celosvětovou dostupnost statistik; samo o sobě nedokládá počátek jejich datové historie. Takový počátek do článku nepřidávat.

### 6. [WARNING] „116 → 214“ mění vymezení souboru a nedokládá nové články ani nové dotazy

**Citace:** `clanek.mdx`, ř. 108: „Dvojice, které se objevily až v říjnu 2026… Stránek s viditelnými dotazy přibylo ze 116 na 214, takže část nových dvojic připadá na nové články.“ Ř. 88 označuje skupiny jako „jen loni a jen letos“; ř. 104 a 147 používají „nové“.

**Vada:** V celém exportu s filtrem URL obsahující `/a/` je **130 unikátních URL v roce 2025 a 214 v roce 2026**. Číslo 116 v roce 2025 platí jen pro URL začínající `https://www.megadetail.cz/a/`; dalších 14 URL má prefix `/ak/a/` nebo `/pl/a/` a do ostatních výpočtů zahrnuty jsou. Tyto další URL přispívají v roce 2025 1 654 zobrazeními a 21 kliky. Research na ř. 27 omezení „cs“ uvádí, článek je vypustil.

Ani nárůst počtu zachycených URL nedokazuje datum vzniku článků. Dříve existující stránka mohla v prvním exportu chybět; obdobně dvojice zachycená jen v roce 2026 není prokázaně nově vzniklou dvojicí. Opačně absence v roce 2026 neprokazuje, že skutečně zmizela z vyhledávání. Exporty jsou omezené a neobsahují historii publikování ani migrací.

**Zdroj:** celé `zdroje/qp-2025-10.json` a `zdroje/qp-2026-10.json`, ř. 1, počet unikátních hodnot `page`; `research.md`, ř. 27; omezení úplnosti v `zdroje/api-searchanalytics-query.txt`, ř. 80. Skript `analyza.py` sám počty unikátních stránek nepočítá.

**Konkrétní nové znění ř. 108:**

> Dvojice zachycené pouze v exportu za říjen 2026 tvoří 67 % zobrazení vrácených řádků tohoto měsíce a mají souhrnné CTR 1,62 %. Počet různých URL v celých exportech vzrostl ze 130 na 214. Data nedokládají, kolik z nich představuje nově publikované články ani zda dvojice chybějící v jednom exportu tehdy skutečně neměla zobrazení.

V kroku párování doplnit: „Označení ‚jen 2025‘ a ‚jen 2026‘ znamená pouze přítomnost v příslušném exportu.“ V tabulce lze současné názvy let ponechat; v interpretaci používat „zachycené jen v exportu za rok 2026“ místo tvrzení o vzniku nových dvojic.

### 7. [WARNING] Rozdíl součtů se prezentuje jako vysvětlené pokrytí, ačkoli kontrolní export zůstává nevysvětlený

**Citace:** `clanek.mdx`, ř. 57–59: nadpis „ukazuje jen čtvrtinu až třetinu zobrazení“ a vysvětlení anonymizací a interními limity. Ř. 66: „Míra prokliku zbytku do součtu“. Ř. 68: „Míra prokliku klesla v obou částech.“

**Vada:** Podíly 34,6 % a 23,9 % i CTR aritmetického zbytku jsou vypočtené správně. Doklad ale neumožňuje celý rozdíl rozdělit mezi anonymizované dotazy, zkrácení a případné další nesrovnalosti. Součet podle zařízení se stejným filtrem je podle podkladů přesně shodný s exportem dotaz–stránka, přestože dimenze zařízení dotazy neobsahuje. Research to na ř. 13 výslovně řadí mezi neověřené skutečnosti. Článek tuto výhradu vypustil, a budí tak dojem ověřeného rozdělení jednoho celku na dvě známé populace.

**Zdroj:** `zdroje/gsc-megadetail-soucty.txt`, ř. 2–8; `research.md`, ř. 13 a 29; `zdroje/gsc-troubleshooting-discrepancies-en.txt`, ř. 28–35; `zdroje/api-searchanalytics-query.txt`, ř. 243–268. [Nápověda k nesrovnalostem](https://support.google.com/webmasters/answer/17010575) popisuje možné mechanismy; neurčuje jejich podíl v tomto konkrétním měření.

**Konkrétní doplnění za tabulku na ř. 66:**

> Řádky s dotazem dávají 34,6 % a 23,9 % součtu zobrazení podle dnů. Zbytek je pouze aritmetický rozdíl dvou exportů; nelze ho označit za ověřený soubor anonymizovaných dotazů. Kontrolní součet podle zařízení vyšel stejně jako export dotaz–stránka a důvod rozdílu vůči denním součtům jsme nezjistili. Přesný podíl anonymizace, zkrácení dat a dalších nesrovnalostí proto neznáme.

Ř. 68 upravit na: „CTR kleslo u vrácených řádků i u aritmetického zbytku; interpretace zbytku zůstává nejistá.“ Nadpis na ř. 57 vztáhnout na „vrácené řádky proti denním součtům“, nikoli na ověřenou úplnost obrazovky.

### 8. [WARNING] „Na stejné pozici“ zaměňuje průměr s tolerancí za shodné umístění

**Citace:** `clanek.mdx`, ř. 147: „…u stejných dvojic na stejné pozici ze 7,91 % na 4,47 %…“ Obdobně ř. 116 v popisu interpretace poklesu.

**Vada:** Podmínka je `abs(position_2025 − position_2026) <= 1` pro každou dvojici. Nejde o přesně shodnou pozici. Čísla 4,22 → 4,21 jsou navíc průměry celé skupiny vážené zobrazeními v každém roce, nikoli důkaz stabilního umístění každé dvojice nebo shodného rozložení pozic. Výpočet vážené pozice ve skriptu je správný; zkratka v interpretaci správná není.

**Zdroj:** `zdroje/analyza.py`, ř. 7–10 a 18–22; `zdroje/analyza-vystup.txt`, ř. 11–13; definice průměrné pozice v `zdroje/gsc-performance-overview-en.txt`, ř. 38–40. [Přehled výkonu – definice metrik](https://support.google.com/webmasters/answer/7576553).

**Konkrétní nové znění:** Na ř. 147 použít „u skupiny shodných dvojic s absolutní změnou průměrné pozice nejvýš o jedno místo“. Na ř. 116 použít:

> Pokles souhrnného CTR u shodných dvojic s podobnou průměrnou pozicí příčinu neurčí. Ani téměř shodná vážená pozice skupiny nezaručuje shodné rozložení pozic jednotlivých zobrazení.

Tuto opravu spojit s omezením interpretace z nálezu 4.

### 9. [WARNING] „Rozdíl kolem 1,5 %“ neplatí společně pro zobrazení a kliky

**Citace:** `clanek.mdx`, ř. 53: „…234 656 zobrazení a 8 922 kliků; rozdíl kolem 1,5 % na závěry nemá vliv.“

**Vada:** Proti těmto starším součtům je nynější počet zobrazení vyšší o **1,42 %**, ale počet kliků o **0,65 %**. Původní CTR je 3,80 %, nynější 3,77 %. Změna základny zachovává směr růstu zobrazení a poklesu kliků; neurčité ujištění „na závěry nemá vliv“ je širší, než je zde doloženo. Původní surový export po stránkách navíc přiložen není, historická čísla jsou doložena pouze research.

**Zdroj:** `research.md`, ř. 31–32; `zdroje/gsc-megadetail-soucty.txt`, ř. 3–6. Přepočet `(237996 / 234656 − 1) × 100` a `(8980 / 8922 − 1) × 100`.

**Konkrétní nové znění ř. 53:**

> V research jsou z předchozího článku uvedeny součty po stránkách za říjen 2025: 234 656 zobrazení a 8 922 kliků. Nynější denní součty jsou vyšší o 1,42 % u zobrazení a o 0,65 % u kliků; důvod rozdílu nemáme doložen. Pro tuto analýzu používáme nynější denní součty. V obou variantách zůstává směr meziroční změny stejný: více zobrazení a méně kliků.

### 10. [WARNING] Stejný měsíc sezónnost omezuje, neodstraňuje

**Citace:** `clanek.mdx`, ř. 80: „Srovnávejte stejný měsíc meziročně, aby se změna míry prokliku nesmíchala se sezónností.“ Ř. 131–132 označuje srovnávání různých měsíců obecně za chybu. FAQ na ř. 33 je opatrnější: „omezí vliv sezónnosti“.

**Vada:** Stejný měsíc je vhodná kontrola, ale nezaručuje stejné sezónní podmínky, kalendářní složení ani poptávku. Doporučení týdenní či měsíční granularity v nápovědě řeší vyhlazení denních výkyvů v časové řadě; není dokladem odstranění všech sezónních vlivů ani samostatnou korekcí CTR párovaných dvojic.

**Zdroj:** `zdroje/gsc-advanced-filtering-comparison-en.txt`, ř. 115; `zdroje/gsc-performance-overview-en.txt`, ř. 62–66; `zdroje/gsc-dimensions-and-data-groupings-en.txt`, ř. 199–215. [Doporučení při porovnávání období](https://support.google.com/webmasters/answer/17011165).

**Konkrétní nové znění ř. 80:**

> Srovnávejte stejný kalendářní měsíc meziročně, abyste omezili sezónní rozdíly. Tím ale nezaručíte stejné složení dnů ani stejnou poptávku. Doporučení týdenní nebo měsíční granularity se týká vyhlazení denních výkyvů při porovnávání časových řad.

Ř. 131–132 upravit na „Srovnávat sousední měsíce bez zohlednění sezónnosti“ a „Rozdíl mezi měsíci může obsahovat i sezónní změnu, kterou samotné srovnání neoddělí.“

## Co je v pořádku

- **Denní součty sedí i po sečtení všech čtyř polí:** 237 996 → 286 124 zobrazení a 8 980 → 6 722 kliků. Změny jsou +20,22 % a −25,14 %, tedy správně zaokrouhlených +20 % a −25 %. CTR 3,7732 % → 2,3493 % znamená −1,4238 procentního bodu, správně −1,4 p. b. (`clanek.mdx`, ř. 49–51 a 146; `gsc-megadetail-soucty.txt`, ř. 3–6.)
- **Tabulka vrácených řádků má správná čísla:** 82 391 / 68 388 zobrazení, 2 493 / 1 287 kliků; podíly 34,6 % / 23,9 % zobrazení a 27,8 % / 19,1 % kliků; CTR 3,03 % / 1,88 %. Aritmetický zbytek má CTR 4,17 % / 2,50 %. Výhrada se týká interpretace zbytku, nikoli aritmetiky. (`clanek.mdx`, ř. 63–68.)
- **Párování je technicky správné:** oba soubory byly zpracovány celé, nemají duplicitní klíče dotaz–stránka. Průnik má 1 314 dvojic, jen rok 2025 má 7 567 a jen rok 2026 má 5 425 dvojic. Tabulka na ř. 101–104 odpovídá přepočtu včetně zobrazení a CTR. Řádek se 410 dvojicemi je podmnožina průniku, nikoli čtvrtá navzájem oddělená skupina.
- **Filtr a vážení sedí:** absolutní posun průměrné pozice ≤ 1 vybírá 410 dvojic; vážení pozice zobrazeními dává 4,2185 → 4,2135, tedy 4,22 → 4,21. CTR 7,9063 % → 4,4719 % znamená relativně −43,4383 %, takže „asi o 43 %“ je správně, pokud zůstane označeno za změnu souhrnného CTR.
- **67 % a příklad „benzín“ sedí:** 45 931 / 68 388 = 67,1624 %. Dvojice „benzín“ + URL končící `kde-tankovat-100-oktanovy-benzin` má 8 449 → 55 zobrazení a největší absolutní úbytek mezi shodnými dvojicemi. Uvedených 1 536 shodných dotazů a jejich CTR 2,96 % → 2,27 % také odpovídá přepočtu. (`clanek.mdx`, ř. 108–110.)
- **Zahrnutí AI funkcí do typu Web má přímý dokumentační podklad:** `zdroje/google-ai-features.txt`, ř. 407–417, a `gsc-prehled-vykonu-generativni-ai-cs.txt`, ř. 61. Rozumné je i nepřipsat úbytek kliků AI jako prokázanou příčinu; tuto opatrnost je nutné dodržet také v úvodu a shrnutí. Variabilitu výsledků podle času, místa, zařízení a historie podporuje `gsc-performance-overview-en.txt`, ř. 50.
- **Aktuálnost:** měřená období jsou výslovně říjen 2025 a říjen 2026, stažení i publikace 30. 11. 2026. Dodaná nápověda zahrnuje vývoj v roce 2026 a API uvádí aktualizaci 16. 11. 2026. Označení „loni/letos“ v kroku párování má v článku zřejmé ukotvení; samo o sobě zde není věcnou chybou. Článek nepracuje s nedoloženou statistikou rozšíření AI odpovědí.
- **CTA nemá věcný blocker:** název AI SEO Wireframe Pack, cena 1 490 Kč včetně DPH, sedm typů stránek včetně blogového článku a uvedený obsah odpovídají `zdroje/pack.ts`, ř. 50–63, 153–157, 204–205 a 344–348. Tón ani účinnost CTA toto kolo neposuzuje.

## Co chybí v tabulce podmínek a co zůstává nejasné

Tabulka **existuje** (`research.md`, ř. 42–49), ale je neúplná:

1. **Důkazní vrstva UI:** u tvrzení o tabulce a porovnávání chybí výslovné označení „jen dokumentace, rozhraní neověřeno“. Řádek „Rozhraní“ v Z16 je prázdný; tvrzení o obrazovce z něj nemají oporu. Totéž se týká přehledu generativní AI.
2. **API:** doplnit výslovnou nezaručenou úplnost i po stránkování, výchozí `rowLimit = 1 000`, rozsah 1–25 000 a `startRow`; zdroj `api-searchanalytics-query.txt`, ř. 80 a 266–271. Současné omezení agregace doplnit přesně: při filtru/seskupení podle stránky `auto`, nikoli agregace podle služby; ř. 243–268.
3. **Generativní AI:** doplnit podmínku dostatečného počtu zobrazení pro dostupnost přehledu, možnost vyloučení webu, měření odkazů na vlastní web a vyloučení Search Labs; zdroj `gsc-prehled-vykonu-generativni-ai-cs.txt`, ř. 25–35. Dokumentované dimenze nejsou ověřením UI ani důkazem všech možností celé Search Console.
4. **Porovnávání:** doplnit, že dokumentace připouští jen jedno porovnání současně a u vzácné hodnoty může uvést nedostupný údaj; `gsc-advanced-filtering-comparison-en.txt`, ř. 117–118. Exportované `~` nebo `–` se podle `gsc-performance-overview-en.txt`, ř. 82, mohou změnit na nulu. Pokud bude UI postup z článku odstraněn, není nutné tyto obrazovkové detaily do článku přidávat; v tabulce podkladů však nyní chybějí.
5. **Čas a URL:** kalendářní data API jsou v PT a krajní dny jsou zahrnuty (`api-searchanalytics-query.txt`, ř. 145–150). Většina výkonu je přiřazena kanonické URL (`gsc-dimensions-and-data-groupings-en.txt`, ř. 39–43). Přesun či změna kanonické URL může změnit párování bez vzniku nového článku. Tabulka by měla zaznamenat také rozdíl mezi filtrem „obsahuje `/a/`“ a českým prefixem `/a/`.
6. **Metoda:** doplnit, že skupiny jsou definovány přítomností v exportech, nikoli prokázaným vznikem či zánikem dotazů. Souhrnné CTR i vážená pozice používají různé váhy mezi roky; limit posunu průměrné pozice nenahrazuje kontrolu ostatních dimenzí ani rozklad příčin.
7. **Hromadný export:** přiložený text výslovně dokládá „nejúplnější seznam dotazů“, ale nepopisuje nastavení, dostupnost historických měsíců ani reprezentaci anonymizovaných údajů v tomto exportu. Nelze z něj ověřit, že by nově zvolený hromadný export poskytl právě zde srovnávané měsíce. Nevydávám to za prokázanou nemožnost. Pro tento tutorial je doloženou cestou skutečně použitý export API; nepodložené podrobnosti o hromadném exportu raději vynechat.

Nevyjasněné zůstávají důvod rozdílu denních a ostatních součtů, původní surový export po stránkách, historie publikování URL, skutečná dostupnost přehledu generativní AI na MEGA DETAIL a příčina změny CTR. Žádný z těchto nedostatků není důkazem nulového vlivu AI, nulového objemu chybějících dotazů ani neexistence funkce. Nové statistiky či odhad příčiny nejsou potřeba; dostačuje přesně omezit tvrzení podle dodaných dokladů.
