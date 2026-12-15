# Verdikt C5 — OPRAVIT PŘED PUBLIKACÍ

15. 12. 2026 · aiseo-blogger / OpenAI Codex

Po kontrole dřívějších auditů zůstávají dva zásadní nálezy. C2.1 vyřešil chybějící údaje o tom, kdo hlášení podává a ke které změně. Zůstává nejednoznačnost, co dělat bez hashtagu v samostatných částech článku. C2.4 správně přidal filtr stránky. Samotná dostupnost karty Dotazy je další podmínka kroku. [Samostatné posouzení fáze 1](audit-final-samostatne.md).

## Zásadní nálezy

### 1. [BLOCKER] Popsaný postup hlášení zahrnuje hashtag ze zprávy o dokončení

**Místa:** V `answer` na ř. 5 je možnost hlášení formulovaná samostatně a hashtag následuje jako „Hashtag hledejte ve zprávě o dokončení“. V první kartě druhého schématu stojí „Ověřený vlastník přidá hashtag, pokud je ve zprávě o dokončení“, podobný pokyn je v `alt` na ř. 73 a FAQ na ř. 27. V těle na ř. 77 je správně uvedeno, že listopadový záznam hashtag nemá a Google postup pro tuto situaci nepopisuje.

**Závěr po doověření podkladů.** Dřívější auditor potvrdil, že již platí dokončení, oznámení v panelu, ověření vlastníka a správný zdroj hashtagu. To sedí. Zůstává možnost přečíst samostatné schéma jako „podejte hlášení k aktualizaci a případně ho opatřete hashtagem“. Google popisuje přiřazení zpětné vazby ke konkrétní změně pomocí hashtagu a další postup nezveřejňuje. Dokumentace nerozhoduje o technickém chování obecného formuláře bez hashtagu. [Pokyny k hlášení](https://developers.google.com/search/docs/ranking/submit-feedback#submit-feedback-on-a-ranking-update), [závěrečná listopadová zpráva](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc).

**Přesná oprava.** Provázat v `answer`, schématu, `alt` a těle zpětnou vazbu ke změně s vložením hashtagu. Ve FAQ a v těle zachovat výslovnou hranici dokumentace.

- `answer` „Google Search Status Dashboard je oficiální přehled oznámených změn řazení. V Search Console srovnejte první celý týden po dokončení jádrové aktualizace s týdnem před spuštěním. Podle postupu Googlu ověřený vlastník ke zpětné vazbě k dokončené významné změně připojí hashtag ze zprávy o dokončení. Postup bez hashtagu Google nepopisuje.“
- První karta grafiky a odpovídající část `alt` „Ověřený vlastník posílá zpětnou vazbu k dokončené oznámené změně s hashtagem ze zprávy o dokončení.“ Ve vizuálu lze využít stávající nadpis a doplnit jen „Ověřený vlastník použije hashtag ze zprávy o dokončení.“
- Tělo „Google popisuje zpětnou vazbu pro ověřené vlastníky k dokončené významné změně řazení nebo změně pravidel, která vyžaduje konkrétní kroky. Změnu Google oznamuje ve stavovém panelu. V Search Console zvolte Odeslat zpětnou vazbu a do textu hlášení vložte hashtag ze zprávy o dokončení. V listopadové zprávě k 15. prosinci 2026 hashtag chyběl. Pro takový případ Google postup nepopisuje.“
- FAQ „V detailu aktualizace v Google Search Status Dashboard vyhledejte zprávu o dokončení. Podle návodu Googlu z ní zkopírujte hashtag aktualizace do pole pro zpětnou vazbu v Search Console. Pro zprávu bez hashtagu Google postup nepopisuje.“

### 2. [BLOCKER] Karta Dotazy u multimodálního vyhledávání chybí

**Místa:** Ř. 56 uvádí textové výsledky jen jako příklad. Ř. 57 poté bez podmínky instruuje „přepněte na kartu Dotazy“. C2.4 řešil výběr stránky kliknutím na řádek a zobrazené řádky dotazů. Podle nápovědy Google u multimodálního typu nenabízí dimenzi Dotazy vůbec. Vysvětlení „U zobrazených dotazů“ tento případ nepokrývá. [Dimenze Dotazy](https://support.google.com/webmasters/answer/17011259?hl=cs), [typy vyhledávání](https://support.google.com/webmasters/answer/7576553?hl=cs).

**Přesná oprava.** Na konci prvního kroku „Pro tento postup vyberte typ vyhledávání Web: textové. V obou obdobích použijte stejné filtry, například Česko a mobil.“ V dalším kroku ponechat filtr jedné adresy a přepnutí na zobrazené dotazy. Pokud návod výslovně doplní multimodální variantu, použít „U multimodálního vyhledávání porovnejte výkon stránek. Karta Dotazy pro tento typ není k dispozici.“

## Kontrola dřívějších nálezů

| Nález | Závěr vzhledem k článku a oběma schématům |
|---|---|
| C2.1 a J02 — hlášení | Potvrzen ověřený vlastník, oznámení, dokončení a zdroj hashtagu. Chybějící listopadový hashtag a hranice nápovědy jsou výslovně v těle. Nejednoznačnost v samostatné krátké odpovědi a schématu popisuje zásadní nález 1. |
| C2.2 — ruční zásah | Opraveno. Ř. 29 a 81 uvádějí všechny problémy na dotčených stránkách, ověření přístupu Googlu a žádost v přehledu. Rozsah oprav je i v `alt` a ve druhém schématu. [Pokyny Googlu k ručním zásahům](https://support.google.com/webmasters/answer/9044175?hl=cs). |
| C2.3, J01 a J05 — typ aktualizace a okna | Věcná oprava obstála. Ř. 40 odděluje spam a jádrové aktualizace. Ř. 25 a 56 čekají na celý týden s daty a první schéma explicitně vynechává nasazování. Popisek, schéma a `alt` nesou správná data a `alt` stejné filtry. Vypořádání u J05 nepřesně tvrdí, že `alt` výslovně říká „úplná data“. Skutečný text mluví o „datech za oba týdny“. Drobná oprava „Až budou v Search Console úplná data za oba týdny, porovnejte je při stejných filtrech.“ |
| C2.4, J06 a J07 — porovnání | Dřívější nálezy vyřešeny. Ř. 53 uvádí výkon stejných stránek a dotazů, ř. 57 filtr stránky i metriky a ř. 58 uložení srovnání i samostatnou analýzu jiného typu. Dostupnost karty Dotazy popisuje zásadní nález 2. |
| C2.5 a J08 — další příčiny | Opraveno. Ř. 62 uvádí konkrétní datum anomálie, dotčený samostatný přehled a hranici kauzálního výkladu. [Přehled anomálií](https://support.google.com/webmasters/answer/6211453?hl=cs). |
| J03 a J04 — titulek, popis a úvod | Opraveno. H1 říká, že se zjišťuje termín. Meta popis i otázka v FAQ mají přirozený český tvar. Úvod rozlišuje datum položky od začátku a konce nasazování. `seoTitle` má 53 znaků. |
| J09, J10 a J11 — rozcestník, údaje, CTA | Opraveno. Ř. 67 a 74 určují účel zpětné vazby, zbylé dvě cesty pokrývá druhé schéma. Ř. 79 formuluje příklad výsledku bez předpokladu dřívějšího pořadí a ř. 83 váže nabídku na konkrétní obsahový nedostatek. |
| Mechanická výhrada k `Submit` | Vyřešena českým názvem, který dokládá veřejná nápověda. Jazyková a komponentová kontrola posuzované verze mají 0 nálezů. [Česká nápověda ke zpětné vazbě](https://support.google.com/webmasters/answer/10272665?hl=cs#giving-feedback). |

U vlastního měření lze navíc zpřesnit pacifické časové pásmo a vlastní sedmidenní období. Česká pojmenování ovládacích prvků jsou doložená veřejnou nápovědou. Přihlášené rozhraní ověřeno nebylo. U Kontroly adresy URL je vhodné uvést požadavek vybrané služby. Úplný rozpis drobných nálezů je v samostatné fázi. [Samostatné posouzení fáze 1](audit-final-samostatne.md).

Ověřená verze MDX má SHA-256 `3845296303782ec2655d5d029a388924e94edd40b69d79615fb4c8f46a3dc5b5`. Mobilní náhledy `ktere-dny-srovnat-mobil.png` a `kam-s-problemem-mobil.png` mají SHA-256 `ce64cbfb8e33e476cc27830af0f9308486a66ec6cfe5416aca414b2f40a3b988` a `1453237b7e10728dcad167e9fd38f04cf7e8d1c510007a23db1df284e3bcdfea`. Dřívější potvrzení faktického auditora pracovalo se stejnou verzí MDX a druhého náhledu. Čitelnost posouzena na mobilních výřezech.

## C5b — PUBLIKOVAT

15. 12. 2026 · aiseo-blogger / OpenAI Codex. Oba zásadní nálezy z C5 uzavřeny.

1. **Hlášení s hashtagem — obstálo.** Krátká odpověď na ř. 5, FAQ na ř. 27, `alt` na ř. 77, tělo na ř. 81 a první karta mobilního schématu spojují hlášení ke změně s hashtagem ze zprávy o dokončení. Krátká odpověď, FAQ a tělo výslovně vymezují, že Google další postup v případě chybějícího hashtagu nepopisuje. Tělo zachovává listopadový příklad bez hashtagu. [Pokyny Googlu k hlášení](https://developers.google.com/search/docs/ranking/submit-feedback#submit-feedback-on-a-ranking-update), [listopadový záznam](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc).
2. **Dostupnost karty Dotazy — obstálo.** Stepper na ř. 60 výslovně volí **Web: textové** před přechodem na kartu Dotazy na ř. 61. Na ř. 62 řadí jiné typy do samostatného srovnání a u multimodálního vyhledávání popisuje srovnání stránek a absenci dat po dotazech. [Typy vyhledávání](https://support.google.com/webmasters/answer/7576553?hl=cs), [dostupnost dimenze Dotazy](https://support.google.com/webmasters/answer/17011259?hl=cs).

Ověřený MDX má SHA-256 `da13b8649b77ce160f674ea3e8f5793ddd40e8a89406a31d71a336c0ab84fc70`. Vizuálně ověřený mobilní náhled `kam-s-problemem-mobil.png` má SHA-256 `954518a06989741a117cce543c5d6e50a7927399c769b2299e2a77996881919c`.
