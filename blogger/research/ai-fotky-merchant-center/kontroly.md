# Kontroly před publikací · 18. 12. 2026

- `npm run build` sestavil 305 stránek. Astro vrátilo 0 chyb, 0 varování a 4 tipy z jiných souborů. Projektový checker komponent má 0 nálezů a jazykový checker 0 při 1 244 slovech proti 276 pravidlům. V HTML jsou všechny tři texty komponenty Stepper.
- Meta titulek 52 znaků, popis 126. Ověřeno H1, kanonická adresa, OG, FAQ, přítomnost na výpisu blogu i v mapě webu, interní odkazy a pět bloků JSON-LD včetně Article, BreadcrumbList a FAQPage. Všech devět skutečných externích odkazů vrátilo HTTP 200 po následování přesměrování.
- Na 320 × 568, 375 × 667, 768 × 1 024, 1 024 × 768, 1 366 × 768 a 1 440 × 900 se graf, oba stavy přepínače včetně výkladu i kontrolní seznam vejdou pod navigaci. Šířka dokumentu odpovídá viewportu a stránka nemá vodorovný přesah.
- Na 375 px samostatně prohlédnuty hero, karta blogu, srovnání převodů, oba stavy přepínače, seznam a rozevřené bloky příkazů a XML. Šipky klávesnice přepínají mezi výstupy a stav je viditelný. Šířka 320 px drží jednotlivé názvy a hodnoty v panelu na jednom řádku. Ověřeny kotvy, všechna tři zaškrtávátka, oba rozbalovací bloky a čtyři otázky. Graf a přepínač fungují bez obrázků a JavaScriptu. Přístupový strom Chromu obsahuje výsledky grafu, oba popisky voleb a aktivní stav. Test se čtečkou obrazovky neproběhl.
- XML ukázka se parsuje jako dva bloky ve jmenném prostoru Google, obě obsahují očekávaný typ zdroje a text. ExifTool 13.69 znovu přečetl očekávané značky u stažených souborů a úspěšně doplnil údaj do kopie WebP. Shodné dekódované pixely obou WebP ověřeny SHA-256. Měření používá vlastní ilustraci a místní HTTP server. Bez ověření skutečného schválení nebo přihlášeného rozhraní Merchant Center.

| Viewport | Prostor pod navigací | Schéma | Vyšší stav přepínače s výkladem | Seznam |
|---|---:|---:|---:|---:|
| 320 × 568 | 499 px | 473 px | 441 px | 326 px |
| 375 × 667 | 598 px | 404 px | 475 px | 305 px |
| 1 366 × 768 | 627 px | 362 px | 386 px | 240 px |

Ořez ilustrace ověřen v kartě i titulní dvojici. Oba zdrojové soubory mají 1 200 × 800 a vloženou značku IPTC ve formátu XMP. JPG 46 992 bajtů a WebP 27 864 bajtů.
