VERDIKT: **OPRAVIT PŘED PUBLIKACÍ.**

Audit k 30. 11. 2026: pouze věcná správnost, aktuálnost a úplnost opravy FAQ/HowTo ve všech 15 dodaných článcích. Posouzeny významové změny v `zmeny.diff` i zbývající zmínky v celých článcích, včetně frontmatteru, tabulek a vlastností komponent. Výsledek: **3 nálezy [BLOCKER], 3 [WARNING], 1 [TIP]**. Články ani vstupní podklady nebyly změněny; web nebyl použit.

Hlavní data oprav jsou doložená. Verdikt vyvolávají zbývající doporučení HowTo, nepodložené tvrzení o rozhraní Search Console a nová odpověď, která při vysvětlování účasti ve funkcích s AI vynechává podstatné podmínky Googlu.

**1. [BLOCKER] Konec FAQ výsledků je zaměněný za datum odebrání typu zobrazení v Search Console; stav UI není ověřený.**

Místo: `clanky/aeo-optimalizace-v-praxi.mdx:38`:

> „Typ zobrazení pro doporučené úryvky v Search Console není a u FAQ skončil 7. května 2026 — tyhle dvě věci se zjišťují ruční kontrolou SERP.“

Související místo: `clanky/aeo-optimalizace-v-praxi.mdx:337–340`, zejména pokyn „Co v Search Console nehledejte“ a „odpovídající typ zobrazení je vyřazený“.

Datum 7. 5. 2026 dokládá konec FAQ výsledků ve Vyhledávání, nikoli odebrání ovládacího prvku nebo reportovací dimenze. Research odděluje konec výsledků, ohlášené červnové odebrání podpory a neznámé skutečné datum provedení. Navíc je vrstva UI prázdná: článek nesmí formulovat ověřený současný stav obrazovky. Ruční kontrola SERPu také nenahrazuje historickou reportovací dimenzi FAQ, které už podle dokumentace nemají být zobrazované. Jde o zbytek vady mimo vlastní náhrady diffu, relevantní pro Z17.

