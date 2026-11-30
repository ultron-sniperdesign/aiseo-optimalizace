# Blok oprav — FAQ a HowTo jako fungující prvky, FAQPage „pomáhá strojům a AI“ (run 6 série 2, 30. 11. 2026)

Kandidát z fronty (zapsán 11. 10. 2026 při refreshi `konec-faq-rich-results`). Přeměřeno grepem podle entity (Z12: FAQPage,
HowTo, FAQ schema, rozšířené výsledky, strojové porozumění): zmínky ve 25 článcích, vada v **15**. Formulace navazují na
`research-refresh-2026-10-11.md` (Z16 a podmínky), dokumentace ověřena znovu 30. 11. 2026.

## Co je ověřeno a čím (Z16)

| Vrstva | Čím | Datum |
|---|---|---|
| **Dokumentace** | Google, *Latest Google Search Documentation Updates* (developers.google.com/search/updates): 8. 5. 2026 „Deprecating the FAQ rich result feature“ — „This feature will no longer appear in Google Search starting May 7, 2026“; červen 2026 „Removed documentation for the FAQ rich result feature“ — „no longer shown in Google Search results“. Google Search Central blog *Changes to HowTo and FAQ rich results* (8. 8. 2023, update 14. 9. 2023): „As of September 13, Google Search no longer shows How-to rich results on desktop, which means this result type is now deprecated“; FAQ od 8. 8. 2023 jen pro známé autoritativní vládní a zdravotnické weby. *AI features and your website* (last updated 2025-12-10): „There's also no special schema.org structured data that you need to add.“ Galerie *Structured data markup that Google Search supports* (last updated 2026-10-16): FAQ ani HowTo mezi typy nejsou. *General structured data guidelines*: neoznačovat obsah, který čtenář nevidí; strukturovaná data mají věrně odrážet obsah stránky. | 30. 11. 2026 |
| | Nápověda Search Console *Přehled výkonu v generativní AI (Vyhledávání)* (support.google.com/webmasters/answer/16984139?hl=cs, bez data aktualizace): report ukazuje zobrazení odkazů na web ve funkcích s generativní AI ve Vyhledávání — Přehledy od AI a režim AI; Discover má samostatný report; „Od 31. srpna 2026 jsou tyto statistiky k dispozici pro všechny weby po celém světě.“ Důvody, proč data chybí: málo zobrazení, vyloučení webu z funkcí s generativní AI. Doporučené úryvky ani FAQ nezmiňuje. Doplněno po C5b. | 30. 11. 2026 |
| **Rozhraní** | — | — |
| **Měření** | grep korpusu 30. 11. 2026 (viz výše); blog po 20. 9. 2026 HowTo JSON-LD negeneruje (pole `howto` zrušeno, Z15), FAQPage dál skládá `Faq.astro` z viditelného FAQ | 30. 11. 2026 |
| **Nelze ověřit** | jestli Google nebo AI asistenti (ChatGPT, Perplexity, Claude) používají FAQPage k porozumění obsahu — dokumentaci jsme nenašli (nenalezeno ≠ prokázaně nulové) | — |

## Co se opravilo (17 článků + 3 jen typograficky, `updated` 2026-11-30 u 17)

První průchod: 15 článků, 59 náhrad. Po auditu 1: 18 náhrad v 5 článcích a 1 náhrada v `seo-pro-eshopy-ai-era-2026` (Z17); `ai-seo-wordpress` doplněn vlastní kontrolou úplnosti (viz vypořádání). Po auditu 2: 35 náhrad ve 12 článcích — 10 z bloku a 2 mimo něj (`core-web-vitals-pro-ai`, `query-fan-out-ai-mode`: jen 3 rovné uvozovky, `updated` beze změny). Po úpravě pravidla uvozovek ve slovníku (v75) ještě 1 uvozovka v `aeo-geo-je-porad-seo` (jen typografie).

