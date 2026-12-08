/**
 * Datový modul — prodejní landing /pack/ (AI SEO Wireframe Pack, 1 490 Kč).
 *
 * Fáze 0 refaktor: veškerý dříve inline obsah `pack/index.astro` je tady.
 * Template stránku jen renderuje (styly + buy-button SVG + sticky JS + mockup
 * struktura zůstávají v .astro). Text s inline HTML i &nbsp; přes set:html.
 *
 * FAQ je jeden zdroj (`faq`): viditelný text i FAQPage JSON-LD z něj skládá
 * sdílená komponenta Faq. Odpověď smí nést mini markdown.
 *
 * Per-mutace config: `siteOrigin`, `stripeCheckoutUrl` (každá doména/market
 * má vlastní). `priceValidUntil` se počítá při buildu (rok dopředu).
 *
 * Mutace: EN/DE/PL fork má vlastní kopii s překladem.
 */

import type { SectionHead } from "~/content/pages/_types";
import type { FaqItem } from "~/content/pages/_types";

export const meta = {
  title: "AI SEO Wireframe Pack — sedm typů stránek pro AI vyhledávání",
  /**
   * Datum revize — vykresluje se pod krátkou odpovědí a jde do `dateModified`
   * ve WebPage schématu. Edice se vědomě NEvedou (rozhodnutí uživatele
   * 20. 9. 2026): distribuuje se vždy jedno PDF, takže číslo edice by na
   * stránce jen stárlo a rozcházelo se s tím, co zákazník dostane.
   */
  updated: "2026-09-20",
  description:
    "PDF od Sniper Design pro sedm typů stránek: wireframy, šablony textů a strukturovaná data pro homepage, produkt, kategorii, blog, landing i kontakt. 1 490 Kč.",
};

const SITE_ORIGIN = "https://aiseo-optimalizace.cz";

/**
 * STRIPE CHECKOUT URL — živý Payment Link. Měnit jen tady, propíše se do
 * všech CTA tlačítek i productJsonLd offers.url.
 */
export const stripeCheckoutUrl = "https://buy.stripe.com/4gM9AU8Km1wm6vY4Hw0VO00";

/** priceValidUntil — rok dopředu, recomputed při každém buildu. */
const PRICE_VALID_UNTIL = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
  .toISOString()
  .slice(0, 10);

/** Product JSON-LD — placený digitální produkt (1 490 Kč CZK). */
export const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "AI SEO Wireframe Pack",
  description:
    "Sedm typů stránek pro AI vyhledávání: anotované wireframy, šablony textů, ukázky strukturovaných dat a krok-za-krokem návod aplikace. Master PDF 85 stran. Aplikujete na svůj web během odpoledne.",
  image: [`${SITE_ORIGIN}/og/pack.jpg`],
  sku: "AISEO-PACK-V1",
  brand: { "@type": "Brand", name: "Sniper Design" },
  category: "Digital Product / E-book / Framework",
  url: `${SITE_ORIGIN}/pack/`,
  offers: {
    "@type": "Offer",
    url: stripeCheckoutUrl,
    price: "1490",
    priceCurrency: "CZK",
    // 1 490 Kč je KONEČNÁ cena včetně DPH (potvrzeno uživatelem 20. 9. 2026).
    // Do 20. 9. stránka i tohle schéma tvrdily „bez DPH“ — věcná chyba na živé
    // prodejní stránce. Audit má naopak cenu bez DPH, proto se u obou uvádí, co platí.
    priceSpecification: {
      "@type": "PriceSpecification",
      price: "1490",
      priceCurrency: "CZK",
      valueAddedTaxIncluded: true,
    },
    priceValidUntil: PRICE_VALID_UNTIL,
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@id": `${SITE_ORIGIN}/#publisher` },
  },
};

/** FAQPage JSON-LD — SINGLE SOURCE pro HTML FAQ i structured data (6 položek). */
/** FAQ — jediný zdroj; viditelný text i FAQPage JSON-LD z něj skládá komponenta Faq. */
/**
 * FAQ. Drží se **tématu produktu a AI vyhledávání** (pokyn uživatele 17. 9. 2026,
 * stejné pravidlo jako na `/audit/`). Prošlo 17. 9. bez škrtů: vrácení peněz
 * u digitálního produktu není předpoklad, ale skutečná otázka před koupí, a zbytek
 * se ptá na obsah Packu. Administrativa typu „komu platím“ sem nepatří.
 */
