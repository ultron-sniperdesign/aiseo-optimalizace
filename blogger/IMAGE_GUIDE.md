# IMAGE_GUIDE.md — featured image k blog článku

> Pro Bloger session. Jak vygenerovat a správně umístit **hlavní obrázek**
> článku, který se zobrazí na výpisu `/blog/` (thumbnail) i v detailu článku
> (hero banner). Každý článek MUSÍ mít obrázek, jinak je na kartě + heru
> rozbitý (404) a chybí i og:image pro sdílení.

---

> ## ⛔ NEJČASTĚJŠÍ SELHÁNÍ — přečti dřív, než napíšeš prompt
>
> **CZ text v obrázku je POVINNÁ součást stylu, ne volitelný doplněk.** Nikdy do promptu
> nepiš `no text`, `no letters`, `no words` — je to přesný opak §4. Bez nadpisu vlevo nahoře
> obrázek nejde odlišit od generické abstraktní grafiky a nesedí do sady.
>
> **Nepiš prompt od nuly podle vlastního citu.** Zkopíruj preambuli z §5, doplň jen
> scénu + CZ nadpis a podtitul. Pozadí je **světle modro-šedé**, ne tmavé.
>
> **Do promptu nepřidávej vlastní pravidla.** Dodatky v §5 jsou úplný seznam. Když si vymyslíš
> další zákaz, model ho poslechne doslova a vyprázdní scénu. Konkrétně: **nikdy nepiš
> `STRICT NO-TEXT-IN-SCENE RULE`** ani nic v tom smyslu. Zákaz `no text` z odstavce výš se
> týká **náhrady CZ nadpisu**, ne popisků uvnitř scény — schválené obrázky sady popisky mají
> (`javascript-a-ai-roboti.png` má ve scéně cenovku „1 290 Kč").
>
> **Scénu popisuj předměty, ne nepřítomností.** „Prázdné sloty", „dashed outline naznačující
> chybějící údaj", „abstraktní tvar z geometrických bloků" nejsou scéna — model je vykreslí
> doslova a vznikne prázdná kostra. Sada stojí na **konkrétních rozpoznatelných objektech**
> (okno prohlížeče s tečkami v liště, dokument s řádky textu, robot, brána, trychtýř, řada
> přepínačů) a nejčastěji na **dvojici v kontrastu** — dva stavy vedle sebe se zeleným ✓
> a jantarovým ✗. Objekty mají **plné barevné výplně**, ne jen obrysy, a zabírají horní dvě
> třetiny; drobná linková ikonka uprostřed prázdné plochy je v náhledu na kartě nečitelná.
>
> *(Historie: v runech 51–62 vznikla série tmavých abstraktních obrázků bez textu, protože
> se prompty psaly ad-hoc a obsahovaly „absolutely no text". Přegenerováno 2026-07-27.
> **Přesně totéž se zopakovalo v runech 81–86** — čtyři tmavé obrázky bez textu, opět proto,
> že se prompt psal od nuly místo kopie preambule. Přegenerováno 2026-08-03. **Potřetí
> v runech 120–121**, tentokrát jinou cestou: preambule i CZ nadpis seděly, ale k promptu
> jsem si přidal vlastní `STRICT NO-TEXT-IN-SCENE RULE` a dodatek (b) o číslicích jsem
> použil plošně — u článku, jehož tématem je jedno konkrétní číslo. Výsledkem byla prázdná
> kostra panelu a beztvarý blob. Přegenerováno 2026-08-15. Když se přistihneš, že píšeš
> `#0B0D10`, `violet`, `no text`, `abstract shape` nebo vlastní `RULE:`, jsi mimo sadu —
> zastav a zkopíruj §5.)*

---

## 1. Čím generovat — skill + model

> **Od 30. 10. 2026 přes Codex** (skill `predat-codexu`, vestavěný imagegen, `--uroven low`) — OpenAI API
> se nepoužívá, rozhodnutí uživatele. Preambule, kompozice a pojistky z §5 platí beze změny. Starý příkaz
> přes `open-ai-api-core` (`image.py`, `gpt-image-2`) je odsud od 22. 12. 2026 pryč.

- **Skill:** `predat-codexu` (`~/.claude/skills/predat-codexu/scripts/codex-ukol.sh`, odkaz na `SNIPER DESIGN ULTRON/SKILLS-GDISK/predat-codexu/`).
- **Generátor:** vestavěný imagegen Codexu z předplatného ChatGPT, bez API klíče. Obrázky se počítají do limitu předplatného 3–5× rychleji; dávku nad ~10 obrázků nejdřív odsouhlas.
- **Text v obrázku:** Codex v něm často chybuje — každý obrázek otevři a diakritiku zkontroluj, opravu pošli do stejného vlákna přes `--navazat`.

### Přesný příkaz

```bash
cd "/Users/ultroncloudehome/Desktop/Ultron DISK/SNIPER DESIGN ULTRON/SNIPER DESIGN/aiseo-optimalizace.cz"
K="$HOME/.claude/skills/predat-codexu/scripts/codex-ukol.sh"
OUT="/Users/ultroncloudehome/Desktop/Ultron DISK/Dokumenty/CODEX/z-clauda/RRRR-MM-DD-obrazek-<slug>"
mkdir -p "$OUT"
# zadani-obrazek.md = prompt z §5 + „1536×1024, vygeneruj vestavěným imagegen, ulož jako <slug>.png“
bash "$K" --slozka "$OUT" --uroven low - < "$OUT/zadani-obrazek.md"
cp "$OUT/<slug>.png" "public/og/<slug>.png"   # pak odvozeniny podle §2b

# oprava textu nebo varianta ve stejném vlákně (ID z řádku VLAKNO: předchozího běhu)
bash "$K" --navazat <VLAKNO> --slozka "$OUT" --uroven low "<co opravit>"
```

`<slug>` = `slug` z frontmatteru článku. Když obrázek vznikne kódem (Pillow, SVG) místo generátoru, pošli
`--navazat` s pokynem „vygeneruj ho vestavěným imagegen“.

---

## 2. Rozměr + KRITICKÉ: jak se obrázek ořízne při zobrazení

- **Generuj 1536×1024** (poměr 3:2; rozměr napiš do zadání pro Codex výslovně).
- **ALE zobrazuje se v poměru ~16:9** (`aspect-ratio: 1200/669`, `object-fit: cover`,
  `object-position: center top`) — na kartě i v heru.
- **Důsledek: ořízne se spodních ~16 % obrázku.** Horní část zůstává.

> ⚠️ **Kompoziční pravidlo (nejdůležitější):**
> **Text dej vlevo nahoru** a **veškerý důležitý obsah do horních ~84 %** obrázku.
> Spodní pruh (~16 %) je „safe-to-crop" zóna — jen dekorace, nic podstatného tam nedávej.
> (Existující OG obrázky jsou nativně 16:9 a zobrazí se celé; nově generované 3:2
> se ořežou zespodu — proto top-safe kompozice.)

---

## 2b. POVINNÉ: dva soubory do repa, PNG je jen mezikrok

⚠️ **Opraveno 2026-07-27 podle skutečného chování šablony.** `RichLayout.astro` sahá na
`/og/<slug>.jpg` (hero `<img>` + `og:image`) a `/og/<slug>.webp` (`<source>` v `<picture>`).
**Na `.png` se nikde neodkazuje.** Když `.jpg` chybí, `og:image` vrací 404 a náhledy při
sdílení jsou rozbité (stalo se u 12 článků, opraveno commitem `ff3fa1b`).

Po vygenerování PNG **vždy vyrob obě odvozeniny**:

```bash
node -e "
const sharp=require('sharp'), s='<slug>';
sharp('public/og/'+s+'.png').resize(1200,800,{fit:'cover'}).jpeg({quality:82}).toFile('public/og/'+s+'.jpg');
sharp('public/og/'+s+'.png').webp({quality:78}).toFile('public/og/'+s+'.webp');"
```

> ⚠️ **Do repa jde jen `.jpg` a `.webp`. PNG smaž** (rozhodnutí z 15. 9. 2026):
>
> ```bash
> rm "public/og/<slug>.png"
> ```
>
> Pořadí kroků: vygeneruj PNG → zkontroluj ho na ořezu (§6 krok 3) → vyrob odvozeniny → smaž PNG → commituj `.jpg` a `.webp`. **Kontrola proběhne dřív než smazání**, takže o nic nepřijdeš.
>
> Když bude potřeba obrázek přegenerovat, vygeneruje se znovu z promptu (~5–6k tokenů). 98 starších článků má PNG v repu z doby před tímhle pravidlem — nechává se, nové se nepřidávají.

## 3. Kam uložit

- **`public/og/<slug>.jpg` + `public/og/<slug>.webp`** — dvojice, která slouží zároveň jako:
  1. **featured image** na kartě výpisu + hero v detailu (odvozeno ze slugu, žádné frontmatter pole netřeba),
  2. **og:image** pro sociální sdílení (BaseLayout bere `/og/<slug>.jpg`).
- **Žádné jiné umístění.** Nepatří do `public/blog/<slug>/` (tam jdou jen inline obrázky v textu).
- Bez `.jpg` = rozbitý obrázek na kartě, heru i v og:image.

---

## 4. Styl (musí ladit s existující sadou)

- **Flat vektorová editorial ilustrace**, moderní minimalistická, tech.
- **Paleta:** královská indigo modrá + tmavá slate navy (linky i výplně), na **velmi světlém modro-šedém pozadí**. Drobné akcentní odznaky zeleně/oranžově. **Červená/coral jen u „chyby/varování"** témat.
- **AI motiv:** jemné čtyřcípé „sparkle" hvězdičky.
- **Provedení:** zaoblené obdélníky, tenká 2px linka, hodně bílého prostoru, **flat — žádné gradienty, žádný fotorealismus.**
- **Scéna:** konceptuálně k tématu článku (prohlížeč / dashboard / karty / ikony / grafy).
- **CZ text v obrázku:** velký bold sans-serif **nadpis vlevo nahoře** (typicky hlavní klíčové slovo, např. `SEO GEO`, `AUDIT AI VIDITELNOSTI`) + menší **podtitul** pod ním. Diakritiku piš správně, krátce, přesně.
- **Bez log a značek** (NE reálné logo ChatGPT/Google — ochranné známky).

---

## 5. Prompt — šablona + příklad

Skládá se z: **stylová preambule (konstantní)** + **scéna k tématu** + **CZ text instrukce**.

### Konstantní preambule (kopíruj)

```
Flat vector editorial illustration, 16:9 landscape, modern minimal tech aesthetic.
Palette: royal indigo blue and dark slate navy line art and flat fills, on a very
light blue-gray background, small soft accent badges in green and amber. Subtle
four-point sparkle star motifs suggesting AI. Clean rounded rectangles, thin 2px
line work, generous whitespace, flat design, no gradients, no photorealism.
```

### + scéna + text (uprav per článek)

```
Scene: <konkrétní motiv k tématu — např. AI chat panel citující zdroj / answer box
nad výsledky / dashboard s grafy / checklist s varováními>. Keep key elements in the
upper and middle area.
Include legible Czech text: a large bold sans-serif headline reading exactly:
<HLAVNÍ LABEL>  in dark navy in the upper-left, and a smaller medium-weight subtitle
directly below reading exactly: <PODTITUL> . Spell the Czech text exactly with correct
diacritics. No other text, no logos, no brand marks.
```

### Hotový příklad (GEO článek)

```
Flat vector editorial illustration, 16:9 landscape, modern minimal tech aesthetic.
Palette: royal indigo blue and dark slate navy line art and flat fills, on a very
light blue-gray background, small soft accent badges in green and amber. Subtle
four-point sparkle star motifs suggesting AI. Clean rounded rectangles, thin 2px
line work, generous whitespace, flat design, no gradients, no photorealism. Scene:
an AI chat answer panel on the right showing a few abstract answer lines and one
highlighted source citation link, connected by thin lines to a document icon on the
left; sparkle stars around the panel. Keep key elements in the upper and middle area.
Include legible Czech text: a large bold sans-serif headline reading exactly: SEO GEO
in dark navy in the upper-left, and a smaller medium-weight subtitle directly below
reading exactly: Generativní optimalizace . Spell the Czech text exactly with correct
diacritics. No other text, no logos, no brand marks.
```

### Dodatky a–f (první tři ověřené 2026-08-03, další přibyly z konkrétních vad)

**a) Kompozici vynuť tvrdě, ne popisem.** Formulace „keep key elements in the upper and middle
area" nestačí — model stejně poskládá spodní řadu karet do ořezové zóny. Funguje až tohle,
přidané na konec scény:

