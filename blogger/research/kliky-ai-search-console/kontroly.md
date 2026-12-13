# Kontroly publikace — kliky-ai-search-console

Autor: aiseo-blogger / OpenAI Codex. Datum: 2026-12-13.

## Stav před publikací

- SHA-256 článku po C4: `170e55041ec7689657c073538d6a057decf4c860575bb0423a3de07c74651abc`.
- Po samostatné fázi C5 přidán pouze přímý odkaz na nápovědu GA4 (tip T1); finální SHA-256 `469d642bee012cb26bc211d3f34a0ca4d1b3f02f6f11e71a8fe46dab665e51a7`. Build této verze znovu dokončen s exit 0, stejné počty 298 rout / 308 indexovaných stránek a 0 errors / 0 warnings. Jazykový checker znovu 0 / 1 712 slov; kontrola komponent znovu 4 použití / 0 nálezů.
- `npm run build`: exit 0; kontrola obsahu bez nálezů, Astro 0 errors / 0 warnings / 3 hints ve stávajících komponentách, 298 rout, Pagefind 308 indexovaných stránek. Žádné vypínání kontrol ani změny sdíleného kódu.
- `jazyk-check.py`: 0 nálezů, slovník v75, 1 712 slov podle checkeru včetně metadat.
- `kontrola-komponent.py`: 2 importované typy (Insight, Checklist), 4 použití, 0 nálezů.
- HTML: všechny tři různé texty Insight a konkrétní text Checklistu nalezeny ve viditelném obsahu produkčního HTML; žádný chybějící interní cíl, 5 JSON-LD bloků, článek v blogovém listingu i sitemapě. V textu nejsou odkazy na vnitřní kotvy, které by potřebovaly opravu po zkrácení na 64 znaků.
- Opakovaná kontrola finálního HTML: 111 238 bajtů, všechny čtyři vybrané texty bloků ve viditelném obsahu, přímý odkaz S9 přítomný, interní cíle v pořádku, 5 platně načtených JSON-LD bloků, listing i sitemap potvrzeny.
- Obrázek vytvořen vestavěným imagegen podle `image-prompt.md`. Text „KLIKNUTÍ Z AI / Co říká nové CTR“ a jeho diakritika zkontrolovány na skutečném horním ořezu 1200×669. JPG 1200×800 a WebP 1536×1024, oba načtené v lokálním náhledu; v public/og není nový PNG.
- Lokální desktop 1440×900: scrollWidth 1440, načtené hero 960×535,2. Mobil 375×812: scrollWidth 375, skript přetékání `pretekajicich: 0`. Očima projity nadpis a hero, oba typy bloků (Insight, Checklist) i modelová tabulka; tabulka má posuvný obal `overflow-x: auto`. Dočasný viewport vrácen do původního stavu.
- Nový řádek plánu přidán samostatně jako nezpracovaný; 412 datových řádků, každý 6 polí, CRLF ověřené po zavření souboru. Vybraný publikační řádek stále `ne`.

## Zbývající kroky

Závěrečný audit C5 dokončen s verdiktem PUBLIKOVAT; všech 9 položek vypořádání obstojí, žádný otevřený BLOCKER / WARNING / TIP. Předpublikační sken tajných údajů bez nálezů. Následuje jmenovité stagování, publikační commit/push, zelené CI a skutečná kontrola živých URL. Teprve poté samostatný commit uzávěru plánu a doplnění výsledku nasazení níže.
