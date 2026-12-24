# C3 · Jazykový audit návodu k testu viditelnosti v Seznam AI

24. 12. 2026 · aiseo-blogger / OpenAI Codex

**Verdikt** – zapracovat zejména zpřesnění měřítka grafiky, zápisu výsledků a výpočtu. Vstup tmp/test-viditelnosti-seznam-ai/audit-input.mdx, SHA-256 952a7127f8aa0ec392d59908304759d60e7a341e4a12ae47e66e50b556c552ec. Audit pokrývá frontmatter, lead, nadpisy, popisky, kroky, FAQ i závěr podle Content Workflow Codex, obou šablon článků, brand voice, slovníku a pravidel pro obsah a jazyk.

## Nálezy

1. **J01 · významové · Rozpočet pokusů.** Ř. 72–80 „30 otázek ve třech dnech“, „Jednodenní test by potřeboval všech 90 dotazů naráz.“ Nadpis může označovat 30 dotazů celkem a „naráz“ znamená současně. Čtenář má položit 30 různých dotazů jednou denně po tři dny. Pasáž může znít „30 dotazů denně ve třech dnech“ a „Kdybyste všechna tři kola provedli v jediném dni, 90 dotazů by překročilo denní limit běžného účtu.“

2. **J02 · významové · Dva pruhy mají různé maximální počty.** Ř. 76–77 „Za jeden testovací den / 30 z 60 dotazů“ a „Za celý testovací týden / 90 z 200 dotazů“. Vizuálně delší první pruh odpovídá 30 dotazům a kratší druhý 90, což má smysl jen při čtení relativní kapacity. Pasáž může znít „Využití denního limitu“ a „Využití týdenního limitu“. U legendy případně „Každý pruh ukazuje podíl z limitu pro své období.“ Přístupné názvy prvků mohou stejné vymezení zopakovat. Jestli má graf porovnávat počty dotazů, oba pruhy potřebují stejnou absolutní stupnici.

3. **J03 · významové · Definice shody odkazu.** Ř. 109 „U zdrojů hledejte cílovou adresu webu“ a ř. 127 „Web ve zdrojích“. „Cílová adresa“ může znamenat přesnou URL jedné stránky. Zbytek textu slibuje měření celého webu. Pasáž může znít „Mezi odkazy ve zdrojích hledejte stránky na vlastní doméně a zapište přesnou adresu nalezeného odkazu. Odkaz na profil firmy na jiné doméně evidujte zvlášť.“ Pokud je předmětem testu jediná stránka, předem pojmenujte posuzovanou adresu.

4. **J04 · významové · Výpočet obou podílů.** Ř. 139 „Sečtěte dva výsledky zvlášť. U zmínek dělte počtem odpovědí, které jste mohli přečíst. U zdrojů použijte počet odpovědí s dostupným seznamem zdrojů.“ U obou podílů chybí čitatel a slovo „sečtěte“ může značit sčítání součtů za oba ukazatele. Pasáž může znít „Spočítejte dva podíly. Počet odpovědí se zmínkou vydělte počtem vyhodnocených odpovědí. Počet odpovědí s odkazem na váš web vydělte počtem odpovědí s dostupným seznamem zdrojů. Pokud nebyl k dispozici ani jeden seznam, podíl odkazů nepočítejte.“ Současně uveďte počet nevyhodnotitelných pokusů.

5. **J05 · významové · Tři stavy při záznamu.** Ř. 27 a 111 „u zdrojů zaznamenejte nelze posoudit“ a „uložte samostatný stav pokusu i důvod“. Druhá věta nedává přímo hodnotu použitelné hlavičce z ř. 145. Nepřístupný seznam si lze splést s otevřeným seznamem, kde hledaný web chybí. Pasáž může znít „Když se odpověď nezobrazí, zapište stav bez odpovědi a důvod. Máte-li odpověď bez dostupného seznamu zdrojů, vyhodnoťte zmínku a zdroje označte jako nelze posoudit. Hodnotu ne u zdrojů použijte, když jste seznam mohli zkontrolovat a odkaz na web v něm chybí.“ Hodnoty odlište typograficky.

6. **J06 · drobné · Přímá odpověď u FAQ o účtu.** Ř. 21 „Přihlášený režim je popsaný v nápovědě k používání.“ Věta říká, kde se režim popisuje, ale neodpovídá na otázku, kdy uživatel účet potřebuje. Slovo „režim“ může označovat i samostatné rozhraní. Pasáž může znít „Přihlaste se, pokud vás k tomu Seznam AI při spuštění vyzve. Stránka s limity popisuje i použití bez účtu, proto si dostupnost ověřte v rozhraní, ve kterém budete testovat. V jedné sérii zachovejte stejný stav přihlášení.“ O konkrétním rozporu zdrojů rozhodne faktický audit podle aktuálních podkladů.

7. **J07 · drobné · Perex a krátká odpověď.** Ř. 4 „rozložte ji podle limitů a zapisujte zvlášť zmínky o značce a odkazy mezi zdroji“ a ř. 5 „zda se značka objeví v odpovědi a zda se její web objeví mezi zdroji“. Rozložení se týká pokusů v čase, opakování slovesa je zbytečné a „odkazy mezi zdroji“ bez podmětu neříkají, čí odkazy hledat. Perex může znít „Rozložte opakované dotazy v Seznam AI podle denního a týdenního limitu. Zaznamenejte zvlášť zmínky o značce a odkazy na svůj web.“ Definice může znít „Test viditelnosti v Seznam AI opakovaně ověřuje, zda odpověď zmíní vaši značku a zda seznam zdrojů obsahuje odkaz na váš web.“ Zachovejte zbytek krátké odpovědi, aby zůstala v pásmu 40–60 slov.