export const faq: FaqItem[] = [
  {
    q: "Zaručí Pack, že mě ChatGPT začne citovat?",
    a: "Ne — takovou záruku nemůže dát nikdo. Pack řeší tu část, kterou máte pod kontrolou: strukturu stránky, krátké odpovědi, fakta místo frází a strukturovaná data. Tedy důvody, proč vás AI citovat **může**. Jestli vás skutečně cituje, rozhoduje navíc autorita webu, [zmínky mimo vlastní doménu](/blog/ai-brand-mentions/) a konkurence ve vašem oboru. Pack je nutný základ, ne vypínač.",
  },
  {
    q: "Co konkrétně Pack obsahuje?",
    a: "Sedm typů stránek (homepage, produkt, kategorie, blog článek, blog výpis, prodejní landing, kontakt) — pro každou anotovaný wireframe, šablony textů a ukázky strukturovaných dat (pro produkt, časté dotazy, článek, místní firmu). Plus krok-za-krokem návod, jak to aplikovat na váš web. Vše v jednom master PDF (85 stran).",
  },
  {
    q: "Mohu Pack použít na jakémkoli CMS?",
    a: "Ano. Pack je praktický pracovní rámec, ne doplněk do redakčního systému. Wireframy, šablony textů a ukázky strukturovaných dat aplikujete na libovolný systém — Upgates, Shoptet, WordPress, Webflow, web na míru v Astru nebo Next.js i statické HTML. Specifické instrukce pro Upgates a Shoptet jsou navíc.",
  },
  {
    q: "Co když si nejsem jistý, jestli to zvládnu?",
    a: "Pack obsahuje krok-za-krokem návod psaný pro provozovatele webů, ne pro vývojáře. Většinu úprav (text, struktura) zvládnete sami za odpoledne. Strukturovaná data připravíte jako podklad a předáte vývojáři nebo správci webu. Pokud preferujete, abychom to udělali za vás, podívejte se na Audit AI viditelnosti od Sniper Design za 3 600 Kč — projdeme váš web a předáme prioritní seznam úprav.",
  },
  {
    q: "Dostanu aktualizace Packu, pokud se AI SEO změní?",
    a: "Ano. Koupí nezískáte statické PDF, které za měsíc zastará. Drobné aktualizace (nová pravidla pro strukturovaná data, změny v tom, jak ChatGPT a Perplexity uvádějí zdroje) posíláme držitelům licence zdarma e-mailem. Můžete začít aplikovat Pack teď a nečekat, až se trh ustálí — pokud bude potřeba zásadní revize struktury, oznámíme to dopředu.",
  },
  {
    q: "Je Pack vhodný i pro web bez blogu nebo bez e-shopu?",
    a: "Ano. Pack obsahuje sedm typů stránek, ale nemusíte aplikovat všechny. Pokud máte jen služby (žádný e-shop), využijete homepage, prodejní landing, kontakt — případně blog článek. Pokud máte e-shop bez blogu, naopak produkt, kategorii a kontakt. Pack je modulární, vezmete si jen typy, které váš web obsahuje.",
  },
  {
    q: "Jak je to s vrácením peněz?",
    a: "Pack je digitální produkt s okamžitým přístupem po platbě. Po doručení PDF na e-mail jej nelze standardně vracet. Proto na této stránce ukazujeme náhled tří stran z první kapitoly, ukázku struktury produktové stránky a vzor šablony textu — abyste se mohli rozhodnout přesně podle obsahu, který v Packu skutečně dostanete.",
  },
];