| Článek | Vada → oprava |
|---|---|
| `aeo-optimalizace-v-praxi` | FAQPage a HowTo jako jádro AEO (`answer`, FAQ, krok 4 Stepperu, příklady odpovědí, „Schema cookbook“, AEO Coverage Score, akční plán, závěr „HowTo schema na 7 kroků“ — po zrušení pole `howto` nepravdivé) → stav rozšířených výsledků podle dokumentace, FAQPage jen u viditelného FAQ, HowTo jako ukončený typ; klíčové slovo „howto schema“ odebráno; věta „Bez Article schema je obsah … cizí“ odebrána |
| `ai-search-trendy-cesko-2026` | „AEO playbook (krátké odpovědi, FAQPage schema, …)“ 3× → sekce častých otázek |
| `ai-seo-audit` | „u většiny webů nezaručuje rozšířený výsledek, ale pomáhá strojovému pochopení“ → ukončení 7. 5. 2026, žádná zvláštní data pro AI |
| `ai-seo-zdarma` | „značkování je podmínka, ne záruka“ → značkování převzetí nezaručuje, pro AI funkce Google nic zvláštního nevyžaduje |
| `aio-strategie` | KPI a kroky „pokrytí FAQPage schematem“, „FAQPage + HowTo na top 10“, HowTo v sadách schémat → pokrytí viditelnými FAQ sekcemi, FAQPage jen jako doplněk; ř. 330 (popis minulých kroků u klientů) ponechán — je to popis, ne doporučení |
| `caste-chyby-v-seo-2026-update` | „pomáhá strojům s pochopením… nasazujte kvůli porozumění“, HowTo v typech → jen u viditelného FAQ, ne kvůli vzhledu ani AI |
| `chatgpt-seo` | „Article, FAQPage a Organization … pomáhají rozpoznat, kdo za obsahem stojí“ → autorské údaje + odpovídající Article a Organization, dokumentaci OpenAI jsme nenašli |
| `geo-optimalizace` | tabulka „FAQPage → do AI Overviews“, „HowTo → do AIO i AI nástrojů“, „pomáhá strojové čitelnosti“, „FAQ schema“ u Bing Copilot, závěr „HowTo schema na 7 kroků“, doporučení „Implementujte FAQPage a HowTo“ → stav podle dokumentace |
| `jak-ai-cituje-zdroje` | „pomáhají AI extrahovat fakta napříč platformami“ → odpovídající typy, pro AI nic zvláštního, citaci nezaručují |
| `jak-strukturovat-pillar-content` | HowTo pro tutoriály (FAQ, šablona, odstavec), „vhodný pro strojovou čitelnost“, „kvůli strojovému porozumění“, popisek odkazu na /aeo/ „FAQ schema jsou hlavní AEO techniky“ → stav podle dokumentace, popisek podle obsahu sekce |
| `local-seo-cesko-2026` | popisek odkazu „FAQ schema pro voice search“ → podle popisu sekce /aeo/ |
| `perplexity-seo` | doporučení „FAQPage a HowTo“ → viditelné odpovědi a kroky, FAQPage jen u FAQ, HowTo ukončené |
| `produktove-stranky-pro-ai` | „AI takové úseky snadno cituje“ → FAQPage jen k viditelnému FAQ, rozšířený výsledek ukončen |
| `seo-audit-co-kontrolovat` | „Product/FAQ/HowTo jen tam, kde mají SERP eligibility“, „kvůli strojovému porozumění“ → FAQ a HowTo ukončené, FAQPage jen u viditelného FAQ |
| `seo-nastroje-2026` | „FAQPage a HowTo rich results Google omezil; dopad závisí na typu webu“ → HowTo ukončeno 13. 9. 2023, FAQ 7. 5. 2026 |
| `ai-seo-wordpress` | (doplněno po auditu 1) seznam typů „Article, Organization, BreadcrumbList, FAQPage, Product“, krok „Manuálně přidejte FAQPage“, „výchozí WooCommerce data — chybí FAQ“ → FAQPage jen k viditelnému FAQ bloku, rozšířený výsledek ukončen, pro AI nic zvláštního |
| `seo-pro-eshopy-ai-era-2026` | (Z17 po auditu 1) „typ zobrazení pro ně Search Console nemá“ — tvrzení o rozhraní, které jsme neověřovali → report pokrývá jen funkce s generativní AI, úryvky ruční kontrolou |

