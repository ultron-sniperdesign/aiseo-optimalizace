# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit faktů a aktuálnosti k **30. 11. 2026**: **4 nálezy [BLOCKER], 6 nálezů [WARNING]**. Posouzen je celý `clanek.mdx` a nové znění zachycené v `zmeny-navazujici-clanky.diff`. Původní článek a hlavní diff slouží ke kontrole změn. Doklady tvoří výhradně dodané soubory; web nebyl vyhledáván. Zdroje dokládají veřejná vyjádření Seznamu, nikoli nezávisle ověřené fungování služby.

Stylistika, SEO formát, struktura a prodejní účinnost CTA nejsou předmětem tohoto kola. U CTA je ověřena pouze existence produktu, cena a slíbený rozsah.

## Nálezy

### 1. [BLOCKER] Krátká odpověď vynechává podmínky a vedlejší účinek `nosnippet`

**Místo a citace:** `clanek.mdx:5`: „zákaz pro Seznam-Extended, AI nebo MachineLearning, případně meta značka nosnippet web z AI odpovědí Seznamu vyřadí“.

**Vada:** Samostatná odpověď neříká, že uvedený zákaz celého webu znamená `Disallow: /`, ani že doložená meta značka cílí na SeznamBota. Chybí také podstatný následek: `nosnippet` vypne textové úryvky v běžném Vyhledávání. V těle a FAQ tyto informace jsou, ale samostatný frontmatterový výrok je neobsahuje. Ztrátu úryvků nelze zaměnit s pouhým odhlášením z AI.