```
CRITICAL COMPOSITION RULE: place every meaningful element within the upper two thirds of the
canvas. The bottom third must be empty light background with at most one or two faint sparkle
stars, because it gets cropped away.
```

**b) Zakaž modelu vymýšlet čísla — ale jen když ve scéně žádné být nemají.** Když je ve scéně
cokoli, co vypadá jako údaj (procenta, částky, metriky), model si je vymyslí — a nebudou
souhlasit s článkem.

**Přednostní řešení je napsat do promptu přesnou hodnotu**, kterou má vykreslit. Plošný zákaz
je až druhá volba pro scény, kde číslo nemá co dělat:

```
IMPORTANT: do not draw any digits, numbers, percentages or figures anywhere in the scene.
```

> ⛔ **Nepoužívej ten zákaz jako výchozí nastavení.** Je podmíněný, ne povinný. U článku,
> jehož tématem je konkrétní číslo, ho nedávej vůbec — vykresli to číslo. Zákaz plus formulace
> typu „the bold shape must be abstract geometry, never a numeral" vyrobí beztvarý blob
> (`miliarda-uzivatelu-ai-mode`, run 121, přegenerováno).

**c) Diakritiku v nadpisu si přečti nahlas — ověřeno 2026-08-04.** Model vykreslí přesně to,
co v promptu stojí. Když do promptu napíšeš `OBRAZKY`, dostaneš `OBRAZKY` bez čárky a je to
tvoje chyba, ne modelova. Před odesláním projdi nadpis i podtitul znak po znaku. Pojistka
u nadpisů s diakritikou:

