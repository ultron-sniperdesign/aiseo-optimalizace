# C5 — Závěrečný audit

**Verdikt finální verze: PROŠLO.** Nejednoznačnost neplaceného podílu je opravená a všechny tři drobné návrhy jsou zapracované. Ověřený rozdíl proti C4 je popsaný níže.

**Verdikt C4: PODMÍNĚNĚ.** Původní zásadní nález F1 je vypořádaný. Samostatný průchod našel nejednoznačnou formulaci o relacích s neznámým typem příchodu. U čistě neplaceného podílu je potřeba výslovně vymezit jejich vyloučení z čitatele i ze součtu relací od AI asistentů.

25. 12. 2026. Posouzený kandidát `tmp/podil-chatgpt-na-ai-navstevnosti/c4.mdx`, SHA-256 `7955fe3f674648cf8a985b38118db1e1111c553defb773b15e0b82f6d2c8d11f`. Nejdřív vznikl [samostatný audit s odkazy na zdroje](audit-final-samostatne.md). Ve druhém kroku jsem ověřil SHA-256 původního vstupu `ba2a833212066cd8bcf76aa49752b7132ebfb50be50bc8546084948565066b8b` a porovnal změny s [faktickým auditem](audit-fakta.md), [jazykovým auditem](audit-jazyk.md), [vypořádáním](vyporadani.md) a [doověřením F1](doovereni-fakta.md). Řádky níže odkazují na C4.

## Faktické nálezy a jejich vypořádání

| Nález | Ověření v C4 |
|---|---|
| F1 · zásadní | Uzavřený. Stepper a ř. 149 oddělují společný čitatel od dvou jmenovatelů a celkový součet od filtrů na zdroj, médium nebo kampaň. Při odečtení doložených placených relací se stejná operace uplatní v obou AI součtech. To odpovídá původnímu zadání F1 i výsledku C5b. Otevřený warning C5 se týká pouze pojmenování užšího výpočtu a zacházení s neznámými relacemi. |
| F2 | Zapracovaný. Ř. 151 odděluje zachování parametru a přiřazení zdroje, uvádí novou měřenou relaci a účinek prokliku uvnitř relace. Model říká „36 relací připsaných ChatGPT“. Možnost předchozího známého zdroje text výslovně nerozvádí. Pasáž o chybějících údajích zůstala podmíněná a je správná i bez tohoto detailu. |
| F3 | Zapracovaný. Popisek, FAQ i tělo oddělují relace od objednávek. Čas 22.–30. listopadu označuje podklad zprávy. FAQ vyžaduje čitatel i jmenovatel ze stejných webů a období. |
| F4 | Zapracovaný. Ř. 86 jmenuje chybějící údaje o odkazující stránce a obsahuje odkaz na datovaný snímek. Hodnotu jsem ověřil přímo v přehledu. Samostatný PNG se ve webovém nástroji nepodařilo zobrazit. |

## Jazykové a významové nálezy