/** Sedm typů stránek (sekce 01 grid). */
export const pageTypes = [
  {
    num: 1,
    title: "Homepage",
    desc: "Wireframe + anotace + šablony textů. Stejný framework jako v free PDF — rozšířený o varianty pro různé typy byznysu (e-shop, služby, agentura, freelance).",
    pageTitle: "Homepage",
    links: [
      { href: "/navod-zdarma/", label: "Návod pro homepage zdarma" },
      { href: "/blog/ai-seo-content/", label: "Jak psát citovatelný obsah" },
    ],
    tone: "primary" as const,
  },
  {
    num: 2,
    title: "Produktová stránka",
    desc: "Detail produktu — vzor titulku, strukturovaná data pro produkt (Product s nabídkou a hodnocením), časté dotazy se strukturovanými daty, související produkty. Díky Product datům, FAQ a internímu prolinkování dáváte AI jasný signál, že jde o produktovou stránku připravenou k nákupu.",
    pageTitle: "Produkt",
    links: [
      { href: "/blog/produktove-stranky-pro-ai/", label: "Produktové stránky pro AI" },
      { href: "/serie/ai-seo-pro-eshopy/", label: "Série pro e-shopy" },
    ],
    tone: "primary" as const,
  },
  {
    num: 3,
    title: "Kategoriální stránka",
    desc: "Výpis s filtry, kategoriální popis pro AI, strukturovaná data pro kategorii (CollectionPage, ItemList), přehledná hierarchie značek a podtřídění.",
    pageTitle: "Kategorie",
    links: [
      { href: "/blog/kategorie-texty-pro-ai/", label: "Texty kategorií pro AI" },
      { href: "/blog/strukturovana-data-kategorie-eshopu/", label: "Strukturovaná data kategorií" },
    ],
    tone: "primary" as const,
  },
  {
    num: 4,
    title: "Blog článek",
    desc: "Detail článku s krátkou odpovědí 40–60 slov, strukturovanými daty pro časté dotazy (FAQPage) a informacemi o autorovi. Citovatelný v ChatGPT, v Přehledu od AI i v režimu AI Googlu.",
    pageTitle: "Blog článek",
    links: [
      { href: "/slovnik/answer-block/", label: "Co je krátká odpověď" },
      { href: "/blog/ai-seo-content/", label: "Citovatelný obsah krok za krokem" },
    ],
    tone: "accent" as const,
  },
  {
    num: 5,
    title: "Blog výpis článků",
    desc: "Výpis článků s filtry, stránkování a prolinkování mezi hlavními a podpůrnými články, aby AI rozpoznala téma.",
    pageTitle: "Blog výpis",
    links: [
      { href: "/blog/interni-prolinkovani-pro-ai/", label: "Interní prolinkování pro AI" },
    ],
    tone: "accent" as const,
  },
  {
    num: 6,
    title: "Prodejní landing",
    desc: "Pro službu nebo produkt. Varianta pro získávání kontaktů (formulář pro sběr e-mailů) i pro přímý prodej (tlačítko s odkazem na pokladnu). Reference, časté dotazy, snížení obav — vše připravené.",
    pageTitle: "Prodejní landing",
    links: [
      { href: "/blog/stranka-sluzby-pro-ai/", label: "Stránka služby pro AI" },
    ],
    tone: "accent" as const,
  },
  {
    num: 7,
    title: "Kontaktní stránka",
    desc: "Kontaktní formulář, mapa, kontaktní údaje — název, adresa, telefon (NAP), strukturovaná data pro místní firmu (LocalBusiness). NAP údaje a LocalBusiness data pomáhají AI ověřit, že jde o oficiální kontakt firmy.",
    pageTitle: "Kontakt",
    links: [
      { href: "/blog/firmy-cz-pro-ai/", label: "Firmy.cz pro AI" },
      { href: "/blog/local-seo-cesko-2026/", label: "Lokální SEO v Česku" },
    ],
    tone: "neutral" as const,
  },
];

/** HERO. */
/**
 * Krátká odpověď pod hero (komponenta Answer, kind="definice").
 * Mini markdown — žádné HTML entity. Do 20. 9. 2026 stránka neměla nikde větu,
 * která by řekla, co si čtenář kupuje: hero.urgency straší a hero.lead popisuje
 * obsah, ale entita, cena ani autor v jedné větě nebyly.
 */
