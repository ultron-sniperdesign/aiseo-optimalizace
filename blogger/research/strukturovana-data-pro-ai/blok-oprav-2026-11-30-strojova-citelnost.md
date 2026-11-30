# Blok oprav — strukturovaná data a „strojová čitelnost“ / porozumění AI bez dokladu (run 10 série 2, 30. 11. 2026)

Kandidát z fronty (zapsán 30. 11. 2026 při bloku FAQ/HowTo, 13 článků). Přeměřeno grepem podle entity (Z12: strukturovaná
data / schema / JSON-LD + pochopit / porozumět / čitelnost / rozpoznat + AI / stroj / systém; zvlášť „strojová čitelnost /
pochopení / porozumění“ bez ohledu na strukturovaná data): 46 vět ve 31 článcích, vada ve **19**. Z 12 článků
jmenovaných ve frontě vada zůstala ve všech, nově přibylo 7: `ai-obrazky-v-ai-prehledech`, `ai-seo-audit`,
`caste-chyby-v-seo-2026-update`, `kategorie-texty-pro-ai`, `person-data-pro-autora`, `strukturovana-data-pro-ai`,
`strukturovana-data-kategorie-eshopu`. Čísla řádků ve frontě se po bloku FAQ/HowTo posunula.

## Kritérium vady

**Vada:** věta kategoricky připisuje strukturovaným datům, že pomáhají AI nebo obecně „strojům“ obsah pochopit či přečíst
(„strojová čitelnost“ jako přínos, „AI lépe pochopí“, „pro AI hůře čitelný“), nebo že jejich chybění snižuje šanci objevit
se v AI odpovědích — bez zdroje.

**Není vada:** (1) definice typu „strukturovaná data jsou strojově čitelný popis“ — to je jejich povaha, ne tvrzení o účinku;
(2) tvrzení omezená na Google, která odpovídají jeho dokumentaci; (3) „pro funkce s AI nejsou zvláštní data potřeba“;
(4) zmínky o vyhledávačích obecně, které stojí na dokumentaci Googlu a Bingu (`seo-pro-eshopy-ai-era-2026` ř. 91);
(5) Wikidata jako strojově čitelný zdroj údajů (jiné téma); (6) přesné citace Googlu (`aeo-geo-je-porad-seo` ř. 68).

## Co je ověřeno a čím (Z16)

| Vrstva | Čím | Datum |
|---|---|---|
| **Dokumentace** | Google *Introduction to structured data markup in Google Search* (last updated 2025-12-10): „Google uses structured data that it finds on the web to understand the content of the page“; o funkcích s AI nic. *Optimizing your website for generative AI features on Google Search* (2026-07-10), mythbusting „Overfocusing on structured data“: „Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add.“ a doporučení data dál používat, „as it helps with being eligible for rich results on Google Search“; věta, že by strukturovaná data pomáhala AI nebo Googlu obsahu porozumět, tam není. *AI features and your website* (2025-12-10): „There's also no special schema.org structured data that you need to add.“ a „Making sure your structured data matches the visible text on the page“. *Article* (2026-09-08): „To help Google better understand who the author is, we strongly recommend using the type and url (or sameAs) properties.“ *Organization* (2026-09-08): „can help Google better understand your organization's administrative details and disambiguate your organization in search results.“ *Google Images* (2026-03-02): „Google uses alt text along with computer vision algorithms and the contents of the page to understand the subject matter of the image.“; název souboru dává jen velmi slabé indicie; strukturovaná data stránka popisuje u rozšířených výsledků, odznaku a určení preferovaného obrázku, ne jako podklad porozumění tématu obrázku. Bing *Webmaster Guidelines* §14 „Use Structured Data Accurately“: „Structured data may support clearer grounding but does not guarantee visibility or grounding traffic. Markup must accurately reflect visible content.“; §12 řadí strukturovaná data mezi podklady, které podporují porozumění obrázkům a videu. | 30. 11. 2026 (Google stažením stránek, Bing v prohlížeči — stránka se vykresluje skriptem) |
| **Rozhraní** | — | — |
| **Měření** | grep korpusu 30. 11. 2026 (viz výše) | 30. 11. 2026 |
| **Nelze ověřit** | jestli ChatGPT, Perplexity, Claude nebo Gemini čtou strukturovaná data ze stránky a používají je k porozumění — v dokumentaci OpenAI, Perplexity a Anthropicu jsme doklad při rešerši 11. 10. 2026 nenašli (`research/konec-faq-rich-results/research-refresh-2026-10-11.md`), Gemini tam samostatně ověřený není a 30. 11. jsme rešerši neopakovali. Články proto píšou „doložené nemáme“, ne „nečtou“ (nenalezeno ≠ prokázaně nulové). | — |

