# Vypořádání C2 a C3

20. 12. 2026 · aiseo-blogger / OpenAI Codex. Verze C4 má SHA-256 `d5fc082bb6342cc40f6a7da7d64900e654a37612ad1eed1d1c5fdffad9a7046a`. Kontrolován celý MDX včetně frontmatteru, diagramů a kroků.

| Nález | Stav | Úprava |
|---|---|---|
| F1 | Opraveno | Titulky a úvod mluví o zaznamenaných návštěvách, kliknutí používají pro akci na odkazu. Návod určuje test v nové měřené relaci a zachování parametrů. Výslovně řeší proklik za probíhající relace a odkazuje na statistiky Firmy.cz pro počty kliknutí. |
| F2 | Opraveno | FAQ i tělo používají Relace – manuální dotaz, v těle také Session manual term. Článek jmenuje kampaň relace a podmínku, že GA4 hodnotu zaznamenalo. |
| F3 | Opraveno | Základní šablona neobsahuje utm_term. V FAQ i textu je pokyn použít volitelný údaj jen při potřebě a schopnosti zamezit předání identifikujících dat. V těle je vymezen rozsah pravidel Analytics i odkaz na zdroj. |
| F4 | Opraveno | Krok začíná právem Profil a uvádí Profil → Upravit → pobočka → WWW adresa. Užitečné související odkazy pod grafem. Cesta ke skupinám v GA4 odpovídá české nápovědě. |
| F5 | Opraveno | Samostatná FAQ i tělo vztahují organické zařazení ke staršímu vlastnímu příkladu. Příčina se neodvozuje ze samotného média ppd a není tvrzená pro Mapy.com. |
| F6 | Opraveno | Odkaz míří přímo na Akvizici návštěvnosti. Použití vlastní dimenze uvádí, že při zpětném použití musí existovat odpovídající hodnoty relace. |
| F7 | Opraveno | Příklad říká, jak připojit parametry, že patří před kotvu a že se každý předává jednou. Pokyn použít koncovou adresu odkazuje na nápovědu Firmy.cz. |
| F8 | Opraveno | Model používá konkrétní search.seznam.cz / ppd a kampaň. Stanoví výslovný předpoklad shody obou pravidel. Dva očíslované řádky, právě první nese text o zařazení. |
| F9 | Opraveno | Oddělená kontrola cílové adresy při prokliku a standardního přehledu po zpracování. Odkaz na zpracování dat a ověření Mapy.com po schválení. |
| F10 | Opraveno | Podmínka názvu kampaně vyžaduje číselné ID provozovny, vedle podmínky pro zdroj i médium. Název celé kampaně je uveden u příkladu pro jednu pobočku. |
| J01 | Opraveno | H1, SEO, perex a lead rozlišují počet kliknutí od zaznamenaných relací. Krok v GA4 přímo jmenuje metriku Relace. |
| J02 | Opraveno | Přepínač ukazuje konkrétní pořadí, hypotézu dvou shod a právě jedno zařazení. Zdroj se liší od předchozího příkladu map. |
| J03 | Opraveno | Samostatný kanál je účel H2 a všechny tři podmínky musí platit současně. Zdroj má odpovídat dříve ověřeným odkazům a název kampaně vzoru použité šablony. |
| J04 | Opraveno | Krátká odpověď uvádí vložení proměnné a mluví o relacích z profilů. |
| J05 | Opraveno | Popisek grafiky jmenuje proměnnou a krok ukládá konkrétní test cílové adresy. Časy pro služby jsou ve větách, u Mapy.com zůstala kontrola po schválení. |
| J06 | Opraveno | Titulek vede z Mapy.com na web pobočky a popisek vysvětluje, co se mění mezi službami. Medium ppd a proměnná v názvu kampaně jsou vysvětlené zvlášť. |
| J07 | Opraveno | Rozbalovací příklad rozlišuje modelovou adresu k nahrazení, uložení do konkrétní pobočky a adresu po prokliku. |
| J08 | Opraveno | Volitelný obsah i výraz mají jasnou vazbu na proměnné a účel. Český a anglický název dimenze potvrzuje F2, podmínku analytiky F3. |
| J09 | Opraveno | FAQ začíná přímým postupem a rozlišuje dosazení údaje ve Firmy.cz od záznamu v GA4. |
| J10 | Opraveno | Použity názvy kanálu i zástupných hodnot. Pokyny pracují s konkrétní cílovou adresou a odpovídající dimenzí. |
| J11 | Opraveno | Výstup modelu přímo jmenuje pole. Starší vlastní pozorování má přímý odkaz a název kanálu. Pack navazuje na volbu kontaktní stránky jako cíle. |

## Vypořádání C5

Finální verze má SHA-256 `4f98e2a82201b64fff41a20c166243d30fa577c0e5bbbbb16964b07f763be6b1`. Značení C5 odpovídá číslům v `audit-final-samostatne.md`.

| Nález | Stav | Úprava |
|---|---|---|
| C5.1 · F8 a J02 | Opraveno | Přepínač používá zdroj firmy.cz z dokumentovaného seznamu vyhledávacích zdrojů, médium ppd a modelovou kampaň firmy.cz-10001. Popisek výslovně předpokládá kopii výchozí skupiny a zahrnutí firmy.cz ve vlastním kanálu. Samostatné starší měření search.seznam.cz / ppd zůstává v textu a ve FAQ. |
| C5.2 | Zapracováno | Ukázka používá hlavní funkční adresu webu z profilu. Další odkazy na podstránky i příklad kontaktní stránky jsou podmíněné možnostmi tarifu. |
| C5.3 | Zapracováno | Kampaň pobočky je konstantní v ukázkové šabloně. Vedle příkladu je popsané samostatné měření Cílení v Seznam naplno a odkaz na nápovědu. |
| C5.4 | Zapracováno | Postup rozlišuje samostatná anonymní měření od prokliků během jedné relace. Přidán vstup přes odkaz u pobočky a souhlas, pokud jej testovaný web vyžaduje. |
| C5.5 | Zapracováno | Při dosažení limitu může uživatel přidat kanál do vhodné stávající vlastní skupiny. |
| C5.6 | Zapracováno | Krátká odpověď nejprve definuje šablonu a pak uvádí dosazení zdroje, pobočky a pořadí vlastního kanálu. |
| C5.7 | Zapracováno | Každá odpověď má nejvýš tři věty. Podmínka ochrany identifikujících údajů i omezení staršího měření zůstávají výslovné. |
