---
# ─────────────────────────────────────────────────────────────────────────────
# POVINNÝ FRONTMATTER
# Validuje se proti src/content.config.ts při `npm run build`.
# Bez správně vyplněných polí článek NEPROJDE buildem a nezveřejní se.
# Pro články, jejichž pointu vysvětluje graf, výpočet nebo schéma, použij
# tento frontmatter a tělo podle ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md.
# ─────────────────────────────────────────────────────────────────────────────

title: "Titulek článku — 50 až 60 znaků, klíčové slovo nahoru"

# VOLITELNÝ, ale ROZMYSLI SI HO. Titulek pro výsledek vyhledávání.
# Když chybí, do SERPu jde `title` — což je často v pořádku, ale ne vždy.
#
# DOPLŇ HO, KDYŽ:
#   - `title` přesáhne 60 znaků (Google ho ořízne a konec čtenář neuvidí)
#   - `title` je psaný jako nadpis na stránce, ne jako slib ve výsledku
#     („Co umí X" popisuje; „Jak X zapnout: 3 způsoby" slibuje akci)
#   - článek cílí dotaz, který se v `title` nevyskytuje v tom tvaru,
#     jak ho lidé píšou
#
# JAK HO NAPSAT — měřeno na vlastních datech 7. 9. 2026:
#   Dva nejúspěšnější články blogu mají český seoTitle SE SLOVESEM,
#   ten nejlepší navíc slibuje počet způsobů:
#     „Jak vypnout AI v Googlu: 3 funkční způsoby"  → CTR 1,06 %
#     „Režim AI: co umí, k čemu se nehodí"          → CTR 0,06 %
#   Rozdíl nedělá jazyk, ale SLIB. Popis nestačí.
#
#   - do 60 znaků (delší se ořízne)
#   - klíčové slovo v prvních 30 znacích
#   - sloveso nebo číslo tam, kde to dotaz unese — ne u analytických textů,
#     kde by to znělo falešně
#   - NIKDY neslibuj, co článek nemá. Radši nudné a pravdivé.
# seoTitle: "Jak X zapnout: 3 způsoby (návod 2026)"

# 70–160 znaků (validuje se!). Hook + benefit. Co čtenář získá za 30 vteřin čtení.
description: "Co článek řeší a komu pomůže. Krátce, konkrétně, bez frází typu 'v dnešní dynamické době'. Cílem je proklik z SERPu."

# „Krátká odpověď" 40–60 slov. Sebestačná — bez kontextu zbytku článku musí dát smysl.
# Vykresluje se tučně nahoře v článku. Z ní čerpají ChatGPT / Perplexity / AIO citace.
# Konkrétní fakta, žádné fráze. NIKDY nezačínat negací.
answer: "Konkrétní 40–60 slovní odpověď na hlavní otázku článku. První věta = definice (např. 'X je metoda Y, která řeší Z'). Druhá věta = praktická aplikace nebo cena. Třetí věta = caveat nebo varianta. Žádné odkazy na 'výše/níže v článku' — musí stát samostatně."

# URL slug — JEN [a-z 0-9 -]. POVOLENA: malá písmena, čísla, pomlčka. NEPOVOLENA: diakritika, mezery, podtržítka, velká písmena.
# Toto je FINÁLNÍ URL: https://aiseo-optimalizace.cz/blog/<slug>/
# NIKDY neměnit po publikaci — rozbije Google index a interní linky.
slug: "url-slug-clanku-bez-diakritiky"

# Jedna z: defensive / case-study / tutorial / analysis
# - defensive: „Jak omezit/vypnout/zabránit…" (obrana proti AIO, scraperům)
# - case-study: konkrétní zákazník/web, before/after metriky
# - tutorial: krok-za-krokem postup
# - analysis: trendy, datové rozbory, srovnání platforem
category: "analysis"

# POVINNÉ (od 2026-07-18): 1–3 tematické tagy z registru src/i18n/tags.ts.
# Bez tagů spadne build (Zod enum). Povolená id:
#   strategie / ai-platformy / technicke-zaklady / strukturovana-data /
#   obsah / duveryhodnost / eshopy / mereni / audit-nastroje
# Vyber podle TÉMATU (ne formátu — formát drží category). Generují
# stránky /blog/tema/<slug>/ a chips na článku.
tags:
  - "ai-platformy"