## Jednotné formulace

- **Google:** „Google je podle své dokumentace používá k pochopení obsahu stránky“ (kde se hodí, i „a doporučuje je kvůli
  způsobilosti k rozšířeným výsledkům; pro funkce s AI žádná zvláštní data nepožaduje“).
- **Autor a organizace:** „podle dokumentace Googlu pomáhají lépe pochopit autora / administrativní údaje firmy“.
- **Bing:** „mohou podpořit jasnější ukotvení odpovědí, viditelnost ani návštěvnost z toho ale nezaručují; značkování musí přesně odpovídat viditelnému obsahu“ (zkrácené znění jen tam, kde podmínku souladu nese jiná věta téhož článku).
- **Ostatní asistenti:** „doložené nemáme“.

## Podmínky (doplněno po auditu 1)

| Tvrzení | Podmínka a hranice | Zdroj |
|---|---|---|
| Google používá strukturovaná data k pochopení stránky | obecné tvrzení úvodu ke strukturovaným datům; nepřenáší se automaticky na každý typ, vlastnost ani na AI asistenty mimo Google | intro-structured-data |
| Data pomáhají ke způsobilosti k rozšířeným výsledkům | jen podporovaná funkce a splnění jejích konkrétních požadavků; ani pak Google zobrazení nezaručuje | intro-structured-data, ai-optimization-guide |
| Pro AI funkce Googlu nejsou zvláštní data potřeba | tvrzení o generativních funkcích Vyhledávání Google; neříká, že se data nepoužívají, ani nic o ostatních asistentech | ai-optimization-guide, ai-features |
| Google lépe pochopí a odliší autora | kontext autora v datech Article: typ a platné url nebo sameAs; ne ověření identity ani účinek všech vlastností Person; @id Google v dokumentaci Article neuvádí | article |
| Data Organization mohou Googlu pomoci | administrativní údaje skutečné organizace, odlišení ve výsledcích; bez záruky zobrazení | organization |
| Porozumění obrázku | alt text, obsah stránky a počítačové vidění; název souboru velmi slabá indicie; strukturovaná data u rozšířených výsledků a preferovaného obrázku | google-images |
| Bing připouští jasnější ukotvení | možnost, ne jistota; bez záruky viditelnosti a návštěvnosti z ukotvení; přesný soulad s viditelným obsahem | Bing Webmaster Guidelines §14 |
| O ostatních asistentech doklad nemáme | rozsah a datum rešerše (OpenAI, Perplexity, Anthropic, 11. 10. 2026); Gemini samostatně neověřen; nenalezeno ≠ nepoužívají | research-refresh-2026-10-11 |

## Co se opravilo (19 článků, 40 náhrad, `updated` 2026-11-30)

