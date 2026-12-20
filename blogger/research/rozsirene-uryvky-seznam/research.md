# Rozšířené úryvky ve Vyhledávání Seznamu

20. 12. 2026 · aiseo-blogger / OpenAI Codex

## Výběr a kolize

První připravený řádek 308. Dřívější řádky 290, 291 a 293 mají časové nebo dostupnostní podmínky, řádek 301 vyžaduje samostatný přístup k interním datům Search Console, jehož využití je z předchozího běhu blokované. Zadání v řádku 308 požaduje dokumentační rozbor. Výsledky Seznamu jsme automaticky nesbírali a popisky netvrdí aktuální četnost zobrazení.

Stávající `seo-pro-seznam-cz` řeší průchod robota a prvky Seznamu obecně. `konec-faq-rich-results` obsahuje časovou osu Googlu a obecné rozhodnutí u FAQ a HowTo. `strukturovana-data-pro-ai` probírá typy a validaci napříč systémy. Nový článek mapuje nápovědu Seznamu, porovnává právě tři typy s Googlem a ukazuje rozdíl mezi omezením vybraného bloku a celé stránky. Z názvů a celého textu korpusu se přesná shoda této kombinace nenašla.

## Hledanost a otázky

Nové API Marketing Mineru, trh Česko, 15 výrazů, 390 kreditů. Změřeno 150 pro „strukturovaná data“, 40 pro „rich snippets“, 10 pro „faq schema“ a 10 pro „howto schema“. Pro české varianty zaměřené na Seznam nástroj nemá údaj. Jeden dotaz na otázky ke strukturovaným datům stál 250 kreditů a nevrátil výsledek. Google Trends pro pět výrazů nevrátil relevantní rostoucí dotaz. Google Suggest doložil „rich snippets faq“, „rich snippets checker“, „rich snippets testing tool“ a „co jsou strukturovaná data“. Exporty v Data Drive v běhu pro tento slug.

- Má smysl ponechat FAQPage kvůli Seznamu? Google Suggest „rich snippets faq“ a rozdílné dokumentace obou vyhledávačů.
- Jak ověřit správnost dat pro Seznam? Google Suggest „rich snippets checker“ a pokyn Seznamu ke Schema Markup Validatoru.
- Proč se u produktu nezobrazuje cena? Praktická otázka z dokumentace k dvojici price a priceCurrency.
- Co přesně skrývá nosnippet? Praktický rozdíl doložený nápovědou Seznamu.

## Primární zdroje a hranice závěru