## Mimo rozsah bloku → fronta

- Obecné „strukturovaná data pomáhají strojové čitelnosti / AI pochopit obsah“ bez dokladu (ne FAQ ani HowTo):
  `aeo-geo-je-porad-seo` ř. 157, `e-e-a-t-pro-ai` ř. 136, `jak-strukturovat-pillar-content` ř. 200 a 266, `lighthouse-ai-check`
  (description), `perplexity-seo` ř. 94, `produktove-stranky-pro-ai` ř. 24 a 182, `schema-markup-ai-citace-test` ř. 108,
  `seo-nastroje-2026` ř. 127, `seo-pro-ai` ř. 100, `seo-pro-eshopy-ai-era-2026` ř. 5 a 55, `znacka-na-wikipedii-pro-ai` ř. 169.
- `aeo-optimalizace-v-praxi` FAQ 2: lhůty „Featured Snippets 2–8 týdnů“, „první AIO citace 1–3 měsíce“ bez zdroje.

## Vypořádání auditu 1 (osa fakta, Codex, 30. 11. 2026)

Verdikt „opravit před publikací“: 3 BLOCKER, 3 WARNING, 1 TIP. Podklady k auditu:
`Dokumenty/CODEX/z-clauda/2026-11-30-audit1-blok-faq-howto/`.

**Zapracováno**

1. BLOCKER `aeo-optimalizace-v-praxi` FAQ ř. 38 a seznam „Co v Search Console nehledejte“: datum konce FAQ výsledků
   (7. 5. 2026) bylo vydávané za datum odebrání typu zobrazení a stav rozhraní jsme neověřovali → „doporučené úryvky
   sledujte ruční kontrolou výsledků vyhledávání; FAQ výsledky skončily 7. 5. 2026, takže u nich už není co sledovat“,
   nadpis seznamu „Doporučené úryvky a FAQ“. Navržené znění auditora („nápověda řadí pole mezi vyřazená“) nepoužito:
   nápovědu jsem 30. 11. znovu nečetl a praktický závěr na ní nestojí.
2. BLOCKER `geo-optimalizace`: HowTo pod nadpisem „Tři typy schema, které stojí za to mít“ → nadpis „Tři typy
   strukturovaných dat a jejich stav ve Vyhledávání Google“, u HowTo „kvůli Vyhledávání nenasazovat“.
3. BLOCKER `aeo-optimalizace-v-praxi` FAQ „Stačí mi přidat FAQ sekci a FAQPage schema?“: nová odpověď vynechávala
   podmínky Googlu a recept 40–60 slov vydávala za rozhodující → podmínka podle *AI features and your website*
   (indexovaná a způsobilá k zobrazení s úryvkem, bez záruky), žádná zvláštní data, krátké odpovědi jako naše doporučení.
4. WARNING mechanismus „Google porovnává, neshoda = schema ignorováno“ (`geo-optimalizace`) a „slovo od slova …
   Důsledek: schema ignorováno“ (`aeo-optimalizace-v-praxi`, Mistake 02) → soulad s viditelným FAQ podle obecných
   pokynů, automatické ignorování nedoložené; „issue“ a „DB“ nahrazeny česky.
5. WARNING AEO Coverage Score: dimenze 2 „Schema density“ bodovala FAQPage a FAQ ř. 34 slibovala „vysokou šanci na
   Featured Snippet i AIO citaci“ → dimenze „Správnost strukturovaných dat“, chybějící FAQPage body nesnižuje, věta
   „interní kontrola, ne měření pravděpodobnosti citace“; FAQ ř. 34 bez slibu šance.
6. WARNING `aio-strategie` klientský příklad: rozšíření FAQPage přeformulováno jako popis provedené práce, ne
   doporučení; samostatný přínos z vývoje nevyčteme. V téže větě opraven pád („růst výskytu“, „obsahové základně“).
   Klientská čísla nepřidána.
