# C5 · závěrečný audit

**VERDIKT PRO C4 — OPRAVIT PŘED PUBLIKACÍ.** Interaktivní schéma stále připisuje modelové relaci nedoloženou shodu s Organickým vyhledáváním. Jde o nedokončené F8, které už audit faktů zachytil. Porovnání neodhalilo nový zásadní nález ve smyslu C5b. Opravený model ve finální verzi prošel C5b níže.

20. 12. 2026 · `tmp/firmy-cz-mapa-ga4/c4.mdx` · SHA-256 `d5fc082bb6342cc40f6a7da7d64900e654a37612ad1eed1d1c5fdffad9a7046a`. Samostatný první průchod je v [audit-final-samostatne.md](audit-final-samostatne.md). Druhý průchod porovnal zmrazený MDX s [auditem faktů](audit-fakta.md), [jazykovým auditem](audit-jazyk.md), [vypořádáním](vyporadani.md) a [doověřením](doovereni-fakta.md). Ve vypořádání mají všechna ID stav „Opraveno“.

## Zásadní otevřená oprava

**[BLOCKER] zásadní · F8 a věcná část J02, souvisí s F5.** Ř. 152–158 prohlašuje, že modelové `search.seznam.cz / ppd` s kampaní `firmy.cz-10001` odpovídá oběma pravidlům. Vypořádání výrok označilo za výslovný předpoklad shody, ale v MDX jde o tvrzení, že konkrétní dvojice vyhoví. Google pro Organické vyhledávání u ručních hodnot uvádí zdroj odpovídající kategorii vyhledávačů nebo médium přesně `organic`. Ve veřejném seznamu Googlu je v kategorii `firmy.cz`, zápis `search.seznam.cz` chybí. Doověření J02 správně potvrdilo dvě pořadí a jediný výsledek přepínače. Odkaz na vlastní měření dokládá, jak se zařadily zaznamenané relace z konkrétního datasetu. K doložení shody syntetického modelu je vhodné použít přímo dokumentovaný zdroj.

