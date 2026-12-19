# C5b · Doověření F1–F4 k 19. 12. 2026

**VERDIKT: DOPLNIT DVĚ VĚCNÉ OPRAVY PŘED PUBLIKACÍ.**

Ověřený vstup `tmp/recenze-za-odmenu/c4.mdx`, SHA-256 `d9ac62b01fa00fd7d77620bd29032275986fd80b990dd465e425847e9749a97d`. Řádky odkazují na tuto verzi.

## F1 · Částečně opraveno

Ř. 81 a 171 oddělují viditelnost textu a známky označené recenze od viditelnosti souhrnu. Ř. 81 uvádí konkrétní výrobek, autora a souhrn u více jednotlivých recenzí. Tato část obstála. Krátká odpověď a FAQ tyto podmínky nepřepisují do nesprávné zkratky. [Pokyny a vlastnosti Review](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines)

**[BLOCKER] Původ hodnocení v souhrnu.** Ř. 81 má „Průměr počítejte z hodnocení na vlastním webu“, ale ř. 91 odkazuje na vložení souhrnu ze Zboží.cz přímo na vlastní produktovou stránku. Z toho může čtenář vyvodit, že převzaté hodnocení po vložení patří do průměru pro `AggregateRating`. Google výslovně vylučuje agregaci recenzí a známek z jiných webů. K ř. 81 doplň „Do průměru pro `AggregateRating` nezapočítávejte hodnocení převzatá z jiných webů, ani když je na vlastní stránce zobrazíte.“ Odkaz na vložení vizuálního souhrnu může s touto hranicí zůstat. [Pokyny k úryvkům s recenzemi](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines)

## F2 · Opraveno

Ř. 79, 81 a 102 vyžadují skutečnou zkušenost autora, oddělují text prodejce vydávaný za zákaznickou recenzi, řeší možnost přidání recenze či doložení jejího původu a dávají postup, když odměnu nelze pravdivě a viditelně přiznat. Rozcestník propojuje vyřazení a označení s odpovídajícími pasážemi. Krátká odpověď zahrnuje odebrání falešných i nepřiznaných odměněných recenzí ze stránky a dat. FAQ s popiskem pod hvězdičkami ho nabízí jako praktický příklad umístění. [Pokyny k úryvkům s recenzemi](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines) · [Nápověda pro ruční zásahy](https://support.google.com/webmasters/answer/9044175?hl=en)

## F3 · Opraveno

Ř. 89 správně uvádí nákup zákazníka, odměnu nezávislou na vyznění recenze a hodnotu `true` v prvku `is_incentivized_review` pro odměněné recenze ve feedu. Krátká odpověď vztahuje příklad výrobku zdarma k pravidlům úryvků ve Vyhledávání. FAQ o Firemním profilu správně ponechává zákaz odměn v Mapách. [Zásady hodnocení produktů](https://support.google.com/merchants/answer/6098512?hl=en) · [Specifikace XML feedu](https://developers.google.com/product-review-feeds/schema/) · [Pravidla Map](https://support.google.com/contributionpolicy/answer/7400114)

## F4 · Částečně opraveno

Ř. 117 a 122 používají správné jmenovatele čtyři a tři započtené známky. Zaokrouhlených 4,3 a počet tři přebírá i JSON. Ř. 134 správně rozlišuje `ratingCount`, `reviewCount` a `ratingValue` a popisuje odebrání souhrnu, pokud nezůstane žádná známka. Pro praktický postup na téže řádce připoj „`reviewCount` upravte, pokud se po vyřazení recenze změnil počet recenzujících.“ To pokryje i odebrání textové recenze bez známky. [Vlastnosti AggregateRating](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating)

**[BLOCKER] Přepočet po odstranění poslední známky.** Ř. 5, 24 a 129 doporučují po odebrání započtené známky přepočítat průměr bez ohledu na počet zbývajících známek. Poslední známka byla také započtená, ale po jejím odebrání průměr neexistuje. Ř. 134 případ řeší správně, krátká odpověď a FAQ musí obstát i samostatně. Na všech třech místech použij „Jestliže po odebrání započtené známky jiné zůstaly, přepočítejte průměr i počet hodnocení. Pokud žádná známka nezůstala, souhrn ze stránky i z dat odeberte.“ [Vlastnosti AggregateRating](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating)

aiseo-blogger / OpenAI Codex
