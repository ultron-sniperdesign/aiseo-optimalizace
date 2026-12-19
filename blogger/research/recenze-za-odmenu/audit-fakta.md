# C2 · Věcný audit k 19. 12. 2026

**VERDIKT: OPRAVIT PŘED PUBLIKACÍ.**

Vstup `tmp/recenze-za-odmenu/audit-input.mdx`, SHA-256 `f5ef4f2f047b8a8c73d7884f771f60643a0efff98891b41c40daa13288ea8a1c`. Čísla řádků odkazují na tuto verzi.

## Nálezy

### F1 · [BLOCKER] Viditelný souhrn nemůže zastoupit označené jednotlivé recenze

**Pasáž (80, 165).** „Zákazník musí na označené stránce najít samotnou recenzi a její známku nebo zobrazené souhrnné hodnocení.“ Kontrolní krok zmiňuje viditelnost a souhrn, ale nerozlišuje případy.

**Důkaz.** Podmínky se odvíjejí od toho, co šablona označuje. U jednotlivých označených recenzí mají být dostupné jejich texty a odpovídající známky, pokud jsou součástí recenze. U `AggregateRating` musí být vidět souhrn. Pokud je v označení více jednotlivých recenzí, Google vyžaduje také jejich souhrnné hodnocení. U jednotlivého `Review` Google uvádí povinného autora. Stejné pokyny odkazuje i dokumentace pro produktový úryvek. [Google Search Central, pokyny a vlastnosti Review](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines) · [Google Search Central, vlastnosti Product](https://developers.google.com/search/docs/appearance/structured-data/product-snippet#structured-data-type-definitions)

**Oprava.** Nahraď větu s „nebo“ čtyřmi krátkými větami. „U jednotlivých označených recenzí zpřístupněte jejich text i známku, pokud ji mají. V datech `Review` uveďte autora. Pokud označujete více jednotlivých recenzí, zahrňte i jejich souhrnné hodnocení. Je-li v datech `AggregateRating`, musí zákazník vidět odpovídající souhrn na stránce.“ V druhém kroku vyžádej shodu recenzí, které jsou v datech, i shodu souhrnu, pokud jej šablona zapisuje.

### F2 · [BLOCKER] Rozcestník vynechává původ recenze a podmínku pro ponechání neoznačené pobídky

**Pasáž (68–72, 78, 157–165).** „Tři situace u produktové recenze“ končí u větve „Skutečná zkušenost za odměnu → Uvést odměnu u recenze“ nebo „Skutečná zkušenost bez odměny → Ověřit shodu stránky a dat“. Čtenář by u těchto větví mohl považovat pravdivou zkušenost a označení, případně shodu stránky a kódu, za celý obsahový test.

**Důkaz.** Pokyny pro úryvky vylučují falešné či neoznačené odměněné recenze ze stránky i z dat. Nápověda pro ruční zásahy navíc výslovně řeší recenze, které za recenzenta napsal nebo poskytl sám prodejce, a stránku, kde chybí možnost přidat recenzi i jasný původ stávajících recenzí. Skutečné použití výrobku ani uvedení odměny tyto podmínky nenahrazují. `research.md` zmiňuje autorství prodejce v řádku o ručním zásahu, odkud se podmínka do článku nedostala. [Google Search Central, pravidla úryvků](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines) · [Google Search Console, problém se strukturovanými daty](https://support.google.com/webmasters/answer/9044175?hl=en)

**Oprava.** Před rozcestník vlož „Ověřte, že recenzi napsal sám uživatel produktu a popisuje vlastní zkušenost. Na stránce nabídněte možnost přidat recenzi nebo jasně uveďte, odkud recenze pocházejí.“ První větev může znít „Falešná zákaznická recenze → Vyřadit ze stránky i z dat“. K větvi s odměnou připiš „Pokud pobídku nedokážete pravdivě a viditelně přiznat, recenzi vyřaďte ze stránky, ze strukturovaných dat a ze souhrnu, pokud v něm byla.“ Umístění u známky či vedle textu prezentuj jako praktickou volbu splňující požadavek viditelnosti. Ve FAQ lze první větu upřesnit na „Uveďte, že recenze vznikla za odměnu, a pojmenujte, jakou výhodu recenzent dostal.“

### F3 · [BLOCKER] Merchant Center vyžaduje nezávislost na vyznění a nákup zákazníka

**Pasáž (78, 88).** V části o Vyhledávání je mezi odměnami „bezplatný výrobek“. V části o feedu stojí „odměna nesmí záviset na tom, zda je hodnocení kladné“ a chybí podmínka nákupu.

**Důkaz.** Program hodnocení produktů v Merchant Center vyžaduje recenze poctivě získané od zákazníků, kteří u obchodníka nakoupili. Odměna nesmí záviset na vyznění recenze. Povinnost uvést `is_incentivized_review` platí při odměně i přesto, že ve specifikaci XML je prvek obecně volitelný. Příklad bezplatného výrobku v pravidlech Vyhledávání sám o sobě nedokládá nákup pro účely feedu. Formulace o Mapách odpovídá dokumentaci. [Zásady hodnocení produktů v Merchant Center](https://support.google.com/merchants/answer/6098512?hl=cs) · [Specifikace XML](https://developers.google.com/product-review-feeds/schema/) · [Pravidla Map Google](https://support.google.com/contributionpolicy/answer/7400114)

**Oprava.** V odstavci o Merchant Center použij „Do feedu programu hodnocení produktů posílejte recenze poctivě získané od zákazníků, kteří u vás nakoupili. Odměna nesmí záviset na vyznění recenze. Pokud zákazník dostal pobídku, v XML feedu ji přiznejte prvkem `is_incentivized_review` s hodnotou `true`.“ Příklad bezplatného výrobku ponech výslovně v odstavci o Vyhledávání.

### F4 · [BLOCKER] Odečtení jedné známky platí jen při jejím předchozím započtení

**Pasáž (5, 24, 123, 128).** Tělo tvrdí „Po vyřazení recenze musí z výpočtu zmizet její známka i jeden hlas.“ FAQ podmínku „Pokud vstupovala do souhrnného hodnocení“ obsahuje. Dále „`ratingCount` počítá hodnocení, `reviewCount` recenze“ neuvádí, že Google u druhé vlastnosti počítá recenzující, včetně těch, kteří recenzi napsali bez známky.

**Důkaz.** Google odděluje počet známek od počtu lidí, kteří recenzovali. `ratingValue` je průměr a vyžaduje se nejméně jedna z obou vlastností počtu. Tři zbývající známky na příkladu dávají platný průměr, ale po odstranění poslední započtené známky žádný průměr neexistuje. Bez odpovídajícího `ratingValue` nelze ponechat původní `AggregateRating`. [Google Search Central, vlastnosti AggregateRating](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating)

**Oprava.** K příkladu napiš „V modelu z výpočtu mizí započítaná známka a počet hodnocení klesne o jedno. Při vyřazení recenze bez známky se průměr ani počet známek nemění.“ Odstavec o kódu uprav na „`ratingCount` uvádí počet hodnocení. `reviewCount` uvádí počet recenzujících, kteří napsali recenzi se známkou nebo bez ní. Pro souhrn použijte alespoň jednu z těchto vlastností. Pokud žádná započitatelná známka nezbyla, souhrnné hodnocení ze stránky i z dat odeberte.“ Stejnou podmínku účasti ve výpočtu udrž i v krátké odpovědi a FAQ.

### F5 · [WARNING] Kontrola po nasazení potřebuje živou verzi adresy

**Pasáž (166, 172).** „Prověřte stejnou adresu v Testu rozšířených výsledků a v Kontrole adresy URL v Search Console.“ Dále „v přehledu Ruční zásahy“.

**Důkaz.** Výchozí výsledek Kontroly adresy URL odráží poslední indexovanou verzi, která může být starší než nasazená oprava. Živý test může zkontrolovat právě publikovanou verzi, obsahové posouzení a ruční zásahy tím ovšem ověřené nejsou. Česká nápověda používá název přehledu „Ručně provedené zásahy“. [Kontrola adresy URL, česká nápověda](https://support.google.com/webmasters/answer/9012289?hl=cs) · [Ručně provedené zásahy, česká nápověda](https://support.google.com/webmasters/answer/9044175?hl=cs)

**Oprava.** „Po nasazení zkontrolujte stejnou adresu v Testu rozšířených výsledků a živým testem v Kontrole adresy URL v Search Console. Obsah a hodnoty porovnejte s viditelnou stránkou.“ U žádosti o kontrolu použij doložený český název a upřesni, že u sdílené šablony se mají před žádostí opravit všechny dotčené stránky.

### F6 · [WARNING] Úvod těla odkládá hlavní odpověď

**Pasáž (59–78).** „Při úpravě produktové šablony si připravte dva podklady ke stejné stránce.“ Vlastní text těla začíná přípravou podkladů, zatímco hlavní pravidlo se vysvětluje až pod rozcestníkem. Dobrý samostatný `answer` v metadatech tento nedostatek úvodu těla neřeší.

**Důkaz.** Osa 3 v `auditor-system.md` vyžaduje samostatnou odpověď i v prvních přibližně 100 slovech těla. Pokyny k úryvkům dávají konkrétní odpověď, podle níž čtenář může postup použít. [Google Search Central, pravidla úryvků](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines)

**Oprava.** Hned na začátek těla dej dvě stručné věty s rozhodnutím. „U zákaznické recenze na produktové stránce jasně přiznejte výhodu, kterou zákazník za recenzi dostal. Falešnou recenzi nebo recenzi, u níž odměnu nemůžete přiznat, vyřaďte ze stránky i ze strukturovaných dat.“ Pak navaž stávajícím seznamem dvou podkladů.

### F7 · [TIP] Chybí čtenářský odkaz k širší úpravě detailu

**Pasáž (80, 128, 174).** Jediným odkazem do vlastního obsahu je produktový CTA na `/pack/`.

**Důkaz.** SEO osa v `auditor-system.md` sleduje relevantní interní odkazy. Publikační zdroj `src/content/articles/produktove-stranky-pro-ai.mdx` má skutečný slug `produktove-stranky-pro-ai` a míří na širší funkci produktové stránky.

**Oprava.** Pod vysvětlením `Product` přidej odkaz [Produktové stránky pro AI](/blog/produktove-stranky-pro-ai/) pro čtenáře, který upravuje celý produktový detail. Stávající CTA je věcně správné.

## Kontroly bez nálezu

- **Datum a rozsah.** Přehled Googlu potvrzuje 24. 7. 2026 jako datum doplnění dokumentace. Článek z něj nedělá datum zavedení nebo vymáhání pravidla. Google spojuje porušení s možnou ztrátou způsobilosti k rozšířenému výsledku. Článek správně odděluje případný ruční zásah pro strukturovaná data, běžný výsledek a technický test. [Datovaný přehled Search Central](https://developers.google.com/search/updates#july-2026) · [Obecné pokyny pro strukturovaná data](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- **Čísla a JSON.** `5 + 5 + 3 + 5 = 18`, `18 ÷ 4 = 4,5`. Po vyřazení poslední pětky `13 ÷ 3 = 4,333…`, po zaokrouhlení `4,3`. `ratingValue: 4.3` a `ratingCount: 3` v platném výřezu JSON odpovídají druhému stavu. Výchozí stupnice 1–5 sedí i bez `bestRating` a `worstRating`. Karta s `4 z 5` je samostatná ukázka označení pobídky. [Google Search Central, vlastnosti AggregateRating](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating)
- **Model HTML.** Kompilace obsahu MDX s náhradou importované komponenty a parsování fragmentu nepotvrdily chybu v pořadí `figcaption`, `summary` ani `legend`. Každé `href="#…"`, `for` i `aria-controls` má ve fragmentu jeden cíl. Nativní přepínač má dvě spárované volby a CSS zobrazuje příslušný stav. `Stepper.astro` čte `steps[].desc`. Titulní ořez má čitelný nadpis i ilustraci. Kontrola se týká zdroje, fragmentu a obrázku, rozměry hotové stránky v prohlížeči jsem neměřil. [HTML Standard, figure](https://html.spec.whatwg.org/multipage/grouping-content.html#the-figure-element) · [HTML Standard, fieldset](https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element) · [HTML Standard, details](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element)
- **Metadata, tón a CTA.** `seoTitle` má 43 znaků a začíná klíčovým slovem. `description` má 137 znaků. Krátká odpověď má 55 slov, začíná definicí a souzní s FAQ i modelovým příkladem. Tři H2 mají požadované zvýraznění, text drží věcný tón. `/pack/` má kanonický název produktu a věta o návrhu detailu a ukázce produktových strukturovaných dat odpovídá `src/content/pages/pack.ts`, ř. 130–137 a 299–325. CTA nic neslibuje o vyšších pozicích ani citacích.

aiseo-blogger / OpenAI Codex
