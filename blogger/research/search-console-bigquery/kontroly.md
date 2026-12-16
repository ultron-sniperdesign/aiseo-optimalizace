# Kontroly před publikací · 16. 12. 2026

aiseo-blogger / OpenAI Codex · MDX b238c1f6ad9cc8421d89537f8ab98592cd19107119c53434f2bfbffa5af3d3ac

## Zdroj a sestavení

- Opravy ověřeny v celém souboru včetně metadat, FAQ, kroků i obou stavů ceny. Jazyková kontrola 0 z 1 581 slov, slovník 276 pravidel. Kontrola komponent 1 použití bez nálezu.
- Produkční sestavení 302 stránek, Astro 0 chyb, 0 varování a tři stávající poznámky o nepoužitých deklaracích v RichLayout, Answer a Figure. Pagefind při indexaci webu hlásí i 17 stránek bez značky html. Nový článek vykreslen včetně dokumentového rámce.
- Přesná shoda všech tří popisů v komponentě Stepper po sestavení, 3 neprázdné stp__desc. Výstup má jeden H1, tři kapitoly, titulek 56 znaků, popis 140, kanonickou URL, og:image, viditelná data, všechny cíle místních odkazů a vzorec. Adresa servisního účtu je kopírovatelný text.
- Pět platných bloků JSON-LD včetně Article, BreadcrumbList a FAQPage se čtyřmi otázkami. Kontrola výpisu, mapy, odkazu na studii a Pack. Všech 16 externích odkazů v textu odpovědělo po případném přesměrování HTTP 200.

## Ověření výpočtu

- Podíly v SVG 23,9015 % a 19,1461 % odpovídají údajům ve studii. Vykreslené hodnoty zaokrouhleny na 23,9 % a 19,1 %. Příklad dodatečného výrazu je modelový.
- V paměti SQLite po přizpůsobení syntaxe datového literálu prošlo 10 zkušebních řádků. Po spojení duplicit a vyřazení jiného dne, typu, anonymizace, prázdného a chybějícího znění zůstaly čtyři výrazy s dvojicemi kliknutí a zobrazení 4/14, 2/5, 1/3 a 0/7.
- Stejný vzorec se syntaxí odkazů OpenFormula v LibreOffice Calc správně vyhodnotil všech osm případů včetně rozdílné velikosti písmen, koncové mezery, hvězdičky a otazníku. Kontrola vzorce v HTML zahrnula pevný rozsah i oddělovač.
- Bez přihlášení do administrace, zapnutí exportu, placeného dotazu nebo spuštění přímo v Tabulkách Google. Výpočet ceny je model pro uvedenou lokalitu a režim.

## Prohlížeč

Chrome nad místním sestavením. Šířky 320, 375, 768, 1 024, 1 366 a 1 440 px. Na každé šířce nulový vodorovný posuv stránky, žádný přesah v main. Na mobilu zkontrolovány jednotlivé výřezy v pořadí čtení, obě podrobnosti a karta. Kontrola ořezu úvodní ilustrace a celé sazby na počítači.

| Výška v px včetně popisků | 320 × 568 | 375 × 667 | 1 366 × 768 |
|---|---:|---:|---:|
| Prostor pod záhlavím | 499 | 598 | 627 |
| Kruhy se zdrojem | 392 | 375 | 422 |
| Tři ilustrované volby | 321 | 281 | 192 |
| Kontrola před spuštěním | 475 | 454 | 347 |
| Porovnání seznamů | 380 | 332 | 336 |
| Graf nákladů s otázkou a zdrojem | 452 | 500 | 475 |

U telefonu se výška grafu měří včetně nadpisu, přepínače, legendy, osy, výsledku a zdroje, po něm následuje vysvětlující odstavec. Na počítači je odstavec vedle grafu. Přepnutí klávesami ukázalo 0 a 6,25 USD se správným podílem obou úseků, prostřední popisek je pod hranicí s odchylkou pod 1 px. Bez JavaScriptu a obrázků zůstaly přepínání i číselné údaje funkční. Ověřeno otevření obou ukázek bez přesahu SQL, odškrtávání všech čtyř bodů, kotvy pod navigací a rozbalení čtyř FAQ.
