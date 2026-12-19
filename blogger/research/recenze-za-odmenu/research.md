# Recenze za odměnu ve strukturovaných datech · 19. 12. 2026

| Druh dokladu | Ověřeno |
|---|---|
| Dokumentace | Search Central, aktualizace z 24. 7. 2026, dokumentace úryvků k 8. 9. 2026 a obecné pokyny. Pravidla Map, Merchant Center a nápověda k ručním zásahům načteny 19. 12. 2026. |
| Rozhraní | Bez přihlášení do Search Console a Merchant Center. Ukázka stránky a obě sady známek jsou modelové. |
| Měření | Marketing Miner CZ a Google Trends/Suggest k 19. 12. 2026. Simulace výpočtu souhrnného hodnocení ze čtyř modelových známek. |
| Nelze ověřit | Jak Google rozpoznává nezveřejněné pobídky, kdy přesně použije ruční opatření a jestli konkrétní záznam získá hvězdičky. O vlivu na pozice, konverze a citace se nedělá závěr. |

## Výběr tématu

HEAD i origin/main po fetchi `dbcd369`. Řádky 290, 291 a 293 čekají na doložené termíny nebo dostupnost. U řádku 301 automatické schvalování v dřívějším běhu zamítlo opětovné stažení neveřejných vstupních dat GSC. Žádná tato data se v tomto běhu nepoužila. Řádky 302–305 jsou publikované. První vhodný nový je 306, `recenze za odmenu strukturovana data`.

Sken zahrnul metadata 210 článků a cílené hledání v článcích, sekcích i pilíři. Text `recenze-a-hodnoceni-pro-ai` řeší roli recenzí a technický základ hodnocení, `recenze-srovnavace-pro-ai` měření citací a `ai-souhrny-recenzi` souhrny srovnávačů. Žádný nepokrývá případ odměny ve viditelném obsahu a důsledky vyřazení pro průběžný průměr a počet. České výsledky k recenzím často řeší Mapy Google nebo obecné nastavení hodnocení. Vlastní přínos nového návodu je srovnání rozhodnutí pro vlastního prodejce a výpočet shodného souhrnu na stránce a v datech.

## Hledanost a FAQ

- Marketing Miner v Česku, 15 výrazů v jedné dávce za 45 kreditů. U měsíční hledanosti údaj pouze pro `strukturovaná data` (150). Zbývajících 14 výrazů nástroj nepokryl. Český Google Trends s pěti dotazy nedodal použitelné rostoucí dotazy. Našeptávač vrátil zejména „jak poznat falešné recenze“, „ověřené recenze“ a „strukturovaná data google“. Výstupy v datové složce tohoto běhu.
- FAQ viditelné označení odměny vychází z aktualizované stránky Search Central a české terminologie z výsledků hledání. FAQ odstranění přebírá častý rozdíl mezi kvalitou zveřejněných recenzí a platností kódu. FAQ testu vychází z výslovného upozornění v obecných pokynech Googlu. FAQ Map řeší záměnu povrchů z českých výsledků hledání, potvrzenou samostatnými pravidly Map.

## Podmínky

| Tvrzení | Podmínky | Konzistence | Výjimky a hranice | Primární zdroj |
|---|---|---|---|---|
| Google doplnil pokyny k úryvkům s hodnocením 24. 7. 2026 | Změnu potvrzuje datovaný přehled Search Central i aktuální text. Zahrnuje nepravé recenze a nepřiznané odměny, například slevy, poukazy, peníze a bezplatné výrobky výměnou za recenzi. | Platí pro viditelnou stránku i její strukturovaná data. Čtenář musí u autentického hodnocení pobídku jasně a výrazně zjistit. | Oznámení je změna dokumentace, nikoli datum konkrétního vynucení. Označení samo nezaručuje způsobilost ani zobrazení. | [Přehled aktualizací](https://developers.google.com/search/updates) · [Pokyny k úryvkům](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines) |
| Souhrnný průměr a počty se týkají konkrétního výrobku | `ratingValue` je průměr, Google vyžaduje alespoň jedno z `ratingCount` a `reviewCount`. První je počet hodnocení a druhé počet recenzujících s hodnocením či bez něj. | U jednotlivých označených recenzí musí zákazník vidět odpovídající texty a známky. Značí-li šablona více recenzí, uvádí i souhrn. U každého značeného souhrnu musí být vidět odpovídající viditelný souhrn. | Do průměru se nepřebírají hodnocení odjinud, ani pokud byly vložené na vlastní stránku. Po vyřazení poslední známky průměr nevzniká. Zobrazení hvězdiček pro vlastní firmu přes `Organization` či `LocalBusiness` je jiné pravidlo než hodnocení výrobku. | [Definice úryvků a hodnocení](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) |
| Porušení může vést k ručnímu opatření pro strukturovaná data | Test pomáhá ověřit technické provedení, kvalitu a soulad nelze testem garantovat. Opatření může způsobit ztrátu způsobilosti pro rozšířené zobrazení. | Opravit viditelný obsah i značky. Existující ruční zásah řešit z příslušného přehledu Search Console po opravě. | Dokumentace uvádí ignorování postižených strukturovaných dat a možnost dalšího zobrazení běžného výsledku. Nápověda odděleně uvádí, že recenzi nemá psát či dodávat sám prodejce. | [Obecné pokyny](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) · [Ruční zásahy](https://support.google.com/webmasters/answer/9044175?hl=en) |
| Hodnocení v Mapách a feed pro Nákupy mají jiná pravidla | Mapy nepovolují odměny za recenzi ani za změnu nebo odstranění negativní recenze. Feed programu hodnocení produktů vyžaduje poctivě získané recenze zákazníků s nákupem, přiznání v `is_incentivized_review` a pobídku nezávislou na názoru. | Pole feedu se nepoužívá místo viditelného označení u recenze na vlastním webu. | Širší podmínky programu Merchant Center se zde nerozebírají. V plánu je samostatný návrh kontroly feedu. | [Mapy Google](https://support.google.com/contributionpolicy/answer/7400114) · [Merchant Center](https://support.google.com/merchants/answer/6098512?hl=en) · [Formát XML](https://developers.google.com/product-review-feeds/schema) |

Česká spotřebitelská úprava je samostatná otázka vůči pravidlům Vyhledávání. ČOI a MPO popisují § 5a odst. 5 zákona č. 634/1992 Sb., zda a jak prodávající původ recenzí ověřuje. Článek zůstává u dokumentace Google a netvoří návod k právnímu posouzení odměn. [ČOI](https://coi.gov.cz/recenze/) · [e-Sbírka](https://e-sbirka.gov.cz/sb/1992/634)

## Vizuální výklad

- První oddíl má rozcestník tří situací a skutečné odkazy na odpovídající opravy. Rozcestník přebírá slovní výčet pravidel. Širší souvislosti Map a Merchant Center jsou v rozbalovacím bloku.
- Druhý oddíl má skutečnou interakci v HTML a CSS. Ze známek 5, 5, 3 a 5 vychází 18 ÷ 4 = 4,5. Po odstranění poslední falešné známky je 13 ÷ 3 ≈ 4,3. Jde o výukový příklad bez spojitosti s cizím e-shopem. Přepínač přebírá výpočet a ukazuje vyřazenou položku i změnu počtu. Výřez JSON po změně má 4.3 a 3.
- Třetí oddíl ukazuje polohu přiznání pobídky na modelové recenzi a vedle ní tři kontrolní kroky. Tvrzení v návodu a hodnoty grafiky zůstávají viditelným HTML.

aiseo-blogger / OpenAI Codex
