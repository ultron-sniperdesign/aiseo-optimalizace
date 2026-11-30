# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit refreshe `clanek.mdx`, stav k **30. 11. 2026**, kolo 1: věcná správnost a aktuálnost. Výsledek: **7 nálezů [BLOCKER] a 7 nálezů [WARNING]**. Některé nálezy mají více výskytů; oprava jednoho odstavce nestačí, pokud vadné tvrzení zůstane v samostatné odpovědi nebo tabulce.

Ověřeno pouze proti dodaným souborům. Web nebyl použit, článek ani research nebyly změněny. Doklad z dokumentace, sekundární zpráva, pozorování rozhraní a měření jsou posuzovány odděleně. Chybějící doklad není důkazem nulových plateb ani nedostupnosti služby.

## Nálezy [BLOCKER]

### 1. Popis dashboardu Cloudflare nemá doklad z rozhraní

**Místo a citace:** `clanek.mdx:58`: „Nabídky vydavatel vidí v dashboardu Cloudflare v části Monetize → Pay Per Use.“

**Vada:** Jde o konkrétní tvrzení o obrazovce a navigaci. `research.md:15` výslovně uvádí, že autor dashboard neviděl; řádek rozhraní je prázdný. Blog může doložit popis služby jejím provozovatelem, ale podle pravidel tohoto kola nesmí nahradit ověření UI. Nestačí přidat „podle Cloudflare“ a ponechat návod na obrazovku.

