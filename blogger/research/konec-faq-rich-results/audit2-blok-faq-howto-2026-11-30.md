VERDIKT: **OPRAVIT PŘED PUBLIKACÍ.**

Audit k 30. 11. 2026, kolo 2: změněné věty a jejich bezprostřední okolí v 17 článcích podle `zmeny.diff`; navíc kontrola vypořádání prvního kola v celých dotčených souborech, včetně frontmatteru a vlastností komponent. Výsledek: **0 [BLOCKER], 10 [WARNING], 3 [TIP]**. Všech sedm nálezů prvního kola je vypořádaných. Nové výhrady se týkají především jazyka, soběstačnosti FAQ a návaznosti struktury po opravách; dva nálezy upozorňují na mezeru v dokladech u článků přidaných po prvním kole.

Web nebyl použit. Články ani podklady nebyly upraveny. Čísla řádků níže odpovídají dodaným souborům v `clanky/`, nikoli starým číslům v prvním auditu.

## Nálezy

### 1. [WARNING] AEO stále odkazuje na sedm kroků, ale viditelný základní postup má pět

**Místa:** `clanky/aeo-optimalizace-v-praxi.mdx:36`, `:74–79`, `:426`.

> „Postup v 7 krocích je níže.“
>
> „Článek, který právě čtete, je sám implementací 7 kroků: …“

Po odstranění zmínky o HowTo pro sedm kroků zůstaly dva odkazy na sedmikrokový postup. V článku je ale komponenta „Pět kroků…“ s pěti očíslovanými položkami; samostatný postup o sedmi krocích v něm není. Čtenář hledá neexistující strukturu. Nejde o návrat nálezu o fungování HowTo z kola 1, ale o návaznost textu po jeho odstranění.

**Přesná oprava:** poslední větu FAQ odpovědi na ř. 36 („Postup v 7 krocích je níže.“) vypustit bez náhrady. Odpověď zůstane obsahově úplná a nebude záviset na navigačním odkazu „níže“.

První větu odstavce na ř. 426 nahradit:

> Článek ukazuje popsané úpravy v praxi: **krátkou odpověď nahoře**, **FAQ s reálnými dotazy**, **fakta s uvedenými zdroji** a **AEO Coverage Score jako vlastní kontrolní seznam**.

Tím se zároveň odstraní nevysvětlené „framework“ v této upravované větě. Navazující výzva k ověření v Googlu může zůstat.

### 2. [WARNING] Čtyři změněné FAQ odpovědi nemají dostatečně samostatný začátek

**Místa a citace:**

- `clanky/aeo-optimalizace-v-praxi.mdx:34`: „Vlastní framework, který hodnotí AEO připravenost stránky napříč 5 dimenzemi…“
- `clanky/aeo-optimalizace-v-praxi.mdx:38`: „Ano, free výchozí stav stačí pro většinu malých webů.“
- `clanky/aio-strategie.mdx:32`: „Mix leading a lagging metrik. Leading (předstihové, sledují aktivitu)…“
- `clanky/jak-strukturovat-pillar-content.mdx:36`: „Minimum: Article JSON-LD…“

Bez otázky není v prvním případě pojmenované definované skóre, v druhém to, co lze dělat zdarma, ve třetím strategie, jejíž metriky se vybírají, a ve čtvrtém typ stránky. „Free výchozí stav“ navíc není přirozené české pojmenování způsobu měření a „framework“ bez vysvětlení odporuje zadání. Původní věcnou opravu výkladu skóre přijímám; toto je samostatná jazyková a citační výhrada.

**Přesná nová znění začátků; další věty odpovědí ponechat:**

Na ř. 34 nahradit první větu dvěma větami:

> AEO Coverage Score je náš kontrolní seznam pro posouzení připravenosti stránky na AEO. Hodnotí pět oblastí: krátkou odpověď, správnost strukturovaných dat, vhodnost pro doporučený úryvek, připravenost k citování a srozumitelnost při čtení nahlas.