| Článek | Vada → oprava |
|---|---|
| `aeo-geo-je-porad-seo` | „rich results a jasnější strojová čitelnost mají hodnotu“ → Google je doporučuje kvůli rozšířeným výsledkům a podle dokumentace je používá k pochopení obsahu stránky |
| `ai-obrazky-v-ai-prehledech` | FAQ: strukturovaná data „jsou podmínkou toho, aby stroj obrázku rozuměl“ → alt text, kontext stránky a název souboru podle dokumentace Googlu pomáhají poznat, co obrázek ukazuje (strukturovaná data Google u porozumění obrázku neuvádí) |
| `ai-seo-audit` | H2 „Rozumí vám stroje? (strukturovaná data)“ → „Strukturovaná data — platná a v souladu s obsahem“ (formát H2, na kotvu nic neodkazuje); „pomáhají vyhledávačům a AI systémům lépe rozpoznat…“ a „snižují riziko, že stroje stránku interpretují špatně“ → Google (pochopení obsahu, rozšířené výsledky, nic zvláštního pro AI) a Bing (ukotvení bez záruky); „Proč na tom u AI tolik záleží“ vypuštěno |
| `ai-seo-wordpress` | `answer` „aby AI systémy lépe pochopily jeho obsah“ → nastavení webu pro vyhledávání s AI, Google pro funkce s AI zvláštní data nepožaduje; úvod „pomáhají AI systémům lépe pochopit a použít obsah“ → nastavení pro vyhledávání a asistenty s AI |
| `caste-chyby-v-seo-2026-update` | FAQ: „chybí strukturovaná data“ jako důvod nižší šance v AI odpovědích vypuštěno |
| `e-e-a-t-pro-ai` | Mistake 03 „Person a Organization pomáhají strojové čitelnosti“ → podle dokumentace Googlu mu pomáhají lépe pochopit autora a organizaci |
| `jak-strukturovat-pillar-content` | „Strojová čitelnost — kompaktní formulace se v generativních odpovědích objevují častěji“ → samostatné odpovědi bez záruky citace; „horší strojová čitelnost“ → Google je podle dokumentace používá k pochopení obsahu stránky |
| `kategorie-texty-pro-ai` | „Vedle textu pomáhá i strojově čitelný popis“ → text můžete doplnit strojově čitelným popisem |
| `lighthouse-ai-check` | `description` „co opravit pro lepší strojové pochopení webu“ → „co opravit, aby stránka kontrolami prošla“ |
| `perplexity-seo` | „pomáhají vyhledávačům a AI ekosystému lépe pochopit… zlepšují strojovou čitelnost webu“ → Google, Bing, u Perplexity doložené nemáme |
| `person-data-pro-autora` | `description`, úvod a odstavec o `sameAs`: „AI a Googlu“ → Googlu podle jeho dokumentace; z `description` vypuštěno „a AI citace“ |
| `produktove-stranky-pro-ai` | `answer`, H2 „Proč AI potřebuje strukturovaná data“, „dávají AI strojově čitelný a jednoznačný podklad“, „Logika je konzistentní… nižší šanci“, „bez strukturovaných dat je pro AI hůře čitelný, takže se objevuje méně často“, „technický základ“, „strojové čitelnosti údajů o vrácení“ (FAQ, seznam) → Google (pochopení obsahu, nic zvláštního pro AI), u ChatGPT a Perplexity doložené nemáme, výskyt u citovaných stránek příčinu neprokazuje (odkaz na vlastní článek o kauzálním testu) |
| `schema-markup-ai-citace-test` | FAQ „stroji usnadní pochopit, kdo jste a co stránka obsahuje“ a Insight „strojové čitelnosti“ → Google je podle dokumentace používá k pochopení obsahu stránky |
| `seo-nastroje-2026` | „pomáhají vyjasnit entitu…, hygiena pro strojovou čitelnost“ → Google (pochopení obsahu, autora a organizace; rozšířené výsledky; nic zvláštního pro AI) |
| `seo-pro-ai` | „pomáhají strojům rozpoznat typ obsahu, autora a organizaci“ → Google; „snižují riziko, že stroje obsah pochopí špatně“ → soulad s viditelným obsahem vyžadují Google i Bing |
| `seo-pro-eshopy-ai-era-2026` | `answer` „hygiena pro Shopping i strojovou čitelnost“ → „pro Shopping a rozšířené výsledky“; „usnadnit strojovou čitelnost a citovatelnost obsahu (aby vás AI nástroje citovaly)“ → citovatelnost (aby vás mohly citovat) |
| `strukturovana-data-pro-ai` | FAQ „Data pomáhají strojové čitelnosti“ a „Ostatní systémy … nic srovnatelného nezveřejňují“ (Bing zveřejňuje) → Bing, citaci nezakládají; Insight a závěr „pomáhají strojům / stroji obsah pochopit“ → Google podle dokumentace; buňka tabulky „strojová čitelnost pomáhá“ → přínos Google nedokumentuje |
| `strukturovana-data-kategorie-eshopu` | FAQ „Data tedy pomáhají strojům porozumět stránce“ → Google podle dokumentace; buňka tabulky „čitelnost pomáhá“ → zvláštní typ potřeba není a přínos Google nedokumentuje; shrnutí „strojová čitelnost pomáhá“ → nárok na zobrazení nezakládají |
| `znacka-na-wikipedii-pro-ai` | „Pomáhá AI lépe pochopit, kdo a co značka je“ → data Organization podle dokumentace Googlu, u AI asistentů doložené nemáme |

