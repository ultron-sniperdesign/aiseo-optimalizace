# VERDIKT: OPRAVIT PŘED PUBLIKACÍ

Audit k **30. 11. 2026**, kolo 2 ze dvou: jazyk, struktura, citovatelnost, SEO, CTA a kontrola vypořádání prvního kola. **Výsledek: 0 nálezů [BLOCKER], 6 [WARNING], 1 [TIP].** Publikaci doporučuji po cílených úpravách níže. Věcné nálezy z prvního kola považuji za vypořádané; neopakuji je jako nové vady.

Posouzen byl celý `clanek.mdx`, včetně frontmatteru a textových vlastností komponent, proti `vyporadani.md`, `audit1-vysledek.md`, diffu, dodanému slovníku, tonalitě a relevantním místním podkladům. Odkazované články byly použity ke kontrole návaznosti odkazů. Web nebyl vyhledáván. Článek ani podklady se neměnily.

## Nálezy

### 1. [WARNING] Úvod věnuje příliš prostoru vzniku článku a opakuje krátkou odpověď

**Místa a citace:** `clanek.mdx:43`: „Text je zatím jen anglicky. Shrnuji ho podle stavu k 30. 11. 2026 a nic k němu nepřidávám; kde dokumentace mlčí, píšu to.“ `clanek.mdx:45`: „Odkazy v AI odpovědích stojí na stejném indexu a řazení jako klasické výsledky…“

**Vada:** První dva odstavce mají 107 slov. Velkou část prvního zabírá informace o publikaci dokumentace a způsobu psaní; druhý znovu sděluje základ o indexu z `answer`. Čtenář, který přečte jen úvod, nedostane konkrétní hlediska výběru odkazů. Ta přicházejí až ve čtvrtém kroku komponenty. Úvod má odpovědět přímo a doplnit krátkou odpověď o další podstatnou informaci.

**Přesné nové znění místo obou odstavců na řádcích 43 a 45:**

> Při výběru odkazů pro Přehled od AI a režim AI Google podle nové dokumentace vyvažuje relevanci, kvalitu, přehledné zobrazení a různorodost zdrojů. Váhy těchto hledisek nezveřejňuje. Dokumentace z 24. 11. 2026 navíc popisuje kontroly přesnosti a postupy při chybné citaci. Následující shrnutí vychází z její anglické verze a související nápovědy, ve stavu k 30. 11. 2026.

Jde o předsunutí již uvedených informací z `clanek.mdx:67` a `clanek.mdx:134`, nikoli o nový věcný závěr.

### 2. [WARNING] Dva nadpisy H2 oznamují strukturu výkladu místo jeho závěru

**Místa a citace:** `clanek.mdx:47`: „Výběr zdrojů — čtyři kroky, které Google popsal“. `clanek.mdx:132`: „Hranice dokumentace — co z ní nevyvozovat“.

**Vada:** Klíčový pojem nadpisy obsahují, ale samotnou pointu si musí čtenář dohledat pod nimi. Počet kroků ani obecné varování „co nevyvozovat“ neřeknou, co dokumentace vysvětluje a kde končí. To nesplňuje výslovný požadavek tohoto kola na H2 s pojmem i pointou.

**Přesné nové znění řádku 47:**

```mdx
## <span class="hl">Výběr zdrojů</span> — <strong>Google vychází z indexu a může dohledávat související dotazy</strong>
```

**Přesné nové znění řádku 132:**

```mdx
## <span class="hl">Hranice dokumentace</span> — <strong>váhy signálů ani četnost chyb neuvádí</strong>
```

Ostatní H2 mají čitelný tematický účel; nadpisy o přesnosti a doporučeních už konkrétní sdělení nesou. Není nutné mechanicky přepisovat všechny nadpisy.

### 3. [WARNING] Překlad kontrol přesnosti obsahuje kalk a kostrbatou vazbu

**Místa a citace:** `clanek.mdx:82`: „Bezpečnostní a pravidlové zábrany.“ `clanek.mdx:83`: „Odpověď se ukotvuje a kontroluje proti řadě spolehlivých zdrojů — webovým výsledkům, datovým zdrojům a Knowledge Graphu —, jestli jsou její tvrzení podložená.“

**Vada:** „Pravidlové zábrany“ kopírují anglické *policy guardrails* a nesdělují běžným jazykem, že se kontroluje dodržování pravidel. „Kontroluje proti …, jestli“ je těžkopádný převod anglické vazby; vložený výčet navíc oddálí vysvětlení účelu kontroly. To je skutečný problém překladu, nikoli důvod zakazovat všechny odborné názvy.

**Přesné nové znění tučného označení v řádku 82:**

> **Kontrola bezpečnosti a dodržování pravidel.**