7. TIP „přínos pro AI nedokumentuje“ (`geo-optimalizace`, `jak-strukturovat-pillar-content`) → „doklad jsme
   v dokumentaci nenašli“. Jinde v korpusu „nedokumentuje“ stojí u jiných témat, nejde o tutéž vadu.

**Nezapracováno**

- Navržený úvod tabulky „Tabulka není doporučením nasadit všechny tři typy“ — nahrazeno kratším nadpisem se stejným
  významem (stav ve Vyhledávání) a buňkou u HowTo.

**Vlastní doplnění po auditu (kontrola úplnosti)**

- `ai-seo-wordpress`: fronta ho k bloku připsala 11. 10. 2026 („krok radí ručně přidat FAQPage“), první průchod ho
  vynechal. Opraveno (tabulka výše), `updated` 2026-11-30. Audit 1 ho neviděl → jde do auditu 2.
- Z17 grep (Python, celý korpus, 30. 11. 2026): „ignorováno“ u schema, „slovo od slova“, „Google porovnává“, „stojí
  za to mít“, „vysokou šanci na“, „nedokumentuje“, FAQ + „typ zobrazení“, HowTo + doporučení. Nový nález jen
  `seo-pro-eshopy-ai-era-2026` ř. 208 (tvrzení o rozhraní) → opraveno, `updated` 2026-11-30. `konec-faq-rich-results`
  ř. 30 popisuje odebrání jako ohlášené → ponecháno. Zbylé zmínky FAQPage v článcích mimo blok (`claude-gemini-seo`,
  `seo-pro-ai`, `case-study-megadetail-ai-navstevnost`, `strukturovana-data-pro-ai`, `dotazy-zakazniku-na-produktu`,
  `schema-markup-ai-citace-test`, `seo-pro-eshopy-ai-era-2026` ř. 81, 114, 212) váží FAQPage na viditelné FAQ nebo
  stav popisují správně.

**Jazykový průchod:** `jazyk-check.py` 0 a `kontrola-komponent.py` 0 u všech 17 článků (30. 11. 2026).

## Vypořádání auditu 2 (osa jazyk a struktura, Codex, 30. 11. 2026)

Verdikt „opravit před publikací“: 0 BLOCKER, 10 WARNING, 3 TIP. Všech 7 nálezů kola 1 auditor ověřil jako vyřešené
a důvod u nezapracovaného bodu přijal. Podklady: `Dokumenty/CODEX/z-clauda/2026-11-30-audit2-blok-faq-howto/`.

**Zapracováno**

1. AEO odkazovalo na „7 kroků“, viditelný postup má pět → věta „Postup v 7 krocích je níže“ vypuštěna, závěrečný
   příklad „Článek ukazuje popsané úpravy v praxi: …“ bez „frameworku“ a bez sedmi kroků.
2. Čtyři FAQ odpovědi bez samostatného začátku (AEO Coverage Score, měření bez placených nástrojů, KPI pro AIO,
   strukturovaná data pilíře) → začátky podle návrhu. U KPI ponechány v závorce termíny leading a lagging, protože je
   tělo článku používá v nadpisech; kadence převedena na „předstihové týdně, výsledné měsíčně“.
3. „Schema cookbook“ a „markup“ → H2 „Strukturovaná data pro AEO: co použít a které výsledky Google ukončil“ (se
   `span.hl` i `strong`; na kotvu nic neodkazuje), H3 „FAQPage: jen k viditelnému FAQ“ a „HowTo: rozšířené výsledky
   skončily“, „markup“ nahrazen v AEO i v `caste-chyby-v-seo-2026-update`.
4. Shoda a vazba: „Oba formáty“, „blogový článek“, `jak-ai-cituje-zdroje` rozdělené souvětí.
5. OKR v `aio-strategie`: „Doplnit FAQ sekce s krátkými odpověďmi na 80 % ze 100 klíčových stránek (výchozí
   pokrytí: 35 %)“.