## Mimo rozsah → fronta nebo poznámka

- **CTA „struktura pomáhá AI lépe pochopit obsah“** (struktura stránek z Packu nebo návodu zdarma, ne strukturovaná data):
  `stredni-cast-trychtyre-ai` ř. 146, `youtube-pro-ai-viditelnost` ř. 171, `jak-vypnout-gemini-v-telefonu` ř. 179,
  `kategorie-texty-pro-ai` ř. 169, `originalni-data-pro-ai` ř. 197 → připsáno k řádku fronty „Účinek „AI dobře čte“ v CTA
  Packu“.
- `ai-obrazky-v-ai-prehledech` ř. 152 „Práce na popiscích a kontextu je podmínkou strojového porozumění“ — popisky
  a kontext, ne strukturovaná data; „podmínkou“ je silnější než dokumentace Googlu („uses alt text … to understand“).
  Drobné, do příštího zásahu do článku.
- `seo-pro-seznam-cz` ř. 56 „Strukturovaná data … pomáhají vyhledávačům pochopit obsah“ — u Googlu doloženo, dokumentaci
  Seznamu k tomu jsem 30. 11. neověřoval.
- `strukturovana-data-kategorie-eshopu` H2 „Funkce Googlu versus strojová čitelnost“ — označení sekce, ne tvrzení
  o přínosu; ponecháno.
- Krátké odpovědi nad 60 slov (`jak-strukturovat-pillar-content` 98, `seo-nastroje-2026` 73, `seo-pro-eshopy-ai-era-2026`
  79) — jiná vada, blok je nezměnil.

**Jazykový průchod:** `jazyk-check.py` 0 a `kontrola-komponent.py` 0 u všech 19 článků (30. 11. 2026, po opravách).

## Vypořádání auditu 1 (osa fakta, Codex, 30. 11. 2026)

Verdikt „opravit před publikací“: 14 BLOCKER, 8 WARNING. Podklady: `Dokumenty/CODEX/z-clauda/2026-11-30-audit1-blok-strojova-citelnost/`.
Hlavní výtka: blok nebyl úplný (Z17) — stejná vada zůstala v krátkých odpovědích, FAQ, tabulkách a vlastnostech komponent
týchž článků. Zapracováno 72 náhrad ve 13 článcích (+ 3 drobné po kontrole délek), zápis až po kontrole všech.

**Zapracováno**

1. BLOCKER `produktove-stranky-pro-ai` — příčinná tvrzení (FAQ 1, úvod, Mistake 01, „Co to přináší“, shrnutí, FAQ o rozdílu
   od SEO) → Google podle dokumentace, nepovinné pro AI funkce, přínos pro citace v ChatGPT a Perplexity doložený nemáme.
2. BLOCKER tamtéž komponenty — „ChatGPT podle analýz preferují“ (zbytek vyvrácené premisy z refreshe 2. 9.), H3 „Pole,
   na kterých u AI záleží nejvíc“, Do/Don't, GTIN ve FAQ a Mistake 02, `CompareTable` přestavěná z „bez/s daty“ na
   „viditelný obsah / strojový zápis“; korelace hasMerchantReturnPolicy „v analýzách 2026“ (ř. 59, 81, 164, 182) vypuštěna.
3. a 4. BLOCKER `person-data-pro-autora` — `answer`, FAQ 1, 2, 3 a 6, úvod, odstavec „vizitka“, `CompareTable`
   (`rightLabel`, sameAs, @id), Stepper, Mistake 01 (nově „Autor bez url i sameAs“ — Google bere url i sameAs), Mistake 02
   a shrnutí → doporučení Googlu u autora článku (typ a url nebo sameAs), @id jako konzistence zápisu bez doložené záruky.
5. BLOCKER `perplexity-seo` — věta „snižují riziko, že stroje obsah špatně pochopí“ a strukturovaná data jako „pilíř“
   citací (`answer`, FAQ, úvod) → součást běžného SEO, přínos pro citace v Perplexity doložený nemáme.
