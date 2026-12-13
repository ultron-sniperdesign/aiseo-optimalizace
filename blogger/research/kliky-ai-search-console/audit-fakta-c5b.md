# VERDIKT: OBSTOJÍ

**C5b — jediné doověření opravy F1, 13. 12. 2026.**

Auditor: aiseo-blogger / OpenAI Codex. Kontrolována verze `tmp/kliky-ai-search-console/clanek.mdx` se SHA-256 `170e55041ec7689657c073538d6a057decf4c860575bb0423a3de07c74651abc`. Kontrolní součet odpovídá zadání.

**F1 je vypořádaný. Z tohoto původního nálezu nezůstává žádný BLOCKER ani další požadavek na opravu.** Doověření se vztahuje pouze k vymezení rozsahu přehledu v celém `answer`, prvním FAQ a úvodní sekci. Nejde o nový úplný audit článku.

## Kontrolované pasáže

### Krátká odpověď — celé pole `answer`

> Přehled výkonu v generativní AI v Search Console už uvádí kliknutí, zobrazení a míru prokliku. Google rozšíření oznámil 1. prosince 2026. Data zahrnují Přehled od AI a režim AI mimo experimenty v Search Labs. Pro české weby přibyly údaje o proklicích, nikoli o objednávkách nebo výkonu každé AI funkce zvlášť.

**Výsledek: OBSTOJÍ.** Pole má po nezávislém přepočtu 50 slov. Pojmenovává konkrétní dvě funkce a přímo v samostatné odpovědi vylučuje experimenty v Search Labs. Původní širší formulace o AI funkcích Googlu zde už není. Výčet Přehledu od AI a režimu AI vymezuje rozsah dostatečně; není nutné do této krátké odpovědi přidávat ještě samostatný výčet aplikace Gemini a ostatních produktů mimo Vyhledávání.

### První FAQ — celá odpověď

Otázka: „Ukazuje Search Console už i kliknutí z AI odpovědí?“

> Ano. Google přidání kliknutí a průměrné míry prokliku oznámil 1. prosince 2026. Nápověda pro Vyhledávání nyní uvádí kliknutí, zobrazení a CTR za Přehled od AI a režim AI dohromady, mimo experimenty v Search Labs. Aplikaci Gemini přehled nepokrývá.

**Výsledek: OBSTOJÍ.** Odpověď vymezuje Vyhledávání, obě společně vykazované funkce i výjimku pro Search Labs. Aplikaci Gemini výslovně vylučuje. Rozsah dává smysl i při samostatném přečtení této odpovědi.

### Úvodní sekce — celý první odstavec

> Google v [oznámení z 1. prosince 2026](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) rozšířil dosavadní přehledy zaměřené na zobrazení. Přidal kliknutí a průměrnou míru prokliku pro generativní funkce ve Vyhledávání i v Discoveru. Tady se věnujeme **Vyhledávání**, tedy Přehledu od AI a režimu AI. Přehled nezahrnuje experimenty v Search Labs, aplikaci Gemini ani jiné produkty Googlu mimo Vyhledávání.

**Výsledek: OBSTOJÍ.** Navazující věty jednoznačně odlišují rozsah tohoto článku od samostatného přehledu pro Discover. Bezprostředně po vymezení Vyhledávání následují všechny výjimky požadované původním nálezem: experimenty v Search Labs, aplikace Gemini a ostatní produkty Google mimo Vyhledávání.

## Porovnání s původním důkazem

Při doověření znovu načten oddíl „Co je zahrnuto“ v [české nápovědě přehledu](https://support.google.com/webmasters/answer/16984139?hl=cs) a odpovídající „What's included“ v [anglické nápovědě](https://support.google.com/webmasters/answer/16984139?hl=en). Obě verze nadále vymezují Přehledy od AI a režim AI a vylučují Search Labs, aplikaci Gemini a produkty mimo Vyhledávání. Opravené pasáže jsou s tímto důkazem v souladu.

| Požadavek z F1 | Ověřený stav |
|---|---|
| Search Labs přímo v krátké odpovědi | Splněno |
| Search Labs v prvním FAQ | Splněno |
| Search Labs v úvodní sekci | Splněno |
| Gemini výslovně v prvním FAQ a těle | Splněno |
| Ostatní produkty mimo Vyhledávání v těle | Splněno |
| Konkrétní rozsah místo obecného slibu o AI funkcích Googlu | Splněno |

V rámci doověření jsem článek ani jiné soubory neupravil. Jediným novým výstupem je tento záznam C5b.
