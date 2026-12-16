# Rešerše · Změny řazení Googlu

15. 12. 2026 · aiseo-optimalizace / OpenAI Codex

## Výběr a překryv

Po `git fetch origin` nebyl žádný nový commit v `HEAD..origin/main`. Vybrán původní řádek 299 `zmeny v razeni google sledovat a nahlasit`, kategorie `tutorial`. Před ním zůstaly odložené kandidáty s termínem v roce 2027, čekající na rozhraní Seznamu nebo na doložené ovládání generativní AI po jednotlivých stránkách. Pomoc Googlu k podřízeným službám potvrzuje řízení v rozsahu služby včetně prefixu, individuální řízení na úrovni jednotlivé adresy nedokládá.

`principy-razeni-google` vysvětluje výběr výsledků a podpůrných odkazů, `pokles-ctr-clanku-search-console` rozebírá vlastní měření CTR a `propad-navstevnosti-eshopu-ai` vztah návštěvnosti e-shopů k AI. Nový článek prakticky spojuje čtení tří druhů zpráv v panelu s konkrétní dvojicí období a doloženým hlášením. Čekající `anomalie dat v gsc ai reportu` patří k datovým výpadkům, tělo článku na něj věcně nezasahuje. Zmínka o soupisu anomálií slouží jako kontrola vedlejšího vysvětlení.

Kandidát pro samostatný refresh: [propad-navstevnosti-eshopu-ai](/blog/propad-navstevnosti-eshopu-ai/) označuje 24. listopad jako datum položky prosincové aktualizace. [Detail Googlu](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) dovoluje přesnější formulaci „24. listopadu předem oznámena“. Výsledek říjnového srovnání to nemění. Starší článek nebyl použit jako doporučený odkaz.

## Dotazy a zdroje otázek

Marketing Miner, čeština, 8 dotazů za 24 kreditů. Data pro tři: `google core update` 90, `google ranking update` 50, `google search status dashboard` 10. U zbylých pěti API záznam nevrátilo. V textu používáme také přirozené české formulace „aktualizace řazení Googlu“ a „zpětná vazba v Search Console“.

Google Trends (CZ, pět let) bez použitelných rising queries. Google Suggest doplnil `google search status dashboard ranking`, `latest google ranking update` a měsíční dotazy typu `google core update 2026 november`. Exporty jsou v `Data Drive/data/2026-12-15_zmeny-razeni-google/`. Pro evropské či české počty poklesů tato rešerše data neobsahuje.

- „Kde zjistím, jestli Google spustil core update?“ — Google Suggest a skutečný rozdíl mezi listopadovým a prosincovým záznamem.
- „Které dny mám v Search Console porovnat?“ — praktická otázka při použití konkrétního příkladu z roku 2026.
- „Kde získám hashtag?“ — postup v dokumentaci a ověřený rozdíl mezi návodem a staršími dokončovacími záznamy.
- „Vrátí zpětná vazba dřívější pozici?“ — hranice zdokumentovaného procesu a jeho možná záměna s kontrolou po ručním zásahu.

