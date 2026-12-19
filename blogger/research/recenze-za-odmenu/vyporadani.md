# Vypořádání C4 · Recenze za odměnu

Kontrola zahrnula celý článek, metadata, FAQ, odkazy, oba stavy přepínače, výřez JSON-LD a kontrolní kroky. Kandidát C4 má SHA-256 `d9ac62b01fa00fd7d77620bd29032275986fd80b990dd465e425847e9749a97d`.

## Zapracováno

| Nález | Změna v článku |
|---|---|
| F1 Viditelnost | Samostatné věty pokrývají autora v datech, viditelnou známku i text jednotlivé recenze, souhrn u více recenzí a zobrazení souhrnu na stránce. Druhý krok porovnává odpovídající údaje. |
| F2 Původ a pobídka | U vlastního zákaznického hodnocení ověřit skutečnou zkušenost. Na stránce nabídnout cestu k přidání recenze nebo popsat původ recenzí. V rozcestníku je konkrétní akce pro falešné recenze a pro odměnu. Při nemožnosti pravdivě a viditelně přiznat odměnu odstavec uvádí vyřazení ze stránky, dat a případného souhrnu. |
| F3 Merchant Center | Samostatný rozbalovací blok uvádí poctivě získané recenze nakupujících, nezávislost odměny na vyznění a XML prvek s hodnotou `true`. Přidán přímý odkaz na formát. Výrobek zdarma je příklad podle dokumentace úryvků ve Vyhledávání. |
| F4 Přepočet a jmenovatele | Podmínka předchozího započítání je v krátké odpovědi, FAQ i u přepínače. Text odlišuje známky a počet recenzujících, popisuje alespoň jeden údaj o počtu a odebrání souhrnu, pokud nezbyla žádná známka. |
| F5 Živý test | Třetí krok používá publikovanou adresu a tlačítko doložené českou nápovědou. Přehled v Search Console má úplný název a žádost následuje až po opravě všech dotčených stránek. |
| F6 Úvod | Tělo začíná viditelným přiznáním pobídky, vyřazením falešných recenzí a konkrétním srovnáním stránky se strukturovanými daty. |
| F7 Interní navigace | Přímý odkaz ze sekce o dalších službách vede k již ověřenému návodu k souhrnu ze Zboží.cz. CTA Pack má samostatnou úlohu pro úpravu celého detailu. |
| C3.1 Krátká odpověď | Vymezuje produktovou stránku, nepřiznanou odměnu, aktualizaci stránky i dat a započítanou známku. |
| C3.2 Přiznání odměny | Popisek má konkrétní příklad u recenze v FAQ i vizuálu. V kroku je umístění pod hvězdičkami příkladem a kontrola telefonu sleduje dostupnost i před otevřením textu. |
| C3.3 Rozcestník | Situace mají za podmět recenzi. Popisek rozlišuje skutečnou recenzi za odměnu a bez odměny. Odkazy vedou přímo k příslušným pasážím. |
| C3.4 Model a počty | Štítky přepínače mluví o vyřazení, křížek a přístupný popisek označují vyřazenou pětku. Uvádí se skutečný počet započítaných známek, dva významy počtů i zaokrouhlení. |
| C3.5 Kontrolní kroky | Druhý krok výslovně porovnává viditelnou stránku a strukturovaná data, třetí konkrétní produktovou stránku po nasazení. |
| C3 drobné · titulky a popis | Nový titulek propojuje recenze a kontrolu. Popis uvádí umístění odměny, průměr a shodu hodnot. |
| C3 drobné · dvě FAQ | Otázka jmenuje Test rozšířených výsledků a druhá přímo Firemní profil Google. Odpovědi vymezují technickou kontrolu a samostatná pravidla Map. |
| C3 drobné · úvod a nadpisy | Odstraněn větný fragment. Nadpisy se ptají na Googlu podmínky úryvku a na ověření opravy stránky. |
| C3 drobné · další plochy a JSON-LD | Samostatně pojmenovány Mapy a Google Merchant Center. Ukázka souhrnu označuje JSON-LD a výslovně pracuje s modelovými čísly. |
| C3 drobné · závěr a CTA | Konkrétní důsledek ručního zásahu, český název přehledu a jeden název produktové stránky u odkazu na Pack. |

## Nezapracováno

Konkrétní odkaz z F7 na obecný článek o produktových stránkách nahrazuje odkaz na blízkou a čerstvě ověřenou pasáž o souhrnu recenzí. Navržený článek obsahuje stručný obecný výrok o 14denním vrácení bez pokrytí podmínek či výjimek. Zápis ve frontě výslovně odkládá revizi staršího článku jeho vlastníkovi.

V rozcestníku zůstává krátké „z dat“. Úvod jmenuje oba typy dat a cílová pasáž přesně vymezuje zásah do `Review` i souhrnu.

Závěrečný stylistický tip k opakování slov „jasné“ a „produktová“ v krátké odpovědi se nezapracoval. Odpověď uvádí výrazné přiznání odměny na stránce v kontextu úryvků s recenzemi. Přesné provedení na stránce u konkrétní recenze a původ formulace dokládá výklad i FAQ.

## Úpravy po závěrečném auditu

| Nález | Změna ve finálním článku |
|---|---|
| C5.1.1 Technické vlastnosti | U modelového výřezu je teď explicitní vazba na pojmenovaný `Product`, varianta s `itemReviewed`, autor, známka a meze stupnice. Kontrola při nasazení zahrnuje dostupnost pro Google. |
| C5.1.2 Počet textových recenzí | V těle i ve FAQ je samostatně popsaný přepočet lidí, jejichž recenze k výrobku zůstaly, včetně recenzujících bez známky. V těle je výslovná hranice dopadu odebrání samotného textu na známky. |
| C5.1.3 Původ souhrnu, také poznámka v doověření F1 | Z průměru se výslovně vylučují hodnocení z cizího webu. Odkaz na Zboží.cz výslovně odděluje zobrazený souhrn od vlastního agregátu. Původní F1 o viditelnosti textu, známky a souhrnu v doověření obstál. |
| C5.1.4 Citovatelnost | Výsledek modelu je jednou viditelnou větou pod přepínačem a označení modelové recenze je přímo u vzorové známky. |
| Doověření F4, poslední známka | Výjimka po odebrání poslední známky je v krátké odpovědi, FAQ i u výpočtu. V C4 byly správně doložené průměr, počty i pravidlo pro poslední známku v těle, podmínka je teď obsažena i v samostatných výkladech. |

## Jazykový průchod

Mechanický checker v75 s 276 pravidly hlásí 0 nálezů ve zmrazeném návrhu, po C4 i ve finálním textu. Ručně zkontrolovány podmínka viditelného přiznání odměny, typ recenze, započítaná známka u průměru, popisky stavů a české názvy v návodu.

aiseo-blogger / OpenAI Codex
