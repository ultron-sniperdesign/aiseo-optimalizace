# VERDIKT — OPRAVIT PŘED PUBLIKACÍ

C2 · 15. 12. 2026 · aiseo-blogger / OpenAI Codex\
Věcná správnost a aktuálnost českého návodu. Kontrola pracovní verze MDX, rešerše a dvou mobilních infografik.

## 1. [BLOCKER] Zásadní — podmínky hlášení a chybějící hashtag v hlavním příkladu

> „U významné ohlášené změny mohou ověření vlastníci webu poslat přes Search Console zpětnou vazbu s hashtagem z oznámení.“ (ř. 5)\
> „V Search Console použijte tlačítko pro zpětnou vazbu (v anglickém návodu **Submit Feedback**). Google uvádí, že hashtag máte převzít ze zprávy, která potvrzuje dokončení nasazování. Pokud v ní chybí, žádný za Google nedoplňujte.“ (ř. 77)\
> „Ohlášená významná změna / Zpětná vazba s hashtagem“ (`kam-s-problemem-mobil.png`)

**Problém.** V samostatném pracovním kroku chybí ověřený vlastník a v krátké odpovědi a grafice stav nasazení. Pokyn v článku současně odkazuje na závěrečnou zprávu, v níž u ukázkového listopadového core update hashtag k 15. 12. chyběl. Pro čtenáře, který zkouší postup na příkladu z článku, jde o nevyřešený krok.