**Doklad:** `research.md:33`; `zdroje/vyhledavani-zakaz-tvorby-ai-odpovedi.txt:18–36`, zejména konkrétní pravidla, meta značka a upozornění na úryvky. Primární stránka: [Zákaz tvorby AI odpovědí z vašeho webu](https://o-seznam.cz/napoveda/vyhledavani/seznambot/zakaz-tvorby-ai-odpovedi-z-vaseho-webu/).

**Konkrétní nové znění `answer`:**

> Seznam-Extended je robot pro AI služby Seznamu. Podle nápovědy zákaz celého webu nastavíte v robots.txt pomocí Disallow: / pro Seznam-Extended, AI nebo MachineLearning. Alternativní meta značka pro SeznamBota s hodnotou nosnippet vypíná také textové úryvky ve Vyhledávání. U odhlášení přes Seznam-Extended partnerská nápověda uvádí konec přivádění uživatelů ze Seznam AI. Stav k 30. 11. 2026.

Rozsah meta značky je nutné současně zpřesnit podle nálezu 3.

### 2. [BLOCKER] Popis našeho `robots.txt` vynechává dvě skutečná omezení

**Místo a citace:** `clanek.mdx:55`: „platí pro něj obecné pravidlo pro všechny roboty, které obsah webu povoluje, takže Seznam-Extended k němu přístup má“.

**Vada:** Závěr bez výjimek rozšiřuje povolení na obsah celého webu. Skupina `User-agent: *` přitom zakazuje `/_review/` a `/download/`. Tyto výjimky jsou i v měřicí vrstvě briefu. Navíc stažený soubor dokládá oprávnění podle `robots.txt`, nikoli úspěšné načtení obsahu robotem nebo absenci dalších překážek přístupu.

**Doklad:** `zdroje/robots-aiseo-optimalizace.txt:4–7`; `research.md:16`. Původní adresa zachyceného souboru: [robots.txt webu](https://aiseo-optimalizace.cz/robots.txt).

**Konkrétní nové znění příslušné části odstavce:**

> K 30. 11. 2026 v našem robots.txt samostatné pravidlo pro Seznam-Extended není. Vztahuje se na něj skupina User-agent: *, která povoluje obsah s výjimkou cest /_review/ a /download/. Soubor tedy přístup k hlavnímu obsahu dovoluje; skutečné načítání robotem jsme tímto neověřili.

### 3. [BLOCKER] Text směšuje zákaz celého webu s meta značkou jednotlivé stránky a zobecňuje důsledky na jiné platformy

**Místa a citace:**

- `clanek.mdx:27`: „Je to volba za celý web“.
- `clanek.mdx:25` a `clanek.mdx:53`: po uvedení meta značky následuje „Seznam pak web nepoužije“ / „Web pak Seznam nepoužije“.
- `clanek.mdx:63`: „pokaždé jde o volbu za celý web, u které se za ochranu obsahu platí viditelností“ — společně o Seznamu, Googlu a Cloudflare.
- `clanek.mdx:123`: „obsah si ochráníte, viditelnost dáte pryč“.

**Vada:** Pro uvedené `Disallow: /` je rozsah celého webu doložen. Meta značka se však vkládá do hlavičky stránky; dodané FAQ výslovně mluví o nepoužití obsahu takové stránky. Není doloženo, že značka na jediné stránce odhlásí celou doménu. Text nesmí společný rozsah automaticky přisoudit oběma postupům. Doložený důsledek partnerského odhlášení se navíc týká Seznam AI, nikoli veškeré viditelnosti nebo všech návštěv ze Seznamu. Pro srovnatelnost s Googlem a Cloudflare nejsou v balíčku žádné primární podklady; jejich pravidla tímto auditem nejsou potvrzena.

**Doklad:** `zdroje/vyhledavani-zakaz-tvorby-ai-odpovedi.txt:20–36`; `zdroje/seznam-ai-nejcastejsi-dotazy.txt:47–50`; `zdroje/partner-seznam-ai.txt:131–136`. Primární stránky: [zákaz AI odpovědí](https://o-seznam.cz/napoveda/vyhledavani/seznambot/zakaz-tvorby-ai-odpovedi-z-vaseho-webu/), [Nejčastější dotazy](https://o-seznam.cz/napoveda/seznam-ai/nejcastejsi-dotazy/), [partnerská nápověda](https://partner.seznam.cz/napoveda/dalsi-sluzby/seznam-ai/).

**Konkrétní nové znění:**

- Poslední větu FAQ na ř. 27 nahradit: „U uvedeného Disallow: / jde o zákaz pro celý web. Partnerská nápověda popisuje konec přivádění uživatelů v rámci Seznam AI; dopad na běžné výsledky tím doložen není.“
- Závěrečnou větu o účinku na ř. 25 a 53 nahradit: „Disallow: / zakazuje použití celého webu. Meta značka nosnippet se vkládá do hlavičky konkrétní stránky a vypíná také její textový úryvek; nelze z ní dovozovat odhlášení celé domény jedinou značkou.“
- Odstavec na ř. 63 nahradit: „U zde uvedeného zákazu Seznam-Extended pomocí Disallow: / se rozhodujete za celý web. Seznam u tohoto odhlášení uvádí, že na web přestane přivádět uživatele v rámci Seznam AI.“
- Poslední část ř. 123 nahradit: „Podle partnerské nápovědy tím zakážete použití obsahu v rámci Seznam AI a Seznam z tohoto kanálu přestane přivádět uživatele.“

### 4. [BLOCKER] U sponzorovaných informací chybí výslovná podmínka relevance

**Místo a citace:** `clanek.mdx:77`: „Výstup může obsahovat i sponzorované informace, zaplacená reklama ale podle podmínek zahrnutí nezaručuje.“

**Vada:** Technické podmínky připouštějí informace ze sponzorovaných výsledků nebo jiného reklamního obsahu **pokud jsou relevantní k dotazu uživatele**. Článek tuto podmínku u tvrzení vypouští. Věta o nezaručeném zahrnutí ji nenahrazuje. Stejné zkrácení je už v `research.md:35`; brief tedy v této části není úplným podkladem.

**Doklad:** `zdroje/vyhledavani-technicke-podminky.txt:41`. Primární stránka: [Technické podmínky Vyhledávání](https://o-seznam.cz/napoveda/vyhledavani/technicke-podminky/).

**Konkrétní nové znění:**

> Podle Technických podmínek mohou být do výstupu zahrnuty také informace ze sponzorovaných výsledků nebo jiného reklamního obsahu, pokud jsou relevantní k dotazu uživatele. Samotná úplata za reklamu zahrnutí nezaručuje a výstup Seznam AI nelze přímo ovlivňovat nebo koupit.

### 5. [WARNING] Historie modelů opomíjí doložený konec externího provozu a současně přehání jistotu o počtu změn nasazení

**Místa a citace:** `clanek.mdx:89`: „doplnil o open-weight model Gemma. Výsledkem je SeLLMa 3“; `clanek.mdx:107`: „Model se během roku měnil několikrát.“

**Vada:** Blog z 11. 11. uvádí konkrétně **Gemmu 4 ve variantě MoE** a výslovně říká, že od začátku léta Seznam AI běží výhradně na interně provozovaných modelech. To je pro refresh po dřívějším OpenAI/Azure podstatná doložená aktualizace, která v článku i researchi chybí. Naproti tomu „měnil několikrát“ může čtenář chápat jako několik potvrzených výměn produkčního modelu v roce 2026. Zdroj popisuje také plány, zátěžový test a neúspěšný trénink; vydání SeLLMy 3 samo nedokládá její nasazení do služby.

**Doklad:** `zdroje/blog-2026-11-11-seznam-meetup.txt:63–70`, zejména ř. 67–70; historické OpenAI/Azure potvrzuje `zdroje/blog-2025-11-spusteni-asistenta.txt:68`. Primární stránka: [Seznam Meetup 2026](https://blog.seznam.cz/2026/11/seznam-meetup-2026-vlastni-modely-platici-agenti-a-trojske-kone-v-open-weight-modelech/).

**Konkrétní nové znění bodu na ř. 89:**

> **Listopad 2026:** zpráva z meetupu zveřejněná 11. 11. 2026 uvádí start služby v roce 2025 na GPT-4o mini, plán přechodu na SeLLMu 2 a její doplnění o Gemmu 4 ve variantě MoE kvůli zátěži. Podle zprávy Seznam AI od začátku léta 2026 běží výhradně na interně provozovaných modelech. Seznam také vydal SeLLMu 3 týden před meetupem konaným 3. 11. 2026; její nasazení v Seznam AI zpráva výslovně nepotvrzuje.

**Konkrétní nové znění první věty na ř. 107:**

> Seznam během vývoje popisuje změny modelového řešení, ale vydání SeLLMy 3 samo nepotvrzuje její nasazení v Seznam AI.

„Interně provozované“ nezaměňovat za výhradně vlastní původ modelů: uvedená Gemma je externí model provozovaný interně.

### 6. [WARNING] Relativní vliv zdrojů a modelu na viditelnost není doložen

**Místa a citace:** `clanek.mdx:69`: „důležitější než parametry modelu“; `clanek.mdx:83`: „viditelnost ale určují zdroje“; `clanek.mdx:92`: „rozhodují spíš zdroje dat a jejich výběr než to, který model text formuluje“; `clanek.mdx:107`: „S vaší viditelností hýbou zdroje dat a jejich výběr.“

**Vada:** Technické podmínky dokládají zdroje a kritéria jejich výběru. Nedokládají srovnávací váhu zdrojů oproti modelu ani to, že model viditelnost neurčuje. V měřicí vrstvě nejsou experimenty o citacích nebo doporučování. Praktické doporučení majiteli webu lze vyslovit, ale jako doporučení, nikoli jako zjištěný poměr vlivů.

**Doklad a jeho limit:** `zdroje/vyhledavani-technicke-podminky.txt:39–42`; `research.md:15–17`. Konkrétní opora pro popis výběru je v [Technických podmínkách](https://o-seznam.cz/napoveda/vyhledavani/technicke-podminky/), srovnávací měření v dodaných podkladech není.

**Konkrétní nové znění:**

- Na ř. 69: „Pro správce webu doporučujeme začít u dostupnosti obsahu a zdrojů, které Seznam ve své dokumentaci uvádí.“
- V nadpisu na ř. 83 nahradit věcný claim: „SeLLMa a Gemma podle nápovědy“.
- Na ř. 92 ponechat výhradu k SeLLMě 3 a pokračovat: „Pro práci na webu se lze opřít o zveřejněná kritéria výběru zdrojů. Relativní vliv volby modelu na viditelnost z dodaných podkladů neznáme.“
- Druhou větu na ř. 107 nahradit: „Při úpravách webu se zaměřte na dostupnost obsahu a zveřejněná kritéria výběru zdrojů.“

### 7. [WARNING] Pro rozhodnutí o blokaci se zaměňuje návštěvnost ze Seznamu s návštěvností ze Seznam AI

**Místo a citace:** `clanek.mdx:100–101`: „Nejdřív si spočítejte, kolik návštěv ze Seznamu máte.“ / „Seznam sám uvádí, že pak přestane i přivádět uživatele.“

**Vada:** Celková návštěvnost ze Seznamu není doloženou ztrátou při odhlášení z AI. Samotný článek na ř. 65 správně uvádí, že dopad na klasické výsledky podklady neřeší. Pokyn ke spočítání celého kanálu ve spojení s následující větou sugeruje větší rozsah ztráty, než je doložen.

**Doklad:** `zdroje/partner-seznam-ai.txt:133`; omezený rozsah dokladů uvádí i `research.md:34`. Primární stránka: [partnerská nápověda Seznam AI](https://partner.seznam.cz/napoveda/dalsi-sluzby/seznam-ai/).

**Konkrétní nové znění atributu `fix`:**

> Zvažte přínos návštěv ze Seznam AI; celková návštěvnost ze Seznamu jejich velikost nedokládá.

**Konkrétní nové znění obsahu komponenty:**

> Podle partnerské nápovědy po odhlášení přes Seznam-Extended skončí přivádění uživatelů v rámci Seznam AI. Dopad na běžné výsledky z této informace neplyne.

### 8. [WARNING] Z totožných parametrů monetizace neplyne, koho se spolupráce „hlavně“ týká

**Místo a citace:** `clanek.mdx:115`: „stejné parametry jako u služby Newsfeed, takže se to týká hlavně webů, které v Newsfeedu už jsou“.

**Vada:** První část je doložena: stejné reklamní pozice, monetizační model a provize. Druhá část je vlastní závěr o převládající skupině příjemců. Dodaná pasáž nedokládá její velikost ani úplné podmínky zapojení. Není tím prokázáno ani vyloučení webů mimo Newsfeed.

**Doklad:** `zdroje/partner-seznam-ai.txt:120–130`. Primární stránka: [partnerská nápověda Seznam AI](https://partner.seznam.cz/napoveda/dalsi-sluzby/seznam-ai/).

**Konkrétní nové znění:**

> **Monetizaci pro vydavatele** — partnerská nápověda uvádí stejné reklamní pozice, monetizační model a výši provize jako u Seznam Newsfeedu. Podmínky zapojení a technické nastavení monetizace tento článek nerozebírá.

### 9. [WARNING] Tvrzení o podílu na trhu a desetibodovém rozdílu nemají v balíčku doklad

**Místa a citace:** `clanek.mdx:121`: „v Česku pořád drží nezanedbatelný podíl“; `zmeny-navazujici-clanky.diff:44` (nová podoba odstavce v `jak-se-dostat-do-ai-odpovedi`): „proč se čísla rozcházejí o deset bodů“.

**Vada:** Žádný dodaný zdroj neposkytuje měření podílu na českém trhu ani dvě srovnatelné hodnoty s rozdílem deseti procentních bodů. Obsah interně odkazovaného rozboru není dodán. Nelze proto potvrdit aktuálnost těchto tvrzení k 30. 11. 2026. Neznamená to, že je podíl nulový nebo že rozdíl neexistuje. U navazující opravy jde o přetrvávající text na změněném řádku, nikoli o nově přidanou statistiku.

**Doklad a jeho limit:** `research.md:16` eviduje jen GSC této stránky a kontrolu robots.txt; dodané tiskové zprávy a nápovědy potřebné měření neobsahují. Interní odkaz `/blog/podil-seznamu-v-ceskem-vyhledavani/` je dohledatelný cíl, jeho obsah však v tomto běhu ověřen není. Doplnění nového čísla nenavrhuji.

**Konkrétní nové znění ř. 121:**

> Při kontrole pravidel pro AI roboty zahrňte i Seznam-Extended. Samostatný řádek pro něj není nutný, pokud mu již zamýšlený přístup určuje obecná skupina User-agent: *.

**Konkrétní nové znění závěrečné věty na ř. 44 diffu:**

> Podíl Seznamu v českém vyhledávání rozebírá [samostatný článek](/blog/podil-seznamu-v-ceskem-vyhledavani/).

### 10. [WARNING] Navazující oprava opakuje doporučení údajně z nápovědy, která není mezi podklady

**Místo a citace:** `zmeny-navazujici-clanky.diff:17`, článek `seznam-cz-ai-vyhledavani`, nový ř. 111: „Seznam v nápovědě k optimalizaci radí psát přirozeně pro uživatele, nevkládat text do obrázků a nezahlcovat stránku klíčovými slovy.“

**Vada:** Konkrétní nápověda k optimalizaci není dodána. Výskyt názvu „Optimalizace (SEO)“ v navigaci jiných exportů její obsah nedokládá. Trojici doporučení proto nelze v tomto běhu potvrdit jako přesnou parafrázi Seznamu. Jde o přetrvávající tvrzení v novém znění odstavce; nejde o důkaz jeho nepravdivosti. Nově vložený seznam kritérií výběru zdrojů je naopak doložen a opravu této zastaralé teze hodnotím jako správnou.

**Dostupný doklad:** `zdroje/vyhledavani-technicke-podminky.txt:39–42` obsahuje přímo ověřitelná kritéria pro Seznam AI. Primární stránka: [Technické podmínky Vyhledávání](https://o-seznam.cz/napoveda/vyhledavani/technicke-podminky/). Nevyžaduji doplnění neurčeného zdroje.

**Konkrétní oprava:** Vypustit pouze citovanou větu o nápovědě k optimalizaci. Úvodní věta má oporu v `zdroje/seznam-ai-nejcastejsi-dotazy.txt:27` a může zůstat. Nový výčet kritérií ponechat. Pro přesnější vysvětlení vztahu ke klasickému SEO lze za výčet doplnit tuto doloženou větu:

> Pokud Seznam AI vychází z výsledků Vyhledávání, platí pro jejich řazení pravidla příslušného typu výsledků. AI ale nemusí převzít zdroje ani odkazy ve stejném pořadí.

## Co je v pořádku

- **Modely:** FAQ na `clanek.mdx:33`, body na ř. 87–90 i navazující oprava na `zmeny-navazujici-clanky.diff:37` mají oporu ve zdrojích. OpenAI přes Azure je popsané historicky, GPT-4o mini jako start v roce 2025. Text na ř. 92 správně netvrdí potvrzené nasazení SeLLMy 3. Týden před meetupem znamená před akcí 3. 11., nikoli týden před vydáním blogu 11. 11.
- **Tři výčty zdrojů na ř. 73–75 sedí.** FAQ jmenuje index Vyhledávání, počasí, Firmy.cz, Sreality.cz, jízdní řády a Sport.cz (`zdroje/seznam-ai-nejcastejsi-dotazy.txt:38`). Tisková zpráva má Vyhledávání, zpravodajské weby, Zboží.cz, Firmy.cz, TV program a nově Sreality.cz; plánuje Mapy.com, Kupi.cz, Sauto.cz a Horoskopy (`zdroje/blog-2026-10-15-tiskova-zprava.txt:64–66`). Třetí řádek odpovídá `zdroje/seznam-ai-co-je-seznam-ai.txt:28–37`. Rozpor u Firmy.cz a Sreality.cz je správně přiznaný. Plánované služby nejsou vydávány za prokazatelně nasazené.
- **Kritéria výběru zdrojů** na `clanek.mdx:77` a `zmeny-navazujici-clanky.diff:17` odpovídají úplnému výčtu v `zdroje/vyhledavani-technicke-podminky.txt:40`; nebyl přidán vlastní faktor. V navazující opravě není tvrzeno, že by reklama zajišťovala zahrnutí do odpovědi.
- **Postupy odhlášení v těle:** všechny tři user-agenty s `Disallow: /` jsou doložené. Ř. 53 a FAQ na ř. 25 a 29 správně upozorňují na ztrátu úryvků při `nosnippet`. Ř. 65 správně nevyvozuje nulový ani negativní dopad zákazu v robots.txt na klasické výsledky.
- **Rozhraní:** vrstva `research.md:15` je prázdná. V posuzovaném článku ani nových větách diffu jsem nenašel tvrzení o konkrétním prvku obrazovky nebo pozorovaném zobrazení, které by neoprávněně stálo na dokumentaci. Výčty datových zdrojů jsou výslovně připisovány dokumentům; nejde o pozorovaný seznam citací v UI. Historická zmínka o oznámení bety pro přihlášené není popisem otestované současné obrazovky.
- **CTA na ř. 129 nemá blocker:** název Audit AI viditelnosti, cena 3 600 Kč bez DPH i adresa `/audit/` odpovídají `zdroje/audit.ts:53–74` a ř. 433. Kontrola Seznam-Extended, údajů na Firmy.cz a ruční vzorek dotazů odpovídají ř. 487. Další tvrzení produktové stránky mimo tento příslib nejsou předmětem auditu.
- **Časové ukotvení:** data publikace a refreshe odpovídají zadání. „Do konce roku“ je v článku vztaženo k tiskové zprávě z 15. 10. 2026; není zde samostatný neukotvený slib na další rok. Článek nepřebírá nedoložený přesný počet uživatelů.

## Co chybí nebo potřebuje zpřesnit tabulka podmínek

Tabulka **existuje** (`research.md:29–37`). Obsahuje odhlášení, jeho důsledek, zdroje, modely i přihlášení. Pro další kolo ji doporučuji doplnit takto:

| Oblast | Konkrétní doplnění | Dodaný podklad |
|---|---|---|
| Rozsah odhlášení | Oddělit zákaz celé domény pomocí `Disallow: /` od meta značky v hlavičce konkrétní stránky; z jediné značky nedovozovat odhlášení domény. | `zdroje/vyhledavani-zakaz-tvorby-ai-odpovedi.txt:20–36`; `zdroje/seznam-ai-nejcastejsi-dotazy.txt:47–50` |
| Sponzorované informace | Doplnit podmínku relevance k dotazu, nezaručené zahrnutí po zaplacení a nemožnost výstup přímo ovlivnit nebo koupit. | `zdroje/vyhledavani-technicke-podminky.txt:41` |
| Vztah k pořadí ve Vyhledávání | Pravidla řazení příslušného typu výsledků platí, pokud z nich AI čerpá; pořadí převzatých zdrojů a odkazů se může lišit. Nejde o chybějící položku samotného seznamu kritérií. | `zdroje/vyhledavani-technicke-podminky.txt:40` |
| Modely a provoz | Gemma 4 MoE; podle blogu interní provoz od začátku léta 2026. Oddělit tuto doloženou informaci od nejistoty ohledně nasazení SeLLMy 3. | `zdroje/blog-2026-11-11-seznam-meetup.txt:67–70` |
| Přístup a limity | Vedle přihlášení uvést kompatibilní prohlížeč. Při tvrzení o neomezeném či bezplatném používání zahrnout týdenní limit a navýšení pro Seznam bez reklam. Tyto další podmínky článek nyní neslibuje ani nepopírá. | `zdroje/seznam-ai-pouzivani.txt:14`; `zdroje/seznam-ai-nejcastejsi-dotazy.txt:17–19,51–52` |
| Vlastní robots.txt | Doplnit výjimky `/_review/` a `/download/`; povolení v souboru neoznačovat za ověření skutečného načtení robotem. | `zdroje/robots-aiseo-optimalizace.txt:4–7`; výjimky už zná `research.md:16` |

**Nejasnosti a limity podkladů:** nasazení SeLLMy 3 a skutečný rozsah zapojených služeb zůstávají neověřené. Opačné závěry z toho neplynou. Chybí test rozhraní, samostatný export SEO nápovědy, podklady k tržním podílům a primární dokumentace pro srovnání Googlu a Cloudflare. U rozporu „omezená beta“ proti přístupu pro přihlášené je třeba zachovat datum a původ konkrétního vyjádření; článek nyní neprezentuje omezenou betu jako aktuálně ověřený stav. Úplné navazující články nejsou dodány, proto se audit jejich dalších částí netýká.