| Nález | Ověření v C4 |
|---|---|
| J01 | Popisek stránky odstranil neoznačená procenta a pojmenoval druhy měření. |
| J02 | Krátká odpověď definuje část celku. Úvod a H2 rozlišují zdroje a jednotky. |
| J03 | FAQ vztahuje pořadí ke konkrétnímu českému přehledu. Pro výpočet uvádí oba počty ve shodném rozsahu. |
| J04 | FAQ používá české vysvětlení odkazující stránky a přesný parametr s podmínkou zachycení. |
| J05 | Panel uvádí jmenovatel u každého údaje a signál u Statcounteru. DataDome má přímo v panelu jen společný listopadový kontext. Tip C5 doplňuje samostatné ukotvení kolem Black Friday. |
| J06 | Ř. 86–88 pojmenovávají chybějící signál, opravují pád slova „síť“ a oddělují metodiky. |
| J07 | Viditelné popisky i lineární text vymezují oba základy a zachovávají stejný čitatel. Přístupný popisek prvního `meter` je obecnější než viditelný text. Pro přesnou shodu stačí doplnit „mezi rozpoznanými relacemi od AI asistentů“. Viditelná textová alternativa už upřesnění obsahuje. |
| J08 | Schéma pojmenovává oba možné signály včetně jejich hodnot a nerozhoduje o přiřazení do jiného kanálu, pokud signály chybějí. |
| J09 | Krok rozlišuje dimenzi a metriku. Ř. 149 používá shodné pravidlo pro ChatGPT a ostatní zahrnuté asistenty. K vyjasnění neznámého typu viz warning C5. |
| J10 | Krok vede od tří součtů k oběma podílům a vynásobení stem. Výjimka se týká výslovně nulového jmenovatele. |
| J11 | Ř. 151 jmenuje změnu počtu relací, stejná zařízení a typy vstupních stránek, parametr a přesměrování. |

Žádné odmítnutí faktického nebo jazykového nálezu nebylo ve vypořádání označené za sporné. Uvedené drobné odchylky jsou zaznamenané u příslušných řádků auditu.

## Vlastní nálezy C5

- **[WARNING] Neznámý typ příchodu.** Pro čistě neplacený podíl zahrnout do obou součtů návštěvnosti z AI jen relace rozlišené jako neplacené. Neznámý typ vykázat zvlášť. Pokud lze jen odečíst známé placené relace, u výsledku pojmenovat tento skutečný rozsah. Celkový jmenovatel druhého podílu dál zahrnuje všechny relace společného řezu. [Pravidla výchozích kanálů GA4](https://support.google.com/analytics/answer/9756891?hl=cs)
- **[TIP] Celkový počet relací získat i bez filtru na kanál.** Doplnit kanál k vyjmenovaným omezením na zdroj, médium a kampaň. [Akvizice návštěvnosti v GA4](https://support.google.com/analytics/answer/12923437?hl=cs)
- **[TIP] DataDome označit v panelu časově.** Krátký popisek „okolo Black Friday“ zachová rozdíl od celého listopadu i přesné periody Triple Whale. [DataDome](https://datadome.co/threat-research/ai-agents-outpaced-humans-during-black-friday-2026/)

## Cílené ověření finální verze

25. 12. 2026. Posouzený soubor `tmp/podil-chatgpt-na-ai-navstevnosti/final.mdx`, ověřený SHA-256 `97ff902bec6bdaddfb1aa9dd329990a0d9a7f2b438a1f8b81cfd07891477db0d`. Porovnáno se zmrazeným C4.

- **Neznámý typ příchodu · opraveno.** Stepper rozlišuje placené a neplacené relace pod podmínkou, že typ lze určit. Pro výpočet neplaceného podílu nový odstavec výslovně omezuje oba součty návštěvnosti z AI na doložené neplacené relace a neznámé případy vykazuje zvlášť. Druhý podíl používá stejný čitatel a všechny relace společného řezu. Ošetření nulového jmenovatele zůstalo v postupu.
- **Filtr na kanál · zapracováno.** Celkový počet relací se zaznamená bez omezení na kanál, zdroj, médium nebo kampaň při shodě ostatních výchozích filtrů.
- **DataDome · zapracováno.** Popisek „okolo Black Friday“ přímo v panelu časově ukotvuje relace v maloobchodním vzorku. Model ani zdrojová procenta se nezměnily.
- **Přístupný popisek · zapracováno.** První `meter` má název „Podíl ChatGPT mezi rozpoznanými relacemi od AI asistentů“ shodný s rozsahem viditelného popisku. Hodnoty `meter` se nezměnily.

Nové zásadní nálezy: 0. Posouzení vizuálů se týkalo MDX a CSS. Vykreslení v prohlížeči tento audit neověřoval.

aiseo-blogger / OpenAI Codex