export const answer =
  "AI SEO Wireframe Pack je PDF od agentury Sniper Design (85 stran) s anotovanými wireframy, šablonami textů a ukázkami strukturovaných dat pro sedm typů stránek — homepage, produkt, kategorii, blogový článek, výpis blogu, prodejní landing a kontakt. Je pro e-shopy a firemní weby, které chtějí být citované v [AI vyhledávání](/slovnik/ai-vyhledavani/). Stojí 1 490 Kč včetně DPH.";

export const hero = {
  eyebrow: "Pack · pro celý web",
  title:
    "Postavte web, kterému AI rozumí —<br /><strong>celý, ne jen homepage</strong>",
  urgency:
    "AI nástroje si dnes vybírají zdroje, které umí jednoznačně přečíst &mdash; produkty, kategorie, odpovědi, ceny, kontakty. Pokud máte připravenou jen homepage, zbytek webu zůstává pro AI roztříštěný. <strong>Každý nový článek, produkt nebo landing bez struktury pak budete později opravovat znovu.</strong>",
  lead: "Wireframe Pack obsahuje sedm typů stránek se šablonami textů, ukázkami strukturovaných dat pro vývojáře a krok-za-krokem návodem aplikace. Vše v jednom master PDF (85 stran). <strong>První šablonu podle Packu nastavíte během odpoledne</strong> &mdash; na větší web pak stejný rámec rozšíříte postupně, bez vymýšlení struktury od&nbsp;nuly.",
  ctaCard: {
    eyebrowPill: "Po zaplacení",
    eyebrowText: "vše okamžitě na e-mail",
    price: "1&nbsp;490&nbsp;Kč",
    priceDetail: "jednorázově · konečná cena včetně DPH",
    priceFrame:
      "Méně než hodina senior konzultanta. Místo týdnů rešerší dostanete <strong>hotovou strukturu pro 7&nbsp;typů stránek</strong>.",
    deliveryList: [
      "Připravíte web na citace v ChatGPT, Perplexity, Claude, Gemini, Přehledu od AI i v režimu AI",
      "Stejnou logiku nasadíte na celý web, ne jen na homepage",
      "Aplikujete za odpoledne, ne za týdny zkoumání",
      "Vlastní framework — bez konzultantů, bez měsíců",
    ],
    buyBtnLabel: "Koupit Pack za 1&nbsp;490&nbsp;Kč",
    buyBtnAria: "Koupit AI SEO Wireframe Pack za 1 490 Kč",
    microcopy:
      "<strong>Kupte dnes, předejte týmu ještě dnes.</strong> První šablonu upravíte během odpoledne. PDF dorazí na&nbsp;e-mail do&nbsp;několika sekund po&nbsp;platbě.",
    trustLine: "Platba kartou (Stripe) · fakturu vystaví CPU s.r.o. (IČO 08125163) · bez předplatného",
  },
};

/** Sekce 01 — Co Pack obsahuje. */
export const containsHead: SectionHead = {
  eyebrowNum: "01",
  eyebrow: "Co Pack obsahuje",
  title:
    "Sedm typů stránek, které <strong>tvoří kostru většiny firemních webů a e-shopů</strong>",
  lead: "Každá stránka má vlastní wireframe s anotacemi, šablonu textů, ukázku strukturovaných dat a vysvětlení, jak pomáhá vyhledávačům a AI lépe pochopit obsah stránky.",
};

export const transformation = {
  pill: "Po aplikaci Packu",
  title:
    "...bude váš web mít <strong>jednotnou logiku</strong> napříč všemi typy stránek",
  list: [
    "Homepage, produkty, kategorie i&nbsp;články poskládané <strong>podle stejné logiky</strong>",
    "<strong>Krátké odpovědi</strong> připravené pro AI citace u&nbsp;klíčových témat",
    "<strong>FAQ bloky</strong> pro nákupní námitky se&nbsp;strukturovanými daty",
    "<strong>JSON-LD podklady</strong> připravené k&nbsp;předání vývojáři nebo správci webu",
    "Jasné <strong>interní prolinkování</strong> mezi hlavními a&nbsp;podpůrnými stránkami",
  ],
};