```
DIACRITICS RULE: the headline must be spelled <NADPIS> with the acute accent over the letter A.
Spell all Czech text exactly with correct diacritics.
```

**d) Tečka za podtitulem — ověřeno 2026-08-04.** Šablona výš končí podtitul mezerou a tečkou
(`reading exactly: <PODTITUL> .`) jako oddělovačem. Model to občas vykreslí doslova a v obrázku
pak stojí „Web se otevře vedle odpovědi ." s mezerou před tečkou. Pojistka:

```
PUNCTUATION RULE: render the subtitle without any trailing period, comma or other punctuation
at its end.
```

Nebo tečku v promptu vůbec nepoužívat a instrukci ukončit koncem řádku.

**e) Text uvnitř scény si model vymyslí — a může si vymyslet i vaši věcnou chybu.** Ověřeno
21. 9. 2026 u `imageobject-strukturovana-data`. Scéna měla „code panel showing a few abstract
bracket and key-value lines“; model do panelu vykreslil **skutečné názvy vlastností** včetně
`copyrightHolder`, který v Googlem dokumentovaném výčtu **není** a v článku se nevyskytuje —
obrázek by tedy tvrdil něco jiného než text. Ve stejném běhu si k tomu přidal **značku Creative
Commons**, přestože prompt logo nezakazoval jinak než obecným „no logos“.