Otevřené výstupy SERP mají především průběžné přehledy změn, např. [přehled Keywords Everywhere](https://keywordseverywhere.com/news/google-algorithm-updates/status/) a datový příklad [Rogala](https://rogala.pro/en/blog/organic-traffic-drop/organic-traffic-drop.pdf#page=4). Data v článku mají vlastní primární zdroj. Nadčasový postup používá datovaný listopadový příklad, takže pozdější spuštění prosincové aktualizace článek nezneplatní.

## Ověřená pravidla a jejich podmínky

| Tvrzení | Podmínky | Konzistence | Výjimky / hranice | Primární zdroj |
|---|---|---|---|---|
| Panel obsahuje oznámení, termín spuštění a dokončení. | Otevřít jednotlivý záznam, číst popis zprávy. | Předběžné oznámení a skutečné spuštění rozlišit i ve stejném řádku historie. | U drobných změn Googlu nemusí být oznámení. Jiné řádky se mohou týkat technického incidentu nebo aktualizace proti spamu. | [Sledování aktualizací](https://developers.google.com/search/docs/ranking/stay-informed), [panel](https://developers.google.com/search/help/status-dashboard) |
| 24. 11. je datum předběžného oznámení prosincové aktualizace a konce listopadové. | Dva samostatné záznamy, čas US/Pacific. | Listopadová jádrová změna 10.–24. 11. 2026. | Prosincová spamová aktualizace 8.–9. 12. je třetí událost. | [Listopad](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc), [prosincové oznámení](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X), [spam](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) |
| Po core update srovnat celý týden po dokončení s obdobím před začátkem. | Počkat alespoň celý týden, používat dostupná úplná data. | Stejně dlouhá období, stejné typy vyhledávání a filtry. Dny nasazování mimo srovnání. | Shoda termínů nedokazuje příčinu, jiné typy vyhledávání posoudit samostatně. | [Core updates](https://developers.google.com/search/docs/ranking/core-updates), [přehled výkonu](https://support.google.com/webmasters/answer/7576553?hl=cs), [další příčiny](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops), [anomálie](https://support.google.com/webmasters/answer/6211453?hl=cs) |
| V Search Console lze poslat zpětnou vazbu. | Ověřený vlastník webu, významná změna řazení nebo změna pravidel vyžadující konkrétní kroky oznámená v panelu. | Použít hashtag z poslední zprávy o dokončení konkrétní změny. Anglický návod uvádí Submit Feedback a česká veřejná nápověda popisuje obecnou volbu Odeslat zpětnou vazbu v navigaci. Chování přihlášeného rozhraní u konkrétní služby se neověřovalo. | Dokumentace uvádí příklad hashtagu, ač v samotném listopadovém záznamu 15. 12. chyběl. V prosincovém spamovém záznamu také chyběl. Nevydávat příklad za publikovaný hashtag, neodvozovat dostupnost podle chybějícího hashtagu, neurčovat nepopsaný postup bez něj. Hlášení se vyhodnocují souhrnně a nevedou k ručním změnám pozic. | [Zpětná vazba](https://developers.google.com/search/docs/ranking/submit-feedback), listopadový a spamový záznam výše |
| Při ručním zásahu se používá žádost o kontrolu. | V přehledu ručních zásahů je oznámení, problémy odstraněny na všech zasažených stránkách. | Žádost v příslušném přehledu. | Samotná změna pozic ruční zásah nedokládá. Kontrola adresy URL ukáže stav jedné stránky v indexu. | [Ruční zásahy](https://support.google.com/webmasters/answer/9044175?hl=cs), [Kontrola adresy URL](https://support.google.com/webmasters/answer/9012289?hl=cs) |

[Doplnění sekce v changelogu](https://developers.google.com/search/updates#november-2026) potvrzuje obě stránky z plánu. Kromě panelu Google uvádí Atom, Search Central Blog a changelog, přičemž poslední dva jsou ke sledování velkých změn. Přímý [Atom](https://status.search.google.com/en/feed.atom) odkazuje sama dokumentace.

## Co je ověřeno a čím

- **Postup a podmínky:** [jádrové aktualizace](https://developers.google.com/search/docs/ranking/core-updates), [zpětná vazba](https://developers.google.com/search/docs/ranking/submit-feedback), [ruční zásahy](https://support.google.com/webmasters/answer/9044175?hl=cs) a detail záznamu v panelu. Dokončovací zpráva musí obsahovat hashtag pro popsaný způsob přiřazení hlášení. Žádné skutečné hlášení nebylo odesláno.
- **Rozhraní:** veřejná česká nápověda dokládá [Datum, Porovnat a filtr řádku](https://support.google.com/webmasters/answer/17011165?hl=cs), [textové vyhledávání na webu](https://support.google.com/webmasters/answer/7576553?hl=cs), [volbu Odeslat zpětnou vazbu](https://support.google.com/webmasters/answer/10272665?hl=cs#giving-feedback) a [omezení na vybranou službu](https://support.google.com/webmasters/answer/9012289?hl=cs). Přihlášený účet se k ověření nepoužíval. [Nápověda k dimenzím](https://support.google.com/webmasters/answer/17011259?hl=cs) nedokládá údaje po dotazech u multimodálního vyhledávání a potvrzuje pacifický čas denních údajů i rozdíl mezi vlastními obdobími a pravidelnými týdenními souhrny.
- **Data:** dny nasazování jsou z panelu. Sedmidenní období jsou odvozená. Vlastní výkonová data z webu v článku nejsou. Marketing Miner a další nástroje měřily pouze zájem o téma pro rešerši.

## Vizuální analýza

Aktuální sazba k 16. 12. 2026 (aiseo-blogger / OpenAI Codex)

- Kalendář ukazuje začátek i konec aktualizace z [panelu Googlu](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc). První listopad je neděle. Modrý týden 3.–9. 11. a zelený týden 25. 11.–1. 12. dělí patnáct vynechaných dní 10.–24. 11. Zvolená období jsou odvozená z termínů podle doporučení Googlu.
- Přepínací graf ukazuje na **modelových datech jediné stránky**, jak dohledat konkrétní den se změnou. Dvojice hodnot od pondělí do neděle jsou v MDX. Týdenní součty jsou 100 a 70 kliknutí při 2 000 zobrazeních v obou týdnech. Relativní změna kliknutí je −30 %, míra prokliku klesla z 5 % na 3,5 %. Čtvrteční rozdíl 19 − 7 = 12 kliknutí je největší, obě hodnoty zobrazení jsou 380. Jde o výukový výpočet. Souvislost poklesu s aktualizací z něj určit nelze.
- Ilustrované volby vedou k pokynům pro zpětnou vazbu, ruční zásah a kontrolu adresy URL. Podklady pro hlášení jsou v místním odškrtávacím seznamu.

### Původní provedení z 15. 12. 2026

Následující obrázky zůstávají na dřívějších adresách. Tělo článku už je nepoužívá.

- `ktere-dny-srovnat.webp` — která období vybrat. Data nasazování 10.–24. 11. 2026 z panelu. Dva sedmidenní úseky 3.–9. 11. a 25. 11.–1. 12. jsou výpočet podle doporučení vynechat nasazování a zahrnout celé okolní dny. Vertikální schéma v první třetině článku přebírá text o volbě mezí a souvislém týdnu. Výšky karet jsou prezentační a neznázorňují trvání.
- `kam-s-problemem.webp` — co otevřít podle toho, co se stalo. Podle dokumentace Googlu odděluje zpětnou vazbu k významné ohlášené změně, revizi ručního zásahu po opravě a kontrolu indexace. Nahrazuje odstavcový rozcestník. V textu zůstává způsob vyplnění a podmínka ke zdroji hashtagu.

## A5

Běžné otázky kolem prvního či posledního dne aktualizace mají odpověď přímo v tomto textu. Zaznamenávání změn pomocí veřejného JSON by mohlo být samostatným technickým tématem, ale chybí vyzkoušené rozlišení začátku od předběžných oznámení v časové řadě. V tomto běhu bez nové položky.
