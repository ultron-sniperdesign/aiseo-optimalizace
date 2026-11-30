# C5b — doověření věcných oprav k 30. 11. 2026

**VERDIKT: OPRAVIT PŘED PUBLIKACÍ.** Všech osm původních nálezů je věcně vypořádáno; po druhém kole vznikl **jeden nový [BLOCKER]** v nadpisu o souvisejících vyhledáváních.

Posouzen byl celý `clanek-po-c5.mdx` proti nezměněným zdrojům, původnímu auditu, `zmeny-po-c5.diff`, `vyporadani-po-c5.md` a `research-po-c5.md`. Hodnotím fakta a podmínky tvrzení, nikoli stylistiku; web nebyl otevřen a vstupní soubory nebyly změněny.

| Původní nález → kontrolovaná místa | Výsledek | Důvod se zdrojem |
|---|---|---|
| **1 — formy zobrazení odkazů, „přepínač“** → `clanek-po-c5.mdx:67,111` | **OBSTOJÍ** | Výčet je nyní výslovně informací o obsahu dokumentace s přiznaným neověřením českých výsledků, nikoli příslibem aktuální obrazovky; „přepínač“ zmizel. Dokumentace tyto varianty skutečně jmenuje (`zdroje/google-attribution-factuality.txt:367–372`), zatímco omezení dokladu zůstává přiznané v `research-po-c5.md:12,34`. |
| **2 — poloha zpětné vazby** → `clanek-po-c5.mdx:29,31,92,119,150,167` | **OBSTOJÍ** | Poloha zůstává pouze na řádcích 29 a 119 jako výslovně dokumentovaný údaj s přiznaným neověřením českého UI; ostatní místa už neuvádějí polohu ani konkrétní ikonu a oprava vlastní stránky je podmíněna chybou na ní. Tomu odpovídá doporučení hlášení, posouzení jeho potřebnosti a proveditelnosti i oprava vlastní stránky ve zdroji (`zdroje/google-attribution-factuality.txt:398–401,445–451`). |
| **3 — omezení kroku s úryvky na vyhledávání na webu** → `clanek-po-c5.mdx:5,25,55,75,135,165` | **OBSTOJÍ** | `answer` i Insight obsahují „při vyhledávání na webu“, shrnutí používá významově odpovídající „U Přehledu od AI na webu“ a krok s úryvky není připsán režimu AI ani feedu Objevit. Omezení odpovídá `zdroje/google-attribution-factuality.txt:353–358`; nová vada nadpisu na řádku 47 se týká jiné podmínky — volitelnosti souvisejících vyhledávání — a je rozepsána níže. |
| **4 — samostatné zahrnutí do AI a dědění** → `clanek-po-c5.mdx:27,106,111,166` | **OBSTOJÍ** | Text odděluje technické podmínky od zahrnutí do generativních AI funkcí, výslovně připouští zděděné vyloučení, ruční přepsání a nezaručené zobrazení. Dokládají to `zdroje/google-attribution-factuality.txt:419–423`, `zdroje/gsc-search-generative-ai-control-en.txt:32–34,41–43,103–104` a `zdroje/google-ai-features.txt:379–386`. |
| **5 — dostupnost přehledu výkonu** → `clanek-po-c5.mdx:109` | **OBSTOJÍ** | Řádek výslovně připisuje údaje nápovědě, doplňuje obvyklou nedostupnost při nedostatku zobrazení či vyloučení webu a nezahrnutí experimentů Search Labs; nikde jinde nepřibyl bezpodmínečný příslib dostupnosti. To odpovídá `zdroje/gsc-prehled-vykonu-generativni-ai-cs.txt:25–35`; text netvrdí, že chybějící přehled prokazuje nulový výskyt. |
| **6 — rozsah a účinek vyloučení** → `clanek-po-c5.mdx:155` | **OBSTOJÍ** | Rozsah služby bezprostředně doprovází možnost přepsání podřízenou službou, obvyklá prodleva několika dní a hranice vůči Merchant Center a Google Ads. Formulace „obvykle“ neslibuje pevný termín, takže nepopírá možné delší trvání kvůli mezipaměti a šíření změny (`zdroje/gsc-search-generative-ai-control-en.txt:37–43,103–104`). |
| **7 — data-nosnippet × max-snippet** → `clanek-po-c5.mdx:35,124,154,167` | **OBSTOJÍ** | Konkrétní pasáž už není zaměněna za délku úryvku; FAQ a tabulka rozlišují i zákaz úryvku celé stránky a zachovávají dopad na klasické výsledky, tabulka navíc uvádí nové procházení a zpracování. Význam i podmínka zpracování odpovídají `zdroje/google-gen-ai-controls.txt:395–403,432–434`, `zdroje/google-attribution-factuality.txt:465–469` a `zdroje/google-ai-features.txt:431–442`. |
| **8 — nepodložené příčinné „Proto…“** → `clanek-po-c5.mdx:75` | **OBSTOJÍ** | Insight uvádí mechanismus a podmínky samostatně a už netvrdí, že Google stanovil podmínky právě kvůli popsanému použití úryvků. Tím zachovává sílu zdroje, který tyto informace uvádí odděleně (`zdroje/google-attribution-factuality.txt:353–358,419–423`); výrok o absenci zvláštního formátu má oporu v `zdroje/google-ai-features.txt:403–404`. |