Na ř. 38 nahradit první větu:

> AEO lze v základním rozsahu měřit bez placených nástrojů.

V `aio-strategie` nahradit úsek od začátku odpovědi po první dvojtečku:

> Pro AIO sledujte předstihové i výsledné metriky. Předstihové metriky sledují aktivitu:

V `jak-strukturovat-pillar-content` nahradit první větu:

> Pro pilířový článek doporučujeme strukturovaná data Article v podobě JSON-LD (headline, description, datePublished, dateModified, author, vydavatel).

### 3. [WARNING] Upravená sekce AEO stále používá nevysvětlený žargon a nadpis bez jasné pointy

**Místa:** `clanky/aeo-optimalizace-v-praxi.mdx:78`, `:240`, `:244–267`; `clanky/caste-chyby-v-seo-2026-update.mdx:155`.

> „Schema cookbook pro AEO“
>
> „Pokud markup používáte…“
>
> „samostatný HowTo markup kvůli Vyhledávání přidávat nemusíte“
>
> „FAQ schema (FAQPage JSON-LD) … takže markup nenasazujte…“

Sekce nově vysvětluje použití dat a stav ukončených výsledků, ale název „cookbook“ čtenáři nesděluje její závěr. „Markup“ je v těchto českých větách zbytečný žargon; messaging výslovně upřednostňuje „strukturovaná data“ i před „FAQPage schema“. Nejde o názvy rozhraní ani identifikátory v kódu.

**Přesná nová znění:**

- H2 na ř. 240: `## Strukturovaná data pro AEO: co použít a které výsledky Google ukončil`
- Poslední věta vlastnosti `desc` na ř. 78: „Podrobnosti najdete v sekci Strukturovaná data pro AEO: co použít a které výsledky Google ukončil.“
- H3 na ř. 244: `### FAQPage: jen k viditelnému FAQ`
- H3 na ř. 265: `### HowTo: rozšířené výsledky skončily`
- Na ř. 246 nahradit „Pokud markup používáte,“ textem „Pokud strukturovaná data FAQPage používáte,“.
- Poslední věta na ř. 267: „Postup proto pište jako viditelný číslovaný seznam kroků; strukturovaná data HowTo kvůli Vyhledávání přidávat nemusíte.“
- V `caste-chyby-v-seo-2026-update` začátek položky na ř. 155: `- **Strukturovaná data pro časté dotazy** (FAQPage v JSON-LD) — jen tam, kde je FAQ na stránce vidět.` V navazující větě nahradit „takže markup nenasazujte“ textem „takže je nenasazujte“.

### 4. [WARNING] Ve změněných odstavcích zůstaly chyby ve shodě a větné návaznosti

**Místa a citace:**

- `clanky/aeo-optimalizace-v-praxi.mdx:88`: „Obě formáty preferují obsah…“
- `clanky/aeo-optimalizace-v-praxi.mdx:275`: „Pro každý blog článek.“
- `clanky/jak-ai-cituje-zdroje.mdx:126`: „Google pro funkce s AI zvláštní strukturovaná data nevyžaduje a citaci nezaručují.“

„Formát“ je mužského rodu, „blog článek“ je nečeské přívlastkové spojení a poslední souvětí přeskakuje od podmětu Google ke strukturovaným datům bez jeho opětovného uvedení. Není třeba znovu otevírat fakta, aby se tyto věty opravily.

**Přesné opravy:**

- Na ř. 88 nahradit pouze „Obě formáty“ textem „Oba formáty“.
- První věta na ř. 275: „Pro každý blogový článek.“ Technické názvy vlastností v další větě ponechat.
- Celá hodnota `desc` na ř. 126: „Používejte jen typy odpovídající viditelnému obsahu (Article, Product, Organization). Google pro funkce s AI zvláštní strukturovaná data nevyžaduje. Samotná strukturovaná data citaci nezaručují.“

