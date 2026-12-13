# Nezávislý závěrečný audit C5 — samostatná fáze

**VERDIKT: PUBLIKOVAT**

**Počty nálezů:** 0 BLOCKER, 0 WARNING, 1 TIP. Zásadní vady: 0. Drobná doporučení: 1. Tip nebrání publikaci.

Autor: aiseo-blogger / OpenAI Codex. Datum ověření: 2026-12-13.

## Rozsah a nezávislost

Posouzen celý `tmp/kliky-ai-search-console/clanek.mdx`, včetně frontmatteru, krátké odpovědi, FAQ, tabulek, komponent a celé nabídkové pasáže. Kontrolní součet odpovídá zadání:

`170e55041ec7689657c073538d6a057decf4c860575bb0423a3de07c74651abc`

Přečteny `research/kliky-ai-search-console/research.md`, `auditor-system.md` a aktuální produktový modul `../src/content/pages/audit.ts`. Nebyly otevřeny dřívější `audit*.md` ani `vyporadani.md`. Tento výstup je pouze samostatné posouzení finálního textu; kontrola vypořádání dřívějších nálezů zatím neproběhla.

Primární zdroje byly znovu načteny na webu. Vedle zdrojů z rešerše byly nezávisle dohledány zejména samostatná nápověda nového přehledu GA4, dokumentace britského označování AI návštěv a externí analýza nových dat. Nepřihlášené ověření dokumentace neověřuje stav konkrétní české služby v rozhraní Search Console. Článek tuto mez výslovně přiznává.

## Nález

### T1 — Připojit přímý zdroj k omezením nového přehledu GA4

**Závažnost:** drobný · **[TIP]** · oblast: dohledatelnost důkazu, citovatelnost.

**Citovaná pasáž, řádky 109–113:**

> Nápověda GA4 už popisuje i přehled generativní AI po propojení se Search Console. **Jde o přenos jejích metrik**, ne o důkaz, že konkrétní objednávku přinesla konkrétní AI odpověď.