Zdroj: `zdroje/google-changelog-search-updates.txt:392–395`; `zdroje/research-konec-faq-rich-results-2026-10-11.md:27–30,35,50`; prázdná vrstva rozhraní také v `zaznam-bloku.md:12`. Dohledatelné odkazy: [changelog Googlu](https://developers.google.com/search/updates#faq-deprecation), [dokumentace reportovacích dimenzí](https://support.google.com/webmasters/answer/17011259). Jde o dokumentaci, nikoli doklad z UI.

Konkrétní nové znění dotčené části odpovědi na ř. 38:

> „Doporučené úryvky sledujte opakovanou ruční kontrolou výsledků vyhledávání. FAQ rozšířené výsledky podle changelogu Googlu skončily 7. 5. 2026. Datum skutečného odebrání jejich typu zobrazení ze Search Console nemáme ověřené; z data konce výsledků ho nelze odvodit.“

Nové znění FAQ položky na ř. 340:

> „**FAQ rozšířené výsledky** — podle changelogu Googlu skončily 7. 5. 2026. Nápověda řadí jejich reportovací pole mezi vyřazená; současný stav rozhraní Search Console jsme neověřovali.“

Nadpis nad tímto seznamem upravit na „Co lze doložit o měření doporučených úryvků a FAQ“, aby z dokumentační informace nevznikal pokyn založený na neověřeném UI.

**2. [BLOCKER] HowTo zůstalo mezi typy doporučenými k nasazení.**

Místo: `clanky/geo-optimalizace.mdx:195–201`:

> „Tři typy schema, které stojí za to mít:“
>
> „HowTo | — | rozšířené výsledky Google ukončil 13. 9. 2023; postup pište jako viditelný číslovaný seznam“

Nový řádek tabulky má správné datum, ale zůstal pod výslovným doporučením mít všechny tři typy. Čtenář tak současně dostává doporučení nasadit HowTo a informaci o konci jeho rozšířených výsledků. To je nedokončená oprava stejné vady, nikoli výhrada ke stylu nadpisu. Zdroj nedokládá jiný přínos HowTo, který by doporučení v tomto návodu odůvodňoval.

Zdroj: `zdroje/google-blog-2023-08-howto-faq.txt:2151–2162`; galerie podporovaných funkcí v `zdroje/google-structured-data-gallery.txt:365–496` HowTo neobsahuje. Dohledatelné odkazy: [oznámení a zářijová aktualizace](https://developers.google.com/search/blog/2023/08/howto-faq-changes), [galerie Googlu](https://developers.google.com/search/docs/appearance/structured-data/search-gallery).

Konkrétní nové znění úvodu tabulky na ř. 195:

> „**Article, FAQPage a HowTo: použití a stav podpory ve Vyhledávání Google. Tabulka není doporučením nasadit všechny tři typy.**“

Současně v buňce „Kde použít“ u HowTo místo pomlčky uvést:

> „Kvůli rozšířeným výsledkům Googlu nenasazovat.“

Správné datum v poslední buňce ponechat. Konec podpory rozšířených výsledků zde nevykládat jako zánik samotného typu ve slovníku schema.org.

**3. [BLOCKER] Nová FAQ odpověď nahrazuje podmínky účasti v AI funkcích receptem na formát textu.**

Místo: nová odpověď v `clanky/aeo-optimalizace-v-praxi.mdx:35–36`:

> „Samotná FAQ sekce se strukturovanými daty FAQPage nestačí. […] Rozhoduje obsah: krátká odpověď 40–60 slov hned po H1, hustota faktů a srozumitelná struktura H2 a H3.“

V kontextu otázky „Stačí mi přidat FAQ sekci a FAQPage schema?“ odpověď vyvolává dojem, že doplnění uvedeného formátu řeší účast v AI funkcích. Vynechává podmínky Googlu: stránka musí být indexovaná a způsobilá k zobrazení ve Vyhledávání s úryvkem; ani splnění podmínek zobrazení nezaručuje. Rozsah 40–60 slov a umístění po H1 nejsou v dodaném zdroji požadavkem Googlu. Jde o podstatné vynechané podmínky v nové větě, proto [BLOCKER].

Zdroj: `zdroje/google-ai-features.txt:374–388,398–406`. [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).

Konkrétní nové znění celé odpovědi:

> „FAQ sekce ani FAQPage nezaručují citaci. Rozšířené výsledky FAQ podle changelogu Googlu skončily 7. 5. 2026. Pro účast stránky jako podpůrného odkazu v AI Overviews nebo AI Mode musí být stránka indexovaná a způsobilá k zobrazení ve Vyhledávání Google s úryvkem; ani to zobrazení nezaručuje. Zvláštní strukturovaná data Google nevyžaduje. Krátké odpovědi a přehledné nadpisy jsou naše doporučení pro srozumitelnost obsahu, nikoli další podmínky Googlu. Pokud FAQPage používáte, musí odpovídat viditelnému FAQ.“

**4. [WARNING] Dvě neopravené pasáže dál vydávají domnělý mechanismus zpracování FAQPage za fakt.**

Místa:

- `clanky/geo-optimalizace.mdx:203`: „Google to porovnává, neshoda = schema ignorováno.“
- `clanky/aeo-optimalizace-v-praxi.mdx:389–390`: vlastnost `fix` vyžaduje shodu „slovo od slova“ a text tvrdí „Důsledek: schema ignorováno.“

Pokyny požadují soulad s viditelným obsahem a věrné zachycení obsahu stránky. Nedokládají zde popsaný automatický textový porovnávač, požadavek doslovné shody ani jistý následek každého rozdílu. O to méně z nich lze vyvodit současné používání FAQPage po konci FAQ výsledků. Netvrdím opak, tedy že Google data neporovnává nebo vůbec nezpracovává; toto chování je v dodaných podkladech nedoložené. Nová sekce na ř. 246 AEO článku už přitom používá správné, slabší znění.

Zdroj: `zdroje/google-structured-data-policies.txt:386–406`; `zdroje/google-ai-features.txt:401–406`; omezení poznání v `zdroje/research-konec-faq-rich-results-2026-10-11.md:30,39`. [Obecné pokyny ke strukturovaným datům](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

Konkrétní nové znění pravidla v GEO článku:

> „**Klíčové pravidlo:** Pokud FAQPage používáte, označené otázky a odpovědi musejí odpovídat viditelnému FAQ a věrně zachycovat obsah stránky. Z těchto pokynů nelze vyvozovat, jak Google FAQPage po konci FAQ rozšířených výsledků využívá.“

Konkrétní nová hodnota `fix` v AEO komponentě:

> „FAQPage odvozujte z viditelných otázek a odpovědí a při změně textu aktualizujte i data. Strukturovaná data musejí věrně zachycovat obsah stránky.“

Konkrétní nové znění těla téže komponenty:

> „Při oddělené údržbě HTML a JSON-LD mohou v datech zůstat jiné nebo zastaralé odpovědi. Zkontrolujte jejich soulad s viditelným FAQ. Nesoulad s obsahem porušuje obecné pokyny Googlu; automatické ignorování při každém textovém rozdílu nemáme doložené.“

**5. [WARNING] AEO skóre dál spojuje nasazení FAQPage se šancí na citaci, přestože pro tento vztah chybí měření.**

Místo: nově upravená kritéria v `clanky/aeo-optimalizace-v-praxi.mdx:294–298`:

> „20 bodů: strukturovaná data odpovídající obsahu (Article; FAQPage jen u viditelného FAQ) […]“

Navazující interpretace v FAQ na ř. 34:

> „Skóre nad 80 znamená launch-ready — stránka má vysokou šanci na Featured Snippet i AIO citaci.“

Nahrazení HowTo nestačí: FAQPage zůstává součástí bodování, jehož výsledek je vykládaný jako vysoká šance na citaci. Označení „vlastní“ neopravňuje k takové predikci. Z16 obsahuje měření výskytu dat v kódu, nikoli měření jejich vlivu na citace. Není doloženo, že FAQPage zvyšuje šanci, ale ani že má nulový účinek. Není třeba shánět nebo odhadovat nové procento; stačí omezit interpretaci vlastního kontrolního seznamu.

Zdroj: `zaznam-bloku.md:13–14`; `zdroje/research-konec-faq-rich-results-2026-10-11.md:36–39`; `zdroje/google-ai-features.txt:381–406`. [Dokumentace AI funkcí Googlu](https://developers.google.com/search/docs/appearance/ai-features).

Konkrétní nové znění bodovaných kritérií:

> „20 bodů: použitá strukturovaná data jsou syntakticky platná a odpovídají viditelnému obsahu. Samotná absence FAQPage body nesnižuje.“
>
> „10–15 bodů: použitá strukturovaná data obsahují neaktuální údaje nebo neodpovídají viditelnému obsahu.“
>
> „0–5 bodů: použitá data jsou neplatná nebo zásadně zkreslují obsah stránky.“

K této dimenzi doplnit:

> „Jde o interní kontrolu správnosti použitých dat, nikoli o měření pravděpodobnosti citace.“

V odpovědi na ř. 34 nahradit větu o vysoké šanci:

> „Skóre nad 80 znamená splnění většiny položek našeho interního kontrolního seznamu. Z tohoto skóre nelze určit pravděpodobnost doporučeného úryvku ani citace v AI Overviews.“

**6. [WARNING] Důvod pro ponechání klientské pasáže v `aio-strategie` obstojí jen částečně.**

Místo: `clanky/aio-strategie.mdx:327–330`, pod „Reálné výsledky v praxi“:

> „[…] vidíme typický sled aktivit […] Měsíc 2–3 — pokrytí FAQPage schematem z desítek na vyšší desítky % […] Měřitelný posun: růst výskyt v AIO […]“

Historický popis nasazení FAQPage není sám o sobě věcná chyba a není důvod ho zpětně přepisovat na nasazení něčeho jiného. Pasáž také správně upozorňuje na nemožnost izolovat dopad. Formulace „vidíme typický sled“ v příkladu postupu z L1 na L3 ale stále může působit jako současný vzor pro čtenáře. Samotné interní rozhodnutí „je to popis, ne doporučení“ v `zaznam-bloku.md:24` se do článku nepropsalo. Doporučuji výslovně oddělit zaznamenanou aktivitu od dokladu její účinnosti. Dodané Z16 klientská měření neobsahuje; neoznačuji je proto za ověřený doklad účinku FAQPage.

Zdroj: vlastní kontext článku na ř. 327–330; `zaznam-bloku.md:13–14,24`; `zdroje/research-konec-faq-rich-results-2026-10-11.md:39`. Pro samostatný přínos FAQPage zde konkrétní doložitelný zdroj nemáme, proto ho nepožaduji doplnit.

Konkrétní nové znění dotčeného úseku:

> „V popisovaných klientských projektech patřilo k aktivitám ve 2.–3. měsíci i rozšíření FAQPage a doplnění krátkých odpovědí na hlavní stránky. Jde o popis provedených prací, nikoli o současné doporučení rozšiřovat FAQPage kvůli AI. Pozorovaný vývoj po souběžných úpravách nedokládá samostatný přínos FAQPage pro citace ani návštěvnost.“

Ostatní popis prací a upozornění na limity atribuce mohou zůstat. Žádné datum klientských projektů nevymýšlet.

**7. [TIP] U dvou nových formulací přesněji odlišit výsledek rešerše od úplného přehledu dokumentace.**

Místa:

- `clanky/geo-optimalizace.mdx:200`: „přínos pro AI nedokumentuje“.
- `clanky/jak-strukturovat-pillar-content.mdx:201`: „přínos pro porozumění obsahu nebo pro AI Google nedokumentuje“.

Tyto věty netvrdí nulový účinek, takže je za takové tvrzení neoznačuji. Přesnější je ale přiznat rozsah ověření: podklady zaznamenávají nenalezený doklad, nikoli prokázanou absenci veškeré dokumentace Googlu.

Zdroj: `zdroje/research-konec-faq-rich-results-2026-10-11.md:30,39` a vrstva „Nelze ověřit“ v `zaznam-bloku.md:14`.

Konkrétní náhrada příslušné části obou vět:

> „V ověřených podkladech jsme nenašli doklad, že Google FAQPage používá pro porozumění obsahu nebo pro funkce s AI.“

**Vyhodnocení podmínek a vědomě ponechaných míst**

Tabulka podmínek **nechybí**: je v `zdroje/research-konec-faq-rich-results-2026-10-11.md:43–56`. Záznam aktuálního bloku nemá vlastní stejně podrobnou tabulku, ale podklady ji dodávají.

- FAQ 2023: primární zdroj na ř. 2168–2169 váže změnu na známé autoritativní vládní a zdravotnické weby a u ostatních mluví o konci pravidelného zobrazování. V opravovaných článcích není nová historická věta, která by tuto výjimku měnila na zákaz pro všechny weby už v roce 2023. Nové věty o úplném konci v květnu 2026 jsou jiná, doložená událost.
- HowTo 2023: srpnové omezení se týkalo mobilů, od 13. 9. 2023 skončilo zobrazování i na počítačích; oznámení aktualizace je ze 14. 9. 2023. Nové stručné věty o celkovém konci 13. 9. 2023 jsou správné a nemusí pokaždé opakovat celou časovou osu. Pro dřívější desktopové zobrazování zdroj navíc požadoval odpovídající data v mobilní verzi webu (`google-blog-2023-08-howto-faq.txt:2173–2174`); články je nově nedoporučují obnovovat.
- Viditelnost a věrnost obsahu jsou dvě související podmínky. Formulaci „FAQPage jen u viditelného FAQ“ lze přijmout jako omezení použití, ne jako slib, že pouhá existence libovolného FAQ stačí. Nezaměňovat ji za tvrzení o automatickém doslovném porovnávání, viz nález 4.
- Příklady dotazů v `clanky/aeo-optimalizace-v-praxi.mdx:186,200` („Jak přidat FAQ schema“, „FAQPage schema vs HowTo schema“) **mohou zůstat**. Ilustrují druh otázky; samy netvrdí, že HowTo výsledky fungují nebo že je vhodné tuto techniku nasadit.

**Rozsah kontroly Z17**

| Článek | Výsledek v rozsahu FAQ/HowTo |
|---|---|
| `aeo-optimalizace-v-praxi` | Dořešit nálezy 1, 3, 4 a 5. |
| `ai-search-trendy-cesko-2026` | Tři náhrady FAQPage za obsahové FAQ bez dalšího nálezu této vady. |
| `ai-seo-audit` | Opravená položka FAQPage odpovídá zdrojům. |
| `ai-seo-zdarma` | Odstraněná domnělá podmínka pro AI; viditelné FAQ upřesňuje i ř. 110. |
| `aio-strategie` | KPI a plány opravené; zpřesnit klientský příklad, nález 6. |
| `caste-chyby-v-seo-2026-update` | FAQPage bez slibu porozumění, HowTo z doporučených typů odstraněno. |
| `chatgpt-seo` | FAQPage odstraněno; formulace „dokumentaci jsme nenašli“ přiměřeně omezuje jistotu. |
| `geo-optimalizace` | Dořešit nálezy 2 a 4, zpřesnění 7. |
| `jak-ai-cituje-zdroje` | Z checklistu odstraněn slib extrakce pomocí FAQPage. |
| `jak-strukturovat-pillar-content` | Doporučení HowTo odstraněna i z vlastnosti komponenty; zpřesnění 7. |
| `local-seo-cesko-2026` | Popisek odkazu už neslibuje účinek FAQ dat ve voice search. |
| `perplexity-seo` | HowTo už není doporučený typ k nasazení; nová položka rozlišuje obsahové kroky od dat. |
| `produktove-stranky-pro-ai` | Nová položka nevyvozuje citace z FAQPage, správně uvádí konec FAQ výsledků. |
| `seo-audit-co-kontrolovat` | Odstraněna způsobilost FAQ/HowTo i tvrzení o porozumění prostřednictvím FAQPage. |
| `seo-nastroje-2026` | Správná data úplného ukončení místo neurčitého „omezení“. |

Tato tabulka není schválením ostatních tvrzení v článcích. Obecné výroky o strukturovaných datech vyjmenované v `zaznam-bloku.md:36–42` ani starší lhůty výsledků AEO nejsou hodnocené jako nesplnění tohoto bloku. Stejně tak nebyla znovu ověřována starší čísla, která se na změněných řádcích pouze opakují bez významové změny.

**Nejasnosti a meze podkladů**

Chybí přímé doklady z rozhraní, aktuální zdrojový kód a build webu i klientská měření. Tvrzení z vrstvy „Měření“ beru jako dodaný záznam, nikoli jako vlastní reprodukované měření. Přímo načtené soubory dokládají stav dokumentace k datu dodání; neprokazují skutečné datum provedení změn v UI nebo API. Z nenalezené dokumentace nevyvozuji nulové používání FAQPage Googlem nebo AI asistenty.

**Co je v pořádku**

Základní oprava má správný směr: FAQ výsledky končí podle changelogu 7. 5. 2026, HowTo podle zářijové aktualizace 13. 9. 2023. Dokumentace podporuje výrok, že pro AI Overviews a AI Mode nejsou potřeba zvláštní strukturovaná data; galerie HowTo ani FAQ neobsahuje. Nová pravidla správně odkazují na viditelný obsah a většina nepodložených slibů o FAQPage byla odstraněna. Všech 15 souborů má `updated: "2026-11-30"`.
