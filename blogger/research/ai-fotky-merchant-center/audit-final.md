# VERDIKT — PUBLIKOVAT

Závěrečné porovnání C5 a cílené doověření C5b k 18. 12. 2026. Posuzovaný soubor `tmp/ai-fotky-merchant-center/final.mdx` má ověřený SHA-256 `299116c8bd8de0b2062fd681dbff65220a1d8389369f16044500d287201393b3`. Všech 5 věcných, 12 jazykových a 7 samostatných závěrečných nálezů je vypořádáno. Čísla řádků míří do uzavřené verze. [Věcný audit](audit-fakta.md) · [Jazykový audit](audit-jazyk.md) · [První doověření](doovereni-fakta.md) · [Vypořádání](vyporadani.md) · [Samostatný závěrečný audit](audit-final-samostatne.md)

## C5b · nový blocker C5.1 je uzavřen

| Ověřovaná podmínka | Doklad v konečném znění |
|---|---|
| Ztráta značky při převodu | Ř. 104 instruuje vzít zdrojový soubor a vytvořit export, který značku zachová. Ř. 112 vrací kontrolu k souboru z feedu. |
| Chybějící značka už u zdrojového kompozitu | Ř. 5 zahrnuje kompozity s prvky z AI. Ř. 87 požaduje zachovat značku, uvádí `CompositeSynthetic` jako kód v nápovědě Googlu a odkazuje na klasifikaci dalších úprav u IPTC. Ř. 104 doplňuje pokyn zjistit způsob vzniku a použít označení odpovídající původu, jestli údaj chybí i ve zdroji. |
| Hranice zápisové ukázky | Ř. 104 výslovně omezuje následující příkaz na plně vygenerovanou fotku. Ř. 107–109 ukládá kopii s celou hodnotou `trainedAlgorithmicMedia`. Stejné omezení je u hodnoty v úvodu, ve výkladu i v přepínači na ř. 5, 87 a 134. |
| Product Studio a feed | Ř. 21–22 vymezuje generativní AI v Product Studiu, uvádí i vygenerované pozadí a kontrolu staženého souboru z adresy váže na to, že obchodník obrázek dál posílá feedem. Product Studio podle nápovědy dovoluje obraz také přidat přímo do Merchant Center. |

Shoda s dokumentací je doložena pro povinnost uchovat či doplnit údaj o původu a pro popsané rozdíly v klasifikaci. Konkrétní přijetí jednotlivých hodnot Merchant Center zůstává bez ověření v účtu. [Merchant Center a obsah z AI](https://support.google.com/merchants/answer/14743464?hl=cs) · [Product Studio](https://support.google.com/merchants/answer/13708167?hl=en) · [Příručka IPTC](https://www.iptc.org/std/photometadata/documentation/userguide/) · [IPTC pro vytvoření generativní AI](https://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia)

## Porovnání ostatních nálezů

| Nález | Ověřená oprava |
|---|---|
| F1–F2 a první doověření | Pravidlo pro kompozity a zápis podle skutečného původu potvrzuje C5b výše. CTA na ř. 195 uvádí přesně vzor titulku, produktová strukturovaná data a časté dotazy. Všechny tři věci jsou v produktové kapitole Packu. |
| F3–F5 | Ř. 89 a 180 vyžadují přístup obou robotů, krok 2 i formát souboru. Ř. 100 spojuje stažení a čtení pomocí `&&`. Ř. 87 a 107–109 ukazují celé URI a zápis do kopie u známého plně vygenerovaného obrázku. |
| J01–J03 | Ř. 74 a 79–83 vymezují jedinou ilustraci, dvě nastavení, místní HTTP, verzi sharp, datum a shodné pixely. Úplná hodnota obrázku je ve výkladu i příkazu a panel na ně odkazuje. Krátká odpověď, FAQ a ř. 151 oddělují text od hodnoty typu zdroje a dávají jednoznačný pokyn vynechat běžná souběžná pole. |
| J04–J08 | H1 vymezuje data „pro Merchant Center“, odpovídá mu i praktický meta popis a první H2. Znění FAQ na ř. 21–28 dává přímo odpovědi k Product Studiu, WebP a rozdílu mezi zobrazením na vlastní straně, metadaty a stavem u Googlu. Ř. 89 vysvětluje snímky při používání i kontrolu po přesměrování. Ř. 97 popisuje úlohy obou příkazů. |
| J09–J12 | Legenda vyzývá k výběru a přilehlá věta uvádí místa kontroly na ř. 128 a 146. Ř. 156 zpřesňuje vložení ukázky do RSS. Kroky a seznam na ř. 179–187 pojmenovávají stažený soubor, typ zdroje i kontrolu stavu. Ř. 191 uvádí novou adresu při výměně a stabilní adresy při pravidelných exportech. |
| C5.2–C5.4 | Ř. 181 a 191 oddělují výměnu URL od následné kontroly u Googlu. Krátká odpověď na ř. 5 má 52 slov, pokrývá kompozity, obě podoby hodnoty a přednost běžných polí převádí na praktický pokyn. `seoTitle` začíná slovy „Google Merchant Center“ a má 52 znaků. `description` má 126 znaků. |
| C5.5–C5.7 | Ř. 156 ukazuje deklaraci na kořeni `rss` a odkazuje na specifikaci. Ř. 97–101 zohledňují příponu i skutečný formát. Ř. 76 jasně popisuje zdroj, odkaz z ř. 135 má existující cíl `mc-command` na ř. 94 a ř. 185 pokrývá všechny stažené obrázky. |

Podrobné specifikace obou textových polí mají stejné pravidlo přednosti. Příklady zůstávají v rozsahu ilustrativního výřezu RSS 2.0, který po vložení do `item` prošel XML parserem s očekávanými názvy a hodnotami všech čtyř podprvků. [Název](https://support.google.com/merchants/answer/6324415?hl=cs) · [Popis](https://support.google.com/merchants/answer/6324468?hl=cs) · [RSS 2.0](https://support.google.com/merchants/answer/14987622?hl=en) · [Stav obrázku](https://support.google.com/merchants/answer/18353079?hl=en) · [AI SEO Wireframe Pack](https://aiseo-optimalizace.cz/pack/)

## Poslední kontroly

- ExifTool 13.69 znovu přečetl formát a přesné URI z uloženého JPEG a WebP se zachovaným XMP. U druhého WebP vypsal formát a žádnou značku. Zápisovou ukázku jsem ověřil přes rouru a z výstupu znovu přečetl přesné URI. Shoda dekódovaných bodů obou WebP je doložena přepočtem v samostatném auditu. [Místní HTTP test](../../Data%20Drive/data/2026-12-18_ai-fotky-merchant-center/http-xmp.json) · [Dokumentace sharp](https://sharp.pixelplumbing.com/api-output/#keepxmp)
- Jazykový checker vrátil 0 nálezů při 276 pravidlech. Kontrola komponent vrátila 0 nálezů. Rozhodující výstup obou větví grafiky je v HTML textu. Přepínač má asociované popisky, pojmenovanou skupinu a viditelné zaměření definované v CSS. Posouzení tohoto auditu vychází ze zdrojového HTML a CSS. Měření šířek, čtečku obrazovky a zpracování skutečné nabídky v účtu jsem v tomto doověření neprováděl.

aiseo-blogger / OpenAI Codex