/** Sekce 02 — Podívejte se dovnitř. */
export const insideHead: SectionHead = {
  eyebrowNum: "02",
  eyebrow: "Podívejte se dovnitř",
  title: "Takhle vypadají <strong>stránky uvnitř Packu</strong>",
  lead: "Tři ukázkové stránky z první kapitoly — wireframe s anotacemi, tři principy SEO/GEO/AEO color-coded a šablony textů ke kopírování. Master PDF má 85 stran ve stejné kvalitě.",
};

export const previews = [
  {
    src: "/pack/nahledy/hero-wireframe-homepage.png",
    alt: "Ukázka strany 7 master PDF — wireframe homepage s 10 anotacemi",
    chapter: "Kap. 01 · str. 7",
    title: "Wireframe homepage s 10 anotacemi",
  },
  {
    src: "/pack/nahledy/hero-tri-principy.png",
    alt: "Ukázka strany 8 master PDF — tři principy SEO/GEO/AEO color-coded",
    chapter: "Kap. 01 · str. 8",
    title: "Tři principy SEO / GEO / AEO",
  },
  {
    src: "/pack/nahledy/hero-sablony-textu.png",
    alt: "Ukázka strany 11 master PDF — šablony textů ke kopírování",
    chapter: "Kap. 01 · str. 11",
    title: "Šablony textů ke kopírování",
  },
];

export const templateSample = {
  pill: "Ukázka šablony",
  title: "Vzor <strong>krátké odpovědi pro produktovou stránku</strong>",
  desc: "Jedna z&nbsp;desítek šablon, které dostanete v&nbsp;Packu &mdash; připravená k&nbsp;dosazení vašich konkrétních hodnot:",
  // POZOR: <pre> obsah — newlines jsou významné, neměnit indentaci.
  code: `[Produkt] je [typ produktu] pro [cílová skupina],
který řeší [problém]. Hodí se pro [situace použití]
a oproti [alternativa] nabízí [hlavní rozdíl].`,
  note: "Master PDF obsahuje <strong>analogické šablony pro homepage, kategorie, blog článek, blog výpis, prodejní landing a&nbsp;kontakt</strong> &mdash; každá vyladěná pro AI citovatelnost a&nbsp;strukturovaná data dané stránky.",
};

/** Sekce 03 — Co je uvnitř jedné stránky. */
export const structureHead: SectionHead = {
  eyebrowNum: "03",
  eyebrow: "Co je uvnitř jedné stránky",
  title: "Ukázka struktury — <strong>produktová stránka v Packu</strong>",
  lead: "Každý ze sedmi typů stránek obsahuje wireframe, anotace, šablonu textů a ukázku strukturovaných dat. Tady je, jak se to skládá u produktové stránky:",
};

export const sampleSteps = [
  {
    num: "01",
    label: "Hero s názvem produktu a hlavním benefitem",
    desc: "Vzor titulku pro AI citaci. Krátká odpověď (40–60 slov) hned pod titulkem — AI nástroje ji vytahují jako přímou odpověď.",
  },
  {
    num: "02",
    label: "Blok dostupnosti a parametrů",
    desc: "Strukturovaná specifikace, kterou AI rozpozná jako produktová data (cena, stav skladu, varianty).",
  },
  {
    num: "03",
    label: "Časté dotazy pro nákupní námitky",
    desc: "Otázky a odpovědi přímo na stránce — text, ze kterého AI cituje. Strukturovaná data FAQPage přikládáme jako strojový podklad, ale Google od 7. 5. 2026 rozšířené výsledky pro FAQ nezobrazuje.",
  },
  {
    num: "04",
    label: "Strukturovaná data pro produkt (Product, JSON-LD)",
    desc: "Údaje o produktu, ceně a dostupnosti ve strojově čitelném formátu. Ověříte je v Testu rozšířených výsledků (Product a nabídka obchodníka platí dál). Pro AI nástroje jsou strukturovaná data doplněk, ne páka na citace.",
  },
  {
    num: "05",
    label: "Související produkty + interní prolinkování",
    desc: "Prolinkování mezi stránkami, aby AI rozpoznala kategorii a propojila váš sortiment do tematických celků.",
  },
];

