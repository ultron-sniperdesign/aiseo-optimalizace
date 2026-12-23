# Content workflow — research → draft → audit → publish

> **Pro koho:** blogger session (`aiseo-blogger`) s rozšířenou rolí — **vlastní celý
> obsahový pipeline** od výzkumu tématu po publikaci a uzávěr v obsahovém plánu.
>
> **Vztah k ostatním dokumentům:**
> - `blogger/README.md` — mechanika **publikace** (frontmatter, build, commit, deploy, verifikace). Tento dokument ji v BLOKu D používá, neopakuje.
> - `blogger/ARTICLE_TEMPLATE.md` — kopírovatelná šablona článku.
> - `blogger/obsahovy-plan.csv` — fronta témat (zdroj práce + evidence publikací).
> - `marketing/05-messaging-a-tonalita.md` — brand voice + zakázaný slovník.
> - `docs/section-page-standard.md` — komponenty pro design optimalizaci (BLOK D1).
> - `blogger/IMAGE_GUIDE.md` — featured / OG image (BLOK D2).
> - `blogger/JAZYK_SLOVNIK.md` + `blogger/jazyk-check.py` — jazyková kontrola (BLOK C6), skill `cestina-audit`.
>
> **Režim provozu:** plná autonomie. Jediný lidský dotyk je závěrečný report URL
> do vlákna (D4). Roli „recenzenta" během tvorby plní auditor přes Codex (BLOK C), ne uživatel.
>
> **1 run = 1 publikovaná změna na webu** — buď nový článek, nebo refresh existujícího podle kadence 2:1 (viz A6). Refresh je plnohodnotný run: má vlastní research, audit i uzávěr, jen místo nového souboru bumpne `updated:` u stávajícího.

---

## 🧰 Nástroje a cesty (ověřeno 2026-09-15)

> Při ověření 15. 9. 2026 existovaly všechny uvedené cesty, skripty i komponenty.

### Zásada u modelů: jedeme na nejnovějším

**Používáme vždy nejnovější dostupný model.** Starší verze držíme jen do doby, než se přechod ověří.

Aktuálně nasazené (od 30. 10. 2026; staré příkazy OpenAI API odsud zmizely 22. 12. 2026):

| Krok | Nástroj |
|---|---|
| Audit obsahu (C2, C4, C5b) | Codex (`predat-codexu`), `--uroven high`, výchozí model Codexu |
| Jazyková kontrola, LLM průchod (C6) | nezávislý jazykový audit kola 2 (C4 přes Codex) |
| Featured / OG image (D2) | Codex, vestavěný imagegen, `--uroven low` |

> **Od 30. 10. 2026 se OpenAI API nepoužívá** (rozhodnutí uživatele) — audity C2, C4, C5b, LLM průchod C6
> i obrázek D2 jdou přes **Codex** (skill `predat-codexu`, z předplatného ChatGPT). Staré příkazy `chat.py`
> a `image.py` ze skillu `open-ai-api-core` jsou z tohohle souboru i z `IMAGE_GUIDE.md` od 22. 12. 2026 pryč.
> Přesné příkazy: `blogger/CLAUDE.md` § IV (dnes `_kontext/postupy.md`), pasti Codexu § VI (`_kontext/pasti.md`).

**Když najdeš novější model, model v workflow neměň sám — napiš mi o to.** V žádosti uveď:

1. Který krok se týká a jaký model navrhuješ.
2. Co konkrétně by se zlepšilo (kvalita výstupu, cena, rychlost, delší kontext).
3. Jaké je riziko přechodu — u auditu se může změnit formát výstupu, u obrázku kvalita české diakritiky.

Model Codexu by šel zvolit přepínačem `--model` skriptu `codex-ukol.sh`; bez něj jede výchozí model Codexu
z předplatného ChatGPT a tak to běží od 30. 10. 2026. Seznam modelů z OpenAI API (`/v1/models`) se nezjišťuje — API se nepoužívá.

| Účel | Skill / nástroj | Cesta / volání |
|---|---|---|
| Trend & téma research | `WebSearch` (built-in) | klasický vyhledávací research |
| Keyword research | `marketing-miner-api` | `python3 ~/.claude/skills/marketing-miner-api/scripts/mm.py <příkaz>` · systémový Python, klíč si skript čte sám, viz A2 — **nic neinstalovat** |
| Audit obsahu | `predat-codexu` | `~/.claude/skills/predat-codexu/scripts/codex-ukol.sh` (odkaz na sdílený disk se skilly) · Codex z předplatného ChatGPT, bez API klíče · příkazy v C2, C4, C5b |
| Featured / OG image | `predat-codexu` | tentýž skript · vestavěný imagegen, `--uroven low` → **do repa jde `public/og/<slug>.jpg` + `.webp`** · viz `IMAGE_GUIDE.md` |
| Design komponenty | `docs/section-page-standard.md` | `src/components/blocks/*.astro` |
| Publikace | viz `blogger/README.md` | `npm run build` → git → CI |

> ❌ **NEpoužívat** `open-ai-api-clanky-md` / `*-faq-produkty-md` / `*-md-texty` — to jsou
> MEGA DETAIL skilly se zadrátovaným promptem. Draft píšu **já přímo**; audit i obrázek dělá Codex (`predat-codexu`), `open-ai-api-core` se nepoužívá.

---

## 📌 Závazná pravidla Z1–Z19 (od 18. 9. 2026)

> Dřív byla jen v paměti Claude session nebo ve vlákně, takže je druhá větev neviděla
> a běh nešel zkontrolovat z repa. Schválil uživatel 18. 9. 2026 bod po bodu.
> **Obsahová pravidla platí pro obě blogger větve** (Codex podle své hlavičky přebírá
> obsahová pravidla z tohoto dokumentu); u procesních je napsané, pro koho platí.
> Číslování je stálé — odkazuj na „Z4“, ne na pořadí.
> **Z16–Z19 doplněny 21. 9. 2026** po retrospektivě runu `ceske-nazvy-ai-funkci-google`:
> každé z nich stojí na konkrétní vadě toho běhu, ne na obecné dobré praxi.

- **Z1 — Strop na ověřování** *(tahle větev)*. Na jeden run nejvýš **~15 agentů celkem**
  a ověřovat jen tvrzení, která opravdu půjdou do textu. Větší rozsah jen po dotazu
  uživatele s odhadem počtu agentů a tokenů. Běžný run zvládne research sám:
  vyhledávání, curl na primární zdroje, Marketing Miner. *(výtka uživatele 14. 9. 2026)*
- **Z2 — Nejmenovat měřené weby a osoby** *(obě větve)*. V publikovaném textu nikdy
  konkrétní měřené e-shopy a média, ani osoby dohledané ve veřejných souborech.
  Tvrzení cizího webu, které vyvracíme, popsat bez jména.
- **Z3 — Pack má sedm typů stránek** *(obě větve)*. AI SEO Wireframe Pack jsou drátěné
  modely sedmi typů stránek; osmá kapitola „Aplikace“ je návod na nasazení, ne typ
  stránky. Formát: 9 PDF souborů + souhrnné PDF. Platí pro CTA i zmínky v textu.
- **Z4 — Název auditu** *(obě větve)*. Placený audit za 3 600 Kč je **„Audit AI
  viditelnosti“**; „SEO audit“ smí stát jen jako kontrast („není to klasický SEO audit“).
  Starý název („AI SEO audit“, „SEO a AI audit“) **byl z blogu odbaven 26. 9. 2026**
  blokem oprav: 120 výskytů v 89 článcích, dnes **0**. Adresa `/blog/ai-seo-audit/` zůstala,
  ale článek na ní se jmenuje „Audit AI viditelnosti svépomocí“ — slug drží adresu, ne název.
  **Když v textu potřebuješ obecnou činnost, piš malým písmenem** („udělejte si audit AI
  viditelnosti“); velké `Audit AI viditelnosti` je název naší placené služby. Ve stejném běhu
  dostaly obě ceny povinný dovětek: **1 490 Kč včetně DPH** (Pack) a **3 600 Kč bez DPH** (audit),
  a cena se přesunula **mimo text odkazu** — do popisku odkazu nepatří.
- **Z5 — Kdo co píše** *(obě větve)*. Blog mají dvě blogger větve: **tahle (Claude,
  tento dokument)** píše nové články, refreshe a bloky oprav; **Codex**
  (`Content Workflow Codex.md`) píše **jen nové články**. Admin session zasahuje do blogu
  jen refreshem podloženým daty z GSC nebo GA. Obě blogger větve berou první volný řádek
  plánu, proto platí Z8 a Z10.