**Přesné nové znění celé odrážky na řádku 83:**

> - **Ověření podle zdrojů.** Odpověď vychází z řady spolehlivých zdrojů — webových výsledků, datových zdrojů a Knowledge Graphu. Google podle dokumentace ověřuje, zda tyto zdroje dokládají její tvrzení.

Výrazy „ukotvení (grounding)“ a „doložení (corroboration)“ v `clanek.mdx:63` naproti tomu nejsou samy o sobě vadou: předchází jim vysvětlení obou činností. Anglické originály v závorce odpovídají výjimce slovníku.

### 4. [WARNING] FAQ o připsání obsahu jinému webu bez otázky nepojmenuje problém a nevysvětlí syndikaci

**Místo a citace:** `clanek.mdx:31`: „Postup podle dokumentace Googlu závisí na situaci. Pokud obsah syndikujete…“ Související výskyty: `clanek.mdx:122`: „kvůli syndikaci“ a `clanek.mdx:167`: „u syndikace blokace indexace kopie“.

**Vada:** Odpověď FAQ začíná neurčitým „postup“ a sama nepojmenuje, že jde o vlastní obsah připsaný jinému webu v Přehledu od AI. Potřebný kontext dodává otázka nad ní. Zároveň se u majitele webu předpokládá znalost syndikace, přestože právě rozlišení dohodnutého přebírání a neoprávněného kopírování rozhoduje o doporučeném postupu. Věcné řešení z prvního kola je správně; tady jde o samostatnou srozumitelnost odpovědi.

**Přesné nové znění celé odpovědi na řádku 31:**

> Pokud Přehled od AI připisuje váš obsah jinému webu, Google doporučuje postup podle příčiny. Při syndikaci, tedy dohodnutém přebírání obsahu partnerskými weby, požádejte partnery o zablokování indexace jejich kopie. Při kopírování bez svolení můžete případně podat žádost podle zákona DMCA. Chybné přiřazení zdroje v samotné odpovědi nahlaste zpětnou vazbou k dané odpovědi.

**Přesné nové znění první buňky řádku 122:**

> Váš obsah je připsaný partnerovi, který ho se svolením přebírá

**Přesné nové znění příslušné části shrnutí na řádku 167:**

> u dohodnutého přebírání obsahu požádat partnera o zablokování indexace jeho kopie

Tím zůstává zachováno, že kopii řeší partner, a že žádost podle DMCA je pouze případná možnost.

### 5. [WARNING] „Atribuce“ není vysvětlena v konkrétním významu přiřazení zdroje

**Místa a citace:** `clanek.mdx:29`: „Chybnou atribuci v Přehledu od AI nebo v režimu AI…“; `clanek.mdx:94`: „chyba nebo špatná atribuce“; `clanek.mdx:119`: „Chybná atribuce v odpovědi“; `clanek.mdx:150`, vlastnost `fix`: „Chybnou atribuci nahlaste zpětnou vazbou…“ Další výskyt na řádku 31 řeší nález 4.

**Vada:** Nadpisy mluví o chybné citaci, ale vysvětlení bez zavedení dalšího pojmu přechází k atribuci. Marketingový čtenář může atribuci znát ve významu připisování konverzí; zde jde o přiřazení informací jejich zdroji. Není nutné zakazovat odborné slovo obecně, ale v těchto samostatných odpovědích a pokynech je české pojmenování přesnější.

**Přesné nové znění dotčených částí:**

- `clanek.mdx:29`, začátek první věty: „Chybné přiřazení zdroje v Přehledu od AI nebo v režimu AI Google doporučuje nahlásit zpětnou vazbou k dané odpovědi;“ Zbytek odpovědi, včetně připsání polohy odkazu dokumentaci a neověřeného českého rozhraní, ponechat.
- `clanek.mdx:94`, začátek věty: „Když se najde chyba nebo chybné přiřazení zdroje, Google podle dokumentace může omezit, kdy se odpovědi zobrazují“; navazující výčet možností ponechat.
- `clanek.mdx:119`, první buňka: „Chybné přiřazení zdroje v odpovědi“.
- `clanek.mdx:150`, celá hodnota `fix`: „Chybné přiřazení zdroje nahlaste zpětnou vazbou; pokud chyba vychází z vaší stránky, opravte ji.“

Tato úprava nemění vypořádaný postup hlášení ani znovu neotevírá požadavek ověřovat rozhraní.

### 6. [WARNING] Jeden interní odkaz doporučuje vysvětlení, které odporuje právě opravené pasáži

**Místo a citace:** `clanek.mdx:111`: „Jak toto ovládání funguje a kdy může dávat smysl web vyloučit, rozebírá článek o [blokování AI odpovědí v Search Console](/blog/blokovat-ai-odpovedi-gsc/).“