**Doklad:** `research.md:13–15`; `zdroje/cf-blog-pay-per-use-2026-09-30.txt:19–20`, [blog Cloudflare Pay Per Use](https://blog.cloudflare.com/pay-per-use/).

**Konkrétní nové znění pravé buňky:**

> Beta od 30. 9. 2026. Podle Cloudflare probíhá spolupráce přímo s každým kupcem a se zapojenými vydavateli; oznámení kupce nejmenuje. Dostupnost pro všechny vydavatele z něj nelze určit.

Větu o dashboardu odstranit. Funkční princip přijmout/odmítnout nabídku může zůstat v levé buňce, protože jej dokládá oznámení a není to popis obrazovky.

### 2. Panel Search Console je popisován bez vlastního ověření UI

**Místa a citace:**

- `clanek.mdx:60`: „odhad výdělku ukazuje zvláštní panel v Search Console“;
- `clanek.mdx:126`: „v Search Console přibude panel s měsíční částkou a historií; jak se částka počítá, podle Digiday neukazuje“.

**Vada:** Autor rozhraní neviděl. Druhý výskyt sice stojí pod uvedením sekundárního zdroje, ale zadání tohoto kola výslovně zakazuje tvrzení o obsahu obrazovky při prázdné vrstvě UI. Navíc „přibude“ zní jako oznámená budoucí změna pro čtenáře, zatímco zpráva popisuje omezený pilot a přístup jeho účastníků. Dubnový článek obsahuje pouze tehdejší domněnky a přiznává, že podobu reportu nezná.

**Doklad:** `research.md:15`; `zdroje/ser-2026-09-14-ai-contribution-pilot.txt:17–29`, [SER 14. 9. 2026](https://www.seroundtable.com/google-al-contribution-pilot-42076.html); `zdroje/ser-2026-04-13-ai-contribution-report.txt:16–18`, [SER 13. 4. 2026](https://www.seroundtable.com/google-search-console-ai-contribution-41153.html).

**Konkrétní nové znění pravé buňky na ř. 60:**

> Podle Digiday, citovaného Search Engine Roundtable 14. 9. 2026, Google oslovuje vybrané weby a program označil za pilot v rané fázi. Podmínkou zahájení výdělku je přijetí podmínek programu.

**Konkrétní nové znění bodu na ř. 126:**

> **Co nelze nezávisle ověřit:** rozhraní pilotu jsem neviděl. Podle zpráv Digiday a The Information citovaných Search Engine Roundtable není účastníkům jasné, jak Google výplaty počítá.

Odstranit popis panelu, jeho polí a navigace; nepřidávat jiný popis UI z nápovědy.

### 3. Dostupnost Monetization Gateway je zúžena na USA, ale chybí další skutečné vstupní podmínky

**Místa a citace:**

- `clanek.mdx:4`: „Monetization Gateway jen pro firmy z USA“;
- `clanek.mdx:23`: „do uzavřené bety Monetization Gateway se mohou zapojit jen kupující a prodávající z USA“;
- `clanek.mdx:59`: „Uzavřená beta od 30. 9. 2026. […] musí být kupující i prodávající z USA“;
- obdobné zkratky v `clanek.mdx:95`, `176`, `203`.

**Vada:** Sídlo v USA není dostačující kvalifikace pro vstup. Eligibility vyžaduje další vlastnosti účtu a zóny. Právě tabulka dostupnosti a praktický odstavec mají čtenáři umožnit posoudit, zda službu může použít; bez těchto podmínek dávají neúplnou odpověď. Krátká odpověď a druhá tabulka navíc u Gateway vynechávají i uzavřenost bety. Doklad mluví o kupujících a prodávajících, nikoli o ověřeném omezení pouze na „firmy“.

**Doklad:** `zdroje/monetization-gateway_eligibility.txt:22–41`, [Cloudflare Eligibility](https://developers.cloudflare.com/monetization-gateway/eligibility/); `zdroje/cf-docs-monetization-gateway.txt:5–8`, [dokumentace Gateway](https://developers.cloudflare.com/monetization-gateway/). Řádek `research.md:36` zachycuje jen část podmínek.

**Konkrétní nové znění podrobné informace o dostupnosti, např. za tabulkou:**

> Monetization Gateway je v uzavřené betě pro způsobilé kupující a prodávající se sídlem v USA. Prodávající musí přijmout podmínky služby, mít uloženou platební kartu a ověřený e-mail, účet starší než 60 dní a projít bezpečnostními kontrolami účtu. Zóna musí být vedena přes proxy Cloudflare, být starší než 30 dní a projít bezpečnostními kontrolami zóny. Samotné sídlo v USA přístup nezaručuje.

**Náhrada krátkých výskytů na ř. 4, 95, 176 a 203:**

> Monetization Gateway je v uzavřené betě pouze pro způsobilé kupující a prodávající z USA; platí také podmínky účtu a zóny.

Na ř. 23 a 59 rovněž uvést způsobilost a další podmínky; úplný seznam stačí uvést jednou v souvisejícím vysvětlení, nikoli opakovat v každé větě.

### 4. Pay Per Crawl: „přes Stripe“ vynechává podmínky skutečné výplaty

**Místa a citace:** `clanek.mdx:27`: „U Pay Per Crawl vyplácí Cloudflare přes Stripe na bankovní účet“; `clanek.mdx:57`: „výplaty posílá přes Stripe“; obdobně `clanek.mdx:97`.

**Vada:** Nestačí libovolný existující účet Stripe. Je nutný samostatný účet Cloudflare Stripe Connect vytvořený pro tuto funkci; dosavadní účty nejsou kompatibilní. Propojení nastavuje administrátor nebo superadministrátor. Výplaty jsou měsíční způsobilým vydavatelům, podléhají vypořádacím lhůtám a minimálním limitům. V článku o možnosti výdělku jde o podmínky, které mění význam očekávaného příjmu, nikoli o nepodstatný detail nastavení.

**Doklad:** `zdroje/ai-crawl-control_features_pay-per-crawl_use-pay-per-crawl-as-site-owner_manage-payouts.txt:37–67`, [Cloudflare Manage payouts](https://developers.cloudflare.com/ai-crawl-control/features/pay-per-crawl/use-pay-per-crawl-as-site-owner/manage-payouts/). `research.md:37` je v tomto bodě neúplný.

**Konkrétní nové znění v podrobné pasáži o výplatách:**

> U Pay Per Crawl vyplácí Cloudflare měsíčně na bankovní účet prostřednictvím samostatného účtu Cloudflare Stripe Connect. Existující účty Stripe pro tuto funkci použít nelze; propojení zřizuje administrátor nebo superadministrátor. Výplata je podmíněna řádným stavem účasti vydavatele, vypořádacími lhůtami a minimálním limitem výplaty.

V tabulkách použít alespoň „měsíčně přes samostatný účet Cloudflare Stripe Connect, s podmínkami a limity výplat“. Neuvádět konkrétní výši limitu: dodaný zdroj ji neobsahuje.

### 5. Pay Per Crawl: platba neplatí pro libovolného robota a každé stažení bez výjimek

**Místo a citace:** `clanek.mdx:57`: „robot platí za každé stažení stránky. Vydavatel nastaví jednu cenu pro celou zónu“.

**Vada:** Jedna cena se vztahuje na roboty s akcí Charge, nikoli automaticky na všechny roboty. Chybové odpovědi se neúčtují a některé cesty jsou vždy bezplatné. Blokace přes WAF nebo Bot Management má přednost před zpoplatněním: zaplacení samo takovou blokaci nepřekoná. To je podstatné zvlášť v článku, který současně radí s blokováním.

**Doklad:** `zdroje/ai-crawl-control_features_pay-per-crawl_faq.txt:24–42`, [Cloudflare Pay Per Crawl FAQ](https://developers.cloudflare.com/ai-crawl-control/features/pay-per-crawl/faq/); `zdroje/ai-crawl-control_features_pay-per-crawl_what-is-pay-per-crawl.txt:36–42`, [What is Pay Per Crawl](https://developers.cloudflare.com/ai-crawl-control/features/pay-per-crawl/what-is-pay-per-crawl/).

**Konkrétní nové znění levé buňky:**

> Placení za přístup: pro roboty nastavené na Charge platí jedna cena za úspěšné placené stažení v dané zóně. Cloudflare je Merchant of Record a zajišťuje výplaty přes samostatný účet Stripe Connect.

**Doplnění za tabulku:**

> Chybové odpovědi se u Pay Per Crawl neúčtují. Bezplatné zůstávají cesty /robots.txt, /sitemap.xml, /security.txt, /.well-known/security.txt a /crawlers.json. Blokace robota přes WAF nebo Bot Management má před zpoplatněním přednost.

### 6. Pay Per Use: ověřený robot nemá automaticky povolený přístup a úplnost hlášení je smluvní povinnost

**Místa a citace:** `clanek.mdx:83`: „AI firma stránky prochází jako ověřený robot, užití hlásí zpětně přes rozhraní API“; `clanek.mdx:64`: „stojí na tom, že kupec užití poctivě nahlásí“.

**Vada:** Zdroj podmiňuje procházení a indexaci povolením v nastavení vydavatele. Ověření identity robota samo přístup nepovoluje a účast v programu neruší řízení přístupu. U self-reportingu současně chybí, že úplné hlášení vyžadují podmínky programu: nejde jen o nesmluvní očekávání poctivosti. Článek správně uvádí self-reporting i podmínky dalšího použití, ale tyto dvě podmínky opomíjí.

**Doklad:** `zdroje/cf-blog-pay-per-use-2026-09-30.txt:13`, `19–20`, `29`, [blog Cloudflare Pay Per Use](https://blog.cloudflare.com/pay-per-use/); `research.md:35` neuvádí výslovně zachování přístupových omezení ani povinnost úplného hlášení.

**Konkrétní nové znění na ř. 83:**

> Podle Cloudflare se AI firma u Pay Per Use identifikuje jako ověřený robot a obsah může procházet a indexovat jen tehdy, pokud to vydavatel svým nastavením dovolí. Užití hlásí sama přes API; úplné hlášení vyžadují podmínky programu. Cloudflare agreguje nahlášené užití, účtuje kupci a vydavateli platí měsíčně přes připojený platební účet. Podmínky jednotlivých programů určují také dovolené použití obsahu, včetně případných omezení tréninku.

Výraz „případných“ zachovává rozdíl mezi tím, že podmínky trénink upravují, a neexistujícím obecným příslibem, že jej všechny programy zakazují.

### 7. Pilot Googlu: oslovení a příspěvek do odpovědi nejsou všechny podmínky nároku

**Místa a citace:** `clanek.mdx:23`: „Google pilotně platí jen webům, které sám osloví“; `clanek.mdx:60`: „Google platí webům, jejichž obsah podle něj významně přispěje ke vzniku odpovědi“; `clanek.mdx:128`: „Kdo se účastní: jen weby, které Google osloví.“

**Vada:** Citovaná nápověda vyžaduje přijetí Program Terms k zahájení výdělku. Oslovení ještě není přijetím programu ani nárokem na platbu. Samostatná tabulka rovněž neuvádí výslovně hranici fáze generování: potvrzení faktů nebo odkaz po vytvoření odpovědi samy nestačí. Odstavec na ř. 125 tuto hranici správně uvádí, ale věta v tabulce by neměla působit jako obecné pravidlo placení za citace.

**Doklad:** `zdroje/ser-2026-09-14-ai-contribution-pilot.txt:19–25`, [SER 14. 9. 2026](https://www.seroundtable.com/google-al-contribution-pilot-42076.html); rovněž `zdroje/ser-2026-09-30-ai-contribution-pilot-01-percent.txt:26–31`. Podmínka přijetí Program Terms chybí i v `research.md:38`. Primární text Googlu z 18. 6. 2026 tyto platební podmínky nedokládá.

**Konkrétní nové znění levé buňky na ř. 60:**

> Podle nápovědy citované Digiday přes Search Engine Roundtable mohou zapojené weby po přijetí podmínek programu získávat platby za významný příspěvek obsahu během generování odpovědi v Gemini, Přehledu od AI nebo režimu AI. Pouhé potvrzení faktů či odkaz přidaný po vytvoření odpovědi se nepočítají.

**Konkrétní nové znění první věty bodu na ř. 128:**

> **Kdo se účastní:** podle zprávy Digiday Google oslovuje vybrané weby; k zahájení výdělku je nutné přijmout podmínky programu.

Stejnou podmínku doplnit do samostatné FAQ odpovědi na ř. 23. Ve zkrácených shrnutích používat „zapojeným osloveným webům podle podmínek programu“, nikoli formulaci naznačující platbu automaticky po oslovení.

## Nálezy [WARNING]

### 8. „Kontroluje jen“ je silnější výrok, než uvádí Cloudflare

**Místo a citace:** `clanek.mdx:64`: „Cloudflare podle oznámení kontroluje jen to, že nahlášené užití patří přihlášenému vydavateli.“

**Vada:** Oznámení říká, že Cloudflare přiřazení kontroluje. Neříká, že jde o jedinou kontrolu, kterou Cloudflare provádí. Nedoložená nezávislá kontrola úplnosti hlášení neprokazuje neexistenci všech dalších kontrol. Stejné nepodložené „jen“ je v `research.md:35`.

**Doklad:** `zdroje/cf-blog-pay-per-use-2026-09-30.txt:29`, [blog Cloudflare](https://blog.cloudflare.com/pay-per-use/).

**Konkrétní nové znění:**

> Cloudflare podle oznámení kontroluje, zda každé nahlášené užití odpovídá zapojenému vydavateli. Užití hlásí kupec sám a podmínky vyžadují úplné hlášení; způsob nezávislého ověřování jeho úplnosti oznámení nepopisuje.

### 9. Údaj pod 0,1 % je zobecněn z několika webů na celou skupinu

**Místa a citace:**

- `clanek.mdx:29`: „u menších a středních webů jde o méně než desetinu procenta příjmů z reklamy“;
- `clanek.mdx:98`: „méně než desetina procenta příjmů z reklamy u menších a středních webů“;
- `clanek.mdx:129`: „podle The Information u menších a středních webů méně než desetina procenta příjmů z reklamy“.

Slabší zobecnění „u menších webů malé“ se opakuje na ř. 4, 181 a 203.

**Vada:** Zdroj uvádí „for several small to midsize blogs and websites“, tedy několik konkrétních účastníků. Není to průměr, medián ani doložené obecné pravidlo pro malé a střední weby. Samotná atribuce The Information neopravuje změnu rozsahu vzorku. Ve zdroji jsou navíc výrazně rozdílné platby. Údaj přes milion dolarů ročně je formulován jako roční výdělek či tempo, ne jako nezávisle ověřená suma již vyplacená za celý rok.

**Doklad:** `zdroje/ser-2026-09-30-ai-contribution-pilot-01-percent.txt:16–21`, zejména ř. 17 a 20, [SER 30. 9. 2026](https://www.seroundtable.com/google-ai-contribution-pilot-01-percent-42188.html).

**Konkrétní nové znění podrobné odpovědi:**

> The Information podle Search Engine Roundtable z 30. 9. 2026 uvádí zhruba stovku zapojených vydavatelů. U několika menších a středních blogů a webů měly platby činit méně než 0,1 % jejich příjmů z reklamy. Jiný zapojený vydavatel podle téže zprávy vydělává tempem přes milion dolarů ročně. Tyto údaje nejsou reprezentativním odhadem výnosu pro libovolný web a nezávisle jsem je neověřil.

**Náhrada zkratky v tabulce:**

> Podle The Information citovaného SER byly platby u několika menších a středních webů pod 0,1 % jejich příjmů z reklamy; výnosy účastníků se výrazně liší.

Krátké výskyty opravit na „podle zpráv byly u některých menších webů částky malé“. Neshánět další odhad pro český web; dodané podklady jej nedávají.

### 10. Shrnutí mění nejistotu v údaj o četnosti plateb a jistou nedostupnost

**Místa a citace:** `clanek.mdx:199`: „příjem je výjimka“; `clanek.mdx:201`: „platby jsou zatím výjimka“; `clanek.mdx:203`: „není doložený příjem ani běžně dostupný způsob nasazení“.

**Vada:** Pro četnost skutečných plateb není uveden základ ani měření; v researchi je vrstva měření prázdná. U Pay Per Use se výslovně nepodařilo určit, zda je přístup otevřen všem vydavatelům. To neznamená, že je pro běžný český web prokazatelně nedostupný. Omezení USA je doložené pro Gateway, ne pro Pay Per Use a Pay Per Crawl. Opatrný obchodní závěr je přiměřený, kategorický stav trhu doložený není.

**Doklad:** `research.md:16–17`, zejména bod 5; `zdroje/cf-blog-pay-per-use-2026-09-30.txt:39–42`, [blog Pay Per Use](https://blog.cloudflare.com/pay-per-use/). `zdroje/cf-blog-monetization-gateway-beta-2026-09-30.txt:7`, `20–58` dokládá také to, že Cloudflare veřejně popisuje produkční použití Gateway; tyto příklady však nedokládají konkrétní vyplacené částky ani výnos pro český web.

**Konkrétní náhrada věcného dovětku nadpisu:**

> co je doložené a co zatím nevíme

**Konkrétní nové znění dvou shrnujících odstavců:**

> Cloudflare nabízí tři modely v betě a u Monetization Gateway popisuje i produkční použití. Google podle sekundárních zpráv platí vybraným zapojeným webům. Veřejně doložený výnos běžného českého webu z těchto programů ale v dodaných podkladech nemám.
>
> Monetization Gateway má uzavřenou betu omezenou na způsobilé účastníky z USA a Pay Per Crawl je v uzavřené betě. U Pay Per Use oznámení neobjasňuje, zda se může zapojit každý český vydavatel. Tyto informace nestačí k plánování konkrétního příjmu.

### 11. Doložené USDC u Gateway není důkazem vyloučení stablecoinů u všech ostatních modelů

**Místo a citace:** `clanek.mdx:97`: „Stablecoin USDC jen u Monetization Gateway“. Podobně vyznívá „Stablecoin se týká Monetization Gateway“ na ř. 27.

**Vada:** U Gateway je USDC na Base doložené. U Pay Per Use je doložená měsíční výplata přes připojený platební účet, ale citované oznámení neurčuje měnu ani konkrétní platební síť. Formulace „jen“ může z absence údaje udělat kategorické vyloučení. Nelze přenášet USDC na Pay Per Use, ale nelze ani vydávat neznámý způsob vypořádání za ověřený opak. U Pay Per Crawl je bankovní výplata přes Stripe Connect doložená samostatně.

**Doklad:** `zdroje/cf-blog-pay-per-use-2026-09-30.txt:30–31`, [Pay Per Use](https://blog.cloudflare.com/pay-per-use/); `zdroje/cf-blog-monetization-gateway-beta-2026-09-30.txt:19`, [Gateway beta](https://blog.cloudflare.com/monetization-gateway-beta/); `zdroje/ai-crawl-control_features_pay-per-crawl_use-pay-per-crawl-as-site-owner_manage-payouts.txt:47–53`.

**Konkrétní nové znění:**

> U Monetization Gateway je doloženo vypořádání v USDC na Base. Pay Per Crawl vyplácí na bankovní účet přes samostatný Stripe Connect. U Pay Per Use Cloudflare uvádí měsíční výplatu přes připojený platební účet; měnu oznámení neupřesňuje.

### 12. „Vyjednávat s Googlem přes Cloudflare nejde“ není doložená technická ani obchodní nemožnost

**Místo a citace:** `clanek.mdx:107`: „Vyjednávat s ním přes cenovku nastavenou na Cloudflare nejde.“

**Vada:** Z podkladů vyplývá, že vlastní pilot Googlu nemá popsaný mechanismus určování ceny vydavatelem přes Cloudflare. Nevyplývá z nich obecná nemožnost jakékoli platby či jednání Googlu přes Cloudflare. Kupci Pay Per Use nejsou v oznámení jmenováni; z toho nelze prokázat účast ani neúčast konkrétní firmy.

**Doklad:** `zdroje/cf-blog-pay-per-use-2026-09-30.txt:16–20`, `39`; `zdroje/ser-2026-09-14-ai-contribution-pilot.txt:28–30`; `research.md:17`. [Cloudflare Pay Per Use](https://blog.cloudflare.com/pay-per-use/), [SER o pilotu](https://www.seroundtable.com/google-al-contribution-pilot-42076.html).

**Konkrétní nové znění:**

> Pilot Googlu je samostatný program. Z citovaných zdrojů nevyplývá, že by cenu v tomto pilotu určoval ceník vydavatele na Cloudflare; oznámení Pay Per Use současně neuvádí, zda je Google jeho kupcem.

### 13. Stepper nerozlišuje odpověď původního serveru a doručení obsahu kupujícímu po vypořádání

**Místo a citace:** `clanek.mdx:74`: „Platba se ověří a zdroj se vydá“ a „Cloudflare platbu ověří, váš server vrátí obsah a platba se vypořádá“.

**Vada:** Samotná posloupnost vytvoření odpovědi na původním serveru před vypořádáním odpovídá dokumentaci. Nadpis „zdroj se vydá“ ale může čtenáře vést k závěru, že kupující dostane obsah už po ověření autorizace, před vypořádáním. Dokumentace rozlišuje ověření, zpracování na origin serveru, vypořádání a až poté přijetí zdroje kupujícím. Je to technická nejednoznačnost postupu, nikoli doložená chyba celého mechanismu.

**Doklad:** `zdroje/cf-docs-monetization-gateway.txt:13–20`, [Cloudflare payment flow](https://developers.cloudflare.com/monetization-gateway/).

**Konkrétní nové znění posledního kroku:**

> **Ověření, odpověď serveru a vypořádání:** Cloudflare ověří platební autorizaci, původní server připraví odpověď a Gateway vypořádá platbu přes Coinbase x402 Facilitator v USDC na Base. Poté kupující obdrží požadovaný zdroj. U proměnné ceny původní server nahlásí skutečnou částku.

### 14. Úplná blokace přístupu není doložená záruka zmizení z AI odpovědí

**Místo a citace:** `clanek.mdx:194`: „Kdo zavře dveře úplně, nezískal vyjednávací pozici — jen zmizel z odpovědí.“

**Vada:** Jde o starší, v refreshi ponechaný faktický absolutní výrok. Dodané zdroje dokládají řízení přístupu ke zdroji a placení za jeho použití, nikoli garantované odstranění zmínek či odpovědí. Blokace nového přístupu sama nedokládá vymazání již získaných informací nebo informací dostupných jinde. Není doložený ani opačný příslib, že web po blokaci v odpovědích určitě zůstane.

**Doklad:** `zdroje/cf-blog-pay-per-use-2026-09-30.txt:13` rozlišuje přístup, indexaci a pozdější užití; `zdroje/cf-blog-monetization-gateway-beta-2026-09-30.txt:15–18` popisuje ochranu konkrétních zdrojů. [Pay Per Use](https://blog.cloudflare.com/pay-per-use/), [Gateway beta](https://blog.cloudflare.com/monetization-gateway-beta/). Žádný dodaný podklad neprokazuje tvrzený univerzální výsledek v odpovědích.

**Konkrétní nové znění:**

> Plošná blokace může omezit získávání nového obsahu i přínos robotů, kteří přivádějí návštěvy. Sama ale nedokládá, že web přestane být zmiňován v AI odpovědích, ani že provozovatel začne za přístup platit.

## Co je v pořádku

- Refresh odstranil tvrzení o aktuální čekací listině Gateway a testování Pay Per Use s pěti partnery. V auditovaném souboru tato stará tvrzení nezůstala. Oznámení z 1. 7. 2026 má proti zářijovému oznámení jen historickou hodnotu.
- Pay Per Use je správně odlišeno od placení za stažení: cenu a definici placeného užití navrhuje kupec, vydavatel nabídku přijímá nebo odmítá a hlášení dává kupec přes API. Měsíční výplatu Pay Per Use uvádí zdroj přímo.
- Pay Per Crawl je podle dodané dokumentace stále v uzavřené betě a běží vedle Pay Per Use. Jedna cena pro zónu a role Merchant of Record mají podklad; výjimky a výplatní podmínky doplňují nálezy výše.
- Uzavřená beta Gateway, omezení USA na straně kupujícího i prodávajícího a USDC na Base přes Coinbase x402 Facilitator mají primární doklad. USA se správně nepřenáší jako doložené omezení na ostatní dva modely Cloudflare.
- `clanek.mdx:121` správně rozlišuje primární vyjádření Googlu od sekundárních podrobností: text Googlu z 18. 6. 2026 pilot partnerství mimo zpravodajství nejmenuje a platby za něj neuvádí. Větu „o platbách nepsal“ je nutné nadále vztahovat k tomuto pilotu, nikoli ke všem programům v textu Googlu.
- Počty zpravodajských programů odpovídají `zdroje/google-public-policy-2026-06-18.txt:42`: News AI pilot **více než 200 publikací**, ENP **více než 5 500 evropských publikací**, News Showcase **více než 2 800 partnerů ve 33 zemích**. U ENP správně zůstává zobrazení relevantního tiskového obsahu ve Vyhledávání včetně jeho generativních funkcí. Jde o čísla, která Google uvedl 18. 6. 2026, nikoli o samostatné listopadové měření. [Primární text Googlu](https://publicpolicy.google/article/supporting-information-ecosystem/).
- U pilotu Googlu je na ř. 125 správně vysvětleno vyloučení pouhého potvrzení faktů a odkazů po vytvoření odpovědi. Zhruba stovka vydavatelů je připsána The Information přes SER; není vydávána za počet potvrzený Googlem. Bankovní výplaty a možné rozdíly kvůli daním či limitům odpovídají sekundárně citované nápovědě.
- Článek už netvrdí „nikdo neplatí“. Věta o nenalezených vyplacených částkách u Cloudflare na ř. 181 vyjadřuje mezeru v dokladech, nikoli nulové platby. Obecný odhad desítek až stovek tisíc dolarů měsíčně není vydáván za doložený výnos Cloudflare.
- Nejsou zde neukotvená „letos“ ani „příští rok“. Rozhodná data jsou uvedena konkrétně; „dnes“ je ukotveno stavem k 30. 11. 2026 na ř. 45.
- **CTA nemá zjištěný blocker:** `clanek.mdx:209` odpovídá `zdroje/audit.ts:98–100`, `239–250` a `354–356`: Audit AI viditelnosti, 3 600 Kč bez DPH, kontrola zmínek a přístupu robotů podle účelu, výstup do pěti pracovních dní od úhrady. Zbylé vlastnosti CTA a jeho styl toto kolo neposuzuje.

## Co chybí nebo je chybně zachyceno v tabulce podmínek

Tabulka v `research.md:31–39` **existuje**, ale není úplná. Konkrétní doplnění mají tyto dohledatelné podklady:

| Řádek research | Chybějící nebo vadná položka | Co přesně doplnit / opravit | Dodaný doklad |
|---|---|---|---|
| 35, Pay Per Use | Oprávnění k přístupu | Ověřený robot smí přistupovat a indexovat jen v mezích povolení vydavatele; účast neobchází jeho řízení přístupu. | `cf-blog-pay-per-use-2026-09-30.txt:13` |
| 35, Pay Per Use | Úplnost self-reportingu a rozsah kontrol | Úplné hlášení vyžadují podmínky. Zdroj uvádí kontrolu přiřazení k vydavateli, ale netvrdí, že je to jediná kontrola. Vymazat „jen“. | Tentýž soubor, ř. 29 |
| 35, Pay Per Use | Neznámá měna | Je doložen připojený platební účet, ne konkrétní měna či platební síť. Nezaměňovat neuvedené za vyloučené. | Tentýž soubor, ř. 31 |
| 36, Gateway | Způsobilost účtu a zóny | Přijetí podmínek, USA, uložená karta, ověřený e-mail, účet starší než 60 dní, bezpečnostní kontroly účtu; proxy Cloudflare, zóna starší než 30 dní a její bezpečnostní kontroly. | `monetization-gateway_eligibility.txt:22–41` |
| 37, Pay Per Crawl | Kdy se účtuje a co má přednost | Akce Charge, úspěšné odpovědi; chybové odpovědi a vyjmenované bezplatné cesty se neúčtují. WAF / Bot Management mohou přístup zablokovat i přes nastavenou cenu. | `ai-crawl-control_features_pay-per-crawl_faq.txt:26–38`; `ai-crawl-control_features_pay-per-crawl_what-is-pay-per-crawl.txt:40–42` |
| 37, Pay Per Crawl | Výplaty | Samostatný Cloudflare Stripe Connect, ne existující Stripe; propojení administrátorem/superadministrátorem; měsíční výplaty při řádném stavu účasti, vypořádací lhůty a minimální limity. | `ai-crawl-control_features_pay-per-crawl_use-pay-per-crawl-as-site-owner_manage-payouts.txt:37–67` |
| 38, pilot Googlu | Přijetí podmínek | Zahájení výdělku vyžaduje přijetí Program Terms; oslovení nestačí. | `ser-2026-09-14-ai-contribution-pilot.txt:23` |
| 38, pilot Googlu | Rozsah údaje o výdělku | Pod 0,1 % se týká několika menších a středních webů, není to typický výnos celé skupiny. | `ser-2026-09-30-ai-contribution-pilot-01-percent.txt:17–20` |
| 38, pilot Googlu | Smíšená síla zdrojů | Ve sloupci „Primární zdroj“ oddělit Google 18. 6. jako doklad existence nepojmenovaného partnerství od sekundárních dokladů plateb a podmínek. SER nepředstavovat jako primární dokumentaci Googlu. | `google-public-policy-2026-06-18.txt:43`; oba zářijové texty SER |
| 39, zpravodajské programy | Povaha News AI pilotu a datum rozsahu | Uvést platby za rozšířená práva a specializované dodání obsahu, experimentální AI funkce; všechna uvedená čísla jsou tvrzení Googlu k 18. 6. 2026. Nejde o sazebník obecného placení za AI návštěvu či citaci. | `google-public-policy-2026-06-18.txt:42` |

## Meze ověření a nejasnosti

- **Blokace tréninku z auditu 23. 11.:** v `zdroje/` nejsou odpovídající červencové oznámení o výchozím nastavení, změnový log, dokumentace z 2. 11. ani doklad pravidel Disallow / Bot Preference Sync. Soubor `cf-blog-pay-per-use-ulozeno-2026-11-23.txt` je blog Pay Per Use, nikoli zdroj těchto pravidel. `research.md` nemá pro blokaci Training řádek podmínek. Tuto část proto nelze z dodaných dat znovu potvrdit. Podle zadání respektuji předchozí audit a neoznačuji absenci těchto příloh za nově prokázanou nepravdu. Při kompletaci research doplnit přesné odkazy z předchozího auditu a rozlišit doménu s aktivním blokováním Training od pouhého omezení v robots.txt; nové doklady zde nevymýšlím.
- **Metadata Pay Per Crawl:** `research.md:13` souhrnně uvádí dokumentaci z 23. 4. 2026, ale kopie `what-is-pay-per-crawl.txt:69` má `dateModified` 2026-07-28; FAQ a Manage payouts uvádějí 2026-04-23. V research vést data jednotlivých dokumentů odděleně. Samotné zjištění uzavřené bety tím není vyvráceno.
- **Nedostupné podklady:** tisková zpráva zmiňovaná na `clanek.mdx:117` není přiložena. Nelze znovu potvrdit, co všechno autor v této zprávě hledal; pro audit stačí formulace omezená na doložené blogy a dokumentaci. Bez této přílohy případně použít: „V dodaných oznámeních a dokumentaci Cloudflare jsem podklad pro tento obecný odhad nenašel.“
- **Co zůstává neznámé:** identita kupců Pay Per Use, jejich sazby, skutečně vyplacené částky Cloudflare, obecná dostupnost Pay Per Use pro české vydavatele, účast českých webů v pilotu Googlu a nezávislé ověření jeho výplat. Nejde o důkaz, že kupci, platby či čeští účastníci neexistují. Z těchto mezer nevzniká požadavek na nové odhadnuté číslo.

V tomto kole nebyly hodnoceny délky titulků, stylistika, struktura nadpisů, slovník, citovatelnost ani marketingová podoba CTA.