### 5. [WARNING] Nové znění OKR po výměně FAQPage za FAQ rozbilo vazbu a základ procenta

**Místo:** `clanky/aio-strategie.mdx:220–221`.

> „Key Result 1: Dosáhnout 80% pokrytí klíčových stránek FAQ sekcemi s krátkými odpověďmi
>    na top 100 stránek (z aktuálních 35 %)“

„Pokrytí klíčových stránek … na top 100 stránek“ je zdvojené vymezení stejné množiny a v této větě má chybný pád. U šablony měřitelného cíle musí být jasné, z kolika vybraných stránek se procento počítá. Hodnoty nepřeměřuji; jde o příklad cíle.

**Přesné nové znění obou řádků:**

```text
Key Result 1: Doplnit FAQ sekce s krátkými odpověďmi
   na 80 % ze 100 klíčových stránek (výchozí pokrytí: 35 %)
```

### 6. [WARNING] Viditelné FAQ a číslovaný postup jsou nově zařazené jako typ strukturovaných dat

**Místo:** `clanky/perplexity-seo.mdx:96–100`.

> `title="Strukturovaná data k nasazení"`
>
> `{ title: "FAQ a postupy", desc: "viditelné odpovědi na dotazy a číslované kroky; …" }`

Po opravě už položka nevyjmenovává jen datové typy. Nadpis komponenty ale stále říká, že všechny její položky jsou strukturovaná data k nasazení. Pro skenujícího čtenáře se tak ztrácí právě rozlišení mezi viditelným obsahem a jeho datovým popisem, které oprava zavádí. Nezpochybňuji již přijaté odstranění doporučení HowTo.

**Přesné nové znění nadpisu komponenty:**

```text
title="Strukturovaná data a viditelný obsah k ověření"
```

### 7. [WARNING] Nová věta o rozsahu reportu Search Console nemá v dodaných zdrojích odpovídající doklad

**Místo:** `clanky/seo-pro-eshopy-ai-era-2026.mdx:208` — článek přidaný až po kole 1, proto zde kontroluji i fakta změny.

> „Doporučené úryvky ani FAQ tam nehledejte: report pokrývá jen funkce s generativní AI…“

Záměna konce FAQ výsledků za stav ovládacího prvku je odstraněná. Nové vymezení konkrétního reportu však z `zdroje/` ověřit nelze: dodaný `google-ai-features.txt:409–414` popisuje zahrnutí AI výsledků do přehledu výkonu v typu vyhledávání Web. Dokument má datum poslední aktualizace 10. 12. 2025 a není dokladem rozsahu údajného novějšího samostatného reportu. Příslušná novější nápověda ani obsah odkazovaného interního článku o měření v balíčku nejsou. To nedokazuje neexistenci reportu ani nepravdivost nové věty; znamená to, že výjimečná faktická kontrola tohoto doplnění nemá potřebný podklad.

Bez další rešerše je proveditelná následující náhrada celého bodu, která zachová praktickou radu i doložené datum:

> 2. V Google Search Console sledujte výkon důležitých kategorií a produktových stránek. Doporučené úryvky kontrolujte přímo ve výsledcích vyhledávání. [FAQ rozšířené výsledky Google ukončil 7. 5. 2026](/blog/konec-faq-rich-results/).

**Podklady:** `zdroje/google-ai-features.txt:409–419`; `zdroje/google-changelog-search-updates.txt:392–395`. Nežádám odhad ani nové číslo a starší tvrzení o reportu v ostatních článcích znovu neaudituji.

### 8. [WARNING] Nově upravená věta o výchozích datech WooCommerce stále tvrdí konkrétní nedostatky bez podkladu

**Místo:** `clanky/ai-seo-wordpress.mdx:165` — článek přidaný až po kole 1, proto zde kontroluji i fakta změněné věty.

> „Spoléhat jen na výchozí WooCommerce strukturovaná data — chybí v nich autor produktu, někdy i AggregateRating.“