> Podle [nápovědy k propojení](https://support.google.com/analytics/answer/10737381?hl=en) lze metriky Search Console kombinovat jen s některými údaji, například se vstupní stránkou, zemí a zařízením.

**Problém:** Současný odkaz vede na platný obecný zdroj k integraci a uvedené tvrzení podporuje. Pro hlavní závěr o mezích nového AI přehledu ale už existuje přesnější primární stránka. Čtenář si v ní snáz ověří, co konkrétně přehled obsahuje a s čím se jeho metriky nespojují.

**Důkaz:** [GA4 — Generative AI report](https://support.google.com/analytics/answer/19061024?hl=en), oddíly „Dimensions and metrics in the report“ a „Data availability and limitations“, uvádí tři metriky ze Search Console a výslovně říká, že se zobrazují samostatně a nejsou kombinovány s metrikami GA4 jako aktivní uživatelé, relace nebo klíčové události. Stránka byla při tomto auditu otevřena nezávisle přes odkaz z nápovědy integrace.

**Konkrétní návrh:** V první větě komponenty Insight odkázat slova „přehled generativní AI“ přímo na tuto samostatnou nápovědu. Obecný odkaz v dalším odstavci může zůstat u vysvětlení kompatibilních dimenzí. Text ani rozsah tvrzení není třeba měnit a nejsou potřebná další vlastní data.

## Věcné ověření a podmínky

| Oblast | Zjištění | Důkaz a mez |
|---|---|---|
| Datum nové metriky | Oznámení kliknutí a průměrného CTR z 1. 12. 2026 je správně. Článek rozlišuje oznámení nových metrik od staršího zpřístupnění celého přehledu. | [Oznámení Googlu z 1. 12.](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), oddíl „Clicks and CTR in the generative AI performance reports“. |
| Vyhledávání a Discover | Google přidal metriky do obou přehledů; článek svůj další rozbor jasně omezuje na Vyhledávání. | Stejné [oznámení](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights). Nezaměňuje metriky Discoveru s daty textového vyhledávání. |
| Rozsah a dostupnost | Uvedené AI funkce, vyloučení Search Labs a aplikace Gemini, celosvětové zpřístupnění od 31. 8. i možné chybění reportu při nedostatku zobrazení odpovídají dokumentaci. | [Česká](https://support.google.com/webmasters/answer/16984139?hl=cs) i [anglická nápověda](https://support.google.com/webmasters/answer/16984139?hl=en), oddíly „Not seeing the report?“ a „What's included“. Článek neslibuje report bez podmínek každému účtu. |
| Definice metrik a filtry | Kliknutí, zobrazení a CTR jsou definovány správně. Země, zařízení a typ vyhledávání jsou doložené řezy AI přehledu. | [Nápověda přehledu](https://support.google.com/webmasters/answer/16984139?hl=en), „Choosing metrics“, „Choosing dimensions“ a „Search type“. Podmínka srovnatelných filtrů je v článku zachována. |
| Součet řádků a celek za službu | Článek správně omezuje 1,04 % na uvedené dva řádky a vysvětluje, proč výsledek nemusí odpovídat grafu za celou službu. | [Nápověda AI přehledu](https://support.google.com/webmasters/answer/16984139?hl=en), „Reading the chart and table“, výslovně potvrzuje agregaci podle služby nebo stránky a obvyklé omezení tabulky. [Nápověda k nesrovnalostem](https://support.google.com/webmasters/answer/17010575?hl=en) vysvětluje příčiny rozdílu. |
| API a historie | Datum 9. 12. 2026, historie od 18. 5. 2026 a absence jednotlivých dotazů i průměrné pozice jsou doložené. | [Oznámení rozšíření API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms), „Generative AI performance data in the Search Analytics API“. Článek nenutí datum oznámení jako počátek měření a nepřisuzuje starému exportu nový obsah. |
| Skupiny dotazů | Detailní report, tematické skupiny v Insights a jejich postupné zpřístupňování jsou odlišeny správně i ve FAQ. | [Prosincové oznámení](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), „Search generative AI query groups and impression share“. Článek nepopisuje podíl zobrazení ani jeho pásma, proto nemusí doplňovat podmínky tohoto jiného ukazatele. |
| Dvojí započítání | Varování nesčítat AI kliknutí s celkovými Web kliknutími je opodstatněné. | [Nápověda AI přehledu](https://support.google.com/webmasters/answer/16984139?hl=en), „More about the data“, vymezuje vztah k hlavnímu přehledu. |
| Kliknutí, relace a objednávky | Rozlišení událostí a zákaz dělit všechny objednávky jen AI kliknutími jsou metodicky správné. Samotné společné zobrazení dat ani vstupní stránka nedokládají individuální přiřazení objednávky. | [Společné používání Search Console a Analytics](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console) vysvětluje odlišný sběr a výpočty; [samostatná nápověda GA4](https://support.google.com/analytics/answer/19061024?hl=en) potvrzuje samostatnost AI metrik. |
| Interpretace a další práce | Článek formuluje obsahovou úpravu jako hypotézu a nepřisuzuje samotnému CTR důkaz příčiny. Doporučení hledat trvalejší výkon a analyzovat stránky s vyšším CTR skutečně pochází z Googlu. | [Průvodce pro generativní vyhledávání](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide#measure-visibility-in-generative-ai-features-with-search-console), oddíl o měření. |

## Nezávisle hledané protidůkazy

1. **Možnost rozlišit AI návštěvy přímo na webu.** Nová [dokumentace identifikace návštěv z Googlu](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) popisuje parametr `googsrc=ai-uk` pro organické odkazy z AI funkcí při návštěvě uživatele ve Spojeném království. Je to relevantní výjimka proti paušálnímu tvrzení, že AI původ nejde v analytice rozpoznat nikdy. Posuzovaný článek takový paušální zákaz netvrdí: omezuje závěr na to, co samo umožňuje porovnání souhrnů Search Console a GA4 či shoda vstupní stránky. Výjimka jeho konkrétní věty nevyvrací. Není nutné rozšiřovat tento český článek o implementační britský postup.

2. **Existence nových skutečných benchmarků.** [Analýza 52 webů v Search Engine Land z 7. 12. 2026](https://searchengineland.com/what-new-google-ai-search-click-data-reveals-503744) potvrzuje, že nové klikové údaje už lze analyzovat, ale současně ukazuje výrazný vliv skladby webů, obsahu a jmenovatele. Nevyvrací FAQ, podle kterého neexistuje jedno univerzální „dobré CTR“ pro každý web. Není důvod nahradit modely klientskými čísly ani do článku přidávat souhrnné procento z tohoto výběru jako normu.

3. **Zastaralý stav API v sekundárních článcích.** [Text Tin z 1. 12. 2026](https://tin.computer/blog/google-search-console-generative-ai-clicks) při svém tehdejším ověření ještě popisuje AI metriky jako dostupné jen v rozhraní. Novější [primární oznámení z 9. 12.](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) tento stav mění. Posuzovaný článek používá novější stav správně; starší sekundární stránka není důvod tvrzení o API zpochybnit.

## Výpočty, SEO a čtenářská hodnota

- **Aritmetika:** 200 / 10 000 = 2 %; 150 / 5 000 = 3 %; změna je +1 procentní bod a relativně +50 %, zatímco kliknutí klesají o 25 %. Souhrn druhé tabulky je 95 / 9 100 × 100 = 1,043956… %. Prostý průměr 3 % je chybně a článek jej tak i označuje. Dodatečné kliknutí při 100 zobrazeních mění CTR o jeden procentní bod. Vše ověřeno výpočtem.
- **Původ čísel:** Obě tabulky jsou výslovně modelové. Text je nepředkládá jako důkaz výkonu webu či klienta. Neobsahuje zakázaná klientská výkonová čísla.
- **SEO:** `seoTitle` má 50 znaků a začíná klíčovým názvem Search Console. `description` má 140 znaků. Délka H1 nebyla zaměňována za délku SERP titulku. Slug je přiměřený, H2 postupují od novinky k interpretaci a akci; všechny mají požadované zvýraznění. Relevantní produktový interní odkaz je přítomen. Další odkazy by byly redakční volbou, nikoli podmínkou správnosti.
- **Citovatelnost:** `answer` má 50 slov, začíná samostatným věcným vymezením a uvádí datum i zásadní hranici metrik. Úvod těla srozumitelně předvádí hlavní past a v prvních přibližně 100 slovech ji propojuje s novými metrikami. FAQ odpovídá na praktické otázky a nevytváří slib úplného seznamu AI dotazů či univerzálního benchmarku.
- **Skutečná hodnota:** Článek čtenáři dává dva samostatně použitelné výpočty, brání dvojímu započítání a přehnanému přiřazení tržeb a končí proveditelným malým plánem vyhodnocení. Varování jsou navázaná na konkrétní chyby, nikoli jen obecné výzvy k opatrnosti. Další statistiku k naplnění účelu nepotřebuje.
- **Aktuálnost a jazyk:** Prosincové termíny jsou ukotveny konkrétním datem roku 2026. Terminologie je vysvětlená, není přítomná manipulativní naléhavost ani garance výsledku. Značka Sniper Design zůstává nesklonná.

## CTA a meze auditu

Celý závěrečný odstavec na řádku 134 odpovídá aktuálnímu `../src/content/pages/audit.ts`: jednorázová technická a obsahová připravenost, kanonický název **Audit AI viditelnosti**, **3 600 Kč bez DPH**, prioritní seznam úprav, **30 minut online konzultace** a výstup **do pěti pracovních dní od předání přístupů do Search Console a Analytics**. Formulace neslibuje implementaci měření, průběžný monitoring ani přiřazení objednávek. Návaznost na výběr stránek k práci je přirozená a cena není v nadpisu ani v textu odkazu.

Nebyl prováděn build, kontrola vykreslené stránky ani přihlášeného rozhraní. Verdikt se týká samostatně posouzeného textu se shora uvedeným SHA-256. Článek ani jiné projektové soubory nebyly upraveny; vytvořen byl pouze tento auditní výstup.