- **Z6 — Obrázek nikdy od nuly** *(obě větve)*. Prompt se skládá z preambule
  v `IMAGE_GUIDE.md` §5 + scény + českého textu + pojistek odtamtud. Nepřidávat vlastní
  zákazy ani „no text“ — tmavá abstraktní série bez nadpisu byla reklamovaná dvakrát.
- **Z7 — Zápis do plánu** *(obě větve)*. Šest sloupců, zápis přes
  `csv.writer(lineterminator='\r\n')`, čtení s `newline=''`. Po každém zápisu ověřit, že
  počet fyzických `\r\n` je roven počtu parsovaných řádků — rozbitá uvozovka jinak
  spolkne téma a nikdo si toho nevšimne.
- **Z8 — Souběh** *(obě větve)*. Na začátku runu a znovu před commitem `git fetch`
  a `git log origin/main`: druhá větev i admin mění ve stejném repu soubory i pravidla
  (17. 9. 2026 se během jednoho runu změnilo pravidlo o PNG). `git add` jmenovitě jen
  vlastní soubory, nikdy nevracet cizí rozdělanou práci.
- **Z9 — Vlastní čísla z GA4** *(obě větve)*. Provoz webu je většinově z placených
  kampaní na Facebooku a Instagramu. Každé číslo z GA4 v článku musí být segmentované
  podle kanálu, jinak se čte špatně.
- **Z10 — Kolizní kontrola před psaním** *(obě větve)*. Než začneš research:
  (a) projdi názvy souborů v `src/content/articles/` a grepni v nich klíčová slova
  řádku; (b) po `git fetch` ověř, že řádek mezitím nevzala druhá větev. Když téma
  existuje, **tahle větev** řádek uzavře jako SLOUČENO — `Publikováno = ano`, URL
  cílového článku, důvod do sloupce C (vzor: `produktovy feed pro ai`, 17. 9. 2026).
  Codex takový řádek podle svého B1 jen přeskočí.
- **Z11 — Uzávěr po publikaci** *(tahle větev)*. Po vydání článku projdi volné řádky
  plánu, které nový článek pokrývá, a uzavři je stejně jako v Z10. Řádek pro už
  existující téma vzniká nejčastěji tak, že ho někdo zapsal dřív, než článek vyšel.
- **Z12 — Hledání při bloku oprav** *(tahle větev)*. Zastaralé tvrzení hledat podle
  entity (název funkce, produktu, čísla), ne podle jedné formulace, a po buildu to
  samé grepnout i v `dist/`. 17. 9. 2026 utekla tři místa ze dvaceti, protože byla
  napsaná jinými slovy.
- **Z13 — Kontrola vykreslení** *(obě větve)*. Po buildu grepnout v `dist/blog/<slug>/`
  aspoň jeden text z každé komponenty (`Stepper`, `Checklist`, `CompareTable`…).
  Překlep v názvu vlastnosti build nezastaví a text tiše zmizí.
  **Grep na text ale nechytí vlastnost, která nenese text karty** — číslo, záhlaví sloupce.
  `<Mistake number="01">` místo `num` nechalo prázdné číslo u 78 karet ve 26 článcích
  a `<CompareTable leftTitle rightTitle>` prázdná záhlaví; nadpis i text karty se přitom
  vykreslily, takže kontrola textu prošla *(blok oprav 10. 10. 2026)*. Proto **před buildem**:

  ```bash
  python3 blogger/kontrola-komponent.py src/content/articles/<slug>.mdx   # cíl 0 nálezů
  ```

  Skript čte `interface Props` přímo ze zdrojů v `src/components/blocks/`, takže nová
  komponenta ani nová vlastnost nepotřebuje jeho úpravu. Hlásí vlastnost, kterou komponenta
  nečte, chybějící povinnou vlastnost, cizí klíč položky v poli (`steps`, `items`, `rows`) a **od
  11. 10. 2026 i vlastnost nebo klíč, který komponenta v typu má, ale šablona ho nikde nepoužije** —
  tak se u `Stepper` nasbíralo 219 labelů, než si toho někdo všiml. Celý korpus se dá projet
  najednou (`src/content/articles/*.mdx`); **od bloku oprav 11. 10. 2026 je na 0 nálezech a cíl 0
  platí pro celý korpus.** `--komponenty` vypíše deklarace, které šablona nepoužije, i bez článků.
  Šablonu čte pomocník `blogger/kontrola-komponent-sablony.mjs` překladačem Astro (jako `astro check`),
  potřebuje tedy `node` a `node_modules` projektu; bez nich se tahle jedna kontrola přeskočí s upozorněním
  a ostatní běží dál. Ruční lexer v Pythonu, který tu byl napřed, dával falešné nálezy (21 v recenzi).
- **Z14 — Přednost témat k AI Mode: SPLNĚNO 20. 9. 2026.** Poslední otevřený řádek klastru
  (`osobni inteligence cesky nazev`) vyšel jako `ceske-nazvy-ai-funkci-google`. Pravidlo z 13. 8. 2026
  tím zaniká; nová témata k režimu AI jdou normálním pořadím fronty. Řádek tu zůstává jako záznam,
  aby nikdo přednost nezaváděl znovu z paměti.
- **Z15 — Neviditelná data do článku nepatří** *(obě větve)*. Co čtenář na stránce
  nevidí, nemá smysl psát. Od 20. 9. 2026 se **nepoužívají dvě pole frontmatteru**:
  `howto:` (generovalo jen HowTo JSON-LD, jehož zobrazování Google ukončil v roce 2023 —
  odstraněno 318 kroků z 63 článků) a `stats:` (dlaždice, které nečetla žádná šablona —
  odstraněno 585 dlaždic ze 158 článků). Kroky postupu patří do textu jako komponenta
  `Stepper`, čísla do textu článku. **Než přidáš jakékoli nové pole frontmatteru, ověř
  grepem v `src/pages/` a `src/components/`, že ho něco vykresluje.**
  *(rozhodnutí uživatele 20. 9. 2026)*
- **Z16 — Co je ověřeno a čím** *(obě větve)*. Nestačí, že jsou fakta pravdivá — musí být
  vidět, **jakým druhem dokladu** jsou doložená. `research.md` proto začíná touhle hlavičkou
  a tvrzení v článku smí být jen tak silné, jak silný je jeho řádek:

  | Druh dokladu | Co do řádku patří | Co z toho smí být v článku |
  |---|---|---|
  | **Dokumentace / nápověda** | odkaz + datum načtení | „podle nápovědy Googlu k <datu>“ |
  | **Rozhraní (UI)** | co jsem skutečně viděl: účet, jazyk, region, datum | „v rozhraní uvidíte“ |
  | **Měření** | GSC / GA4 / Marketing Miner + segmentace podle Z9 | číslo se zdrojem a obdobím |
  | **Nelze ověřit** | výslovný výčet | nic, nebo věta, že doklad neexistuje |

  Řádek **Rozhraní (UI) je u téhle větve prakticky vždy prázdný** — do přihlášeného Googlu
  se nedostanu. Tvrzení o tom, co uživatel „uvidí ve svém Googlu“, proto přepiš na tvrzení
  o dokumentaci **ještě před prvním auditem**, ne až podle nálezu.
  *(Precedens: `ceske-nazvy-ai-funkci-google`, 20. 9. 2026 — oba audity označily záměnu
  nápovědy za rozhraní jako [BLOCKER] a přepis stál dvě kola.)*
- **Z17 — Oprava se hledá v celém souboru, ne na citovaném místě** *(obě větve)*. Po zapracování
  každého nálezu — v obou kolech auditu i v bloku oprav — projeď celý `.mdx` **včetně
  frontmatteru** (`answer`, `faq`, `keywords`, vlastnosti komponent):

  ```bash
  grep -n -i "<opravovaný výraz>" src/content/articles/<slug>.mdx
  ```

  „Opraveno“ smíš napsat až po tomhle grepu. Výskyt, který zůstává záměrně, patří
  do `vyporadani.md` s důvodem. **Hledej podle kmene a jádra formulace, ne podle jednoho tvaru
  slova** — čeština tutéž myšlenku skloňuje a časuje: grep na „zachytí, co výchozí“ minul
  „zachytit, co výchozí“ v úvodu a nález vrátil až 2. auditor (`ai-navstevnost-konverze`,
  3. 10. 2026). Vzor: `grep -n -i -E "co výchozí|kanál mine" …` místo jedné celé věty. *(Precedens: `ceske-nazvy-ai-funkci-google`, 20. 9. 2026 —
  po 1. auditu opravené tělo, ale FAQ dál tvrdilo „název článku v nápovědě je ten oficiální“;
  2. auditor to označil doslova jako zbytkový problém z 1. auditu. Pravidlo dosud platilo
  jen pro C5, chyba se stala v C3 — proto je teď závazné pro každou opravu.)*