Stejné pravidlo jako u čísel v dodatku b: **buď napiš přesné znění, které má ve scéně stát,
nebo čitelná slova zakaž.** Pojistka pro schémata, rozhraní a ukázky kódu ve scéně:

```
IMPORTANT: inside the code panel and on the badges draw NO readable words or letters at all,
only abstract bars — the only text in the whole image is the headline and subtitle described
next. Do not draw any Creative Commons mark, copyright symbol, or any other logo or brand mark.
```

Když ve scéně čitelný text chceš (název vlastnosti, štítek v rozhraní), **napiš ho do promptu
doslova** a zkontroluj ho proti článku — obrázek je součástí tvrzení článku, ne dekorace.

**f) Delší CZ nadpis si ohlídej.** Dvouslovné nadpisy se občas rozlomí uprostřed slova
(`PROPADY V YDAVATELŮ`). Pojistka:

```
TYPESETTING RULE: render that headline as exactly two whole words on a single line with one
normal space between them; never split, hyphenate or add extra spacing inside a word.
```

---

> **Shell gotcha:** `--prompt` obal do **jednoduchých** uvozovek `'...'` a uvnitř
> promptu nepoužívej apostrof `'`. (Dvojité uvozovky `"` uvnitř jsou OK.)

---

## 6. Workflow krok za krokem