export const sampleNote =
  "Stejný princip drží pro všech sedm typů stránek — homepage, produkt, kategorii, blog článek, blog výpis, prodejní landing i kontakt. Osmá kapitola pak řeší, jak to celé nasadit.";

/** Sekce 04 — Co dostanete po koupi. */
export const deliverablesHead: SectionHead = {
  eyebrowNum: "04",
  eyebrow: "Co dostanete po koupi",
  title:
    "Sedm stránek, šablony, strukturovaná data a návod <strong>jako jeden balík</strong>",
};

export const deliverables = [
  "<strong>7 wireframů s anotacemi</strong> — každý prvek vysvětlený, proč tam je a jak pomáhá vyhledávačům a AI lépe pochopit obsah stránky",
  "<strong>Šablony textů pro každý typ stránky</strong> — vzor titulku, meta popisek, nadpisy, hlavní text, časté dotazy — vše ready ke kopírování",
  "<strong>Ukázky strukturovaných dat</strong> — Product, FAQPage, Article, BreadcrumbList, LocalBusiness, Organization v JSON-LD — podklad k předání vývojáři",
  "<strong>Krok-za-krokem návod aplikace</strong> — checklist, jak Pack aplikovat na váš stávající web, podle CMS (Upgates, Shoptet, WordPress, custom)",
  "<strong>Anti-pattern checklist</strong> — čemu se vyhnout u&nbsp;každého typu stránky. Vychází z&nbsp;praxe Sniper Design u&nbsp;600+&nbsp;klientů od&nbsp;roku 2016, kde se&nbsp;opakovaně objevují stejné chyby: chybějící odpovědi, nejasné kategorie, slabé interní prolinkování, nevyužitá strukturovaná data.",
];

export const trustTieIn =
  "Pack vznikl jako <strong>zjednodušená pracovní verze postupů</strong>, které používáme při&nbsp;návrzích a&nbsp;auditech klientských webů. Nejde o&nbsp;teoretický e-book, ale o&nbsp;strukturu odvozenou z&nbsp;reálných e-shopů a&nbsp;firemních webů &mdash; <strong>Zlatý partner Upgates od&nbsp;2016, 600+&nbsp;e-shopů na&nbsp;CZ trhu</strong>.";

/** Sekce 05 — Zvládnete to. */
export const diyHead: SectionHead = {
  eyebrowNum: "05",
  eyebrow: "Zvládnete to",
  title:
    "Pack není technický kurz. <strong>Je to zadání pro úpravu webu.</strong>",
  lead: "Vy nebo copywriter upravíte texty a&nbsp;strukturu. Vývojáři předáte JSON-LD ukázky. Správci webu předáte checklist. <strong>Nemusíte rozumět kódu, abyste věděli, co se&nbsp;má&nbsp;změnit.</strong>",
};

export const diyRoles = [
  {
    tag: "Vy / provozovatel",
    body: "<strong>Vyberete stránky</strong>, které vám dnes nejvíc vydělávají (top produkt, kategorie nebo landing) a&nbsp;projdete je podle wireframu a&nbsp;anti-pattern checklistu.",
  },
  {
    tag: "Copywriter",
    body: "<strong>Upraví texty</strong> podle šablon: titulek, krátká odpověď 40&ndash;60&nbsp;slov pod ním, FAQ se&nbsp;strukturovanými otázkami, CTA bloky podle vzoru.",
  },
  {
    tag: "Vývojář / správce webu",
    body: "<strong>Implementuje strukturovaná data</strong> &mdash; Pack obsahuje připravené JSON-LD ukázky pro Product, FAQPage, Article, LocalBusiness. Stačí vložit do&nbsp;CMS.",
  },
];