- **Z18 — `vyporadani.md` ke každému auditu** *(obě větve; vzor převzatý z Codex větve)*.
  Po každém kole auditu zapiš `blogger/research/<slug>/vyporadani.md` se třemi částmi:
  **Zapracováno** (řádek na nález), **Nezapracováno + důvod** (co auditor navrhl špatně
  a proč — samotné „neplatí“ nestačí), **Jazykový průchod** (mechanický i LLM: kolik nálezů,
  co s nimi). Commituje se s článkem. Je to vstup do 2. kola (C4) a **jediná stopa, která
  přežije session** — v konverzaci se vypořádání po zhuštění kontextu ztrácí.
- **Z19 — Dvě kola auditu mají dvě různé osy** *(tahle větev)*. Dřív se posílalo dvakrát totéž
  zadání, takže se nálezy překrývaly: `ceske-nazvy-ai-funkci-google` měl 29 nálezů a 7 WARNINGů
  se vracelo v obou kolech. Od 21. 9. 2026:
  - **Kolo 1 = fakta a tvrzení** (`blogger/auditor-osa-fakta.md`),
  - **Kolo 2 = jazyk, struktura, SEO, čtenářská hodnota** *a* kontrola, že vypořádání
    z kola 1 opravdu sedí (`blogger/auditor-osa-jazyk-struktura.md`).

  Osa se **přidává** k základnímu zadání jako druhý soubor, základ (`auditor-system.md`)
  zůstává sdílený. Nález z jiné osy auditor napsat smí, když je to blocker — jen ho po něm
  nemá nikdo chtít.


---

## BLOK A — Údržba obsahového plánu (start každého runu)

Cíl: udržet `blogger/obsahovy-plan.csv` živý a najít, na čem pracovat.

- **A1 — Trend research (širokozáběr):** `WebSearch` napříč tématem → aktuální trendy, nové dotazy, co řeší konkurence. Zkratky *AI SEO · GEO · AEO · AIO* jsou jen jedním z okruhů, ne celý záběr. Reálné pokrytí webu (podle tagů, k 15. 9. 2026):

  | Okruh | Co pod něj patří |
  |---|---|
  | **AI platformy** | ChatGPT, Perplexity, Gemini, Claude, Copilot, **Seznam a jeho asistent** — chování, citace, změny v produktech |
  | **Vyhledávání s AI** | Google AI Mode / režim AI, AI Overviews, jak se mění SERP |
  | **Přístup robotů** | robots.txt, llms.txt, GPTBot a spol., opt-out, Content Signals, ověřování robotů podle IP |
  | **Citovatelnost** | krátká odpověď, hustota faktů, FAQ, co AI reálně cituje |
  | **Technické základy** | strukturovaná data (schema.org, Person, knowsAbout), rychlost, dostupnost obsahu |
  | **Důvěryhodnost** | autorství, E-E-A-T, doložená tvrzení |
  | **E-shopy** | produktová data pro AI, Shoptet, Upgates, feedy |
  | **Měření** | viditelnost v AI, návštěvnost z AI, vyhodnocení dopadu |

  **Seznam je nejčastější pojem celého korpusu** — český kontext má přednost před překladem globálních témat. Okruhy ber jako výchozí mapu, ne uzavřený výčet; nové jevy (nový robot, nová funkce vyhledávače, nová platforma) jsou vítané téma i když do tabulky nezapadají.
- **A2 — Marketing Miner:** doplň hledanost, návrhy, otázky a **rostoucí slova** (včasné signály). Návod skillu: `~/.claude/skills/marketing-miner-api/SKILL.md`. SERP / konkurenční obsah jen u témat, kde to dává smysl (komerční/konkurenční).

  **Prostředí je hotové — nic neinstaluj.** Skill má od 20. 12. 2026 jediný skript `mm.py` pro systémový `python3` a klíč si načte sám (soubor s klíčem neotvírej). Starý `research_enrich.py`, jeho venv i Google Trends přes `pytrends` zmizely s přesunem skillu 22. 12. 2026, Trends tedy pipeline nemá. Příkazy ověřeny 23. 12. 2026 (`--help`, `--jen-cena`):

  ```bash
  MM="$HOME/.claude/skills/marketing-miner-api/scripts/mm.py"
  OUT="blogger/Data Drive/data/RRRR-MM-DD_<slug>"   # surová data běhu, mimo git
  mkdir -p "$OUT"
  python3 "$MM" navrhy "<slovo 1>" "<slovo 2>" "<slovo 3>" --csv "$OUT/navrhy.csv"   # 3–8 výchozích slov najednou: hledanost, cena prokliku, vývoj, obtížnost
  python3 "$MM" navrhy "<slovo>" --typ otazky --csv "$OUT/otazky.csv"       # otázky pro FAQ
  python3 "$MM" navrhy "<slovo>" --typ rostouci --csv "$OUT/rostouci.csv"   # hledanost aspoň 2× vyšší než před rokem
  python3 "$MM" hledanost "<slovo>" "<slovo>" --csv "$OUT/hledanost.csv"    # jen slova, která v návrzích nejsou
  python3 "$MM" naseptavac "<slovo>"                                        # našeptávač Googlu a YouTube, zdarma
  ```

  Výchozí trh je Česko. U `hledanost` posílej slova najednou v jednom příkazu (první slovo 250 kreditů, každé další 10). Nad 20 000 kreditů se skript zastaví; `--potvrdit` přidej jen se souhlasem Kamila, `--jen-cena` řekne cenu bez stažení. Surová data nikdy neukládej do složky skillu.

  **⚠️ Růst u malých čísel nic neznamená.** Z 10 na 30 hledání je +200 %, a signál to není. Rostoucí slovo ber jako včasný signál, jen když má hledanost, která něco unese; jinak do `research.md` napiš, že růst nebyl průkazný. **Prázdný výsledek není nulová poptávka** — u úzkých českých spojení Marketing Miner často nic nevrátí. Pravidlo o šumu v rising queries z Google Trends (15. 9. 2026) se týká jen starších podkladů, které Trends ještě používaly.
- **A3 — Porovnání s webem (dvoukrokově):** k 15. 9. 2026 je v `src/content/articles/` **165 článků**, načíst je celé nejde. Postupuj takto:
  1. **Sken metadat všech článků s názvy souborů** — bez nich nepoznáš, ke kterému článku nález patří:
     ```bash
     grep -H "^title:\|^slug:\|^tags:" src/content/articles/*.mdx
     ```
  2. **H2 filtruj na téma, nedumpuj celý web.** Neomezený výpis má 1 076 unikátních nadpisů a 50 kB (měřeno 17. 9. 2026) — je to tři čtvrtiny celého skenu a nejmíň užitečná část. Cílený filtr na jedno téma vyjde na jednotky kB:
     ```bash
     grep -H "^## " src/content/articles/*.mdx | grep -i "<téma>"
     ```
  3. **Celé čti jen obsahově blízké kandidáty** — ty, kde se překrývá téma nebo klíčové slovo. Typicky 2–5 článků, ne 165.

  Tím zkontroluješ celý web a nezahltíš kontext. Přidej i pilíř a sekce (`src/content/sections|pillar/`).
- **A4 — Porovnání s tabulkou:** projdi `obsahovy-plan.csv` (řádky `Publikováno = ne`) → nepřidávej, co už čeká.
- **A5 — Zápis ≥ 2 nových řádků** do `obsahovy-plan.csv` (formát sloupců viz legenda níže). Vyplň A–E (**D = kategorie** ze čtveřice `tutorial`/`analysis`/`defensive`/`case-study`, E = `ne`), F nech prázdné.

  > **Neplatí pro blok oprav** *(rozhodnutí uživatele 26. 9. 2026)*. Blok oprav žádný research
  > nedělá, takže by se témata musela vymýšlet jen kvůli splnění pravidla. Platí pro runy
  > s novým článkem a pro refresh, kde research reálně proběhne.

  **U analytických témat rozlišuj tři věci a nepiš je do jedné věty:**
  1. **Otázka**, kterou má článek zodpovědět → sloupec B (Téma).
  2. **Teze k ověření** → sloupec C, uveď ji návěštím **`Teze:`**, ne `Data:`.
  3. **Doložená skutečnost** → sloupec C jako **`Data:`**, ale jen když k ní máš zdroj
     nebo vlastní měření, a ten zdroj rovnou uveď.

  Návěští `Data:` u nedoloženého tvrzení je past pro toho, kdo bude řádek zpracovávat —
  vezme ho jako hotové zadání a postaví na něm článek.