U nálezů 1 a 2 přijímám jinou opravu než původně navržené úplné vypuštění podrobností UI: rozhodující je nynější výslovné omezení výroku na dokumentaci a přiznané neověření rozhraní. Nejde o nově získaný doklad z UI ani o potvrzení skutečné podoby českých výsledků.

## Nový [BLOCKER]

### N1 — nový H2 mění možnost souvisejícího vyhledávání na bezpodmínečný krok

**Místo:** `clanek-po-c5.mdx:47`.

**Citace:** „Výběr zdrojů — z indexu Vyhledávání, s dohledáním souvisejících dotazů“.

**Proč neobstojí:** Nadpis bez výhrady tvrdí, že výběr zdrojů probíhá s dohledáním souvisejících dotazů. Dokumentace ale výslovně uvádí, že model další související vyhledávání spustit **může**; nejde o povinný krok při každé odpovědi. Tuto podmínku zachovává tělo na řádku 59, ale nově přepsaný nadpis ji vypustil. Jde o zesílení faktického tvrzení, nikoli o stylistickou výhradu.

**Zdroj:** `zdroje/google-attribution-factuality.txt:359–363` („may also run one or more related searches“); totéž pro obě funkce potvrzuje `zdroje/google-ai-features.txt:364–365`. Podmínku „ne vždy“ správně zachycuje i `research-po-c5.md:32`.

**Přesné nové znění řádku 47:**

```mdx
## <span class="hl">Výběr zdrojů</span> — <strong>z indexu Vyhledávání; model může spustit související vyhledávání</strong>
```

Jinde v článku zůstává u souvisejících vyhledávání správné „může“ (`clanek-po-c5.mdx:5,25,59,165`), další stejný výskyt nalezen nebyl.

## Kontrola nových částí po kole 2

| Nová nebo přepsaná část | Výsledek | Důvod se zdrojem |
|---|---|---|
| **Úvod — hlediska výběru a hranice znalosti vah** → `clanek-po-c5.mdx:43–45` | **OBSTOJÍ** | Relevance, kvalita, přehledné rozvržení a různorodost odpovídají `zdroje/google-attribution-factuality.txt:367–372`; tvrzení o vahách je správně omezené na jejich neuvedení v dokumentaci. Nepřechází k nedoloženému závěru, že Google váhy nikde nezveřejnil; datum nových stránek potvrzuje `zdroje/google-changelog-search-updates.txt:152–166`. |
| **H2 o výběru z indexu a souvisejících dotazech** → `clanek-po-c5.mdx:47` | **NEOBSTOJÍ** | Původ v indexu je doložený, ale z nadpisu vypadla možnost namísto nutnosti dalších vyhledávání (`zdroje/google-attribution-factuality.txt:349–363`); viz nový [BLOCKER] N1. |
| **H2 o vahách signálů a četnosti chyb** → `clanek-po-c5.mdx:132` | **OBSTOJÍ** | Hlavní dokumentace uvádí druhy vyvažovaných signálů a postupy hodnocení, nikoli jejich číselné váhy ani četnost chyb (`zdroje/google-attribution-factuality.txt:367–414`). Nadpis zůstává výrokem o obsahu dokumentace a netvrdí nulovou chybovost ani neexistenci jiných měření. |
| **České odrážky kontrol přesnosti** → `clanek-po-c5.mdx:82–83` | **OBSTOJÍ** | Vyšší laťka pro citlivá témata, bezpečnostní riziko, porušení pravidel, chybějící spolehlivá shoda, YMYL i čerstvé zprávy s malým pokrytím zůstaly zachované. Ověření tvrzení podle webových výsledků, datových zdrojů a Knowledge Graphu význam zdroje nemění (`zdroje/google-attribution-factuality.txt:377–386`). |
| **FAQ o syndikaci, související tabulka a shrnutí** → `clanek-po-c5.mdx:31,122–123,167` | **OBSTOJÍ** | Text správně odlišuje dohodnuté přebírání od kopírování bez svolení, zablokování indexace žádá po partnerovi pro jeho kopii a DMCA ponechává pouze jako případnou možnost. To odpovídá `zdroje/google-attribution-factuality.txt:457–464`; nepřibyla záruka opravy přiřazení zdroje. |
| **Odkaz na nápovědu k ovládání** → `clanek-po-c5.mdx:111` | **OBSTOJÍ** | Odkaz míří na dodanou českou nápovědu a slibované informace o dědění a ručním nastavení v ní jsou (`zdroje/gsc-ovladani-generativni-ai-cs.txt:38–43,100–102`). Rozhodující pravidla potvrzuje anglická verze `zdroje/gsc-search-generative-ai-control-en.txt:41–43,103–105`; nahrazený interní odkaz už ve finálním článku není. |

Doplněná tabulka podmínek v `research-po-c5.md:29–43` zachycuje původně požadované podmínky i omezení dokladů; obsahuje také správnou volitelnost souvisejících vyhledávání, kterou je třeba vrátit do H2. Nadále není doložené české UI a k přehledu výkonu je dodaná jen česká nápověda, nikoli její anglický protějšek; článek z těchto mezer nevyvozuje další faktické závěry. Další nový [BLOCKER] v kontrolovaném textu nenalezen.

**Vytvořený soubor:** `Dokumenty/CODEX/z-clauda/2026-11-30-audit1-jak-google-vybira-zdroje-ai-odpovedi/c5b-vysledek.md`. Ostatní soubory nebyly změněny.
