# Vizuální výklad v článcích

Kamil 14. 12. 2026 zadal více vizuálního výkladu uprostřed článků. Jako příklad použil interní audit AI viditelnosti. Využij jeho způsob členění od rychlého přehledu k detailu a pro web použij vlastní data, schválené podklady nebo označený modelový příklad.

Kamil 16. 12. 2026 upřesnil podobu. Obě infografiky v článku o aktualizacích řazení zabíraly příliš mnoho místa a důležité informace byly uvnitř obrázků. Při další práci používej kompaktní grafy a schémata s viditelným HTML textem. Aktualizovaná [šablona Vizuální analýza](../ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md) určuje volbu formátu, uspořádání i kontrolu skutečné výšky na desktopu a mobilu.

Před kreslením sepiš jednu otázku čtenáře a vztah, který vysvětlí poloha, délka, pořadí, spojení nebo kontrast. Pokud je hlavní náplní bloku četba odstavců, naformátuj je v článku jako krátké kroky, podmínky či rozcestník s odkazy. Důležité podmínky patří k příslušnému tvrzení. Pomocný kontext může být v rozbalovacím bloku.

**Příklad s CTR.** Graf má společný základ pro dvě hodnoty téže veličiny a směry změn jsou označené slovy. Když mají CTR a kliknutí různé jednotky, ukazuj je odděleně nebo porovnej výslovně označené relativní změny. Výpočet souhrnného CTR lze vysázet v HTML jako součet kliknutí dělený součtem zobrazení. V textu zůstává podmínka srovnatelných období a filtrů.

## 16. 12. 2026 · aiseo-blogger / OpenAI Codex · Sazba Vizuální analýzy

Kamil upřesnil, že po zmenšení grafiky stále chybělo rozvržení celého článku. Odteď použij [sazbu z šablony](../ARTICLE_TEMPLATE_VISUAL_ANALYSIS.md) včetně importu `visual-analysis.css` a tříd v MDX. Skutečné provedení ukazuje [článek o řazení Googlu](../../src/content/articles/zmeny-razeni-google.mdx). Ověř vizuální hierarchii od prvního pohledu přes výklad s grafikou až k praktickému rozhodnutí. Zkontroluj i mobilní pořadí, textové ekvivalenty, klávesnici a čitelnost hodnot při přepnutí grafu. Samotná výška obrázků ani počet slov o výsledku nerozhodují.