- **A6 — Kadence 2 + 1 + 1 (od 17. 9. 2026, dřív 2:1):** cyklus má čtyři runy a jede pořád dokola:
  **(1) nový článek · (2) nový článek · (3) refresh jednoho článku · (4) blok oprav.**
  - **Refresh = právě jeden článek, do hloubky** — fakta, cílení krátké odpovědi a H2 na dotaz, CZ-ukotvení, odkazy, `updated` (postup níž v `REFRESH_QUEUE.md`). Ne dávka článků.
  - **Blok oprav** = plošná faktická korekce jedné vady napříč korpusem (zastaralý stav funkce, číslo bez zdroje, vnitřní rozpor). Sem patří řádky fronty typu „tvrdí to 10 článků“. Oprava se drží jen té jedné vady, článek se jinak nevylepšuje.
  - **Rozhodnutí uživatele 17. 9. 2026:** dřív se obojí mísilo do jednoho „refreshe“ (13. 9. 15 článků, 17. 9. 10 článků) a přestalo být poznat, co run vlastně je. Když při novém článku nebo refreshi najdeš plošnou vadu, **zapiš ji do fronty a pokračuj** — odbaví se ve svém runu.
  - Důvod kadence: baseline citací ukázala, že AI Mode a ChatGPT citují čerstvý obsah — starší články padají z citací na freshness.

  > ⚠️ **Refreshe dělá výhradně tahle (Claude) větev** — rozhodnutí z 15. 9. 2026. Codexová varianta (`Content Workflow Codex.md`) je má vypnuté a píše jen nové články. Fronta v `REFRESH_QUEUE.md` tedy stojí a padá na tomhle bloku; když ho vynecháš, neodbaví ji nikdo jiný. K 15. 9. 2026 v ní čeká 57 položek.
- **A7 — CZ-ukotvení (od 2026-07-21):** kde to dává smysl, ukotvi title/answer geograficky („v Česku", „pro český trh"). Z měření: ChatGPT u obecných dotazů cituje globální EN zdroje — český web se do citací dostane právě CZ-specifickou formulací.

---

## BLOK B — Výběr tématu a hloubkový research

- **B1 — Výběr tématu:** vezmi **první volný řádek** (`Publikováno = ne`). Mimořádná přednost se nezapisuje sem — od revize 30. 10. 2026 jsou volné řádky **fyzicky seřazené podle priority**, takže první volný řádek je nejdůležitější téma.

  > **Přednost od 30. 10. 2026 (revize plánu, zadání uživatele):** volné řádky přeřazeny podle researche trhu a vlastních dat (`blogger/REVIZE_PLANU_2026-10-30.md`, historie v `blogger/PRIORITA_2026-10-30.md`). Podmínky typu „psát až po vydání Upgates verze 37“ nebo „až po datech ČSÚ“ stojí na začátku sloupce C v poznámce `REVIZE 2026-10-30`; když podmínka ještě neplatí, vezmi další volný řádek. Nový řádek z A5 zařaď podle priority, ne automaticky na konec. Odkaz na jiný řádek v plánu piš klíčovým slovem (`kw`), ne číslem — čísla se přeřazením mění.

  > **Nejdřív přečti sloupec C (Pokyny).** Některé řádky mají varování: kanibalizace, „updatovat existující místo nového", riziko překryvu s pilířem. Pokud pokyn říká *nepsat / updatovat existující*, vyřeš řádek podle něj (např. UPDATE `geo-optimalizace.mdx` + bump `updated:`), ne slepě nový článek. Když řádek vyústí v „nepsat", nastav `E` smysluplně a přejdi na další volný.

  > **Pokyn v plánu je teze k ověření, ne doložený fakt.** Sloupec C u 218 z 338 řádků
  > začíná návěštím „Data:" a rovnou tvrdí závěr (ověřeno 17. 9. 2026; návěští „Teze:"
  > mají jen 2 řádky). To návěští neznamená, že je tvrzení doložené — znamená, že ho
  > někdo považoval za pravděpodobné, když řádek zakládal.
  >
  > **Teze z plánu proto vždy ověř v B2 a piš závěr podle zdrojů, ne podle plánu.**
  > Když ji zdroje nepotvrdí, uprav závěr článku a **rozdíl zapiš do podkladů runu** — jinak se
  > stejná neověřená teze vrátí příště v dalším řádku.
  >
  > **Pozor na záměnu „nedoloženo" za „prokázaně nulové".** Že se nenašla univerzální
  > hodnota, neznamená, že daná věc nemá vliv. Formuluj to, co zdroje unesou: *nemáme
  > doložený univerzální počet slov* není totéž jako *na délce nezáleží*. Tahle záměna
  > je nejčastější vada zděděná z plánu.
  >
  > **Když přednost vznikne**, zapíše se sem jako samostatný odstavec s datem. Po splnění se odsud **maže** — historie zůstane v `blogger/PRIORITA_<datum>.md`. (Dvě splněné přednosti z 26. 8. a 2. 9. 2026 odsud odstraněny 15. 9. 2026.)
- **B2 — Hloubkový research tématu:** cílený `WebSearch` na vybrané téma (fakta, zdroje, co pokrývají konkurenti) + cílená analýza KW na **Marketing Miner** (přesná hledanost, long-tail, sezónnost z měsíců v CSV, otázky a rostoucí slova pro FAQ — u úzkých témat bývají prázdné, náhrady viz C1).
  > **Navazující článek z plánu je kandidát na odkaz, ne povinný odkaz.** Než na něj
  > odkážeš, **otevři ho a přečti**. Když v něm najdeš nedoložené tvrzení, **odkaz
  > vynech** — interní odkaz je doporučení a nemá vést na text, který bys sám nenapsal.
  > Nález zapiš do tabulky „Otevřené kandidáty" v `REFRESH_QUEUE.md` a **článek neopravuj**;
  > refreshe dělá jiný nástroj. Vzor: 17. 9. 2026 měl nový text o délce obsahu odkazovat
  > na `aktualizace-obsahu-pro-ai`, ten má ale v dlaždicích intervaly „30–90 dní" se
  > zdrojem uvedeným jen jako „analýzy". Odkaz vypuštěn, nález předán.

