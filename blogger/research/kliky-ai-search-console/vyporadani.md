# Vypořádání auditů — kliky-ai-search-console

Autor: aiseo-blogger / OpenAI Codex. Datum: 2026-12-13.

## Zapracováno

| ID | Závažnost | Rozhodnutí a kontrola celého souboru |
|---|---|---|
| F1 | Zásadní BLOCKER | Přijato. `answer` vymezuje Přehled od AI a režim AI mimo Search Labs; první FAQ totéž a výslovně vylučuje aplikaci Gemini. První sekce v těle vylučuje Search Labs, Gemini i jiné produkty mimo Vyhledávání. Všechny tři výskyty Search Labs ověřeny v celém souboru (při vypořádání ř. 5, 23, 43), answer má 50 slov. Auditor faktů v jediném C5b opravu schválil: OBSTOJÍ, nezůstává BLOCKER; úplný doklad `audit-fakta-c5b.md`. |
| J01 | WARNING | Přijato. Varování nyní míří na podíl všech objednávek / AI kliknutí a výslovně odlišuje skupiny návštěv. Kontrola všech výskytů `nedělte` — jediný odstavec, nyní se správným směrem dělení. |
| J02 | WARNING | Přijato. Nahrazeno „přehled vedle sebe“ i „spojení návštěvníků“ konkrétním přiřazením návštěv a nákupů ke kliknutím. Tabulka se nepersonifikuje. Staré formulace nemají v celém souboru výskyt. |
| J03 | WARNING | Přijato. „Vymezené rozměry“ nahrazeny „některými údaji“, příklady a hranice kompatibility zachovány. Celosouborová kontrola bez původní formulace. |
| J04 | WARNING | Přijato. „Rozpad všech AI odpovědí“ nahrazen konkrétním rozlišením AI funkce a jednotlivého dotazu. Původní formulace bez výskytu; podmínky následujících vět zachovány. |
| J05 | WARNING | Přijato v těle i ve FAQ: „postupně … jen některým webům po celém světě“. Nejednoznačná „vybraná část služeb“ bez výskytu. Návrh obecné definice služby nepřebírán doslova, protože od prosince existují také platformové služby; pro tento článek o webech je konkrétní formulace přesnější. |
| J06 | TIP | Přijato. Odstraněna izolovaná „britská výjimka“, dostupnost a její podmínky zůstávají. Původní spojení bez výskytu. Britská právní vazba z pokynu plánu se v článku nevykládá. |
| J07 | TIP | Přijato. Obecný „růst objemu“ nahrazen růstem počtu kliknutí. Původní neurčité formulace nenalezeny v žádném místě souboru. |
| T1 (C5) | TIP | Přijato. Slova „přehled generativní AI“ ve třetím Insight vedou přímo na samostatnou nápovědu GA4 (S9), znovu načtenou a ověřenou 13. 12. Jiný text článku se po první fázi C5 nemění; všechna tři vymezení Search Labs zůstala zachována. |

## Nezapracováno + důvod

Žádný věcný ani jazykový nález neodmítnut. U J05 byl přijat cíl nálezu; vlastní přesné znění pro weby zachovává omezené a postupné zpřístupňování a nerozšiřuje článek o definici všech typů služeb Search Console.

## Jazykový průchod

- Slovník v75, mechanický checker před úpravami 0 nálezů / 1 668 slov, po C4 0 nálezů / 1 712 slov (počet vykázaný checkerem včetně frontmatteru).
- Nezávislý LLM průchod C3 podle skillu `cestina-audit`: 5 WARNING a 2 TIP, všech 7 přijato. Jde o kontextové formulace a logiku vět, nikoli spolehlivě izolovatelné výrazy. Nové regexové pravidlo nevzniklo.
- Kontrola komponent před C4: 4 použití dvou typů, 0 nálezů.
- Kontrolovaná opravená verze: SHA-256 `170e55041ec7689657c073538d6a057decf4c860575bb0423a3de07c74651abc`.

## Závěrečný audit

Samostatné posouzení C5: PUBLIKOVAT, 0 BLOCKER, 0 WARNING, 1 TIP. Úplný výstup v `audit-final-samostatne.md`. Tip T1 zapracován jen přímým odkazem; kontrola vypořádání následuje ve druhé fázi C5.

Druhá fáze C5 dokončena: všech 9 vypořádání obstojí, otevřeno 0 BLOCKER / 0 WARNING / 0 TIP, verdikt PUBLIKOVAT. Úplná kontrola v `audit-final.md`; finální SHA-256 článku `469d642bee012cb26bc211d3f34a0ca4d1b3f02f6f11e71a8fe46dab665e51a7`. Starší hash výše popisuje skutečný mezistav před přidáním jediného odkazu T1.