6. BLOCKER `e-e-a-t-pro-ai` Stepper „stroje pak umí identitu ověřit napříč weby“ → typ a url nebo sameAs u autora článku;
   Mistake 03 zpřesněna (autor článku, Organization „mohou pomoci“).
7. BLOCKER `aeo-geo-je-porad-seo` tabulka „fungují pro rich results i AI features“ → podle návrhu.
8. BLOCKER `ai-seo-audit` výčet vrstev „jestli vašemu obsahu rozumí stroje“ → platná data v souladu s obsahem.
9. BLOCKER `znacka-na-wikipedii-pro-ai` FAQ „strukturovaná data … pomáhají také“ → Organization podle Googlu, citace AI
   doložené nemáme; v ř. 169 zachováno zdrojové „mohou pomoci“.
10. BLOCKER Bing bez podmínky souladu (`perplexity-seo`) → úplné znění; jednotná formulace v záznamu doplněna.
11. BLOCKER `jak-strukturovat-pillar-content` „přicházíte o případné rozšířené výsledky“ → způsobilost jen u podporovaných
    funkcí a jejich podmínek, zobrazení nezaručeno.
12. BLOCKER validace — `ai-seo-audit` a `seo-pro-eshopy-ai-era-2026`: validátor Schema.org na shodu se slovníkem, Test
    rozšířených výsledků jen pro typy podporované Googlem (FAQPage už ne).
13. BLOCKER `ai-obrazky-v-ai-prehledech` — Checklist „stroj ho tam očekává“ a Mistake „podmínkou strojového porozumění“
    → podmínky rozšířených výsledků; alt text, obsah stránky a počítačové vidění podle Googlu.
15. WARNING „může strojům usnadnit“ — hub ř. 46 a 135, `strukturovana-data-kategorie-eshopu` Checklist → Google, jiné
    systémy doložit zvlášť, soulad požaduje i Bing.
16. WARNING stáří rešerše — hub FAQ: OpenAI, Perplexity a Anthropic 11. 10. 2026, „neznamená to, že je nepoužívají“.
17. WARNING absolutní závěr z testu — `schema-markup-ai-citace-test` FAQ 2 a 4, Insight, závěr; `produktove-stranky-pro-ai`
    ř. 51 → „v popsaném testu se významně neprojevilo“, test nepokryl každou situaci.
18. WARNING korelace hasMerchantReturnPolicy — viz bod 2. Věta o dokumentaci OpenAI (ověřeno 2. 9. 2026) ponechána:
    doklad je v záznamu refreshe 2. 9. 2026 (`REFRESH_QUEUE.md`, Odbavené refreshe), auditor ho v balíčku neměl.
19. WARNING záznam bez tabulky podmínek a „jen“ u Google Obrázků → tabulka Podmínky doplněna, Z16 opraven.
21. WARNING hub „co z vlastního testování vyšlo nám“ → zahraniční test (test Ahrefs, ne náš).

**Nezapracováno — mimo rozsah bloku, zapsáno do fronty**

- 14 BLOCKER popisy rozhraní bez vrstvy UI: `lighthouse-ai-check` (postup v rozhraní, ř. 23–130), `seo-pro-ai` ř. 77–78,
  `ai-obrazky-v-ai-prehledech` ř. 144. Jiná vada, ne strukturovaná data. U `caste-chyby-v-seo-2026-update` FAQ ř. 43 výtku
  nepřijímám: věta reporty doporučuje s podmínkou dostupnosti a obrazovku nepopisuje; existenci reportů dokládá nápověda
  Search Console a oznámení Bingu.
- 20 WARNING hub ř. 28 a 94 — ohlášené lhůty HowTo (30 a 180 dnů) podané jako provedené; jiná vada.
- 22 BLOCKER `aeo-geo-je-porad-seo` — tři podmínky pro AI funkce bez zahrnutí webu v Search Console (průvodce z 10. 7. 2026),
  mobil a HTTPS jako nezbytné; jiná vada, kandidát na samostatnou kontrolu napříč korpusem.
- Z nálezu 17: nesoulad 4 000 kontrolních stránek (ř. 21, 59) proti třem kontrolním ke každé z 1 885 (ř. 66) v
  `schema-markup-ai-citace-test` — bez primární studie nejde rozhodnout.

