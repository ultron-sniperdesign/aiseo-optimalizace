# Vypořádání auditu · OpenAI Pixel

17. 12. 2026 · aiseo-blogger / OpenAI Codex. První verze před auditem 72e6b4c, zapracovaná verze ab11e1c. Zkontrolovány všechny výskyty včetně frontmatteru, kroků, popisků a ukázkového kódu.

## Zapracováno

| Nález | Změna |
|---|---|
| F1 | Instalační ukázka má nahradit původní init. Před prvním init na každé stránce použít hodnotu z lišty. False v ukázce platí před volbou nebo po odmítnutí. Změnu na otevřené stránce předá samostatné volání consent. |
| F2 | U vlastní instalace vyvolat order_created s type contents po dokončení objednávky se souhlasem. Částka má nejmenší jednotku měny, spolu s ní se posílá currency. |
| F3 | Test se stejnou akcí pro jednotlivé stavy a potvrzení události v pozitivní zkoušce. Síťový záznam před otevřením, zachování přes stránky. Samostatně měřicí hostitel a stažení knihovny či konfigurace. Kontrola odvolání ihned na existujících cookies a měřené akci, po obnově opakovaný nákup. |
| F4 | Odkaz na návod místo nepodložené pevné cesty. Vybraný webový zdroj, nasazená stránka, stejný protokol, hostitel a port, otevřená karta, nejvýše 30 minut. Výběr či zpoždění řeší kontrola času a požadavku. FAQ popisuje jen získání ID pro vlastní instalaci. Rešerše nepřipisuje UI přímé ověření. |
| F5 | Rozlišeno přijetí u zdroje, nastavená konverze a způsobilý proklik v časovém okně. Po přesměrování ověřit UTM i dostupné oppref, vlastní zařazení v GA4 ověřit zvlášť. FAQ připomíná volbu konverze. |
| F6 | Aktivní účet a přístup k funkcím, platný odkaz na doplněk. Spojení s lištou se ověřuje ve všech stavech i při případném přenosu ze serveru. Žádné tvrzení o nastavení ID v Upgates. |
| F7 | Server respektuje souhlas i při čekajících a opakovaných pokusech. Odpověď serverového API a browserová událost se ověřují samostatně. Pro stejnou objednávku shoda Pixel ID, order_created a mapování event_id/id. |
| F8 | Rozpor v dokumentaci o vykazování po zobrazení zaznamenán v rešerši po obou stranách. Článek vymezuje schéma na proklik. |
| F9 | V popisu, ukázce a kontrole je měřicí událost. Zkušební objednávka označuje skutečnou akci na e-shopu. Popsáno automatické rozšířené párování, výchozí stav u webových Pixelů mimo Japonsko a použití smyšlených kontaktních údajů. |
| J1 | Vymezení false a uložené volby přímo před instalační ukázkou i po ní. |
| J2 | Stejná akce v různých stavech. Ověřit i bezprostřední zastavení při odvolání u dostupné měřené akce. |
| J3 | Titulek mluví o měření se souhlasem, popis a H2 výslovně o události nákupu. |
| J4 | Krátká odpověď pojmenovává souhlas s reklamním měřením a váže UTM na relace, které analytika skutečně zachytí. |
| J5 | FAQ rozlišuje dřívější nákup a pozdější přenos události. Text uvádí, že ji Pixel dodatečně neodešle. |
| J6 | FAQ říká, co UTM umožní zjistit a co nastavit pro vyhodnocení v ChatGPT Ads. |
| J7 | H2 formuluje funkci nástrojů. Schéma používá zdroj návštěvy v GA4 a pod schématem podmínku fungujícího sběru. Větve se zarovnávají i na telefonu. |
| J8 | Přímý pokyn k UTM, samostatný přehled zdroje dat a samostatná atribuce nákupu ke kampani. |
| J9 | U existujících parametrů se úvodní znak UTM mění z otazníku na ampersand. |
| J10 | Viditelný nadpis i všechny štítky pojmenovávají souhlas. Stavy a výsledky jsou měřicí události. |
| J11 | Kontrola vlastní lišty ve všech stavech a ověření, zda doplněk už měření zajišťuje. |
| J12 | Pixel ID a order_created v jasné vazbě. Měnu a hodnotu ověřit, pokud se odesílají. Štítek potvrzuje přijetí události. |
| J13 | Testovací události se počítají v reklamní analytice. Čas síťového požadavku se porovnává s časem zkušebního nákupu. |
| J14 | Popisek se ptá na předání volby Pixelu, popis odlišuje volání příkazu a jeho hodnotu. |
| J15 | Přesný příkaz ve FAQ v kódové sazbě. |
| J16 | Předem zapnout zachování záznamu při přechodu na další stránku. Potvrzení bez rodu výslovně uvádí obě situace. |
| J17 | Server posílá měřicí událost přes Conversions API. Volbu návštěvníka vyhodnocuje samostatně. |
| J18 | CTA navazuje na kontrolu produktového detailu při zkušebním nákupu. |