# Datum prvního publikování (ISO, volitelné — když chybí, použije se updated).
# Nastav při prvním publikování a už neměň.
published: "2026-05-17"

# Datum poslední aktualizace v ISO formátu YYYY-MM-DD. ≤ dnes.
# Aktualizuj při každém významném update obsahu (ne při fix typu).
updated: "2026-09-15"

# 5–10 klíčových slov / long-tail variant. Pro <meta keywords> + interní reference.
keywords:
  - "hlavní klíčové slovo"
  - "long-tail varianta 1"
  - "long-tail varianta 2"
  - "synonymum"
  - "související termín"

# ─────────────────────────────────────────────────────────────────────────────
# VOLITELNÝ FRONTMATTER
# Smaž celé bloky, pokud nepoužíváš (YAML kolem nich nesmí zůstat).
# ─────────────────────────────────────────────────────────────────────────────

# „rich" zapne sticky TOC, dividery, numbered H3 cards, reading progress, stat tiles.
# Default je „classic" — nevyplňuj, pokud chceš classic.
variant: "rich"

# ⛔ Pole `stats:` se od 20. 9. 2026 NEPOUŽÍVÁ.
# Dlaždice se nikde nevykreslovaly — žádná šablona to pole nečetla. Rozhodnutí
# uživatele: obsah, který není vidět, je zbytečný (stejně jako `howto`). Ze 158 článků
# bylo odstraněno 585 dlaždic. Čísla patří do textu článku, kde je čtenář uvidí.
# FAQ — silně doporučeno. Vykreslí viditelné FAQ i FAQPage JSON-LD z týchž položek.
# Píše se kvůli čtenáři — FAQ rich results Google od 7. 5. 2026 nezobrazuje a přínos
# FAQPage pro AI dokumentace nedokládá (viz článek konec-faq-rich-results).
# 4–8 reálných otázek, jak je čtenář formuluje. Odpověď 1–3 věty, sebestačná.
faq:
  - q: "Otázka tak, jak ji uživatel napíše do Google nebo ChatGPT"
    a: "Odpověď v 1–3 větách. Konkrétní, sebestačná, bez odkazu na „výše v článku"."
  - q: "Druhá otázka — řeší jiný aspekt než první"
    a: "Druhá odpověď. Ideálně obsahuje 1 konkrétní fakt (číslo, název, postup)."
  - q: "Třetí otázka — typicky „kolik to stojí" / „jak rychle" / „pro koho"
    a: "Třetí odpověď. Nemíchat marketing — odpovídat na otázku."
  - q: "Čtvrtá otázka — edge case nebo námitka"
    a: "Čtvrtá odpověď. Připustit limit / variantu, kde radíš jinak."

# ⛔ Pole `howto:` se od 20. 9. 2026 NEPOUŽÍVÁ.
# Generovalo jen neviditelná data pro Google (HowTo JSON-LD). Google zobrazování
# HowTo ukončil v roce 2023 a rozhodnutí uživatele z 20. 9. 2026 zní: obsah, který
# není vidět, je zbytečný. Ze všech 63 článků bylo pole odstraněno; kroky postupu
# patří do textu jako komponenta `Stepper`, kterou čtenář vidí.
---

> **Formát H2 je závazný pro celý web.** Čtenář skenuje po nadpisech, takže holý text
> v H2 je chyba. Každý H2 kombinuje `<span class="hl">klíčový pojem</span>` (dostane barvu),
> `<strong>pointu</strong>` (to zajímavé) a prostý text mezi tím. H3 zůstávají prostý text.
>
> ```md
> ## Jak <span class="hl">režim AI</span> funguje — <strong>query fan-out</strong>
> ## <strong>Časté chyby</strong> v <span class="hl">AEO</span>
> ## Pro koho má <span class="hl">GEO</span> <strong>největší smysl</strong>
> ```
>
> Plné znění pravidla je v `CLAUDE.md` § VI. Sekce a pilíř ho drží ve 100 % nadpisů,
> blog zatím jen v 13 % — u nových článků ho dodržuj, u refreshovaných doplň.

## H2 lead — <span class="hl">rozcestníková věta</span> navazující na <strong>answer</strong>