**Jazykový průchod po opravách:** `jazyk-check.py` 0 a `kontrola-komponent.py` 0 u všech 19 článků; změněná FAQ do 60 slov s výjimkou `caste-chyby-v-seo-2026-update` FAQ 9 (113 slov, délka z doby před blokem, blok z ní jen vypustil zmínku o strukturovaných datech).

## Vypořádání auditu 2 (osa jazyk a struktura, Codex, 30. 11. 2026)

Verdikt „opravit před publikací“: 3 BLOCKER, 7 WARNING, 1 TIP. Podklady: `Dokumenty/CODEX/z-clauda/2026-11-30-audit2-blok-strojova-citelnost/`.
Zapracováno 18 náhrad v 9 článcích, zápis až po kontrole všech.

**Zapracováno**

1. BLOCKER zbytek nálezu 17 kola 1 — `schema-markup-ai-citace-test` FAQ „Znamená −4,6 %…“ („žádný přínos pro citace“)
   a odrážka „efekt nečekejte; test ho nenašel“ → podle návrhu (odrážka se zachovaným „ho“ kvůli souběžnosti výčtu).
2. BLOCKER Bing bez podmínek v `aeo-geo-je-porad-seo` tabulce → úplné znění.
3. BLOCKER `produktove-stranky-pro-ai` Mistake 01 bez podmínek rozšířených výsledků → podle návrhu (superlativ vypuštěn).
6. WARNING samostatnost FAQ — `schema-markup-ai-citace-test` FAQ 2 a 4, `person-data-pro-autora` FAQ 6 podle návrhu;
   `znacka-na-wikipedii-pro-ai` FAQ 4 podle návrhu se zachovaným „(ne placené umístění)“ a nižší vstupní bariérou Wikidat.
7. WARNING `perplexity-seo` H2 „čtyři pilíře“ a „Krok 3: Nasaďte strukturovaná data“ → podle návrhu (na kotvy nic neodkazuje).
8. WARNING `person-data-pro-autora` seznam „Nechávat Person data bez sameAs“ → „Vynechat u autora článku současně url i sameAs“.
9. WARNING slovosled — `seo-nastroje-2026`, `seo-pro-ai`, `e-e-a-t-pro-ai` podle návrhu.
10. WARNING `produktove-stranky-pro-ai` „Co to přináší“ → podle návrhu bez příkladu „cena, dostupnost, hodnocení“ (příklad
    produktových rozšířených výsledků není v dodaných zdrojích bloku).
11. TIP poslední řádek produktové tabulky → samostatný odstavec za tabulkou.

**Nezapracováno**

- 4 WARNING `seo-pro-eshopy-ai-era-2026` `answer` 78 slov a 5 WARNING `caste-chyby-v-seo-2026-update` FAQ 113 slov — délka
  z doby před blokem; blok v nich změnil jen jednu zmínku o strukturovaných datech. Navržené náhrady přepisují celé pole
  (náklady, výčet oblastí, nástroje), to je redakční práce mimo jednu vadu bloku. Dlouhé krátké odpovědi a FAQ starších
  článků patří k plošné kontrole formátu, ne sem.

## C5b (vlákno auditora kola 1, 30. 11. 2026)

Výsledek: `c5b-blok-strojova-citelnost-2026-11-30.md`. Všech 22 nálezů kola 1 **obstálo** — u bodů 14, 20, 22 a části 17
obstál důvod odložení (auditor tím nepotvrzuje správnost ponechaných pasáží; jsou ve frontě). Nový blocker žádný;
tři věcné body kola 2 (zobecnění testu, podmínky Bingu, podmínky rozšířených výsledků) auditor potvrdil jako opravené.
Na okraj: „nulový efekt“ v `description` a „nulový až mírně záporný efekt“ v krátké odpovědi článku o testu popisují
výsledek testu, ne obecný účinek; bez primární studie je auditor nepotvrzuje jako přesný statistický odhad — ponecháno,
patří k řádku fronty o kontrolní skupině testu (ověřit v primární studii).

Výsledky auditů: `audit1-blok-strojova-citelnost-2026-11-30.md`, `audit2-blok-strojova-citelnost-2026-11-30.md`.