export const firstAfternoon = {
  pill: "První odpoledne s&nbsp;Packem",
  title: "Konkrétní postup, <strong>jak Pack reálně rozjedete</strong>",
  steps: [
    "<strong>Vyberete jeden typ stránky</strong>, který vám dnes nejvíc vydělává &mdash; produkt, kategorii nebo landing.",
    "<strong>Zkontrolujete ji podle wireframu</strong> a&nbsp;anti-pattern checklistu z&nbsp;Packu (10&nbsp;minut na&nbsp;stránku).",
    "<strong>Upravíte titulek, krátkou odpověď, FAQ a&nbsp;interní odkazy</strong> podle šablon (1&ndash;2&nbsp;hodiny dle&nbsp;rozsahu).",
    "<strong>JSON-LD ukázku předáte vývojáři</strong> nebo správci webu k&nbsp;implementaci do&nbsp;CMS.",
    "<strong>Stejný postup použijete na&nbsp;další šablony</strong> &mdash; postupně, ne najednou. Pack máte na&nbsp;ruku navždy.",
  ],
  fallback:
    'Pokud čekáte <strong>plně-managed implementaci</strong> (někdo upraví web za&nbsp;vás), Pack není to&nbsp;pravé. Zvolte raději <a href="/audit/">Audit AI&nbsp;viditelnosti za&nbsp;3&nbsp;600&nbsp;Kč</a> nebo <a href="/sluzby/">naše služby</a>.',
};

/** Sekce 06 — Komu se Pack hodí. */
export const audienceHead: SectionHead = {
  eyebrowNum: "06",
  eyebrow: "Komu se Pack hodí",
  title: "Pack <strong>nejvíc využijí ti, kdo mají co prodávat</strong>",
  lead: "Pack je praktický pracovní rámec &mdash; stránka po stránce. Hodí se webům, které chtějí být vidět v&nbsp;AI odpovědích a&nbsp;získat z&nbsp;nich konkrétní akce: nákupy, leady, kontakty.",
};

export const audiencePrimary = {
  tag: "Primárně",
  heading: "Pack je pro vás",
  items: [
    "<strong>E-shopy</strong> &mdash; Upgates, Shoptet, WooCommerce, Shopify a&nbsp;další. Chcete připravit produkty a&nbsp;kategorie pro AI vyhledávání.",
    "<strong>Firemní weby</strong> &mdash; chcete, aby AI správně pochopila vaše služby, kontakty a&nbsp;odborný obsah.",
    "<strong>Týmy s&nbsp;copywriterem, správcem webu nebo vývojářem</strong> &mdash; potřebujete jim dát <strong>hotové zadání</strong>, ne hledat strukturu sami.",
  ],
  note: "Sekundárně využijí Pack i&nbsp;agentury, copywriteři a&nbsp;designéři jako pracovní šablonu pro klientské weby.",
};

export const audienceNegative = {
  tag: "Pack NENÍ pro vás, pokud",
  items: [
    "čekáte, že někdo upraví web <strong>za vás</strong>",
    "nemáte přístup do CMS ani člověka, který web spravuje",
    "hledáte <strong>garantované pozice</strong> v&nbsp;Google nebo ChatGPT",
    'chcete <strong>analýzu svého webu na&nbsp;míru</strong> &mdash; k&nbsp;tomu slouží <a href="/audit/">Audit AI&nbsp;viditelnosti</a>',
  ],
};

/** Sekce 07 — Rozhodovací tabulka. */
export const decisionHead: SectionHead = {
  eyebrowNum: "07",
  eyebrow: "Pack vs Návod zdarma vs Audit",
  title: "Co si vybrat &mdash; <strong>rozhodněte se v&nbsp;30 sekundách</strong>",
  lead: "Nabízíme tři vstupní body do&nbsp;AI&nbsp;SEO &mdash; lišící se hloubkou a&nbsp;tím, kdo dělá práci. Tahle tabulka vám pomůže rozhodnout, kam patříte&nbsp;vy.",
};