- **B3 — Uložení podkladů:** `research.md` **začíná hlavičkou „Co je ověřeno a čím“ podle Z16** —
  čtyři řádky (dokumentace · rozhraní · měření · nelze ověřit), každý s odkazem a datem.
  Prázdný řádek znamená „hledal jsem a nemám“, ne „zapomněl jsem“. Zbytek: kurátorovaný
  záznam runu ulož do `blogger/research/<slug>/research.md` (cílové KW, long-tail, highlighty z rostoucích slov, poznámky o konkurenci, zdroje) — commituje se jako stopa rozhodnutí. **Hrubé dumpy z Marketing Mineru** (kandidátní CSV) patří do `blogger/Data Drive/data/RRRR-MM-DD_<slug>/` (viz A2), do repa ani do složky skillu je nedávej. Složka `blogger/research/` je mimo `src/` a `public/` → nedeployuje se.

  > **Když nástroj selže, zapiš to — nedopočítávej a nezamlčuj.** Do `research.md` patří
  > jednotný řádek: **který nástroj · kolik pokusů · jaká chyba · která tvrzení proto
  > nelze použít**. Příklad z 17. 9. 2026: *Google Trends — 2 pokusy, oba HTTP 429
  > (rate limit); sezónnost a rising queries proto v článku netvrdíme.*
  >
  > Selhání nástroje **není důvod zastavit článek**, když téma unesou jiné zdroje. Je to
  > ale důvod nepsat závěry, které se o chybějící data opíraly. **Nedostupná data nejsou
  > nulová poptávka** — stejné pravidlo jako u prázdných výsledků v A2.

  > **U tvrzení o cizí platformě ulož do `research.md` přehled podmínek.** Shrnutí
  > dokumentace snadno zachytí hlavní podmínku a tiše zahodí vedlejší — a chybějící
  > podmínka z článku udělá nepravdu, i když je zbytek správně. Tabulka to drží
  > pohromadě pro tebe i pro auditory:
  >
  > | Tvrzení | Podmínky | **Konzistence** | Výjimky | Primární zdroj |
  > |---|---|---|---|---|
  > | Stránka může být použita v AI funkcích Googlu | indexace · způsobilost k úryvku · **zahrnutí webu** (nastavení *Search generative AI* v Search Console) | — | zobrazení není zaručené | odkaz na aktuální dokumentaci |
  > | `alternateName` u `Organization` pomůže s alternativním názvem značky | platná strukturovaná data | **název v `Organization` se musí shodovat s názvem webu** | — | odkaz na aktuální dokumentaci |
  >
  > **Sloupec „Konzistence" je tam schválně.** Doporučení platformy často nestojí jen na
  > tom, co uděláš na té stránce, ale na tom, co musí souhlasit **jinde na webu**. To
  > není podmínka ani výjimka a v tabulce bez tohoto sloupce nemělo kam — proto se
  > požadavek na shodu názvů v běhu 17. 9. 2026 ztratil. Prázdná buňka znamená, že jsi
  > konzistenční požadavky hledal a žádné nejsou.
  >
  > Řádek ten příklad ukazuje i s vadou, která ho vyvolala: první rešerše (17. 9. 2026)
  > zachytila indexaci a úryvek, ale zahrnutí webu vynechala. Našel to až auditor faktů.
  >
  > **Vyplň všechny čtyři sloupce.** Prázdné „Výjimky" znamenají, že jsi je hledal a
  > žádné nejsou — ne že jsi na ně zapomněl.

---

## BLOK C — Draft a dvoukolová audit smyčka