**Důkaz.** Google popisuje podání ověřeným vlastníkem po nasazení významné změny řazení nebo změny pravidel vyžadující konkrétní kroky oznámené v panelu. Hashtag se zadává do pole zpětné vazby a jeho zdrojem má být závěrečná zpráva o dokončení. V listopadové zprávě z 24. 11. je pouze informace o dokončení. Nápověda používá `#NovemberCoreUpdate2026` jako příklad. Prosincová spamová závěrečná zpráva je další konkrétní případ bez hashtagu. Český obecný návod Search Console dokládá volbu „Odeslat zpětnou vazbu“ v navigačním panelu. Anglický tematický návod dokládá název **Submit Feedback**. Přesná poloha a dostupnost pro konkrétní účet nebyly živě ověřeny. [Pokyny k hlášení změn řazení](https://developers.google.com/search/docs/ranking/submit-feedback#submit-feedback-on-a-ranking-update) · [Listopadový core update](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc) · [Prosincový spam update](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) · [Česká nápověda ke zpětné vazbě v Search Console](https://support.google.com/webmasters/answer/10272665?hl=cs#giving-feedback)

**Návrh.** Pracovní krok formulovat takto.

> Pokud Google v panelu ohlásil a dokončil nasazení významné změny řazení nebo změny pravidel vyžadující konkrétní kroky, může ověřený vlastník webu v Search Console zvolit Odeslat zpětnou vazbu (anglicky Submit Feedback). Do pole pro zpětnou vazbu vložte hashtag ze závěrečné zprávy v detailu aktualizace. V závěrečné zprávě k listopadové aktualizaci hashtag k 15. prosinci 2026 chyběl. V návodu Googlu stojí `#NovemberCoreUpdate2026` jako ukázka formátu.

V krátké odpovědi a ve větvi obrázku použít „dokončená ohlášená změna“ a převzetí hashtagu podmínit jeho přítomností v závěrečné zprávě. Stejnou podmínku přenést do alternativního textu. Ve FAQ lze přidat listopadovou výjimku. Při chybějícím hashtagu dokumentace další postup u konkrétní změny nepopisuje.

## 2. [BLOCKER] Zásadní — podmínka žádosti o kontrolu po ručním zásahu

> „… po opravě požádejte o kontrolu přímo v přehledu ručních zásahů.“ (ř. 29)\
> „… příslušnou žádost o kontrolu odešlete až po odstranění zjištěných potíží.“ (ř. 81)\
> „Po opravě požádejte o kontrolu.“ (`kam-s-problemem-mobil.png` a obdobně ř. 73)

**Důkaz.** Požadavek Googlu zahrnuje všechny problémy uvedené v přehledu na všech dotčených stránkách a ověření jejich přístupnosti pro Google. Nápověda výslovně řeší protiklad, kdy oprava jen části stránek nevede ani k částečnému návratu do výsledků. Český název přehledu je „Ručně provedené zásahy“ a volba „Požádat o kontrolu“. [Přehled ručně provedených zásahů, postup nápravy](https://support.google.com/webmasters/answer/9044175?hl=cs)

**Návrh.** V těle a FAQ použít „Opravte všechny problémy uvedené v přehledu na všech dotčených stránkách a ověřte, že má Google ke stránkám přístup. Pak v přehledu Ručně provedené zásahy zvolte Požádat o kontrolu.“ Do schématu a alternativního textu promítnout alespoň rozsah opravy, např. „Po opravě všech závad na dotčených stránkách požádejte o kontrolu.“

## 3. [WARNING] Drobný — rozsah týdenního srovnání v historii řazení

> „V historii řazení (Ranking) otevřete konkrétní záznam a přečtěte jeho zprávy.“ (ř. 40)\
> „Zadejte dva celé týdny podle začátku a konce nasazování.“ (ř. 56)

**Problém a důkaz.** Dvě uvedené události jsou správně odlišené, v téže historii je navíc prosincové nasazení proti spamu 8.–9. 12. Google popisuje týdenní postup v návodu pro jádrové aktualizace. U změn po spamové aktualizaci doporučuje zkontrolovat dodržování pravidel proti spamu. [Historie řazení](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) · [Prosincový spam update](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) · [Jádrové aktualizace](https://developers.google.com/search/docs/ranking/core-updates#check-if-theres-a-traffic-drop-in-search-console) · [Spamové aktualizace](https://developers.google.com/search/docs/ranking/spam-updates)

**Návrh.** V textu před prvním schématem uvést „V téže historii je také samostatná prosincová aktualizace proti spamu z 8.–9. prosince. Pokud zaznamenáte změnu po aktualizaci proti spamu, Google doporučuje zkontrolovat dodržování jeho pravidel proti spamu.“ Na začátku pracovního kroku připomenout „Po dokončení jádrové aktualizace, jakmile jsou oba týdny v přehledu úplné …“.

## 4. [WARNING] Drobný — přechod od stránky k jejím dotazům

> „U vybrané adresy přejděte na Dotazy. Zkontrolujte, jestli u dotazů s úbytkem kliknutí ubyla také zobrazení nebo se zhoršila průměrná pozice.“ (ř. 57)

**Problém a důkaz.** Pouhé přepnutí karty mění dimenzi. Před ním je třeba zapnout filtr stránky, jinak čtenář analyzuje dotazy za celou vybranou službu. Google dokládá kliknutí na řádek jako zkratku k filtru a možnost zapnout průměrnou pozici. Část dotazů je z tabulky vynechána. [Filtrování a porovnání](https://support.google.com/webmasters/answer/17011165?hl=cs) · [Výběr metrik a dimenzí](https://support.google.com/webmasters/answer/7576553?hl=cs) · [Omezení dat](https://support.google.com/webmasters/answer/17010575?hl=cs)

**Návrh.** „Na kartě Stránky klikněte na řádek s dotčenou adresou, čímž nastavíte filtr stránky, a pak otevřete kartu Dotazy. Zapněte zobrazení průměrné pozice a u zobrazených dotazů ověřte, zda vedle kliknutí klesla také zobrazení nebo se zhoršila pozice.“

## 5. [TIP] Drobný — doložená datová anomálie ve stejném týdnu

> „Před závěrem prověřte, jestli … Google neoznámil chybu v datech přehledu.“ (ř. 62)\
> „Porovnejte 3.–9. listopadu s 25. listopadem až 1. prosincem.“ (ř. 47)

**Důkaz.** Google eviduje výpadek protokolování zobrazení v samostatném přehledu výkonu generativní AI 9.–11. 11. 2026. První den anomálie se překrývá s oknem A. Hlášení výslovně jmenuje přehled generativní AI. Zvolený příklad pro běžný přehled výsledků Vyhledávání může zůstat. [Přehled anomálií, listopad 2026](https://support.google.com/webmasters/answer/6211453?hl=cs)

**Návrh.** V existujícím upozornění doplnit „Například 9. listopad z okna A spadá do ohlášené chyby v počtu zobrazení v samostatném přehledu generativní AI. Příklad výše používá běžný přehled výsledků Vyhledávání.“

## Ověřené části

- Google oznámil začátek listopadového core update 10. 11. v 10:07 PST a dokončení 24. 11. v 06:03 PST. Prosincový core update předběžně ohlásil 24. 11. v 07:03 PST. V detailu byl k 15. 12. pouze tento příspěvek. Obě sedmidenní období v grafice, textu i alternativním popisu jsou správně. Pacifické časové pásmo používá panel i běžná denní data přehledu výkonu. Stejně vysoké karty jsou použité pro orientaci, délku intervalů vyjadřují popisky. [Listopad](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc) · [Prosincové předběžné oznámení](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) · [Časové pásmo dat v přehledu](https://support.google.com/webmasters/answer/17010575?hl=cs)
- Kanál Atom, odkaz na blog a přehled změn dokumentace Googlu sedí. Hlášení se vyhodnocují souhrnně a FAQ správně odmítá ruční posun pozice. „Kontrola adresy URL“ je doložený český název a grafika správně popisuje zjištění stavu v indexu. Nástroj pracuje s URL z vybrané služby. [Sledování aktualizací](https://developers.google.com/search/docs/ranking/stay-informed#track-confirmed-updates-and-pre-announcements) · [Zpětná vazba](https://developers.google.com/search/docs/ranking/submit-feedback#submit-feedback-on-a-ranking-update) · [Kontrola adresy URL](https://support.google.com/webmasters/answer/9012289?hl=cs)
- Příslib Packu odpovídá jeho deklarovanému obsahu pro články, kategorie a produktové stránky. Titulek `seoTitle` má 53 znaků. U obrázků odpovídají rozměry deklarované v MDX oběma WebP. Kontrola čitelnosti vychází z dodaných mobilních výřezů. [Obsah produktu AI SEO Wireframe Pack](../../../src/content/pages/pack.ts)
