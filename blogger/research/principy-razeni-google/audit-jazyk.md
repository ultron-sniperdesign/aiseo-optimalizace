# C3 — Jazyk a struktura článku o řazení výsledků Googlu

**Verdikt — OPRAVIT PŘED PUBLIKACÍ.** První schéma má převzít část výkladu, kterou nyní opakuje odstavec. Druhé potřebuje nadpis odpovídající tomu, co srovnává. V praktickém postupu je potřeba výslovně odlišit pozorování jednoho dotazu od údajů za stránku v Search Console.

14. 12. 2026 · aiseo-blogger / OpenAI Codex

Kontrolovaná verze `tmp/principy-razeni-google/clanek.mdx`, SHA-256 `c1312a8df54733e26b063bdc9d6ba3a548b3e2e47ea779ad5dea5d0a80c6f081`. Řádky níže odkazují na tuto verzi. V `jazyk-check.py` se slovníkem v75 prošlo 892 slov proti 276 pravidlům s 0 nálezy. Následoval kontextový průchod celým článkem včetně frontmatteru, textů ve schématech, popisků a alternativních textů. Oba mobilní náhledy jsem otevřel v šířce 335 px. V zadaných podkladech k fázi C3 jsem neměl `vyporadani.md`.

## Schémata

1. **[WARNING] První schéma opakuje následující odstavec a zaměňuje web za typ výsledku.** `co-google-vybira-mobil.png` (335 × 251 px), ř. 46–50. Podnadpis „Společné hledisko: užitečnost pro dotaz“ následuje pod obrázkem jako „Společným měřítkem je užitečnost pro dotaz“ a potřetí v odstavci jako „Užitečnost k dotazu uvádí jako společné hledisko…“. Slovo „měřítko“ v popisku navíc může vyvolat dojem jedné společné bodové stupnice. „Například web, mapa nebo Přehled od AI“ v obrázku staví vedle mapy celý web, ačkoli příkladem je webový odkaz. Dvě samostatné karty sdělují rozdíl čitelně i při 335 px. Využijte je jako hlavní vysvětlení a ponechte v HTML popisek s důsledkem a odstavec se zdrojem.

   - V obrázku změňte podnadpis na „Co hledajícímu pomůže s dotazem?“ a příklad na „Třeba odkaz na web, mapa nebo Přehled od AI.“ Pokud se věta nevejde, rozdělte ji na dva čitelné řádky.
   - `alt` → „Schéma rozlišuje dva výběry Googlu. Na stránce výsledků vybírá, které typy výsledků ukáže a kam je umístí. Může ukázat třeba odkaz na web, mapu nebo Přehled od AI. V Přehledu od AI a režimu AI vybírá stránky, které dokládají odpověď. V obou případech zvažuje, co pomůže člověku s dotazem.“
   - `caption` → „Vysoká pozice mezi webovými odkazy sama o sobě nezaručuje, že Google na stejnou stránku odkáže i v AI odpovědi.“
   - Ř. 50 → „Jak Google rozhoduje o zobrazení a umístění různých typů výsledků, popisují jeho [principy řazení výsledků](https://developers.google.com/search/docs/ranking/principles-for-ranking-results) zveřejněné 24. listopadu 2026.“ Odstavec o dílčích otázkách pod ním ponechte jako vysvětlení mechanismu.

2. **[WARNING] Nadpis druhého schématu slibuje typ odpovědi, karty ukazují potřeby hledajících.** `dva-dotazy-mobil.png` (335 × 246 px), ř. 54–64. H2 „Ke dvěma dotazům ze stejného oboru se hodí jiný typ odpovědi“ může v tomto článku znamenat, zda Google ukáže mapu, návod nebo Přehled od AI. Grafika dokládá jinou, praktickou věc. U prvního dotazu člověk hledá dílnu. U druhého chce zkontrolovat řetěz. Srovnání má vlastní funkci a označení „Modelový příklad“ je čitelné při 335 px. V `alt` výraz „využije polohu“ zní nepřirozeně a věta „kdy je čas na výměnu“ přidává zjištění, které karta nesděluje. Popisek „Jejich dotazy pomohou zvolit, jaké údaje má člověk u firmy nebo v návodu najít“ nechává bez podmětu, kdo volí, a výsledek si čtenář musí domyslet.

   - H2 → `## U dvou <span class="hl">dotazů na jízdní kola</span> lidé <strong>potřebují jiné informace</strong>`.
   - `alt` → „Modelový příklad dvou dotazů. Kdo hledá servis jízdních kol v Brně, potřebuje vědět, kde a kdy má dílna otevřeno a jak ji kontaktovat. Kdo se ptá, jak poznat opotřebený řetěz, potřebuje návod s ukázkou měření.“
   - `caption` → „V modelovém příkladu má prvnímu člověku posloužit stránka provozovny, druhému samostatný návod.“
   - První tři věty ř. 64 → „Na stránce dílny zkontrolujte úplnou adresu a otevírací dobu. V návodu ukažte na vlastní fotografii, kam přiložit měřidlo a jak přečíst jeho údaj.“ Ponechte navazující větu s odkazem na dokumentaci Googlu. Tělo tím přidá konkrétní kontrolu a převádí schéma na použití pro vlastní web.

## Krátká odpověď, úvod a jazyk výkladu

3. **[WARNING] Krátká odpověď má neobratné zakončení a úvod nepojmenovává obě rozhodnutí.** Ř. 5 „Z pozice běžného odkazu samotné citaci nepředpovíte“ spojuje nešikovné postavení „samotné“ a neurčitou „citaci“. Ř. 38 „Oba výstupy mají podle Googlu lidem pomoci s dotazem. Každý přitom řeší jinou otázku“ nechává na čtenáři, aby určil, co jsou „výstupy“ a o jaké otázky jde. Krátká odpověď má v kontrolované verzi 48 slov, takže délkově vyhovuje.

   - `answer` → „Google řadí výsledky podle toho, jak pomáhají s konkrétním dotazem. Jeho systémy rozhodují, které typy výsledků ukážou a kam je umístí. Pro Přehled od AI a režim AI Google vybírá také stránky, které dokládají odpověď. Ze samotné pozice ve výsledcích nepoznáte, zda AI odpověď odkáže na vaši stránku.“
   - Ř. 38 → „Vaše stránka je mezi prvními výsledky, ale Přehled od AI odkazuje na jiný web. Třeba proto, že v odpovědi potřebuje doložit tvrzení k jedné dílčí otázce. Ze samotného pořadí webových odkazů důvod výběru nevyčtete.“ Slovo „třeba“ tu označuje možné vysvětlení modelové situace.

4. **[WARNING] Zkratkovité vazby zamlžují, co Google hledá a co Profound počítal.** Ř. 52 „Google může při jejich tvorbě hledat i k dílčím otázkám“ neříká, co hledá. Ř. 71 „ve svém vzorku režimu AI“ spojuje vzorek přímo s názvem funkce. V téže větě „zejména na firemní profily a produktové panely“ nemá jasnou vazbu k tvrzení o nárůstu.

   - Na ř. 52 ponechte odkaz a první větu dokončete „doplňuje, že Google může při tvorbě AI odpovědí vyhledat další stránky k dílčím otázkám.“
   - Ř. 71 „Profound ve svém vzorku režimu AI zaznamenal nárůst podílu odkazů na google.com, zejména na firemní profily a produktové panely.“ → „Ve [vzorku odpovědí z režimu AI](https://www.tryprofound.com/blog/google-com-is-now-ai-mode-s-2-cited-domain) zaznamenala společnost Profound nárůst podílu odkazů na doménu google.com. K nárůstu přispěly hlavně odkazy na firemní profily a produktové panely.“

## Praktický postup a FAQ

5. **[WARNING] Čtenář nevidí, kde končí kontrola jednoho dotazu.** Ř. 76 „Vyberte jeden důležitý dotaz a jednu stránku. Zapište, které prvky se pro dotaz zobrazily. V přehledu … si pak můžete ověřit kliknutí a zobrazení své stránky“ podává údaje z přehledu jako pokračování kontroly konkrétního dotazu. Výběr stránky v přehledu dává podle `research.md` (R5) souhrn, který dál nelze rozdělit podle dotazů. Ř. 79 „K výsledku jednoho ručního hledání připište …“ navozuje jeden výsledek místo celé stránky výsledků. Formulace „Jednotlivé hledání je snímek situace“ na ř. 81 neříká přímo, ke kterému okamžiku pozorování platí.

   - Ř. 76 → „Vyberte jeden důležitý dotaz a jednu stránku. Při ručním hledání si zapište, které prvky se pro váš dotaz zobrazily. Pokud máte v Search Console k dispozici [přehled výkonu v generativní AI](https://support.google.com/webmasters/answer/16984139?hl=cs), vyfiltrujte svou stránku. Přehled ukazuje její souhrnná kliknutí a zobrazení z Přehledu od AI a režimu AI. Údaje za vybraný dotaz v něm samostatně nenajdete. [Rozbor kliknutí a CTR](/blog/kliky-ai-search-console/) vysvětluje, jak údaje porovnávat.“
   - Ř. 79, `desc` → „Při ručním hledání si zapište dotaz, datum, zařízení a oblast. Poznamenejte si, zda a na jaké pozici se vaše stránka objevila mezi běžnými odkazy. Pokud vidíte Přehled od AI, zapište, zda odkazuje na vaši stránku.“
   - Ř. 81, poslední věta → „Jedno ruční hledání ukazuje, co se zobrazilo v danou chvíli.“
   - Ř. 30–31 „Kde zjistím, jestli mám návštěvnost z Přehledu od AI?“ a „… ukazuje v Search Console kliknutí z Přehledu od AI a režimu AI společně … Kliknutí je údaj z Vyhledávání.“ → `a` „Pokud máte v Google Search Console přehled výkonu v generativní AI, uvidíte v něm společný počet kliknutí z Přehledu od AI a režimu AI. Kliknutí ze samotného Přehledu od AI v tomto součtu neoddělíte. Relace na webu měří zvlášť webová analytika.“

6. **[WARNING] Dvě odpovědi ve FAQ závisejí na otázce a dvě další používají nejasné vazby.** Odpovědi musí dávat smysl i při samostatném čtení.

   - Ř. 23 „Dokument s principy popisuje cíl a způsob jeho hodnocení, přesné váhy jednotlivých signálů nezveřejňuje.“ → „V principech řazení Google také popisuje, jak užitečnost výsledků testuje. Přesné váhy jednotlivých signálů nezveřejňuje.“
   - Ř. 25 „jestli by odpověď k dotazu pomohla“ a „Pro konkrétní dotaz dokumentace žádný výstup neslibuje.“ → `a` „Google o zobrazení Přehledu od AI rozhoduje automaticky podle toho, jestli odpověď pomůže člověku, který dotaz zadal. U některých dotazů může dát větší smysl mapa, video nebo soubor webových odkazů. Z dokumentace předem nepoznáte, jestli se pro konkrétní dotaz zobrazí Přehled od AI.“
   - Ř. 27 „Ani první pozice odkaz nezaručí“ a „zdroje, které výsledný text podpírají“ → `a` „První místo mezi běžnými výsledky Googlu samo o sobě nezaručuje odkaz v Přehledu od AI. Google při tvorbě odpovědi může vyhledat další stránky k dílčím otázkám a odkazuje na zdroje, které dokládají tvrzení v odpovědi.“
   - Ř. 29 „Jejich známky slouží k posouzení výsledků při testování systémů. Přímo pozici konkrétní stránky nemění.“ → „Hodnotitelé Googlu posuzují kvalitu výsledků při testování systémů. Jejich hodnocení přímo nemění pozici konkrétní stránky.“ Větu o zákonných povinnostech a pravidlech obsahu ponechte.

7. **[TIP] Meta popis může přesněji slíbit ověření.** Ř. 4 „Ověřte si na vlastním webu, co změna ve výsledcích znamená“ připouští širší výklad než ruční kontrola a srovnání metrik za stránku, které článek skutečně ukazuje. Návrh → „Dvě schémata ukazují, jak Google vybírá výsledky a odkazy v AI odpovědích. Zjistěte, jak na svém webu sledovat pozici a kliknutí z AI.“

## Kontroly bez nálezu

- `seoTitle` má 50 znaků a začíná hlavní hledanou frází, `description` má 139 znaků. Slug odpovídá tématu a zápisu URL. Všechny čtyři H2 mají zvýrazněné téma i pointu. Pět otázek ve FAQ odpovídá situacím popsaným v článku.
- Vykání drží úvod, praktický postup i CTA. Formulace v první osobě v otázce FAQ zachycuje hlas hledajícího. Termíny „karusel“, „CTR“, „Search Console“, „Přehled od AI“ a „režim AI“ jsou použité v odpovídajícím kontextu.
- Závěr vede na Audit AI viditelnosti a popsaný výstup odpovídá `src/content/pages/audit.ts`, zejména obsahu na ř. 61, 83 a 259–265. Odkaz na rozbor kliknutí a CTR navazuje přímo na postup.
- U obou mobilních náhledů jsou čitelné titulky, nadpisy karet i drobnější popisky. Diakritika je v pořádku. Rozměry zdrojových WebP odpovídají údajům ve `Figure`. Čitelnost a načtení schémat v sestavené stránce je součástí ověření po zapracování.
