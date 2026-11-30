# Research — refresh vydelavat-na-ai-robotech (run 2 série 2, 30. 11. 2026)

Refresh 7 z revize plánu 30. 10. 2026 (priorita zvýšena 23. 11.: `updated` 2026-11-23 dával punc aktuálnosti i neopravené
krátké odpovědi a FAQ o čekací listině). Zároveň zpracován volný řádek plánu `google ai contribution pilot` (revize: „sloučit
do vydelavat-na-ai-robotech“). Co se měnilo: answer, description, FAQ 1, 3, 4 a otázka FAQ 5, tabulka modelů, postup x402,
tabulka „Kde to naráží“, H3 „Kdo platí a kdo ne“, nová sekce o pilotu Googlu, rozhodovací rámec, chyby 01 a 03, shrnutí,
CTA auditu, všechny H2 se značkami `hl` a `strong`. Část o blokaci tréninku (oprava 23. 11.) beze změny.

## Co je ověřeno a čím (Z16)

| Vrstva | Čím | Datum |
|---|---|---|
| **Dokumentace** | Cloudflare blog „Pay Per Use: when AI uses your work, you should get paid“ (30. 9. 2026, Birthday Week): Pay Per Use „now in beta“, kupec nabídne cenu za užití, vydavatel přijme/odmítne, kupec hlásí užití přes API (self-reported), Cloudflare účtuje kupci a vydavateli platí měsíčně přes připojený platební účet, dashboard Monetize → Pay Per Use, podmínky programu určují i omezení tréninku, „during the beta, we’re working directly with each buyer and with the publishers who opt in“, Pay Per Crawl (2025) dál existuje, Monetization Gateway „also in beta as of today“. Cloudflare blog „Monetization Gateway beta“ (30. 9. 2026): uzavřená beta, „available in closed beta to eligible U.S.-based sellers and buyers“, vypořádání přes Coinbase x402 Facilitator, USDC na blockchainu Base. Dokumentace Monetization Gateway (aktualizace 1. 11. 2026) + stránka Eligibility: „Buyers and sellers must be based in the United States“, pravidla podle URL, hlaviček, parametrů dotazu a vlastností volajícího, pevná nebo proměnná cena. Dokumentace Pay Per Crawl (What is: dateModified 28. 7. 2026; FAQ a Manage payouts 23. 4. 2026): „currently in closed beta“, Cloudflare jako Merchant of Record, jedna cena pro zónu, výplaty přes Stripe Connect (bankovní účet). Cloudflare blog „Announcing the Monetization Gateway“ (1. 7. 2026): čekací listina, platby ve stablecoinech přes x402 (historický stav). Google Public Policy „Google’s ongoing commitment to supporting the information ecosystem“ (18. 6. 2026): pilot partnerství s weby přispívajícími ke grounding (bez názvu, bez zmínky o platbách); News AI pilot >200 publikací, Extended News Previews >5 500 evropských publikací (i funkce generativní AI ve Vyhledávání), Google News Showcase >2 800 partnerů ve 33 zemích. | 30. 11. 2026 |
| **Sekundární** | Search Engine Roundtable 14. 9. 2026 (Digiday má kopii nápovědy pilotu: Gemini, AI Overviews, AI Mode; potvrzení faktů a odkazy po vzniku odpovědi se nepočítají; panel v Search Console s měsíční částkou a historií; výplata na bankovní účet, rozdíl kvůli daním a limitům; vystoupit kdykoli; „early-stage learning pilot“; nejméně desítky oslovených vydavatelů). Search Engine Roundtable 30. 9. 2026 (The Information: ~100 vydavatelů, u malých a středních webů < 0,1 % příjmů z reklamy, jeden vydavatel > 1 mil. USD ročně, platby se mění bez vysvětlení). SER 13. 4. 2026 (první odkazy v nápovědě). Search Engine Land vrátil 403 (ochrana proti robotům) — nepoužit. | 30. 11. 2026 |
| **Rozhraní** | — (dashboard Cloudflare ani Search Console s pilotem jsem neviděl; panel popisuji podle nápovědy citované Digiday a SER) | — |
| **Měření** | — | — |
| **Nelze ověřit** | (1) kdo jsou kupci Pay Per Use a jaké ceny nabízejí; (2) vyplacené částky u Cloudflare; (3) částky u pilotu Googlu — jen The Information přes SER, nezávisle neověřeno; (4) jestli pilot Googlu zahrnuje české weby; (5) jestli je Pay Per Use pro vydavatele dostupné všem zákazníkům Cloudflare, nebo jen pozvaným (oznámení: „publishers who opt in“). | — |

## Teze z fronty a revize proti zdrojům

| Teze | Zjištění | Co píšu |
|---|---|---|
| čekací listina a test s pěti partnery neplatí | potvrzeno: obě služby v betě od 30. 9. 2026 | stav bet, bez čekací listiny a pěti partnerů |
| „Jen USA“ v primárním zdroji není → ověřit v dokumentaci | **U Monetization Gateway potvrzeno**: blog i dokumentace (1. 11. 2026) — kupující i prodávající z USA; u Pay Per Use v dokumentaci ani blogu omezení zemí není | USA jen u Monetization Gateway |
| stablecoiny u Pay Per Use nezmíněny | potvrzeno; stablecoin (USDC na Base) jen u Monetization Gateway; Pay Per Crawl přes Stripe | rozlišeno podle modelu |
| „u žádného velkého provozovatele nedoloženo, že platí“ odporuje pilotu Googlu | potvrzeno: Google platí (zpravodajské programy, pilot) | přepsáno: Google platí, ale vybraným a podle svých pravidel |
| vyplacené částky znovu dohledat | u Cloudflare nic; u Googlu jen sekundárně (The Information přes SER) | částky Googlu s atribucí a výhradou |
| H2 „Co se naopak mění doopravdy“ a FAQ „Co se tedy mění doopravdy?“ už nesedí (audit 2 z 23. 11., nález 22) | potvrzeno | H2 „Co platí už teď — blokace tréninku na Cloudflare“, FAQ „Na co si dát pozor při blokaci tréninku na Cloudflare?“ |
| řádek plánu: ~100 vydavatelů, < 0,1 %, „early-stage learning pilot“ | odpovídá SER 14. 9. a 30. 9. | použito s atribucí |