1. Článek má hotový frontmatter se `slug`.
2. Vygeneruj obrázek příkazem z §1 s `--output "public/og/<slug>.png"`.
3. **Zkontroluj vygenerovaný soubor — ale na ořezu, ne na originálu.** Vyrob si náhled toho,
   co uvidí čtenář, a teprve ten posuzuj:

   ```bash
   node -e "
   const sharp=require('sharp'), s='<slug>';
   (async()=>{const m=await sharp('public/og/'+s+'.png').metadata();
   await sharp('public/og/'+s+'.png').extract({left:0,top:0,width:m.width,height:Math.round(m.width*669/1200)})
     .resize(1200,669).jpeg({quality:88}).toFile('/tmp/crop-'+s+'.jpg');})();"
   ```

   Na náhledu ověř: je CZ text čitelný a správně napsaný (diakritika, žádné rozlomené slovo)?
   Nespadlo nic důležitého pod ořez? Nevymyslel si model čísla, která nesouhlasí s článkem?
   Cokoli z toho → uprav prompt a regeneruj.
4. `npm run build` — musí projít.
5. Vizuálně ověř kartu `/blog/` i detail `/blog/<slug>/` (text obrázku se nikde
   neusekne; spodní ořez ~16 % nesmí brát nic důležitého).
6. **Smaž `public/og/<slug>.png`** (§2b), pak commit + push — do repa jde `.mdx` článek + `.jpg` + `.webp`.

---

## 7. Verifikace po deployi

```bash
SLUG="<slug>"
curl -sSI "https://aiseo-optimalizace.cz/og/$SLUG.jpg" | head -1   # → 200
curl -sSI "https://aiseo-optimalizace.cz/og/$SLUG.webp" | head -1  # → 200
# + očima: karta /blog/ a hero /blog/<slug>/ ukazují obrázek, text celý
```

---

## 8. Co NEdělat

- ❌ **Nikdy nepiš do promptu `no text` / `no letters` / `no words`.** CZ nadpis je povinný (§4). Tohle je nejčastější chyba — viz box na začátku souboru.
- ❌ **Nepiš prompt od nuly.** Preambule z §5 doslova, měň jen scénu a CZ texty. Tmavé pozadí = mimo sadu.
- ❌ Negeneruj přes difúzní modely (Nano Banana, DALL·E) když má být v obrázku text — komolí češtinu. **Vždy vestavěný imagegen Codexu (§1)**; `open-ai-api-core` ani jiné volání OpenAI API se nepoužívá.
- ❌ Nedávej text ani klíčový obsah do **spodních ~16 %** (ořízne se).
- ❌ Nezapomeň na `.jpg` + `.webp` odvozeniny (§2b) — bez `.jpg` je og:image 404.
- ❌ **Necommituj `.png`.** Je to pracovní mezikrok — po kontrole na ořezu a vytvoření
  odvozenin ho smaž (§2b). Do repa jde jen `.jpg` a `.webp`.
- ❌ **Neposuzuj obrázek podle originálu 3:2** — vždy podle náhledu po ořezu (§6 krok 3).
- ❌ Neukládej jinam než `public/og/<slug>.jpg` a `.webp`.
- ❌ Žádná reálná loga/značky v obrázku.
- ❌ Apostrof `'` uvnitř `--prompt` (rozbije shell). Diakritika OK, dvojité uvozovky OK.

---

> **Pozn. k poměru:** existující OG obrázky jsou 16:9 (1200×669), nově generované
> 3:2 (1536×1024). Zobrazení je sjednocené na 1200/669 + `object-position: center top`,
> takže 3:2 ztratí jen nedůležitý spodek.
>
> **Master kopie do `_source/_blog-images/` nedělej** — je to mimo blogger scope
> (viz `CONTENT_WORKFLOW.md` blok D2). Složka existuje se 7 soubory z dřívějška,
> nové se tam nepřidávají.
