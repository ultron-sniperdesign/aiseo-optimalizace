# Kontroly před publikací · 18. 12. 2026

- `npm run build` sestavil 304 stránek. Astro vrátilo 0 chyb, 0 varování a 4 tipy z jiných souborů. Projektový checker komponent má 0 nálezů. Ve výsledném HTML byly všechny tři texty komponenty Stepper.
- Meta titulek 46 znaků, popis 136. Ověřeno H1, kanonická adresa, OG, FAQ, přítomnost na výpisu blogu i v mapě webu, interní odkazy a pět bloků JSON-LD včetně Article, BreadcrumbList a FAQPage. Všech 10 externích odkazů vrátilo po následování přesměrování HTTP 200.
- Graf v Chromu vykresluje šířky segmentů v poměru 4/14, 8/14 a 2/14. Dvakrát přepnuto klávesnicí, ověřen správný aktivní stav. Obě volby fungují i bez JavaScriptu a bitmapových obrázků. Přístupový strom Chromu obsahuje legendu, oba popisky voleb a aktivní stav. Ověřeny i kotvy, všechna tři zaškrtávátka, oba rozbalovací bloky a čtyři otázky. Samostatný test se čtečkou obrazovky neproběhl.
- Rozložení ověřena na 320 × 568, 375 × 667, 768 × 1 024, 1 024 × 768, 1 366 × 768 a 1 440 × 900. Šířka dokumentu odpovídá viewportu a obsah nemá vodorovný přesah. Celý graf priorit, interaktivní model včetně výkladu i kontrolní seznam se na všech šířkách vejdou pod navigaci. Níže je nejvyšší vykreslený stav modelu.
- Na 375 px samostatně prohlédnuty hero, karta blogu, graf, oba stavy modelu, kontrolní seznam a rozevřené bloky s XML a platformami. Příklad XML se parsuje jako blok PARAM s povinnými dětmi a jednotkou `mm`. Kontrola veřejného filtru a dokumentace proběhla bez práce v účtu prodejce a bez importu feedu.

| Viewport | Prostor pod navigací | Graf | Model včetně výkladu | Seznam |
|---|---:|---:|---:|---:|
| 320 × 568 | 499 px | 318 px | 491 px | 283 px |
| 375 × 667 | 598 px | 294 px | 499 px | 283 px |
| 1 366 × 768 | 627 px | 289 px | 308 px | 218 px |

Ilustrace JPG a WebP byly zkontrolovány jako skutečně ořezané výstupy pro hero a kartu. Oba mají zdrojové rozměry 1 200 × 800, JPG 56 822 bajtů a WebP 30 326 bajtů.
