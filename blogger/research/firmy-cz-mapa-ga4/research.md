# Měření prokliků z Firmy.cz a Mapy.com v GA4

20. 12. 2026 · aiseo-blogger / OpenAI Codex

## Výběr, kolize a rozsah

První připravený řádek 309, tutorial. Řádky 290, 291 a 293 mají časová nebo dostupnostní omezení. Řádek 301 čeká na přístup k interním datům Search Console, který byl při dřívějším běhu zablokován. Tento návod používá veřejnou dokumentaci, syntetické adresy a jedno dříve publikované pozorování z našeho e-shopu. Bez nového exportu soukromých dat a bez zásahu do administrace.

`navstevy-ze-seznam-ai-v-ga4` už vysvětluje, proč médium ppd nelze bez dalšího připsat AI. Má proměnné a obecný příklad skupiny. Nový článek staví na nastavení konkrétní pobočky, kontrolách adresy před a po prokliku, dvojici zdroj × pobočka, pravidle se třemi podmínkami, řešení chyb a rozhodnutí o volitelném hledaném výrazu. `firmy-cz-pro-ai` řeší údaje a profil obecně a má kandidáty na refresh. Titulky a klíčové výrazy korpusu neukázaly tento samostatný postup.

## Podklady a hranice tvrzení