6. `perplexity-seo` nadpis komponenty → „Co nasadit: strukturovaná data a viditelný obsah“ (návrh „… k ověření“
   nesedí na úvodní větu „Nasaďte alespoň základ“).
7. `seo-pro-eshopy-ai-era-2026`: rozsah reportu v podkladech doložený nebyl → věta o rozsahu vypuštěna, ponechán
   starší doložený začátek bodu (report ukáže imprese v AI funkcích, ověřeno refreshem 17. 9. 2026) a doplněno
   „Doporučené úryvky kontrolujte přímo ve výsledcích vyhledávání; FAQ rozšířené výsledky Google ukončil 7. 5. 2026.“
   Navržená náhrada celého bodu nepoužita — vypouštěla doložený odkaz na report.
8. `ai-seo-wordpress`: výčet údajných nedostatků výchozích dat WooCommerce bez podkladu → „bez kontroly, zda odpovídají
   konkrétnímu produktu a viditelným recenzím“.
9. AEO `answer` 61 slov → 41 slov, vypuštěno nedoložené srovnání s GEO.
10. Rovné zavírací uvozovky po české otevírací v AEO (4 místa, auditor jmenoval 3) a Z17 v korpusu: stejná vada ještě
    v `core-web-vitals-pro-ai` (1), `query-fan-out-ai-mode` (2) a `aeo-geo-je-porad-seo` (1) → opraveno. Checker je nechytil:
    pravidlo slovníku vylučovalo `=` a mělo strop 160 znaků → slovník v75 (`=` s mezerami, strop 400), záznam v `JAZYK_AUDIT_LOG.md`.
11. TIP `ai-seo-zdarma` buňka „Zdarma nezjistíte“ → „Jistotu, že AI odpovědi převezmou váš obsah — …“.
12. TIP záhlaví tabulky v GEO → „Typ | Použití | Popis dat a stav podpory“.
13. TIP mezititulek v AEO → „Doporučené úryvky sledujte ručně; FAQ výsledky skončily:“.

**Navíc:** H2 „Jak se dostat do AI Overviews“ v AEO neměl `span.hl` ani `strong` (pravidlo každého H2) → doplněno bez
změny textu, kotva zůstává. Dál nic: nevyhovující H2 má 154 z 199 článků (1 140 z 1 577 H2, měřeno 30. 11. 2026) a retrofit
starých článků je podle `CONTENT_WORKFLOW.md` samostatná práce → zapsáno do fronty.

**Jazykový průchod:** `jazyk-check.py` 0 a `kontrola-komponent.py` 0 u všech 19 článků (30. 11. 2026, po auditu 2).

## C5b (vlákno auditora 1, 30. 11. 2026)

Všech 7 oprav kola 1 **OBSTOJÍ**, nový [BLOCKER] žádný. Dodatečně ověřené: `ai-seo-wordpress` (FAQ část kroku, seznam
typů, odrážka o WooCommerce) a nový `answer` AEO obstojí. Dvě položky auditor z podkladů doložit nemohl (ne vyvráceno):

- **Report Přehled výkonu v generativní AI** (`seo-pro-eshopy-ai-era-2026` bod 2 a starší věty v dalších článcích) → po
  C5b načtena česká nápověda (tabulka Z16 výš): report zobrazení ve funkcích s generativní AI ukazuje, má ho každý web
  od 31. 8. 2026. Věta v bodu 2 tím doložená je. Nápověda dnes uvádí jen dva důvody chybějících dat; třetí („služba čeká
  na zpřístupnění“) v `gsc-ai-segmenty-mereni` → připsáno do fronty k řádku o rozhraní Search Console.
- **Funkce pluginů v `ai-seo-wordpress`** („Ručně přidejte Product s Offer u WooCommerce“, „Většina SEO pluginů má
  generátor…“, tabulka pluginů) → **nezapracováno**, mimo rozsah bloku (netýká se FAQ ani HowTo). Text navíc sám sobě
  odporuje: krok říká přidat Product s Offer ručně, odrážka u WooCommerce, že ho generuje SEO plugin. Zapsáno do fronty
  jako kandidát na refresh článku.