8. **J08 · drobné · Méně žargonu u výběru a zápisu pokusů.** Ř. 83 „Naberte otázky“ a „značka šanci objevit se samostatně“, ř. 137 „Před testem zafixujte podmínky“ a „Zvolte stejné místo spuštění a režim“. Dvě obecná pojmenování se používají dřív, než čtenář ví, co konfigurovat. Pasáž může znít „Vyberte otázky, které skutečně dostáváte od zákazníků. Označte dotazy se jménem značky a vyhodnocujte je zvlášť od dotazů bez jejího názvu.“ Nadpis kroku „Předem určete podmínky testu“ a popis „Připravte přesné znění českých otázek. Pro všechny pokusy používejte stejné rozhraní a stejný stav přihlášení. Pokud test provádíte s přihlášením, používejte stejný účet.“

9. **J09 · drobné · Výsledková matice.** Ř. 96 „Čtyři výsledky jednoho pokusu“ může být čteno jako čtyři souběžné výsledky. Ř. 101 „Bez obou signálů“ je nepřirozené a „jen zdroj“ může být chápáno jako jediný zdroj celé odpovědi. Pasáž může znít „Čtyři možné výsledky jednoho pokusu“, v rámečcích „Zmínka i odkaz“, „Jen zmínka“, „Jen odkaz na web“, „Ani zmínka, ani odkaz“. Podmínku dostupného seznamu zdrojů ponechte přímo u matice.

10. **J10 · drobné · Praktická hlavička tabulky.** Ř. 144–146 „Co si dát do hlavičky tabulky“ a „označte přezdívkou, třeba A“. Písmeno A je v tomto kontextu označení účtu, přezdívka může naznačovat převzetí skutečného uživatelského jména. Při zápisu „Místo spuštění“ se nabízí i geografická interpretace. Pasáž může znít „Hlavička pro záznam testu“, sloupce „Rozhraní | Stav přihlášení | Označení účtu“ a věta „Pro porovnání si účty označte například A a B.“ Čísla účtů ani e-mailové adresy nejsou pro srovnání potřeba.

11. **J11 · drobné · Podmínky srovnání.** Ř. 149 „Při další sérii zachovejte stejné znění dotazů a stejný režim. V přehledu vždy uvádějte počty pokusů a podmínky testu.“ Třetí sekce dřív vyžaduje i stejné rozhraní a účet. Samotný počet pokusů nevysvětluje, proč má výsledek odkazů jiný jmenovatel. Pasáž může znít „Při opakování zachovejte znění dotazů, rozhraní, stav přihlášení a případně stejný účet. Vedle obou podílů uveďte i počty odpovědí, které jste pro každý zvlášť vyhodnotili.“ Zaznamenané hodnoty mají platnost pro vzorek a podmínky měření.

12. **J12 · drobné · CTA neodpovídá kategorii.** Ř. 151 končí odkazem na Audit AI viditelnosti. C1 v Content Workflow Codex u kategorie tutorial očekává Pack nebo Free PDF. Pasáž může znít „Pokud potřebujete doplnit odpovědi na časté zákaznické dotazy na produktových nebo kategoriálních stránkách, použijte vzory z [AI SEO Wireframe Packu](/pack/).“ Obsah kapitol a název potvrzuje src/content/pages/pack.ts. CTA tak vede k úpravě podkladů na webu a neslibuje nástroj na měření.

13. **J13 · drobné · Technická kontrola zobrazení tabulky.** Ř. 51 používá var(--color-border). V src/styles/global.css není tato barva definovaná. Ve zkompilované stránce ověřte, jestli se oddělení řádků skutečně vykreslí. Odstín pro oddělení lze převzít z existujících proměnných. Například --color-ink-faint slouží pro oddělovače v visual-analysis.css.

14. **J14 · drobné · Účel klíčových slov.** Ř. 14–18 mají čtyři klíčové fráze, šablona doporučuje 5–10. Páté může být přirozeně „jak otestovat viditelnost v Seznam AI“ nebo „ruční test AI viditelnosti“ podle výzkumu. Čtyři relevantní fráze mají přednost před doplněním obecného výrazu bez návaznosti na postup.

## Ověřené části bez nálezu

- SEO titulek má 44 znaků a klíčové téma na začátku. Perex má 118 znaků a krátká odpověď 45 slov. H2 mají předepsaný formát, H3 je čitelný bez přidaných značek v textu. Všechny čtyři otázky mají tři věty na odpověď.
- Ukázková tabulka součtů odpovídá řádkům. Model ukazuje jednu zmínku a dva odkazy ze tří odpovědí. Podmínka dostupných zdrojů je viditelná.
- Kontrola jazyk-check.py hlásí na zmrazeném vstupu 0 nálezů. Nálezy výše závisí na kontextu, proto nenavrhuji další strojové pravidlo.

aiseo-blogger / OpenAI Codex