export const decision = {
  headers: ["Potřebuji&hellip;", "Vhodná volba", "Cena"],
  rows: [
    {
      need: "Pochopit princip AI&nbsp;SEO na&nbsp;jednom konkrétním příkladu (homepage)",
      choice:
        '<a href="/navod-zdarma/" class="pack-decision__link">Návod zdarma</a>',
      price: "<strong>0&nbsp;Kč</strong>",
      featured: false,
    },
    {
      need: "Aplikovat rámec na&nbsp;<strong>celý web</strong> sám nebo s&nbsp;týmem",
      choice:
        "<strong>AI&nbsp;SEO Wireframe Pack</strong> &mdash; 7 typů stránek, 85 stran PDF",
      price: "<strong>1&nbsp;490&nbsp;Kč</strong><br /><small>včetně DPH</small>",
      featured: true,
    },
    {
      need: "Konkrétní doporučení pro&nbsp;<strong>můj web</strong> od&nbsp;specialisty",
      choice:
        '<a href="/audit/" class="pack-decision__link">Audit AI&nbsp;viditelnosti</a>: prioritní seznam + online konzultace na&nbsp;30&nbsp;minut',
      price: "<strong>3&nbsp;600&nbsp;Kč</strong><br /><small>bez DPH</small>",
      featured: false,
    },
    {
      need: "Implementaci nechat <strong>na&nbsp;agentuře</strong>",
      choice:
        '<a href="/sluzby/" class="pack-decision__link">Služby Sniper Design</a> &mdash; technika, obsah i&nbsp;měsíční správa',
      price: "individuálně",
      featured: false,
    },
  ],
  note: "<strong>Pack je nejlepší volba, pokud už máte tým nebo správce webu</strong> a&nbsp;chcete jim dát hotové zadání. Implementaci si&nbsp;udělá interně, nebo ji&nbsp;na&nbsp;základě Packu předá kterémukoli vývojáři.",
};

/** FAQ hlavička (položky = `faq`). */
export const faqHead: SectionHead = {
  eyebrowNum: "FAQ",
  eyebrow: "Časté otázky",
  title: "Než přistoupíte k nákupu, <strong>tady jsou odpovědi</strong>",
};

/** Mobile sticky CTA bar. */
export const stickyCta = {
  price: "1&nbsp;490&nbsp;Kč",
  priceNote: "jednorázově, s DPH",
  btnLabel: "Koupit Pack",
  btnAria: "Koupit Pack za 1 490 Kč",
};

/** FINAL CTA. */
export const finalCta = {
  title:
    "Nečekejte, až budete AI&nbsp;SEO řešit při&nbsp;redesignu <strong>za&nbsp;desítky tisíc</strong>",
  lead: "Začněte strukturou, kterou můžete <strong>dát copywriterovi, správci webu nebo vývojáři ještě dnes</strong>. Pack obsahuje 7&nbsp;typů stránek, textové šablony, JSON-LD ukázky a&nbsp;checklist aplikace. Jednorázově 1&nbsp;490&nbsp;Kč včetně DPH. PDF dorazí na&nbsp;e-mail po&nbsp;platbě.",
  btnLabel: "Koupit Pack a&nbsp;začít dnes",
  btnAria: "Koupit AI SEO Wireframe Pack za 1 490 Kč",
  trust:
    'Platba kartou (Stripe) · faktura na&nbsp;firmu · okamžitý přístup po&nbsp;platbě.<br />Chcete místo šablon doporučení na&nbsp;míru pro&nbsp;svůj web? <a href="/audit/">Zvolte Audit AI&nbsp;viditelnosti za&nbsp;3&nbsp;600&nbsp;Kč</a>.',
};

/**
 * Záchranná síť pod finálním CTA (GA4 2026-08-01) — viz ExitRescue.astro.
 */
export const exitRescue = {
  eyebrow: "Ještě se rozmýšlíte?",
  title: "Spoustu z toho <strong>zvládnete i bez Packu</strong>.",
  links: [
    {
      href: "/zacnete-tady/",
      title: "Začněte tady",
      desc: "Rozcestník podle toho, co řešíte. Vede vás krok za krokem.",
    },
    {
      href: "/blog/seo-pro-ai/",
      title: "Praktický checklist",
      desc: "Co udělat pro viditelnost v AI odpovědích, krok za krokem a zdarma.",
    },
    {
      href: "/seo-vs-geo-vs-aeo-vs-aio/",
      title: "SEO, GEO, AEO a AIO",
      desc: "Kompletní průvodce čtyřmi zkratkami AI éry a rozdíly mezi nimi.",
    },
  ],
};