- **C1 — První verze článku** podle `blogger/ARTICLE_TEMPLATE.md` + `blogger/README.md`:
  - Frontmatter: **8 povinných polí** — `title`, `description`, `answer`, `slug`, `category`, **`tags`**, `updated`, `keywords`. (`tags` se dřív v dokumentaci nepočítalo, má je všech 165 článků; ověřeno proti `src/content.config.ts` 15. 9. 2026.) Plus **`variant: "rich"`**, které schéma nevynucuje, ale bez něj se nevykreslí rich layout. `keywords` z B2.

  **`category` = sloupec D tabulky.** Schéma zná jen `tutorial`, `analysis`, `defensive`, `case-study` (`z.enum` v `src/content.config.ts`) — jiná hodnota shodí build. Sloupec D nese kategorii **od 16. 9. 2026**; do té doby se jmenoval „Typ" a měl `článek` ve všech 338 řádcích (nulová informace). Naplněn byl ze značek `Kategorie:` v Pokynech. Pořadí:
  1. **Hodnota ve sloupci D** — vyplněná u 276 z 338 řádků (analysis 145, tutorial 130, case-study 1).
  2. **Když je D prázdné** (62 řádků, z toho 46 reálně k napsání), urči kategorii podle obsahu — tabulka „Kategorie — co kam patří" v `README.md`. Orientačně: krok-za-krokem postup = `tutorial` (kroky do textu jako `Stepper`, **pole `howto` se od 20. 9. 2026 nepoužívá** — Z15), měření / trend / rozbor dat = `analysis`, „jak omezit/vypnout" = `defensive`, konkrétní klient s čísly = `case-study`. Volbu zdůvodni v podkladech runu a **zvolenou hodnotu rovnou doplň do sloupce D**, ať ji příští běh neřeší znovu.
  3. Sloupec C (Pokyny) u některých řádků nese starší značku `Kategorie: …` i s kontextem (např. „tutorial (+ howto schema)"). **Přednost má sloupec D**; značka v Pokynech je historická poznámka a odstraněné pole se podle ní neobnovuje (Z15).
    **Formát H2 je závazný pro celý web.** Každý H2 nese `<span class="hl">klíčový pojem</span>` **i** `<strong>pointu</strong>` a prostý text mezi tím; H3 zůstávají prostý text. Plné znění v `CLAUDE.md` § VI, vzory nahoře v `ARTICLE_TEMPLATE.md`. Stav k 16. 9. 2026: sekce a pilíř 100 %, **blog jen 142 z 1 359 H2** — u nových článků to drž od začátku, retrofit starých je jiná práce.

- Tělo: `answer` (40–60 slov, sebestačná) → lead → 3–6 H2 sekcí (fakta z B2) → **FAQ** (z otázek a rostoucích slov / „people also ask") → CTA na konkrétní produkt (tutorial/defensive → Pack nebo Free PDF; analysis/case-study → Audit). **Název a cenu produktu přečti před psaním CTA v `src/content/pages/{pack,audit,navod-zdarma}.ts`** — je to jediný zdroj pravdy. Nabídky se přejmenovávají (audit 16. 9. 2026) a opsaný název z dokumentace znamená druhé nasazení.

  **Když data mlčí — FAQ stojí na stupňovaném zdroji, ne na jednom.** Otázky a rostoucí
  slova bývají u úzkých českých témat prázdné. Změřeno 17. 9. 2026 ještě na Google Trends:
  `geo optimalizace`, `aeo optimalizace` i `llms txt` vrátily **0 rising queries** a
  našeptávač to zachránil jen někdy — `llms txt` dal 10 návrhů, `geo optimalizace` vrátil
  jen sám sebe a `aeo optimalizace` nic. Ber první neprázdnou vrstvu:
  1. **Otázky a rostoucí slova** z Marketing Mineru (`navrhy --typ otazky`, `--typ rostouci`, viz A2).
  2. **Našeptávač** Googlu a YouTube (`naseptavac`, zdarma) a „people also ask" v SERP.
  3. **FAQ konkurence** na stejné téma.
  4. **Doložené praktické problémy** — co se reálně řešilo v zakázkách, v měřeních
     nebo v předchozích článcích. Tahle vrstva nezávisí na žádném nástroji a u
     nejužších témat bývá jediná dostupná.

  **Prázdná data nejsou nulový zájem.** Znamenají, že to nástroj neměří — u českých
  odborných spojení je to normální stav, ne signál o tématu. Nedělej z toho závěr a
  nevyhazuj kvůli tomu řádek z plánu.

  **U každé otázky si poznač, odkud je** (Marketing Miner / našeptávač / SERP / konkurence / praxe)
  a zapiš to do podkladů runu. Bez toho nejde poznat, jestli FAQ stojí na datech, nebo na dojmu.
  - Brand voice + zakázaný slovník dle `marketing/05-messaging-a-tonalita.md`.
  - **Vazba na aktuální rok:** kde to dává smysl, ukotvi titulek / obsah / `keywords` na aktuální rok (např. „…2026"); aktuální rok zjisti z dnešního data. Při aktualizaci staršího článku bumpni rok i `updated:`.
  - **Design komponenty rovnou tady, ne až v bloku D** (změna z 15. 9. 2026): rozbij text komponentami podle `docs/section-page-standard.md` — postup a výčet v **D1**. Důvod: při převodu odstavce do tabulky nebo kroků se ztrácejí výhrady („podle dokumentace", „většinou"), které se do buňky nevejdou. **Auditor musí vidět text v podobě, která půjde ven**, ne polotovar.
- **C2 — Audit #1 = osa faktů (Codex):** sestav brief = celý článek **včetně komponent** + **kontextový rámec** (viz blok níže, vč. aktuálního roku) + **hlavičku „Co je ověřeno a čím“ z `research.md`** (Z16) → pošli auditorovi. Zadání = sdílený základ `blogger/auditor-system.md` **plus osa** `blogger/auditor-osa-fakta.md` (Z19) **plus brief**:

  > **Auditor si smí a má hledat vlastní zdroje** (změna z 15. 9. 2026). Nedávej mu jen svůj výběr z B3 — na tom by ověřil jen to, cos našel ty, a nenašel by, cos přehlédl. Do briefu napiš výslovně: *ověř tvrzení proti zdrojům, které si najdeš sám, a aktivně hledej protidůkaz — nesnaž se tvrzení potvrdit, snaž se ho vyvrátit.* Nález bez doloženého zdroje se nezapracovává.

  ```bash
  K="$HOME/.claude/skills/predat-codexu/scripts/codex-ukol.sh"
  OUT="/Users/ultroncloudehome/Desktop/Ultron DISK/Dokumenty/CODEX/z-clauda/RRRR-MM-DD-audit1-<slug>"
  mkdir -p "$OUT"   # do složky dej článek, research.md a texty zdrojů (zdroje/)
  cat blogger/auditor-system.md blogger/auditor-osa-fakta.md "$OUT/brief.md" > "$OUT/zadani-audit1.md"
  bash "$K" --slozka "$OUT" --uroven high - < "$OUT/zadani-audit1.md" > "$OUT/audit1-vysledek.md"   # na pozadí
  cp "$OUT/audit1-vysledek.md" "blogger/research/<slug>/audit1-vysledek.md"
  ```
  > Codex nevidí tuhle konverzaci a **nemá v sandboxu síť**: co má ověřit, musí mít v zadání nebo ve složce
  > úkolu (článek, `research.md`, texty zdrojů). Audit spusť na pozadí (Bash `run_in_background`) a na dokončení
  > počkej, nic nekontroluj ve smyčce. Výstup začíná řádky `VLAKNO:` a `STAV:`, nálezy jsou pod
  > `--- ODPOVĚĎ CODEXU ---`. ID z `VLAKNO:` si poznač, C5b jde do téhož vlákna přes `--navazat`. Kopii
  > v `research/` před commitem očisti od absolutních cest (`SLOZKA:`, `LOG:`) a zkontroluj URL podle Z2.
  > Limit předplatného („You’ve hit your usage limit“): postup v `_kontext/pasti.md` § VI.
- **C3 — Oprava #1:** zapracuj audit + vlastní úsudek (auditor není absolutní — rozhoduješ ty).
  Každou opravu dohledej **v celém souboru podle Z17** (tělo, `answer`, `faq`, vlastnosti komponent)
  a rozhodnutí zapiš do `vyporadani.md` podle Z18 — ten soubor je vstupem do C4.
- **C4 — Audit #2 = osa jazyka a struktury (Codex):** pošli opravenou verzi a v briefu **uveď,
  že jde o verzi po 1. auditu** — přilož celé `vyporadani.md` (Z18), ať auditor kontroluje i to,
  jestli opravy sedí, místo aby hledal totéž znovu. Volání stejné, jen osa a výstupy `audit2-*`:

  ```bash
  OUT="/Users/ultroncloudehome/Desktop/Ultron DISK/Dokumenty/CODEX/z-clauda/RRRR-MM-DD-audit2-<slug>"
  mkdir -p "$OUT"   # do složky dej opravený článek a celé vyporadani.md
  cat blogger/auditor-system.md blogger/auditor-osa-jazyk-struktura.md "$OUT/brief.md" > "$OUT/zadani-audit2.md"
  bash "$K" --slozka "$OUT" --uroven high - < "$OUT/zadani-audit2.md" > "$OUT/audit2-vysledek.md"   # nové vlákno, na pozadí
  cp "$OUT/audit2-vysledek.md" "blogger/research/<slug>/audit2-vysledek.md"
  ```
- **C5 — Oprava #2:** zapracuj + vlastní úsudek → **finální text**.
  > **„Opraveno" zapiš až po kontrole celého souboru — pravidlo Z17.** Stejná formulace bývá
  > v nadpisu, v tabulce, v `answer`, ve `faq` i ve vlastnostech komponent. Nezkontrolovaný
  > výskyt je horší než neopravený nález: vypořádání pak tvrdí nepravdu. Doplň `vyporadani.md` (Z18).
- **C5b — Doověření zásadních oprav** (od 15. 9. 2026): u nálezů, které auditor označil za **zásadní** (chybné číslo, neplatné tvrzení o platformě, nedoložený slib), **nestačí je označit za opravené**. Pošli opravenou pasáž zpátky auditorovi s otázkou, jestli oprava obstojí — přes Codex do vlákna auditora, který nález našel: `bash "$K" --navazat <VLAKNO> --slozka "$OUT" --uroven high - < "$OUT/c5b.md" > "$OUT/c5b-vysledek.md"`.
  - **Rozsah:** jen zásadní nálezy, ne stylistika.
    > **Před předáním auditorovi dokonči všechny související editace.** Během ověřování
  > kontrolovanou pasáž **neupravuj** — auditor by posuzoval stav, který už neplatí, a
  > vrátil by nález na něco, co je mezitím opravené. Když je změna během ověřování
  > nezbytná, ověřování zruš, změnu dokonči a pošli novou verzi.
  - **Podklady přilož ke každému tvrzení v posílané pasáži, ne jen k opravenému nálezu.**
    Auditor C5b brief z kola 1 nevidí. 14. 10. 2026 (blok „odhlášení ze Seznam AI“) vrátil
    dva body jako NEOBSTOJÍ jen proto, že výtah vynechal doklad k větám, které v pasáži
    stály vedle opravy — a padlo na to jediné povolené kolo navíc.

- **Strop se počítá na nález, ne na článek — ale článek má vlastní strop.**
  - **Doověření téhož zásadního nálezu: jedno kolo navíc.** Když oprava ani po něm
    neobstojí, eskaluj na člověka do vlákna.
  - **Nový zásadní nález závěrečného auditora** není další kolo téhož — oprav ho a nech
    **jednou cíleně ověřit tím auditorem, který ho našel**.
  - **Ověření dokončené stylistické náhrady není kolo faktického auditu.**
  - **Globální strop: nejvýš dva nové zásadní nálezy po C5 odbav sám. Třetí eskaluj**,
    i když je nový a i kdyby byla oprava triviální. Tři nové zásadní nálezy po třech
    auditech neznamenají tři nehody, ale že s článkem je něco systémově špatně —
    a to je informace pro člověka, ne důvod k dalšímu kolu.
- **C6 — Jazyková kontrola (POVINNÁ, před buildem):** finální text projeď skillem `cestina-audit`. Bez ní se článek nepublikuje.

  ```bash
  python3 blogger/jazyk-check.py src/content/articles/<slug>.mdx --slovnik blogger/JAZYK_SLOVNIK.md
  ```

  1. **Mechanický průchod** — cíl je **0 nálezů** (⛔ i ⚠️). Nejčastější vada celého korpusu: česká uvozovka `„` zavřená rovnou `"`.
  2. **LLM průchod** — externí volání gpt-5.4 se od 30. 10. 2026 nepoužívá (OpenAI API vypnuté), náhradou je **nezávislý jazykový audit kola 2** (C4 přes Codex); jeho nálezy posuzuj podle `SKILL.md` (obsahuje i výčet toho, **co vadou není** — zavedená oborová mluva, zdomácnělé latinismy, běžná česká odborná spojení, názvy nástrojů a metrik).
  3. **Kontrola kontextu u každé náhrady** — pád, číslo, rod, význam v tomhle textu. Slovník navrhuje slovo, ne tvar.
  4. **Nový nález → pravidlo jen když je strojově rozpoznatelný.** Zapiš řádek do `blogger/JAZYK_AUDIT_LOG.md` u **každého** nálezu. Do `blogger/JAZYK_SLOVNIK.md` ale přidej regex jen tehdy, projde-li testem:

     > Poznám tu vadu spolehlivě **bez toho, abych rozuměl zbytku věty**?

     - **Ano** → pravidlo do slovníku (úroveň, regex, náhrada, důvod, původ). Typicky: anglicismus s českou náhradou, typografická vada, konkrétní fráze marketingové vaty.
     - **Ne** → **žádný regex**, jen záznam v auditním logu. Typicky: vada, o které rozhoduje význam věty, doloženost tvrzení nebo to, co je kolem. Mechanické zobecnění by začalo hlásit i správnou češtinu a checker by se stal nedůvěryhodným.

     Regex piš s hranicí slova `\b`, ať nechytá delší slova — drží to 299 z 313 současných pravidel (ověřeno 17. 9. 2026). Když vada závisí na kontextu, ale chceš na ni upozorňovat, patří na úroveň **⚠️** (řeší se u prvního výskytu), ne **⛔**. **A zúži ji na ten kontext** — plošný zákaz jednoho slova označí i správnou češtinu (pravidlo proti kalku *surface* hlásilo „povrch, na který se používá čistič"). K takovému pravidlu připiš do sloupce Proč **protipříklad** `Nechytá: «správné použití»`. Slovník i článek jdou **v jednom commitu**.

  5. **Nález, který je předmětem článku → výjimka do souboru, ne do slovníku** (od 21. 9. 2026).
     Článek o názvosloví musí citovat tvar, který slovník hlídá. Marker patří do frontmatteru
     kontrolovaného souboru (YAML komentář se nevykresluje):

     ```yaml
     # jazyk-vyjimka: `Přehled(y|ech|ů|ům) od AI` — slovníček názvů, cituje titulky nápovědy
     ```

     Checker pak vypíše `~ výjimka v souboru · <regex> · 13x potlačeno · <důvod>` a nález
     nepočítá do „k řešení“. **Překlep v regexu, chybějící důvod i rozbitý tvar markeru hlásí
     `!!` a výjimka se neuplatní** — tichá falešná výjimka tedy nejde vyrobit. Do slovníku
     patří jen výjimka platná pro **celý web** (vlastní jméno, oficiální název zásady);
     do markeru `[skip:slug]` se nové slugy **nepřidávají**. *(Precedens:
     `ceske-nazvy-ai-funkci-google` měl 13 nálezů na vlastní téma — dřív by to znamenalo
     třetí slug u globálního pravidla, teď je výjimka u článku, kterého se týká.)*

  > Plný postup a pojistky: `~/.claude/skills/cestina-audit/SKILL.md`. Slovník i checker jsou tam symlinky na soubory v tomhle projektu — pravidla se přidávají jen tady.

### Kontextový rámec pro auditora (vkládá se do briefu)

> Toto je marketingový a vzdělávací článek pro web **aiseo-optimalizace.cz** — edukativní web
> o AI éře vyhledávání (SEO/GEO/AEO/AIO). Web informuje o tématu a zároveň nabízí ke koupi
> **AI SEO Wireframe Pack** (PDF návod, 1 490 Kč) a **Audit AI viditelnosti** (3 600 Kč) — **aktuální znění vždy ověř v `src/content/pages/pack.ts` a `audit.ts`**, ne odsud. Provozovatel:
> Sniper Design (Zlatý partner Upgates od 2016, vlastní e-shop MEGA DETAIL).
> Auditor hodnotí: věcnou správnost, soulad s brand voice (žádný zakázaný žargon, žádný overclaim),
> citovatelnost pro AI (krátká odpověď, hustota faktů, FAQ), SEO (titulek, description 70–160, struktura),
> relevanci CTA. Uveď aktuální rok (např. 2026), podle kterého má auditor hodnotit aktuálnost.
> Vrať konkrétní seznam oprav, ne obecnosti.

---

## BLOK D — Design, featured image, publikace, uzávěr

- **D1 — Design optimalizace** — **dělá se už v C1, před audity** (změna z 15. 9. 2026). Tady zůstává jen referenční popis a kontrola, že je hotová. Podle `docs/section-page-standard.md` rozbij „wall of text" komponentami z `src/components/blocks/` (`DoDont`, `Stepper`, `Insight`, `Mistake`/`MistakeGrid`, `Persona`/`PersonaGrid`, `CompareTable`, `SourceCard`, `PromptList`…). Vizuální oporu vlož k otázce, kterou vysvětluje. Pro grafy a schémata platí [šablona Vizuální analýza](ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md). Vyžaduje viditelný HTML text, vztah vyjádřený grafikou a ověření skutečné výšky bloku na mobilu i desktopu.
  - Při volbě **Vizuální analýzy** použij v MDX import z [šablony](ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md) a obaly `va-story`. Rozvrhni celý článek od titulní ilustrace po poslední krok. Ukaž vysvětlení vedle grafiky, širší srovnání nebo ilustrovanou volbu podle tématu. V D3 ověř v prohlížeči celou kompozici, pořadí na mobilu a funkčnost ovládání. Samotné zkrácení textu a několik samostatných bloků nestačí.
  - Článek je proto **`.mdx`** (kvůli importu komponent) + `variant: "rich"` ve frontmatteru.
  - Importy v hlavičce MDX za frontmatterem: `import X from "../../components/blocks/X.astro";`
- **D2 — Featured / OG image** (POVINNÁ — bez ní 404 na kartě i heru). Plný postup: `blogger/IMAGE_GUIDE.md`. V kostce:
  - Generuj přes **Codex** (`predat-codexu`, vestavěný imagegen, `--uroven low`) v rozměru **1536×1024** a PNG ze složky úkolu zkopíruj do `public/og/<slug>.png`; příkaz v `IMAGE_GUIDE.md` §1. (NE difúzní modely — komolí češtinu.)
  - ⚠️ **To PNG je jen pracovní mezikrok. Do repa NEPATŘÍ** — po odvození `.jpg` a `.webp` ho smaž (`rm public/og/<slug>.png`). Šablona na `.png` nikde nesahá. Rozhodnutí z 15. 9. 2026; 98 starších článků má PNG v repu z doby, kdy to pravidlo neplatilo — nevadí, nové se nepřidávají.
  - Prompt = konstantní stylová preambule (flat vektor, indigo/navy, světlé pozadí, sparkles) + scéna k tématu + **CZ text vlevo nahoře** (hlavní KW + podtitul, správná diakritika). Šablona v `IMAGE_GUIDE.md` §5.
  - **Kompozice:** důležitý obsah do horních **~84 %** — zobrazení ořízne spodních ~16 %.
  - Zadání obrázku do **jednoduchých** uvozovek, uvnitř žádný apostrof — nebo ho ulož do `zadani-obrazek.md` a pošli přes `-` (stdin).
  - ⛔ **Do promptu NIKDY `no text` / `no letters`** — CZ nadpis je povinná součást stylu. (Runy 51–62 na tomhle spadly: vznikla série tmavých abstraktních obrázků bez textu, přegenerováno 2026-07-27.)
  - **Zkontroluj** vygenerovaný PNG (Read): čitelný a správně napsaný CZ text + kompozice; jinak uprav prompt a regeneruj.
  - **Vyrob `.jpg` (1200×800) + `.webp` odvozeniny** — to jsou jediné dva soubory, které jdou do repa. Šablona sahá na `.jpg` (hero + og:image) a `.webp`. Příkaz v `IMAGE_GUIDE.md` §2b. Volitelnou master kopii do `_source/_blog-images/` **přeskakuji** — mimo blogger scope.
- **D3 — Publikace** (dle `blogger/README.md`):
  - `npm run build` (validace frontmatteru + komponent)
  - `git add` JEN vlastní soubory, **nikdy `-A`**. Úplný výčet toho, co run smí commitovat:
    - `src/content/articles/<slug>.mdx` — článek
    - `public/og/<slug>.jpg` a `public/og/<slug>.webp` — **vyjmenuj oba, nepoužívej hvězdičku** (`public/og/<slug>.*` by přibalilo zakázané `.png`, viz D2)
    - `public/blog/<slug>/` — jen když má článek obrázky v textu
    - `blogger/research/<slug>/` — podklady a audity tvého runu (B3)
    - `blogger/JAZYK_AUDIT_LOG.md` — řádek z C6, přidává se **vždy**
    - `blogger/JAZYK_SLOVNIK.md` — jen když v C6 vzniklo nové pravidlo
    - `blogger/obsahovy-plan.csv` — **NE v publikačním commitu.** Uzávěr jde samostatným commitem až po zeleném CI, viz níže
    - `blogger/REFRESH_QUEUE.md` — jen u refresh runu (A6)

    Nic jiného. **`.png` do commitu nepatří.**
  - commit `Blog: …` (obrázek jde se článkem) → `git push origin main` → CI ~1–2 min

  > **Červené CI kvůli kroku IndexNow run neshazuje** *(rozhodnutí uživatele 26. 9. 2026)*.
  > Krok `IndexNow` končí nenulovým kódem, kdykoli commit namapuje víc než **60 URL**
  > (`MAX_URLS` ve `scripts/indexnow.mjs`) — každý blok oprav tu hranici z definice překročí.
  > Podání je přitom vypnuté (`INDEXNOW_ENABLED: "0"`, Bing vrací 403), takže se nic neodesílá.
  > **Postup:** ověř v `gh run view --json jobs`, že prošly kroky **Build**, **Upload + activate**
  > a **Smoke test** a že selhal **jen** IndexNow. Pak je run v pořádku — pokračuj živou
  > verifikací. Neřeš to a nehlas to znovu na board; zapsáno je to tam z 26. 9. 2026.
  > Kterýkoli jiný červený krok je skutečná chyba a řeší se.
  - verifikace: `curl -sSI .../blog/<slug>/` → 200, **`curl -sSI .../og/<slug>.jpg` → 200**, listing `/blog/`, sitemap, JSON-LD (≥ 2); **mobilní kontrola na 375 px ve dvou krocích, viz níže**.; očima karta + hero (text obrázku se neusekne)

  **Mobilní kontrola (375 px) — dva kroky, nezaměňovat.**

  **1. Strojově změř přesah.** Nespoléhej na oko, přesah je měřitelný. V náhledu
  nastav viewport na **375 px** (ne 390) a spusť v konzoli:

  ```js
  (() => {
    const vw = document.documentElement.clientWidth;
    const klipuje = el => ['auto','scroll','hidden','clip'].includes(getComputedStyle(el).overflowX);
    const bad = [];
    document.querySelectorAll('main *').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || (r.right <= vw + 1 && r.left >= -1)) return;
      let p = el.parentElement, orezano = false;
      while (p && p !== document.documentElement) { if (klipuje(p)) { orezano = true; break; } p = p.parentElement; }
      if (!orezano) bad.push({ tag: el.tagName.toLowerCase(), cls: (el.className||'').toString().slice(0,45) });
    });
    return { strankaScrollujeVodorovne: document.documentElement.scrollWidth > vw, pretekajicich: bad.length, nalez: bad.slice(0,5) };
  })()
  ```

  Musí vrátit `pretekajicich: 0` a `strankaScrollujeVodorovne: false`. **Ověřeno
  17. 9. 2026** oběma směry: na čistém článku vrací 0, na nasimulovaném dlouhém
  `linkLabel` v `SourceCard` vadu chytí. Klipující předky přeskakuje schválně —
  široká tabulka ve scrollovacím obalu není vada.

  **2. Teprve pak projdi článek okem.** Nejdřív si **vypiš použité typy bloků** a
  každý zkontroluj v čitelné velikosti shora dolů. Oko řeší to, co skript neumí
  posoudit: čitelnost, ořez obrázků, zalomení nadpisů, pořadí prvků.
  **Celostránkový zmenšený snímek ani šířka dokumentu vizuální kontrolu nenahrazují.**

  Do reportu piš **jen skutečně provedené kontroly**. Po dokončení vrať viewport zpět.

  Když přeteče komponenta a ne tvůj text, **neobcházej to zkrácením obsahu** — zapiš
  nález do `cross-session/aiseo-optimalizace.md` pro vývojovou session.
- **D4 — Uzávěr tabulky:** v `obsahovy-plan.csv` u řádku nastav `Publikováno = ano` a `URL = https://aiseo-optimalizace.cz/blog/<slug>/`. Commituj (`Blog: obsahový plán — <slug> publikováno`).

  > **Pořadí je závazné, uzávěr jde až nakonec.**
  > 1. Commitni článek, obrázky, rešerši a audity. **Bez `obsahovy-plan.csv`.**
  > 2. Pushni, počkej na **zelené CI** a ověř živou stránku (D3).
  > 3. Teprve pak nastav `Publikováno = ano` + URL a udělej **samostatný commit uzávěru**.
  >
  > Důvod: ve sloučeném commitu tabulka tvrdí `ano` dřív, než CI doběhne — a když
  > nasazení spadne, zůstane v plánu nepublikovaný článek označený jako publikovaný.
  > Řádek plánu je evidence, ne předpověď.
- **D5 — Report:** vlož URL nového článku do vlákna ke kontrole obsahu. Po netriviálním researchi krátký záznam do `cross-session/aiseo-optimalizace.md`.

---

## 📊 Legenda obsahového plánu (`obsahovy-plan.csv`)

| Sloupec | Název | Obsah |
|---|---|---|
| A | Klíčové slovo | Hlavní cílové klíčové slovo nového obsahu |
| B | Téma | Téma / rozšířená klíčová slova / rozšířené zadání |
| C | Pokyny | Doplňující pokyny, varování (kanibalizace, update vs. nový) — **vždy přečíst v B1** |
| D | Kategorie | `tutorial` · `analysis` · `defensive` · `case-study` → jde přímo do `category` frontmatteru. **Prázdné = urči podle obsahu a rovnou doplň** (viz C1). Přejmenováno z „Typ“ 16. 9. 2026 — dřív bylo ve všech řádcích `článek` a nic neneslo |
| E | Publikováno (ano/ne) | Default `ne`; po publikaci `ano` |
| F | URL | Po publikaci doplnit `https://aiseo-optimalizace.cz/blog/<slug>/` |

---

## 🚫 Pravidla a hranice (no-go)

- **Edituji v rámci tohoto pipelinu:** `src/content/articles/<slug>.mdx`, `public/blog/<slug>/`, `public/og/<slug>.jpg` + `.webp`, `blogger/obsahovy-plan.csv`, `blogger/research/<slug>/`. Importuji (ne edituji) existující komponenty z `src/components/blocks/`.
- **NESahám** na `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/`, `src/content/sections|pillar/`, `_source/`, `worker/`, `astro.config.mjs`, `package.json`, `.github/`, `CLAUDE.md`. Když potřebuju novou komponentu → eskalace na hlavní vlákno.
- **Slug po publikaci NIKDY neměnit.** `updated:` nikdy v budoucnosti.
- **Žádné secrets** (API klíče z env, nikdy do textu/promptu/logu/gitu).
- **Žádné `--no-verify`, `--force`, `--no-check`.**
- **Auditor neurčuje, rozhoduji já** — ale ignorovat ho jen s důvodem.

---

## ✅ Per-run checklist

- [ ] A: trend research → ≥ 2 nové řádky v `obsahovy-plan.csv`; **duplicity kontrolovány dvoukrokově** (metadata všech → celé jen blízké)
- [ ] B: vybrán první volný řádek, **přečten sloupec C**, hloubkový research + KW
- [ ] **B3: `research.md` má hlavičku „Co je ověřeno a čím“** — dokumentace · rozhraní · měření ·
      nelze ověřit (Z16). Prázdný řádek „rozhraní“ znamená, že v článku nesmí být tvrzení o UI
- [ ] C1: draft s answer + FAQ + CTA, **8 povinných polí včetně `tags`**, `variant: "rich"`, brand voice OK
- [ ] **C1b: titulek pro SERP** — `seoTitle` do 60 znaků, nebo vědomé rozhodnutí, že stačí `title`. Popis nestačí, rozhoduje slib akce (viz `ARTICLE_TEMPLATE.md`)
- [ ] C2–C5: 2 kola auditu přes Codex zapracována (odpověď pod `--- ODPOVĚĎ CODEXU ---` celá, `STAV:` bez chyby), **auditor měl pokyn hledat
      vlastní zdroje a protidůkazy**, a **každé kolo mělo svou osu** — kolo 1 fakta, kolo 2 jazyk
      a struktura + kontrola vypořádání (Z19)
- [ ] **Z17: každá oprava dohledána grepem v celém `.mdx` včetně frontmatteru** (`answer`, `faq`,
      vlastnosti komponent) — ne jen na místě, které audit citoval
- [ ] **Z18: `vyporadani.md`** — zapracováno / nezapracováno + důvod / jazykový průchod; přiloženo
      do briefu 2. kola a commituje se s článkem
- [ ] **C5b: zásadní nálezy doověřeny** auditorem (max 1 kolo navíc, pak eskalace)
- [ ] **C6: jazyková kontrola — `jazyk-check.py` na 0 nálezů k řešení + LLM průchod + případná nová
      pravidla do slovníku.** Nález, který je předmětem článku, řeší **marker `jazyk-vyjimka:`
      ve frontmatteru** (s důvodem), ne nový slug ve slovníku
- [ ] D1: design komponenty hotové **už před audity** (v C1), `.mdx` + `variant: rich`, žádný wall of text
- [ ] **Z13: `python3 blogger/kontrola-komponent.py <soubor>` → 0 nálezů** (vlastnosti, které komponenta
      nečte nebo nevykreslí, se tiše zahodí) a po buildu grep textu z každé komponenty v `dist/`
- [ ] D2: featured image `public/og/<slug>.jpg` + `.webp` (Codex, 1536×1024, CZ text v horních ~84 %, zkontrolováno) — **pracovní `.png` smazáno, do repa nejde**
- [ ] D3: `npm run build` OK → commit (článek + `.jpg` + `.webp`) → push → CI → curl 200 (článek i `og/<slug>.jpg`). **Selhal-li v CI jen krok IndexNow, run je v pořádku** (D3)
- [ ] D4: tabulka `E = ano`, `F = URL`
- [ ] D5: URL do vlákna + (volitelně) záznam do per-projekt boardu