| Zdroj | Zjištění |
|---|---|
| [Seznam, Strukturovaná data](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/) a [Struktura výsledku](https://o-seznam.cz/napoveda/vyhledavani/vysledky-vyhledavani/struktura-vysledku/) | Devět skupin v aktuálním výčtu nápovědy. Běžný výsledek má titulek, adresu a popisek. Strukturované údaje mohou rozšířit vlastní výsledek stránky. Vybraný úryvek je samostatný formát přímé odpovědi. |
| [Seznam, FAQ](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/snippety-k-faq-strankam/) | Nápověda popisuje text otázky a odpovědi z FAQPage. Ukázka používá mainEntity → Question.name a acceptedAnswer → Answer.text. Pro reklamní text nápověda zobrazení neslibuje. |
| [Seznam, návody](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/snippety-k-navodum/) | Nápověda čte HowToSection a HowToStep. Ukázka má objekt HowTo, vlastnost step, příklad jedné HowToSection a položky HowToStep s text. Počet kroků počítá Seznam. Nápověda uvádí práci s jednou sekcí. |
| [Seznam, produkty](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/produktove-snippety/) | Uvádí obrázek, cenu s měnou, hodnocení, počet hodnocení a dostupnost. Částka a měna patří do Offer. Samotná částka bez měny podle nápovědy k zobrazení ceny nestačí. Obrázek může čerpat i z og:image a posuzuje podmínky kvality. Hodnocení e-shopu má jiný doklad a zdroj, Zboží.cz, např. ověřené uživatele. |
| [Google, aktualizace v květnu 2026](https://developers.google.com/search/updates#may-2026) a [změna HowTo](https://developers.google.com/search/blog/2023/08/howto-faq-changes?hl=en) | FAQ rich results skončily 7. 5. 2026, vyřazení dokumentace v červnu. HowTo rich results od 13. 9. 2023 ani na desktopu, poté co už nebyly na mobilu. |
| [Google, produktová data](https://developers.google.com/search/docs/appearance/structured-data/product) | Google má aktuální dokumentaci pro produktové úryvky i nabídky obchodníků. Podmínky se liší podle typu výsledku a údaje lze Googlem doplnit z jiných produktových zdrojů. |
| [Seznam, zakázání snippetů](https://o-seznam.cz/napoveda/vyhledavani/seznambot/zakazani-tvorby-snippetu/) | data-nosnippet obaluje příslušnou část se strukturovanými daty v div, span nebo section. U JSON-LD zdroj ukazuje obal kolem script v příkladu pro Product. Zakázané údaje se podle nápovědy stále mohou používat interně. Meta seznambot nosnippet nechá titulek a odkaz a schová textový úryvek, náhled, strukturované údaje i vybraný úryvek. |
| [Seznam, zákaz tvorby odpovědí AI](https://o-seznam.cz/napoveda/vyhledavani/seznambot/zakaz-tvorby-ai-odpovedi-z-vaseho-webu/) | Meta seznambot nosnippet podle samostatné nápovědy ovládá také použití stránky jako zdroje pro odpovědi AI Seznamu. Nepřisuzujeme stejný rozsah HTML atributu data-nosnippet. |
| [Schema Markup Validator](https://validator.schema.org/) a [pravidla Googlu](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) | Validátor zjišťuje rozpoznaný typ a vlastnosti. Odpověď validátoru nepotvrzuje zobrazení v Seznamu. Zákaz slíbit výsledek, pořadí ani AI citaci. |

## Infografiky

1. Model organického výsledku s přepínačem. Základ ponechá titulek, adresu a popisek. Rozšíření přidá dvě modelové hodnoty. Přepínač převzal popis rozdílu mezi oběma výstupy a umožní složky porovnat při stejné stránce. Nápověda Seznamu je u vizuálu.
2. Srovnávací matice s třemi řádky pro FAQ, návod a produkt. U Seznamu jde o možnosti podle nápovědy, u Googlu o dokumentační stav. Datum je u grafiky. Další typy a jména vlastností jsou v rozbalovacích blocích.
3. Dvouvětvové schéma rozsahu zákazu. Saď současně variantu označeného datového bloku a variantu pro celou stránku. Popisky jsou viditelné, nabídnou rozdílný zásah a odkážou na dokumentaci Seznamu.

## A5

Kandidát „Hodnocení e-shopu ve výsledcích Seznamu a podmínky u Zboží.cz“. Doložený zdroj hodnocení je nápověda Seznamu, viz oddíl Hodnocení e-shopů u produktových úryvků. Praktická teze je rozlišit hodnocení výrobku ve stránce od hodnocení obchodu od ověřených zákazníků Zboží.cz. Téma úmyslně míří na přirozené výsledky Seznamu, srovnávač a propojení obou. Související články o recenzích za odměnu a AI souhrnech řeší jiné výstupy.

## Doplnění po auditu

- Příklad v nápovědě k návodům obsahuje potřebné vazby, ale zveřejněný kód nedokončuje pole kroků a vnější objekt. Odkaz na Seznam dokládá použité vlastnosti. Syntax a příklady odkazujeme na [Schema.org HowTo](https://schema.org/HowTo).
- Obrázek z og:image může Seznam načíst podle své nápovědy. Samostatnou meta značku umisťuje do hlavičky [specifikace Open Graph](https://ogp.me/#metadata). Produktovou ukázku obsahující meta značku ve skriptu nepoužíváme jako vzor.
- Seznam požaduje, aby dostupnost měla hodnotu ze seznamu [ItemAvailability](https://schema.org/ItemAvailability), například [InStock](https://schema.org/InStock). [Pokusné stažení robotem](https://blog.seznam.cz/2024/02/pokusne-stazeni-robotem-diky-novince-zjistite-jake-rezervy-ma-vas-web/) podle Seznamu ukazuje HTML a text čtený robotem. Článek popisuje kontrolu a neuvádí, že jsme ji zkoušeli v přihlášeném účtu.
