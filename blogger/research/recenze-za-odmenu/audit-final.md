# VERDIKT — PUBLIKOVAT

Závěrečný audit C5.2 a doověření dvou nálezů C5.1 · 19. 12. 2026

Vstup `tmp/recenze-za-odmenu/final.mdx` · SHA-256 `74a656404118f7600c71ea7d79d75752174c79f6289f765c3968f8b046879e82`.

Oba zásadní nálezy ze samostatného auditu a obě zbývající opravy z původního C5b jsou zapracované. Závěr vychází z porovnání finálního MDX s `audit-fakta.md`, `audit-jazyk.md`, `vyporadani.md`, `doovereni-fakta.md` a `audit-final-samostatne.md`. Čísla řádků níže patří finálnímu MDX.

## Doověření C5.1 a C5b

| Bod | Výsledek ve finálním článku |
|---|---|
| C5.1 č. 1 · Povinné údaje | **Opraveno.** Ř. 81 a 141–153 pokrývají vazbu na konkrétní `Product`, jeho `name` u vnořeného zápisu a `itemReviewed` s názvem výrobku u samostatného `Review` nebo `AggregateRating`. U jednotlivé recenze kontrolují autora s platným jménem kratším než 100 znaků a `reviewRating.ratingValue`. Text uvádí výchozí číselnou stupnici 1–5 a správné umístění mezí jiné stupnice. Ř. 180 doplňuje přístup Googlu bez blokace procházení a bez `noindex`. [Definice `Review`](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#review) · [Definice `AggregateRating`](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating) · [Přístup ke stránce](https://developers.google.com/search/docs/appearance/structured-data/sd-policies#access) |
| C5.1 č. 2 · `reviewCount` po vyřazení | **Opraveno.** Ř. 136 a FAQ na ř. 24 počítají všechny lidi, jejichž recenze k výrobku zůstaly, včetně lidí bez známky. Ř. 136 výslovně řeší vyřazení textové recenze, při němž průměr i počet známek zůstávají beze změny. Tím se druhý počet aktualizuje nezávisle na tom, zda odstraněná recenze měla známku. [Definice počtů](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating) |
| C5b F1 a upozornění C5.1 · Původ hodnocení | **Opraveno.** Ř. 81 vylučuje z průměru převzatá hodnocení i po zobrazení na vlastním webu. Ř. 91 stejnou hranici výslovně uplatňuje na souhrn ze Zboží.cz a vlastní `AggregateRating`. [Pokyny k úryvkům s recenzemi](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines) |
| C5b F4 · Poslední známka | **Opraveno.** Krátká odpověď na ř. 5, FAQ na ř. 24 i komentář u modelu na ř. 129 výslovně říkají, že po vyřazení poslední známky se souhrn odstraňuje. Krátká odpověď a komentář jmenují stránku i data. V odpovědi FAQ se obě místa stanoví v předchozí větě a platí i pro následný pokyn o odstranění souhrnu. [Povinný průměr `ratingValue`](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating) |
| C5.1 · Čitelnost modelu | **Opraveno.** Ř. 134 uvádí oba výsledky a počty v obyčejném odstavci mimo přepínač. Hodnoty 4,5 ze čtyř známek a zaokrouhlených 4,3 ze tří známek souhlasí s panelem i výřezem JSON. Nápis „Modelová recenze · 4 z 5“ je uvnitř samostatné ukázky na ř. 167 před popiskem pobídky. |

## Vypořádání C2 a C3

- **F1–F4.** Viditelný text a známka označené recenze, viditelný souhrn a jeho doplnění u více označených recenzí jsou v ř. 81 výslovně oddělené. Ř. 79, 81 a 102 vyžadují skutečnou zkušenost autora, řeší původ recenzí a určují, kdy vyřadit falešnou recenzi nebo recenzi s nepřiznanou odměnou ze stránky a dat. Ř. 89 u Merchant Center zachovává nákup, nezávislost pobídky na vyznění a `is_incentivized_review=true`. FAQ a tělo správně rozlišují výpočet průměru, počet známek a počet recenzujících. [Pokyny k úryvkům](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines) · [Zásady hodnocení produktů](https://support.google.com/merchants/answer/6098512?hl=en) · [Vlastnosti souhrnu](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#aggregate-rating)
- **F5–F7.** Třetí krok používá volbu „Otestovat publikovanou adresu URL“. Ř. 182 dává žádost o kontrolu až po opravě dotčených stránek. Úvod začíná rozhodnutím o popiscích a falešných recenzích. Alternativní interní odkaz na návod k souhrnu ze Zboží.cz je relevantní a jeho hranice platnosti je uvedená přímo u odkazu. Odůvodnění volby jiného odkazu ve vypořádání obstojí. [Kontrola adresy URL](https://support.google.com/webmasters/answer/9012289?hl=cs) · [Přehled ručně provedených zásahů](https://support.google.com/webmasters/answer/9044175?hl=cs)
- **C3.** Krátká odpověď, konkrétní popisek, větve rozcestníku, počty v modelu a názvy ověřovacích kroků pokrývají všech pět zásadních jazykových námětů. Krátké „z dat“ v rozcestníku má oporu v bezprostředním úvodu a ve vysvětlení v cílové sekci. Drobné náměty k titulkům, úvodu, FAQ, rozbalovacím blokům, ručním zásahům a CTA jsou významově zapracované. Jazykový checker pro finální soubor hlásí 0 nálezů. Krátká odpověď má 54 slov, `seoTitle` 48 znaků a `description` 130 znaků. Obsah CTA dokládá produktový modul. [AI SEO Wireframe Pack](../../../src/content/pages/pack.ts#L133)

**[TIP] Přesnější rozsah v samostatně čtené krátké odpovědi** (ř. 5). Místo „výrazné přiznání odměny na stránce“ lze použít „jasné a výrazné přiznání odměny na produktové stránce“. Tělo i FAQ už jasnost, viditelnost a umístění říkají výslovně. Jde o zpřesnění samostatné citace. [Pokyny k úryvkům](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines)

Rozsah verdiktu je obsah finálního MDX. Rozměry a ovládání výsledné stránky v prohlížeči ověřuje hlavní vlákno.

aiseo-blogger / OpenAI Codex