Odstranění „chybí FAQ“ je správné. Zbylá věta ale dál popisuje konkrétní obsah výchozího výstupu WooCommerce bez verze a podmínek, zejména pro hodnocení produktu. Dodané podklady od Googlu výchozí výstup WooCommerce nepopisují; nelze z nich potvrdit ani požadavek na „autora produktu“. Netvrdím opačný obsah výstupu. Doporučení zkontrolovat skutečná data lze formulovat bez nedoloženého seznamu jejich údajných nedostatků.

**Přesné nové znění odrážky uvnitř `Dont`:**

> - Spoléhat jen na výchozí strukturovaná data WooCommerce bez kontroly, zda odpovídají konkrétnímu produktu a viditelným recenzím.

Tato náhrada vychází z požadavku na soulad s viditelným obsahem, nikoli z odhadu chování pluginu: `zdroje/google-structured-data-policies.txt:393–406`. Samotné nové omezení FAQPage na viditelné FAQ a konec FAQ výsledků na ř. 51 a 104 podkladům odpovídají.

### 9. [WARNING] Upravená krátká odpověď AEO přesahuje zadaných 40–60 slov

**Místo:** `clanky/aeo-optimalizace-v-praxi.mdx:5`.

> „AEO (Answer Engine Optimization) upravuje obsah… Pro většinu českých webů má AEO praktičtější krátkodobý dopad než GEO…“

Odpověď začíná definicí a samostatný smysl má, ale obsahuje **61 slov** při započtení číselného rozsahu jako jednoho slova. Rozsah je v tomto zadání výslovný požadavek. Nejmenší smysluplné zkrácení je vypustit závěrečné srovnání s GEO: není nutné pro definici ani pro popis postupu. Jeho věcnou platnost zde znovu nehodnotím.

**Přesná nová hodnota `answer` — 41 slov:**

> AEO (Answer Engine Optimization) upravuje obsah tak, aby byl pro Google a další odpovídací systémy snadno extrahovatelnou odpovědí na konkrétní dotaz. Jádro postupu: krátká odpověď 40–60 slov hned po nadpisu, FAQ s reálnými dotazy, hustota faktů a měření přes Search Console.

### 10. [WARNING] V upravených ukázkách zůstaly chybně uzavřené české uvozovky

**Místa:** `clanky/aeo-optimalizace-v-praxi.mdx:156`, `:182`, `:208`.

> `…(Backlinko 2025)."`
>
> `…i přes pozici v top 10."`
>
> `…hustota faktů."`

Každá ukázka začíná českou otevírací uvozovkou `„`, ale končí rovnou ASCII uvozovkou. Jde o běžný text v těle článku, nikoli o vymezovač hodnoty vlastnosti nebo JSON. Slovník tuto kombinaci zakazuje.

**Přesná nová zakončení příslušných řádků:**

- Ř. 156: `…(Backlinko 2025).“`
- Ř. 182: `…i přes pozici v top 10.“`
- Ř. 208: `…hustota faktů.“`

Změnit jen poslední uvozovku každé z těchto tří ukázek. Rovné uvozovky ve frontmatteru, atributech a JSON příkladech nejsou tento nález.

### 11. [TIP] Nová buňka v přehledu bezplatného postupu má nejasné „je“ a špatně navazuje na záhlaví

**Místo:** `clanky/ai-seo-zdarma.mdx:56`, `:62`.

> Záhlaví: „Zdarma nezjistíte“
>
> „Že je AI odpovědi převezmou, značkování nezaručuje…“

Zájmeno „je“ může odkazovat na předchozí strukturovaná data, i když má jít o převzetí obsahu. Po záhlaví „nezjistíte“ navíc následuje věta o záruce místo přímého pojmenování limitu.

**Přesná nová hodnota `right` na ř. 62:**

> Jistotu, že AI odpovědi převezmou váš obsah — strukturovaná data to nezaručují a Google pro funkce s AI žádná zvláštní strukturovaná data nevyžaduje