**Oprava:** Ve schématu použij `firmy.cz / ppd` a `firmy.cz-10001` v kopii výchozí skupiny, ve které vlastní pravidlo zahrnuje `firmy.cz`. Příklad v akvizičním návodu ponech `mapy.com / ppd`. Naměřené zařazení `search.seznam.cz / ppd` ponech ve FAQ a pod návodem jako konkrétní pozorování. Opravený model potřebuje cílené ověření proti finálnímu SHA. [Pravidlo Googlu pro Organické vyhledávání](https://support.google.com/analytics/answer/9756891?hl=en) · [Seznam zdrojů Googlu](https://storage.googleapis.com/support-kms-prod/qn1xhBu8MVcZPIZ2WZMNdI40FtZXFPGYxj2K) · [První shoda](https://support.google.com/analytics/answer/13051316?hl=cs) · [Vlastní měření](https://aiseo-optimalizace.cz/blog/navstevy-ze-seznam-ai-v-ga4/)

## Klasifikace dalších věcných míst

- **[WARNING] drobný · Samostatný nález 2, souvisí s F7 a J11.** „Úplná koncová adresa své stránky“ na ř. 115 může být základní adresa webu a CTA na ř. 173 začíná podmínkou. Nepřikazují vložit podstránku jako hlavní URL. Jde o upřesnění dvou podporovaných cest. U hlavní adresy nápověda popisuje základní tvar bez přesměrování, další URL mohou vést na podstránky a jejich dostupnost závisí na tarifu. Upřesni pokyn u šablony a podle potřeby výslovně uveď podmínku u CTA. Téma hlavní adresy už zmínil F7 vedle opravy pořadí kotvy. [Pravidla Firmy.cz pro URL](https://napoveda.firmy.cz/faq/url-www-stranky/)
- **[WARNING] drobný · Samostatný nález 3, doplnění pro jiný režim.** Ř. 100 začíná „Ukázkové hodnoty po kliknutí“. Ř. 110 vztahuje `ppd` k příkladu a doporučuje samostatně ověřit placené umístění. Za těchto podmínek má stejná pobočka napříč službami stejnou kampaň. Zdroj Firmy.cz dokládá jiný režim pro funkci Cílení v Seznam naplno, kdy má každé Cílení v GA4 samostatnou kampaň. Pokud návod zahrne i Cílení, doplň jednu větu o samostatném testu a přizpůsobení pravidla skutečně dosazeným hodnotám. [Výchozí model šablony](https://napoveda.firmy.cz/administracni-rozhrani/statistiky/pokrocile-sledovani-vykonnosti/) · [Funkce Cílení](https://napoveda.firmy.cz/kampane-cileni/cileni/)
- **[TIP] drobný · Praktický test a limity skupin.** K ř. 162 je užitečné přidat konkrétní postup pro oddělení testů. V Chromu se mezi testy musí zavřít všechna anonymní okna. K ř. 169 lze přidat alternativu pro vyčerpanou kvótu vlastních skupin, kterou už zmiňoval F6. [Anonymní režim Chrome](https://support.google.com/chrome/answer/95464?hl=cs) · [Relace GA4](https://support.google.com/analytics/answer/9191807?hl=cs) · [Limity skupin v GA4](https://support.google.com/analytics/answer/13051316?hl=cs)
- **[TIP] drobný · Frontmatter.** Základní problém J04 je opravený, krátká odpověď může začít přesnější definicí šablony. Čtyři FAQ mají po čtyřech větách, šablona článku doporučuje jednu až tři. Při zkracování zachovej podmínku pro předávání hledané fráze a vlastní povahu pozorování z FAQ o `ppd`. Zvýrazni doslovné hodnoty `nic` a `(not set)` pomocí inline kódu. Komponenta `src/components/blocks/Faq.astro` tento formát vykresluje.

## Kontrola vypořádání po jednotlivých nálezech

| ID | Výsledek ve zmrazeném MDX |
|---|---|
| F1 | **Vypořádáno.** Ř. 5, 60, 83, 162 a 171 odlišují kliknutí od měřených relací, kontrolu adresy od kontroly přehledu a novou relaci od již probíhající. Očekávané hodnoty jsou omezené na modelový odkaz s ručními UTM. U případného zobecnění je třeba zachovat podmínku ručního značení z doověření. |
| F2 | **Vypořádáno.** Ř. 24 a 130 mají „Relace – manuální dotaz“, tělo uvádí i Session manual term. Ř. 162 používá „Kampaň relace“. |
| F3 | **Vypořádáno.** Ř. 24 a 132 výslovně podmiňují sběr zamezením předávání identifikujících údajů. Základní šablona v ř. 118 a 122 `utm_term` vynechává. |
| F4 | **Vypořádáno.** Ř. 81 uvádí oprávnění Profil, položku Upravit a výběr pobočky. Ř. 82–83 a FAQ na ř. 22 uvádějí schválení. Ř. 164 a 169 odpovídají veřejné nápovědě ke skupinám v GA4. |
| F5 | **Vypořádáno ve FAQ a odstavci o měření.** Ř. 25–26 a 171 vztahují výsledek k vlastním datům. Volně přenositelné tvrzení v obrázku řeší F8. |
| F6 | **Vypořádáno.** Ř. 162 odkazuje přímo na Akvizici návštěvnosti. Ř. 169 omezuje zpětné použití na dostupné hodnoty ve vhodném přehledu. Kvóta skupin zůstává drobným doplněním. |
| F7 | **Opravená syntaxe.** Ř. 115 uvádí `&`, pořadí před kotvou, jednotlivé výskyty UTM a odkaz na pravidla počáteční URL. Rozlišení hlavní adresy a podstránky je výše jako drobné upřesnění. |
| F8 | **Otevřeno.** Pořadí i jediný výsledek jsou jasné, doložený model s `firmy.cz` ve zmrazeném C4 chybí. |
| F9 | **Vypořádáno.** Ř. 83, 87 a 162 oddělují schválení a proklik, ověření URL a čekání na akviziční přehled. Přesná prodleva pro Mapy.com zůstala otevřená. |
| F10 | **Vypořádáno.** Ř. 164 spojuje tři podmínky a vzor se shoduje s číselným koncem `firmy.cz-10001`. Výchozí hodnota `firmy.cz-nic` shodu nesplní. |
| J01 | **Vypořádáno.** Titulky, popis a úvod mluví o návštěvách a zaznamenaných relacích. Ř. 162 a 171 jmenují samostatné metriky a odpovídající přehledy. |
| J02 | **Opravené popisky a jediný výsledek.** Ř. 147–156 uvádějí obě pořadí a jeden stav „zařazeno“ v každé variantě. Věcný předpoklad modelu na ř. 158 řeší F8. |
| J03 | **Vypořádáno.** Ř. 139 jmenuje účel. Ř. 164 výslovně požaduje všechny tři podmínky a odkazuje na zdroje ověřené na vlastních profilech. |
| J04 | **Vypořádáno.** Ř. 5 jmenuje proměnnou a odkazuje na relace bez nejasného zájmena. Definice na začátku je drobný tip z prvního průchodu. |
| J05 | **Vypořádáno.** Ř. 69 jmenuje proměnnou, ř. 81–87 vedou ke konkrétnímu prokliku a správně oddělují časy jednotlivých služeb. |
| J06 | **Vypořádáno.** Ř. 93, 99–100 a 110 vyjasňují směr prokliku, stálost kampaně v rámci ukázky a příslušnost `##ID##` k názvu kampaně. |
| J07 | **Vypořádáno.** Ř. 113–122 oddělují adresu k úpravě od výsledku a jmenují konkrétní nastavení pobočky. |
| J08 | **Vypořádáno.** Ř. 128–132 vysvětlují účel jednotlivých parametrů, proměnné a podmínku pro zacházení s identifikujícími údaji. Název dimenze sledoval doloženou opravu F2. |
| J09 | **Vypořádáno.** Ř. 21–24 uvádějí postup ověření proklikem a oddělují dosazení proměnné od sběru hodnoty v GA4. |
| J10 | **Věcně vypořádáno.** Ř. 25–28 rozlišují název kanálu, text v adrese a chybějící hodnotu v GA4. Doslovné hodnoty jsou ve zdroji stále prostým textem, jejich typografické odlišení zůstává drobné. |
| J11 | **Vypořádáno.** Ř. 162 jmenuje hledaná pole, ř. 171 odkazuje přímo na měření a ř. 173 váže Pack na návrh kontaktní stránky. Podmínka užití dodatečného odkazu je drobné upřesnění výše. |

Samostatný průchod ověřil 36 znaků v `seoTitle`, 130 v description a 45 slov v `answer`. MDX kompilace, jazyková kontrola a kontrola vlastností komponent prošly. Aktuální přihlášená UI a vykreslení v konkrétním viewportu nebyly součástí tohoto auditu.

## C5b · doověření F8 a J02

**VERDIKT PRO FINÁLNÍ VERZI — PUBLIKOVAT.** Oprava F8 a J02 obstála na `tmp/firmy-cz-mapa-ga4/final.mdx` se SHA-256 `4f98e2a82201b64fff41a20c166243d30fa577c0e5bbbbb16964b07f763be6b1`.

Ř. 144–158 má v každém stavu jediný výsledek. Modelový zdroj `firmy.cz` je v kategorii `SOURCE_CATEGORY_SEARCH`. Médium `ppd` a kampaň `firmy.cz-10001` splňují ukázkové vlastní pravidlo na ř. 166, pokud vlastní kanál zahrne `firmy.cz`, jak popisek uvádí. V kopii výchozí skupiny tak model splňuje obě popsané podmínky a obě pořadí vyhodnocují první shodu správně. FAQ na ř. 25–26 i ř. 173 dál připisují výsledek pro `search.seznam.cz / ppd` vlastnímu měření. Kompilace finálního MDX a kontrola vzoru kampaně prošly. [Klasifikace zdrojů Googlu](https://storage.googleapis.com/support-kms-prod/qn1xhBu8MVcZPIZ2WZMNdI40FtZXFPGYxj2K) · [Výchozí kanály GA4](https://support.google.com/analytics/answer/9756891?hl=en) · [První shoda](https://support.google.com/analytics/answer/13051316?hl=cs) · [Vlastní měření](https://aiseo-optimalizace.cz/blog/navstevy-ze-seznam-ai-v-ga4/)

aiseo-blogger / OpenAI Codex