## Podmínky

| Tvrzení | Podmínky | Výjimky | Primární zdroj |
|---|---|---|---|
| Pay Per Use v betě | kupec definuje užití a cenu, vydavatel přijme/odmítne; **kupec se identifikuje jako ověřený robot a obsah prochází a indexuje jen v mezích povolení vydavatele**; užití hlásí kupec sám a **úplné hlášení vyžadují podmínky programu**; Cloudflare kontroluje přiřazení k zapojenému vydavateli (netvrdí, že je to jediná kontrola); měsíční vyúčtování a výplata přes připojený platební účet, **měna neuvedena**; podmínky programu určují dovolené použití včetně případných omezení tréninku | kupci nejmenovaní; dostupnost pro všechny vydavatele neuvedena | blog Cloudflare 30. 9. 2026 |
| Monetization Gateway | uzavřená beta; **způsobilost: prodávající přijme podmínky služby, sídlo v USA, uložená karta, ověřený e-mail, účet starší než 60 dní, bezpečnostní kontroly účtu; zóna přes proxy Cloudflare, starší než 30 dní, bezpečnostní kontroly zóny; kupující také z USA**; x402; USDC na Base přes Coinbase x402 Facilitator; pevná nebo proměnná cena (origin hlásí částku) | samotné sídlo v USA přístup nezaručuje | blog 30. 9. 2026; dokumentace + Eligibility (1. 11. 2026) |
| Pay Per Crawl | uzavřená beta; **jedna cena pro roboty s akcí Charge**, účtuje se jen úspěšná odpověď (HTTP 200), chybové odpovědi a cesty /robots.txt, /sitemap.xml, /security.txt, /.well-known/security.txt, /crawlers.json zdarma; **blokace přes WAF / Bot Management má přednost**; Cloudflare jako Merchant of Record; **výplata měsíčně přes samostatný účet Cloudflare Stripe Connect (ne existující Stripe), propojení administrátor/superadministrátor, vydavatelé v řádném stavu, vypořádací lhůty a minimální limit; zůstatek v dashboardu není vidět** | — | dokumentace (What is 28. 7. 2026; FAQ, Manage payouts 23. 4. 2026) |
| Pilot Googlu | **primární:** Google 18. 6. 2026 — nepojmenované partnerství s weby přispívajícími ke grounding, bez zmínky o platbách za tento pilot; **sekundární (SER podle Digiday a The Information):** Google weby oslovuje, **k zahájení výdělku nutné přijmout podmínky programu**; platba za významný příspěvek ve fázi generování (Gemini, Přehled od AI, režim AI); potvrzení faktů a odkazy po vzniku se nepočítají; výplata na bankovní účet, rozdíl kvůli daním a limitům; vystoupit kdykoli | **< 0,1 % příjmů z reklamy jen u několika menších a středních webů** (ne typický výnos skupiny); jiný vydavatel tempem > 1 mil. USD ročně; rozhraní neověřeno | Google Public Policy 18. 6. 2026 (primárně); SER 14. 9. a 30. 9. 2026 (sekundárně) |
| Zpravodajské programy Googlu | News AI pilot > 200 publikací — **platby za rozšířená práva a specializované dodání obsahu, experimentální AI funkce**; ENP > 5 500 evropských publikací (zobrazení obsahu ve Vyhledávání včetně funkcí generativní AI); News Showcase > 2 800 partnerů ve 33 zemích; **všechna čísla tvrzení Googlu k 18. 6. 2026**, ne sazebník placení za citaci | — | Google Public Policy 18. 6. 2026 |
| Blokace Training na Cloudflare | beze změny proti refreshi `cloudflare-ai-bot-blocking` 23. 11. 2026 — podklady (oznámení z července, changelog, dokumentace z 2. 11., Bot Preference Sync) v `Dokumenty/CODEX/z-clauda/2026-11-23-audit1-cloudflare-ai-bot-blocking/zdroje/` | — | audit 23. 11. 2026 |

## Interní odkazy

Beze změny: `/blog/jak-cist-studie-o-ai-viditelnosti/`, `/blog/cloudflare-ai-bot-blocking/` (refresh 23. 11.),
`/blog/ai-roboti-zatez-webu/`. Nově CTA `/audit/` (vrstva 02 auditu: přístup AI robotů podle účelu).

## Audit 1 (Codex, 30. 11. 2026)

OPRAVIT PŘED PUBLIKACÍ: 7 blockerů, 7 varování — vše přijato (vypořádání `vyporadani-refresh-2026-11-30.md`, plné znění
`audit1-refresh-2026-11-30.md`). Tabulka podmínek doplněna podle auditora.

## Audit 2 (Codex, 30. 11. 2026)

OPRAVIT PŘED PUBLIKACÍ: 2 blockery (dokončení nálezů 4 a 10 z kola 1), 7 varování, 2 tipy — vše přijato
(vypořádání `vyporadani-refresh-2026-11-30.md`, plné znění `audit2-refresh-2026-11-30.md`). Úvod upraven tak, aby
neopakoval `answer` (pravidlo leadu v `ARTICLE_TEMPLATE.md`).