### 12. [TIP] Tabulka GEO už popisuje stav podpory, ale její sloupec se stále jmenuje „Přínos“

**Místo:** `clanky/geo-optimalizace.mdx:195–201`.

> „Tři typy strukturovaných dat a jejich stav ve Vyhledávání Google:“
>
> `| Typ | Kde použít | Přínos |`

Nový úvod je dostatečně neutrální a spolu s buňkou „kvůli Vyhledávání nenasazovat“ napravuje nález kola 1. Záhlaví „Přínos“ ale po změně neodpovídá obsahu sloupce: u Article vyjmenovává údaje, u FAQPage a HowTo konec výsledků. Jde o drobnou strukturální nedotaženost, nikoli o obnovený BLOCKER.

**Přesné nové záhlaví tabulky:**

```text
| Typ | Použití | Popis dat a stav podpory |
```

### 13. [TIP] Nový mezititulek v měření AEO pojmenovává témata, ale neříká jejich pointu

**Místo:** `clanky/aeo-optimalizace-v-praxi.mdx:339`.

> „Doporučené úryvky a FAQ:“

Obsah pod ním je opravený. Pro skenování ale samotný mezititulek neodliší dvě odlišné situace: úryvky je potřeba kontrolovat, zatímco FAQ výsledky skončily. Technicky jde o tučný mezititulek, nikoli o H2, takže mu nevytýkám porušení hierarchie H2/H3.

**Přesné nové znění:**

> **Doporučené úryvky sledujte ručně; FAQ výsledky skončily:**

## Co je v rozsahu kontroly v pořádku

- Změněné věty uvádějí souhlasně konec FAQ výsledků **7. 5. 2026** a HowTo výsledků **13. 9. 2023**. Stručnější „v roce 2023“ v `perplexity-seo` není rozpor. Není nutné vkládat obě data do každého článku, který obě témata neřeší.
- Omezení FAQPage na viditelné FAQ a formulace, že Google pro funkce s AI nevyžaduje zvláštní strukturovaná data, se ve změnách nevylučují. Nenalezený doklad účinku není zaměněný za prokázaný nulový účinek.
- H3 „Dimenze 2 — Správnost strukturovaných dat (0–20)“ na ř. 294 AEO článku je prostý text a pojmenovává posuzovanou oblast srozumitelně. Chybějící FAQPage výslovně nesnižuje skóre.
- V AEO článku má nezměněný `seoTitle` **46 znaků** a `description` **137 znaků**; obě délky vyhovují zadání. Délku `title` nehodnotím. Změna klíčových slov odstranila HowTo; slugy a interní odkazy změnami neutrpěly. Ostatní nezměněná metadata nejsou novým plošným auditem SEO.
- Závěrečná produktová CTA nebyla v diffu měněna. V dotčených závěrečných pasážích AEO a GEO zůstává konkrétní odkaz na Audit AI viditelnosti za 3 600 Kč; změny z nich neudělaly obecné „kontaktujte nás“.

## Stav vypořádání kola 1

Kontrolována skutečná znění i další výskyty v celých příslušných souborech, včetně FAQ, nadpisů, tabulek, ukázek a vlastností komponent. **Žádný nález deklarovaný jako zapracovaný nezůstal ve své původní významové podobě.**