První odstavec **prohlubuje** `answer` o jednu úroveň. Nepřepisuje ho — `answer` čte AI, tohle čte člověk.
Dva odstavce maximum. Hned za leadem skoč do první H2 sekce.

Třeba že **AI éra vyhledávání** přidává tři režimy (klasické Google, AIO, generativní nástroje
jako ChatGPT/Perplexity), pro každý platí jiná pravidla, a článek čtenáři ukáže, **jak rozhodnout, kde investovat**.

## H2 sekce 1 — <span class="hl">první pointa</span>, <strong>jedna hlavní myšlenka</strong>

Každá H2 sekce má **jednu hlavní myšlenku** + 2–4 odstavce textu nebo seznam.
Konkrétní fakta, čísla, příklady. Žádné fluff věty typu „je důležité si uvědomit, že…".

### H3 podsekce (volitelná) — zůstává prostý text

Když H2 sekce řeší dvě varianty, použij H3 jako split. Max H3, výjimečně H4.

`<span class="hl">` patří **jen do nadpisů**. `global.css` ho stylizuje selektorem `h1 .hl, h2 .hl, h3 .hl` (modrá `--color-accent`, font-weight 500) — v běžném odstavci se nevykreslí nijak, je to mrtvý span. Zvýraznění uvnitř textu dělá `**tučně**`.

## H2 sekce 2 — <span class="hl">druhá pointa</span>, třeba <strong>srovnávací tabulka</strong>

| Tabulky | Jsou |
|---|---|
| Pro | Strukturovaná porovnání |
| Proti | Když je obsah lineární |

**Tučně** zvýrazni 2–3 klíčové pojmy za odstavec, ne víc — jinak ztrácí váhu.

> Blockquote pro citaci nebo extra důležitou tezi. Používej jednou za 2–3 sekce, ne víc.

## H2 sekce 3 — <span class="hl">třetí pointa</span> s <strong>příkazem nebo kódem</strong>

Code block s jazykem v fence:

```bash
# Konkrétní příkaz, který funguje
curl -sSI https://example.com/api
```

Inline kód jako `proměnná` nebo `cesta/k/souboru`.

## Komponenty — názvy vlastností (kontrola před publikací)

> **Tahle sekce není součástí článku** — je to kontrola před publikací, proto ji jako jediný H2 níže nedrží formát nadpisů. Do článku ji nekopíruj; kostra končí sekcí Závěr a CTA.

Komponenta vykreslí jen ty klíče, které zná. **Překlep nebo cizí název klíče build nezastaví** — text prostě tiše zmizí ze stránky. Ověřeno 25. 8. 2026: `<Stepper>` měl ve 41 článcích popisy kroků v klíči `text:`, komponenta ale četla `desc:` → 42 bloků se vykreslovalo s prázdným odstavcem. Totéž znovu 10. 10. 2026: `<Mistake number="01">` místo `num` nechalo prázdné číslo u 78 karet ve 26 článcích a `<CompareTable leftTitle rightTitle>` prázdná záhlaví sloupců.

| Komponenta | Vlastnosti a klíče, které se vykreslí |
|---|---|
| `<Stepper steps={[…]} />` | položka: `title`, `desc` (**kanonický**; `text` funguje jako alias). **`label` nepoužívat** — od 10. 10. 2026 není v typu (nikdy se nevykresloval) a kontrola ho hlásí. |
| `<Checklist items={[…]} />` | položka: `title`, `desc` (nebo prostý řetězec) |
| `<CompareTable leftLabel rightLabel rows={[…]} />` | **`leftLabel`, `rightLabel` jsou povinná záhlaví sloupců** (ne `leftTitle`), `leftTone`, `rightTone`; položka řádku: `icon`, `label`, `left`, `right` |
| `<Persona>` / `<AntiPersona>` | `title` + obsah mezi tagy |
| `<Mistake num title fix>` | **`num`** (ne `number`), `title`, `fix` + obsah mezi tagy |

Tabulka je pomůcka. **Rozhoduje kontrola, která čte typy přímo ze zdrojů komponent** —
hlídá i komponenty, které tu nejsou, a vlastnosti přidané později. Pusť ji po designové
úpravě (blok D1), ještě před buildem:

```bash
python3 blogger/kontrola-komponent.py src/content/articles/<slug>.mdx   # musí skončit 0 nálezy
```