**Doklad problému v cíli odkazu:** `odkazovane/blokovat-ai-odpovedi-gsc.mdx:28`: „Prakticky to znamená všechno nebo nic: nejde si nechat sekce, které z AI odpovědí těží, a odhlásit jen ty ostatní.“ Totéž opakuje odstavec na řádku 62. Úvod na řádku 42 navíc stále mluví o nasazování po dávkách. Dodaná nápověda uvádí dostupnost pro všechny weby od 31. 8. 2026 (`zdroje/gsc-ovladani-generativni-ai-cs.txt:20`) a možnost přepsat nastavení pro podřízenou službu a její podstránky (`zdroje/gsc-ovladani-generativni-ai-cs.txt:100–102`).

**Vada:** Tematicky odkaz sedí, jako doporučený podrobný výklad fungování však čtenáře vrací k paušálnímu „všechno nebo nic“. To je v přímém rozporu s informací o podřízených službách ve stejném odstavci nového článku. Jde o kontrolu vhodnosti konkrétního odkazu; nepožaduji nový audit ani přepis cílového článku. Původní nález o dědění je v auditovaném textu opraven, ale odkazovaná verze návod oslabuje.

**Přesné nové znění poslední věty odstavce na řádku 111, použitelné bez dalších zásahů:**

> Podrobnosti o dědění a ručním nastavení pro podřízené služby uvádí [nápověda k ovládání generativní AI ve Vyhledávání](https://support.google.com/webmasters/answer/16908024?hl=cs).

Ostatní tři interní odkazy odpovídají tomu, co o nich článek slibuje: query fan-out rozvádí dílčí vyhledávání a důsledky pro obsah, přehled opt-outů porovnává jednotlivá omezení a článek o citování zdrojů srovnává platformy. Jejich tvrzení zde znovu věcně neaudituji.

### 7. [TIP] Sjednotit pojmenování strukturovaných dat i v běžném textu a názvu komponenty

**Místa a citace:** `clanek.mdx:102`: „zvláštní značkování schema.org“; `clanek.mdx:146`, vlastnost `title`: „Hledat zvláštní značkování pro AI“.

**Vada:** Nejde o doslovně zakázané „schema markup“ ani o věcnou chybu. Text ale pro stejnou věc střídá značkování a strukturovaná data, přestože FAQ i vlastní vysvětlení na řádku 147 už používají preferovaný český termín. Sjednocení zlepší návaznost při skenování.

**Přesné nové znění druhé věty na řádku 102:**

> Zvláštní optimalizaci pro Přehled od AI ani režim AI nevyžaduje a podle starší stránky o AI funkcích nejsou potřeba ani zvláštní strukturovaná data.

**Přesné nové znění hodnoty `title` na řádku 146:**

> Hledat zvláštní strukturovaná data pro AI

## Co je v pořádku

- **SEO:** `seoTitle` na řádku 3 má **53 znaků**, hlavní klíčové spojení je vepředu. `description` na řádku 4 má **144 znaků**. Obojí splňuje limity. Délku `title` neposuzuji, protože `seoTitle` existuje. Slug odpovídá tématu; klíčová slova nepůsobí násilně.
- **Krátká odpověď:** `answer` na řádku 5 má **59 slov**, začíná přímým vysvětlením zdroje informací, nikoli negací, a jako celek odpovídá na cílovou otázku bez okolního článku. Není důvod požadovat slovníkovou definici obou funkcí místo vysvětlení jejich postupu. Odpovědi FAQ mají 45–59 slov; délka sama není problém.
- **Struktura a tabulky:** H2 tvoří logický sled od výběru zdrojů přes kontrolu a nápravu k závěru. H3 v souboru nejsou, takže požadavek na jejich prosté textové znění nemá chybný výskyt. Tabulky mají pojmenované sloupce a rozlišují doporučení od omezení; delší podmínky mají obsahový důvod. Z dodaného MDX nelze určit jejich skutečné vykreslení na telefonu.
- **Slovník a typografie:** V textu pro čtenáře nejsou zakázané výrazy typu „answer block“, „schema markup“, „hub-and-spoke“ ani nevysvětlený „framework“. Rovné uvozovky ohraničují YAML a vlastnosti komponent, nejsou vadnými českými uvozovkami v próze. Technické identifikátory a vlastní názvy se nepřekládají. Označení ovládání, nadřazené/podřízené služby a přehledu výkonu odpovídají dodané české nápovědě.
- **CTA:** `clanek.mdx:171` odkazuje na **Audit AI viditelnosti** za **3 600 Kč bez DPH**. Cena je mimo text odkazu. Výčet zůstává v rozsahu `zdroje/audit.ts:61`, `zdroje/audit.ts:162–165`, `zdroje/audit.ts:250–252` a `zdroje/audit.ts:261`: zmínky o značce, přístup robotů, indexace, robots.txt a citovatelné odpovědi. Neslibuje kontrolu nastavení klientovy Search Console ani zaručenou citaci. CTA nevyžaduje opravu.

## Stav vypořádání kola 1

Kontrola proběhla napříč celým souborem, nikoli jen podle diffu: frontmatter, krátká odpověď, FAQ, nadpisy, tabulky, zvýrazněné bloky, popisy kroků a vlastnosti `title`/`fix`.

| Nález kola 1 | Stav v článku po opravách |
|---|---|
| 1. Formy zobrazení odkazů a „přepínač“ | **Vypořádáno.** Řádek 67 výčet výslovně připisuje dokumentaci a přiznává neověřené české výsledky; řádek 111 používá „ovládání“. Přijímám zachování výčtu v této omezené podobě: věta již nepředstírá ověření aktuální české obrazovky. |
| 2. Poloha zpětné vazby | **Vypořádáno.** Poloha zůstává na řádcích 29 a 119 výhradně jako informace dokumentace s přiznaným neověřeným rozhraním. Řádky 31, 92, 150 a 167 nepodmíněnou polohu ani konkrétní ikonu neuvádějí. |
| 3. Omezení kroku s úryvky | **Vypořádáno.** `answer` na řádku 5 i Insight na řádku 75 obsahují „při vyhledávání na webu“. Odpovídající omezení je i na řádcích 25, 55 a 135; shrnutí na řádku 165 používá „U Přehledu od AI na webu“. |
| 4. Samostatné zahrnutí do AI a dědění | **Vypořádáno v auditovaném článku.** Řádky 27, 106, 111 a 166 rozlišují technické podmínky a zahrnutí do AI; výchozí dědění může znamenat i vyloučení. Nevhodnost odkazovaného staršího vysvětlení je samostatný nový nález 6 tohoto kola. |
| 5. Dostupnost přehledu výkonu | **Vypořádáno.** Řádek 109 uvádí nedostatek zobrazení, vyloučení webu a nezahrnutí experimentů Search Labs. Jinde se bezpodmínečný příslib dostupnosti přehledu neopakuje. |
| 6. Rozsah vyloučení a jeho účinek | **Vypořádáno.** Řádek 155 uvádí přepsání podřízenou službou, obvyklou prodlevu několika dní i hranici vůči Merchant Center a Google Ads. Slova „v celém rozsahu služby“ zde doprovází bezprostřední výjimka pro podřízenou službu. |
| 7. Záměna pasáže a délky úryvku | **Vypořádáno.** Řádky 35, 124 a 154 rozlišují `data-nosnippet`, `max-snippet` a případně `nosnippet`; řádek 167 pro konkrétní pasáž doporučuje pouze `data-nosnippet`. Řádek 124 uvádí nové procházení a zpracování stránky i dopad na klasické výsledky. |
| 8. Nepodložené příčinné „Proto Google…“ | **Vypořádáno.** Řádek 75 uvádí mechanismus a podmínky vedle sebe slovem „Samostatně“; příčinné tvrzení jinde nezůstalo. |

**Výslovně nezapracovaná plná formulace FAQ 2** (`vyporadani.md:36–37`): Důvod zkrácení přijímám, protože aktuální odpověď na řádku 27 zachovává rozhodující možnost zdědit i vyloučení a rozsáhlejší vysvětlení dědění je na řádku 111.

Tabulka podmínek v `research.md:29–43` nyní zachycuje doplnění požadovaná prvním kolem. Žádný nález označený za zapracovaný nezůstal v auditovaném souboru ve své původní nepodmíněné podobě.

## Nejasnosti a omezení

- V poskytnuté instalaci skillu `cestina-audit` chybí `scripts/check.py` a složka `scripts` je prázdná. Toto kolo proto zahrnuje vlastní jazykový průchod proti dodanému `JAZYK_SLOVNIK.md` verze 75, nikoli nově spuštěný oficiální mechanický checker. Nulu nálezů checkeru z `vyporadani.md:43` nepovažuji za vlastní ověření. Podle zákazu odesílání dat nebylo využito externí API pro další jazykový průchod.
- Podoba českého rozhraní a skutečné vykreslení komponent nejsou v dodané složce doloženy. Audit je neposuzuje jako nově ověřené. Doporučené náhrady pracují s existujícím textem a místními podklady; žádná nevyžaduje odhad čísla ani dodání neurčitého zdroje.

**Vytvořený soubor:** `Dokumenty/CODEX/z-clauda/2026-11-30-audit2-jak-google-vybira-zdroje-ai-odpovedi/audit2-vysledek.md`. Ostatní soubory nebyly změněny.