| Bod kola 1 | Stav ověření v dodaných článcích |
|---|---|
| 1. Konec FAQ zaměněný za datum odebrání typu zobrazení v Search Console | **Vyřešeno.** AEO ř. 38 a 339–342 už z data konce výsledků neodvozují stav rozhraní; původní tvrzení jinde v AEO souboru nezůstalo. Nové vymezení reportu v dodatečně přidaném článku pro e-shopy řeší nález 7 tohoto auditu jako samostatnou mezeru v podkladech. |
| 2. HowTo pod doporučením nasadit všechny tři typy | **Vyřešeno.** GEO ř. 195 je neutrální a ř. 201 výslovně říká nenasazovat kvůli Vyhledávání. HowTo nezůstalo v závěrečném výčtu ani v akčním doporučení. |
| 3. Vynechané podmínky účasti v AI funkcích | **Vyřešeno.** AEO ř. 36 obsahuje indexování, způsobilost k zobrazení s úryvkem, absenci záruky i rozlišení vlastních doporučení od podmínek Googlu. |
| 4. Automatické porovnávání, doslovná shoda a ignorování FAQPage | **Vyřešeno.** GEO ř. 203 a AEO ř. 246 a 391–392 požadují soulad s viditelným obsahem; automatické ignorování se v AEO objevuje pouze jako výslovně nedoložené tvrzení, nikoli jako popis mechanismu. |
| 5. FAQPage jako bodovaná záruka vyšší šance na citaci | **Vyřešeno.** AEO ř. 296 a 300 oddělují FAQPage od bodové penalizace a od pravděpodobnosti citace; FAQ na ř. 34 už vysokou šanci neslibuje. Jazyk začátku této odpovědi řeší nový nález 2. |
| 6. Klientský příklad působící jako současné doporučení FAQPage | **Vyřešeno.** AIO ř. 330 výslovně odděluje provedenou práci od doporučení a přiznává nemožnost určit samostatný přínos; pády „růst výskytu“ a „obsahové základně“ jsou opravené. |
| 7. „Nedokumentuje“ vydávané za úplný přehled dokumentace | **Vyřešeno.** GEO ř. 200 a pilířový článek ř. 201 mluví o nenalezeném dokladu, nikoli o prokázané absenci veškeré dokumentace. |

**Nezapracované doslovné znění úvodu tabulky přijímám:** neutrální úvod spolu s výslovným „kvůli Vyhledávání nenasazovat“ u HowTo odstraňují původní doporučení všech tří typů, takže dodatečná věta „Tabulka není doporučením…“ není nutná.

## Nejasnosti a meze podkladů

- Fakta prvního kola, starší čísla a tvrzení vyčleněná do fronty v `zaznam-bloku.md:40–46` nebyla znovu prověřována. Zmínku HowTo v nezměněném srovnání schopností pluginů v `ai-seo-wordpress.mdx:69` nepovažuji za tvrzení, že Google dál zobrazuje HowTo výsledky; takovou interpretaci tabulka výslovně neobsahuje.
- Faktické doplnění u WordPressu o FAQ odpovídá changelogu a pravidlům viditelnosti (`google-changelog-search-updates.txt:392–395`, `google-structured-data-policies.txt:393–406`); věta o nevyžadovaných zvláštních datech odpovídá `google-ai-features.txt:405–406`. Dvě zbývající mezery v dokladech pro nové články jsou výslovně popsané v nálezech 7 a 8, nikoli vydávané za prokázané nepravdy.
- Kanonické produktové soubory `src/content/pages/{pack,audit,navod-zdarma}.ts`, šablony a běžící web nejsou součástí balíčku. Přesné produktové názvy, režim DPH, vykreslení komponent a pořadí obsahu v hotové stránce proto nelze plně ověřit; kvůli tomuto bloku z nich nevytvářím nové požadavky na změny nezměněných CTA.
- Jazyk posouzen podle dodaného `JAZYK_SLOVNIK.md` v74 a messagingu. Mechanický checker uvedený ve skillu nebyl na uvedené cestě dostupný, proto byl proveden ruční jazykový průchod a cílené textové kontroly. Údaj „jazyk-check.py 0“ ze záznamu bloku tímto auditem nezávisle nepotvrzuji. Podle pokynu nic neposílat mimo prostředí nebylo použito externí API pro další jazykové posouzení.

**Vytvořený soubor:** `Dokumenty/CODEX/z-clauda/2026-11-30-audit2-blok-faq-howto/audit2-vysledek.md`.