V buildu pak ověř, že se text opravdu vykreslil (Z13):

```bash
grep -o 'stp__desc[^<]*></p>' dist/blog/<slug>/index.html | wc -l   # musí být 0
```

## <strong>Závěr</strong> a <span class="hl">CTA</span>

Krátký odstavec (3–5 vět) syntézy: **co si čtenář odnese**, ne shrnutí.
Pak jedno CTA relevantní pro kontext:

- Tutorial / defensive → CTA na **Pack** (1 490 Kč): `[Stáhněte AI SEO Wireframe Pack](/pack/)`
- Analysis / case-study → CTA na **Audit**: `[<aktuální název z audit.ts>](/audit/)`
- Defensive / široký pojem → CTA na **Free PDF**: `[Stáhněte návod zdarma](/navod-zdarma/)`

> ⚠️ **Název a cenu produktu neopisuj odsud — vezmi je z datového modulu.** Tahle
> tabulka určuje jen **kam** má CTA vést. Aktuální znění je v `src/content/pages/`:
> `audit.ts`, `pack.ts`, `navod-zdarma.ts`. Přečti si ho **před psaním CTA**.
>
> Důvod: 16. 9. 2026 se audit přejmenoval z „AI SEO audit" na **„Audit AI viditelnosti"**
> a zastaralý název přežil v šabloně. Článek se kvůli tomu nasazoval dvakrát.

Žádné generické „kontaktujte nás" — vždy konkrétní produkt.

---

## 📋 Checklist před `git commit`

- [ ] Frontmatter: všech **8** povinných polí vyplněno (title, description, answer, slug, category, **tags**, updated, keywords)
- [ ] **Titulek pro SERP do 60 znaků** — `seoTitle`, a když chybí, tak `title`. Nad 60 znaků Google ořízne a čtenář neuvidí konec. Kontroluje `npm run build`.
- [ ] **Rozmyšleno, jestli článek potřebuje vlastní `seoTitle`** — `title` je nadpis na stránce, `seoTitle` slib ve výsledku vyhledávání. Rozdíl v CTR dělá slib akce, ne jazyk (měřeno 7. 9. 2026).
- [ ] `description` 70–160 znaků
- [ ] `slug` jen `[a-z0-9-]`, bez diakritiky a podtržítek
- [ ] `updated` je dnešní nebo dřívější datum (`YYYY-MM-DD`)
- [ ] `answer` je 40–60 slov, sebestačná, bez „výše v článku"
- [ ] **Každý H2 nese `<span class="hl">` i `<strong>`** — závazný formát celého webu (CLAUDE.md § VI). H3 naopak zůstávají prostý text. Kontrola **musí vypsat prázdno** (ověřeno 16. 9. 2026); co vypíše, tomu jedno z obojího chybí:
      ```bash
      grep -n '^## ' src/content/articles/<slug>.mdx | grep -Ev 'class="hl".*<strong>|<strong>.*class="hl"'
      ```
- [ ] `faq` má 4–8 otázek (silně doporučeno, ne povinné)
- [ ] **Jazyková kontrola (BLOK C6) — `python3 blogger/jazyk-check.py src/content/articles/<slug>.mdx --slovnik blogger/JAZYK_SLOVNIK.md` musí hlásit 0 nálezů** + LLM průchod dle skillu `cestina-audit`
- [ ] `npm run build` projde bez errors
- [ ] **Komponenty opravdu vykreslily text** — `grep -o 'stp__desc[^<]*></p>' dist/blog/<slug>/index.html | wc -l` musi byt `0` (chybny nazev klice build nezastavi, text jen zmizi)
- [ ] Lokálně otestováno na `npm run dev` → `/blog/<slug>/`
- [ ] Článek je v `/blog/` listingu (`npm run dev` → `/blog/`)
- [ ] Code blocks mají jazyk v fence (` ```bash`, ` ```typescript`)
- [ ] Externí linky vedou na **správné, žijící** URL
- [ ] Interní linky vedou na existující stránky (`/seo/`, `/geo/`, `/pack/`, `/audit/`, atd.)
- [ ] CTA na konci vede na **konkrétní produkt** (Pack / Audit / Free PDF), ne na generický kontakt
- [ ] **Žádné secrets** v textu (API klíče, hesla, tokeny)