| Doklad | Ověřená informace |
|---|---|
| [Firmy.cz, Pokročilé sledování výkonnosti](https://napoveda.firmy.cz/administracni-rozhrani/statistiky/pokrocile-sledovani-vykonnosti/) | Profil → vybrat pobočku → WWW adresa → pokročilé nastavení URL. Schválení administrátory. Zobrazená adresa v detailu je bez proměnných. Šest explicitních hodnot ZDROJ: firmy.cz, mapy.com, search.seznam.cz, seznam.cz, sreality.cz a sauto.cz. ID identifikuje provozovnu. NAZEV může být kategorie, fráze, nebo obojí. TYP rozlišuje tři hodnoty a dokládá řízení kontextem. Výchozí dosazovaná hodnota „nic“. Čas pro změnu výslovně u Firmy.cz a search.seznam.cz (několik desítek minut) a u Sreality.cz a Sauto.cz (dvakrát denně). Přesný čas pro Mapy.com doložen nebyl. |
| [Firmy.cz, kde se profil zobrazuje](https://napoveda.firmy.cz/zaciname/kde-se-profil-zobrazuje/) a [Mapy.com, firmy](https://help.mapy.com/cs/vyhledavani/firmy/) | Pobočky mají vlastní firemní profily také na Mapy.com. Článek nezobecňuje UTM na všechny typy odkazů, mapové funkce nebo na aplikaci. Není ověřené přihlášené rozhraní nové verze. |
| [Google, vlastní parametry v URL](https://support.google.com/analytics/answer/10917952?hl=cs) a [parametry a dimenze](https://support.google.com/analytics/answer/11242870?hl=cs) | Příklady zdroj, médium, kampaň, obsah a výraz. Záznam názvu kampaně k relaci u manuálního značení ověřen také přehledem akvizice a seznamem dimenzí. Formulace „na začátku měřené relace“ se vztahuje k dimenzím relace, ne k libovolnému prokliku uprostřed relace. |
| [Google, dimenze a metriky](https://support.google.com/analytics/table/13948007?hl=cs) a [Akvizice návštěvnosti](https://support.google.com/analytics/answer/12931766?hl=cs) | Relace – manuální dotaz z utm_term a relace – ruční obsah reklamy z utm_content. Relace – zdroj / médium v akvizici. Průzkum může obsahovat dimenze relace a metriku Relace. Rozdíl „nic“ v doručeném parametru a „(not set)“ v analytice: rozdílné vrstvy, samostatné ověření. |
| [Google, Kampaně a zdroje návštěvnosti](https://support.google.com/analytics/answer/11242841?hl=cs) | Nové hodnoty kampaně během stávající relace se mohou použít pro příslušné události, zatímco zdroj relace se nepřepíše. |
| [Google, skutečný přehled akvizice](https://support.google.com/analytics/answer/12923437?hl=cs) a [význam (not set)](https://support.google.com/analytics/answer/13504892?hl=en-NE) | Ověřené názvy relací a význam chybějící informace pro konkrétní dimenzi. V české dokumentaci k ručnímu značkování je Relace – manuální dotaz, v angličtině Session manual term. |
| [Firmy.cz, správa uživatelů](https://napoveda.firmy.cz/administracni-rozhrani/nastaveni-a-zpravy/) a [úprava profilu](https://napoveda.firmy.cz/firemni-profil/uprava-profilu/) | Pro úpravu obsahu profilu je potřeba příslušné právo. Praktická cesta je Profil → Upravit → pobočka. |
| [Google, vlastní skupiny kanálů](https://support.google.com/analytics/answer/13051316?hl=cs) | Role Editor nebo vyšší na úrovni služby, kopie existující skupiny, první shoda; povolená pole včetně zdroje, média, názvu kampaně. Ruční klíčové slovo mezi pole definice nepatří. Zpětné použití v přehledech na dostupná data. Pro práci s historií použít dimenzi vlastní skupiny, nikoli změnu primární. |
| [Google, výchozí kanály](https://support.google.com/analytics/answer/9756891?hl=cs) a [publikované pozorování na našem e-shopu](/blog/navstevy-ze-seznam-ai-v-ga4/) | Široké pravidlo organického vyhledávání může vycházet ze seznamu zdrojů. V publikovaném přehledu MEGA DETAIL 1. 9.–29. 11. 2026 měl řádek search.seznam.cz / ppd 15 relací a kanál Organic Search. Ukázka není záznam z Mapy.com a nekvantifikuje jeho návštěvnost. Diagram pravidla používá tento případ jako předpoklad shody, nikoli obecný výsledek pro všechny zdroje. |
| [Google, identifikující údaje v Analytics](https://support.google.com/analytics/answer/6366371?hl=cs) | Google žádá nepředávat identifikující údaje ani v UTM. Praktický základ v článku vynechává dynamický utm_term. Nápověda Firmy.cz ho ukazuje, její vlastní syntaxi a význam článek vysvětluje, aniž by nabádal ke sběru volných hledaných frází bez kontroly. |

## Důvod jednotlivých vizuálů

1. Mapa šesti skutečně dokumentovaných hodnot zdroje nahrazuje odstavec s výčtem. Vedle jsou krátké kroky uložení a ověření.
2. Model jedné pobočky mapuje zdroj, médium, kampaň a kontext. Úplná zkrácená funkční šablona je v rozbalovacím bloku. Model používá rezervovanou doménu a smyšlené číslo pobočky. Utm_term je popsán samostatně.
3. Přepínač pořadí ukazuje, proč stejná relace může skončit v různých kanálech. Oba stavy stojí na předpokladu shody dvou pravidel. Samotné pravidlo je tříparametrové a je uvedené v těle.

## Hledanost a FAQ

Marketing Miner CZ, 15 výrazů, 390 kreditů. Průměry za měsíc z jeho modelu: Firmy.cz 3 100, GA4 1 100, Google Analytics 4 510, UTM parametry 130, utm term 10. U přesných kombinací s Firmy.cz a Mapy.com údaj chybí. Samostatný dotaz na otázky (250 kreditů) nevrátil řádky. Google Trends u GA4 v Česku doložil relevantní rostoucí spojení „utm ga4“. Ostatní obecné výsledky o přihlášení či e-commerce neřeší čtenářský úkol. Suggest doložil „utm parametry generátor“ a „utm parametry co to je“. Exporty v Data Drive.

- Q1 nastavení pro Mapy.com a výsledek: problém z nápovědy Firmy.cz a z plánu.
- Q2 obsah hledaného výrazu: „utm term“, „utm ga4“ a nejasnost, co se do hodnoty dosazuje.
- Q3 médium ppd a organické vyhledávání: existující pozorování na vlastním webu a pravidla GA4.
- Q4 rozdíl mezi „nic“ a „(not set)“: spojení nápovědy Firmy.cz a přehledu GA4.

## A5

Kandidát „Jak v GA4 odstranit z měření vybrané parametry URL“. [Primární návod Google](https://support.google.com/analytics/answer/13544947?hl=cs) popisuje redigování na webovém datovém streamu a ověření. Téma se zaměří na předběžnou kontrolu modelového vstupu, limity této funkce a rozdíl mezi odstraněním hodnoty z měření a redesignem odkazu. Návod o šabloně Firmy.cz jen rozhoduje, co do svého odkazu přidat. Prohledány názvy, metadata a výrazy „redakce dat“, „redigování dat“ a „data redaction“, žádná kolize.