### Úpravy po závěrečné kontrole

| Nález | Změna ve finálním návrhu |
|---|---|
| C5.1 | V FAQ i u schématu je výslovně řečeno, že správnou událost je potřeba připojit ke kampani před začátkem návštěvnosti. Po opravě konfigurace se sledují nové návštěvy. Text jmenuje způsobilý proklik a dostupné signály, rešerše rozlišuje reklamní účet, zdroj a nastavení kampaně. |
| C5.2 | Podmíněný čtvrtý bod opravuje rozsah checklistu. U serverové větve jsou konkrétní zkušební objednávky podle času a ID, kontrola záznamů a fronty při všech stavech i opakování. Aktuální volba se ověřuje před odloženým přenosem. |
| C5.3 | Spuštění dostupného testu před kroky. Testovací karta a podmínky shody adresy i testovaného Pixelu. Při chybějícím testovacím režimu či jiné subdoméně se kontroluje odchozí požadavek a zvlášť potvrzení u zdroje, u souběhu lze rozlišit kanál. |
| C5.4 | Před souhlasem a při odmítnutí se kontrolují požadavky i vznik obou měřicích cookies. Hodnota false je vysvětlená jako chování Pixelu. Popsat účel a skutečně předávané údaje. |
| C5.5 | Krátká odpověď uvádí stejnou zkušební akci, tři stavy a ověření příjmu. |
| C5.6 | FAQ je vymezeno na sběr událostí do webového zdroje. |
| C5.7 | Po odvolání samostatné pozitivní ověření vybrané akce na stejné otevřené stránce před odvoláním i její potlačení před a po obnovení. Chybí-li stejná akce na otevřené stránce, třetí bod zůstává neověřený. |
| C5.8 | Nadpis H3 má kotvu kdy-pixel-odesle-udalost. |
| J5, druhý krok C5 | Výraz „vypnutý souhlas“ nahrazen také v hlavním odstavci, který popisuje hodnotu false. |
| Sazba při 320 px | Po doplnění čtvrté položky bylo nutné zkrátit štítky. Rozsah kontrol zůstává rozepsaný vedle a pod seznamem. |

Faktické doověření zaznamenalo u F3 a F5 dvě výhrady v meziverzi ab11e1c. Původní vady byly chybějící vyvolání kontrolní akce a nerozlišený příjem a přiřazení události. Obojí už meziverze upravila. Zbývající výhrady popisovaly neověřitelný okamžitý přenos bez odpovídající akce, cookies a výslovné označení způsobilého prokliku. Tyto podmínky jsou doplněné v konečné verzi. Samostatnou novou podmínku nastavení kampaně před návštěvou a nové rozšíření serverového testu ověřuje závěrečný auditor.

## Nezapracováno a důvod

F4 a závěrečná poznámka C3. Přesná cesta v nabídce Ads Manageru byla vyměněna za odkaz na aktualizovaný postup OpenAI, protože nemáme přímý doklad z účtu. Výzva J2 zkoušet ihned po odvolání tutéž dokončenou objednávku platí jen tehdy, pokud ji lze vyvolat v už otevřené stránce. Postup proto říká použít dostupnou měřenou akci v otevřené stránce, samostatně ověřit odstranění cookies a zopakovat nákup po obnovení. Rozsah první zkoušky je výslovně prohlížečové měření.

## Jazykový průchod

V prvním pracovním textu 5 technických shod v CSS při 1 328 slovech proti 276 pravidlům. Všechny pokrývaly platné deklarace, žádný nález ve větě. Po úpravě stejných deklarací a diagramu 0 z 1 326 slov v textu předaném auditorům. C3 zaznamenal 18 nálezů, včetně dvou shodných s faktickým auditem. Po úpravách 0 z 1 570 slov. Po závěrečných opravách a úpravě krátkých popisků 0 z 1 767 slov ve verzi a5a3937, bez nového pravidla. Podrobnosti o diagnostice, údajích a serveru jsou v rozbalovacích blocích. Čtvrtá položka seznamu požaduje serverovou kontrolu i nadále, pokud je Conversions API použito.
