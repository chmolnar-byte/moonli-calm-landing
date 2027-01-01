import type { GuideLang } from "./guidePaths";
import { topicPath } from "./guidePaths";

export const COMPARE_CHECKED_AT = "2026-12-25";

type Cell = { napper: string; huckleberry: string; moonli: string };
type Faq = { q: string; a: string };
type Link = { href: string; label: string };

export type CompareCopy = {
  seoTitle: string;
  description: string;
  kicker: string;
  breadcrumbHome: string;
  breadcrumbGuides: string;
  breadcrumbCompare: string;
  h1: string;
  introHtml: string;
  /** Was in schlechten Bewertungen steht. Zahlen: scripts/reviews/fetch-reviews.mjs */
  reviews?: { title: string; html: string; methodTitle: string; method: string };
  costsTitle: string;
  costsLead: string;
  priceCol: string;
  recommended: string;
  freeRow: string;
  paidRow: string;
  yearlyRow: string;
  costs: Cell;
  paid: Cell;
  yearly: Cell;
  sourceLabel: string;
  costsNoteHtml: string;
  featuresTitle: string;
  featuresLead: string;
  topicCol: string;
  featureRows: Array<{ label: string } & Cell>;
  forWhomTitle: string;
  forWhom: { name: string; text: string }[];
  nextTitle: string;
  nextLinks: Link[];
  pricesLabel: string;
  downloadLabel: string;
  faqTitle: string;
  faq: Faq[];
  disclaimer: string;
};

const sharedPrices = {
  free: {
    napper: {
      de: "Free-Stufe mit Basis-Tracking und altersbasiertem Schlafplan",
      en: "Free tier with basic tracking and an age-based sleep schedule",
      es: "Nivel gratis con seguimiento básico y plan de sueño por edad",
      fr: "Offre Free avec suivi de base et planning sommeil selon l’âge",
      ru: "Бесплатный уровень: базовый трекинг и план сна по возрасту",
      pl: "Wersja Free z podstawowym śledzeniem i planem snu według wieku",
      tr: "Temel takip ve yaşa göre uyku planı içeren ücretsiz katman",
    },
    huckleberry: {
      de: "Free: Basis-Logging und einfache Reports",
      en: "Free: basic logging and simple reports",
      es: "Gratis: registro básico e informes simples",
      fr: "Free : journal de base et rapports simples",
      ru: "Free: базовый лог и простые отчёты",
      pl: "Free: podstawowe zapisy i proste raporty",
      tr: "Free: temel kayıt ve basit raporlar",
    },
    moonli: {
      de: "<strong>0 €</strong> für immer – Schlaf, Stillen/Flasche, Windeln, Wachstum, Info-Hub, White Noise, Auswahl Geschichten",
      en: "<strong>€0</strong> forever – sleep, feeding, diapers, growth, Info Hub, white noise, selected stories",
      es: "<strong>0 €</strong> para siempre: sueño, tomas, pañales, crecimiento, Info Hub, ruido blanco, selección de cuentos",
      fr: "<strong>0 €</strong> pour toujours – sommeil, tétées, couches, croissance, Info Hub, bruit blanc, sélection d’histoires",
      ru: "<strong>0 €</strong> навсегда — сон, кормление, подгузники, рост, Info Hub, белый шум, подборка сказок",
      pl: "<strong>0 €</strong> na zawsze – sen, karmienie piersią/butelką, pieluchy, wzrost, Info-Hub, biały szum, wybór bajek",
      tr: "<strong>0 €</strong> sonsuza dek – uyku, emzirme/biberon, bez, büyüme, Info-Hub, beyaz gürültü, seçili masallar",
    },
  },
  paid: {
    napper: {
      de: 'Unlimited <strong class="text-foreground">44,99 € / Jahr</strong>',
      en: 'Unlimited <strong class="text-foreground">€44.99 / year</strong>',
      es: 'Unlimited <strong class="text-foreground">44,99 € / año</strong>',
      fr: 'Unlimited <strong class="text-foreground">44,99 € / an</strong>',
      ru: 'Unlimited <strong class="text-foreground">44,99 € / год</strong>',
      pl: 'Unlimited <strong class="text-foreground">44,99 € / rok</strong>',
      tr: 'Unlimited <strong class="text-foreground">44,99 € / yıl</strong>',
    },
    huckleberry: {
      de: 'Plus <strong class="text-foreground">69,99 € / Jahr</strong><span class="mt-1 block text-xs">oder ab 11,99 € / Monat · Premium ab 118,99 € / Jahr</span>',
      en: 'Plus <strong class="text-foreground">€69.99 / year</strong><span class="mt-1 block text-xs">or from €11.99 / month · Premium from €118.99 / year</span>',
      es: 'Plus <strong class="text-foreground">69,99 € / año</strong><span class="mt-1 block text-xs">o desde 11,99 € / mes · Premium desde 118,99 € / año</span>',
      fr: 'Plus <strong class="text-foreground">69,99 € / an</strong><span class="mt-1 block text-xs">ou dès 11,99 € / mois · Premium dès 118,99 € / an</span>',
      ru: 'Plus <strong class="text-foreground">69,99 € / год</strong><span class="mt-1 block text-xs">или от 11,99 € / месяц · Premium от 118,99 € / год</span>',
      pl: 'Plus <strong class="text-foreground">69,99 € / rok</strong><span class="mt-1 block text-xs">lub od 11,99 € / miesiąc · Premium od 118,99 € / rok</span>',
      tr: 'Plus <strong class="text-foreground">69,99 € / yıl</strong><span class="mt-1 block text-xs">veya aylık 11,99 €’dan, Premium yıllık 118,99 €’dan başlayan fiyatlarla</span>',
    },
    moonli: {
      de: "<strong>5 € / Monat</strong> im Jahresabo<span class=\"mt-1 block text-xs text-muted-foreground\">oder 7 € / Monat monatlich kündbar · 1 Monat testen</span>",
      en: "<strong>€5 / month</strong> on the annual plan<span class=\"mt-1 block text-xs text-muted-foreground\">or €7 / month billed monthly · 1-month trial</span>",
      es: "<strong>5 € / mes</strong> en plan anual<span class=\"mt-1 block text-xs text-muted-foreground\">o 7 € / mes con cancelación mensual · 1 mes de prueba</span>",
      fr: "<strong>5 € / mois</strong> en abonnement annuel<span class=\"mt-1 block text-xs text-muted-foreground\">ou 7 € / mois sans engagement · 1 mois d’essai</span>",
      ru: "<strong>5 € / месяц</strong> при годовой подписке<span class=\"mt-1 block text-xs text-muted-foreground\">или 7 € / месяц · 1 месяц теста</span>",
      pl: "<strong>5 € / miesiąc</strong> w planie rocznym<span class=\"mt-1 block text-xs text-muted-foreground\">lub 7 € / miesiąc z miesięcznym wypowiedzeniem · 1 miesiąc próbny</span>",
      tr: "<strong>5 € / ay</strong> yıllık planda<span class=\"mt-1 block text-xs text-muted-foreground\">veya aylık iptal edilebilir 7 € / ay · 1 ay deneme</span>",
    },
  },
  yearly: {
    napper: {
      de: '44,99 € Unlimited',
      en: '€44.99 Unlimited',
      es: '44,99 € Unlimited',
      fr: '44,99 € Unlimited',
      ru: '44,99 € Unlimited',
      pl: '44,99 € Unlimited',
      tr: '44,99 € Unlimited',
    },
    huckleberry: {
      de: '69,99 € Plus',
      en: '€69.99 Plus',
      es: '69,99 € Plus',
      fr: '69,99 € Plus',
      ru: '69,99 € Plus',
      pl: '69,99 € Plus',
      tr: '69,99 € Plus',
    },
    moonli: {
      de: "<strong>~60 €</strong> Premium Jahresabo – oder <strong>0 €</strong>",
      en: "<strong>~€60</strong> Premium annual – or <strong>€0</strong>",
      es: "<strong>~60 €</strong> Premium anual – o <strong>0 €</strong>",
      fr: "<strong>~60 €</strong> Premium annuel – ou <strong>0 €</strong>",
      ru: "<strong>~60 €</strong> Premium за год — или <strong>0 €</strong>",
      pl: "<strong>~60 €</strong> Premium roczne – lub <strong>0 €</strong>",
      tr: "<strong>~60 €</strong> Premium yıllık – ya da <strong>0 €</strong>",
    },
  },
} as const;

function cell(lang: GuideLang, row: keyof typeof sharedPrices): Cell {
  return {
    napper: sharedPrices[row].napper[lang],
    huckleberry: sharedPrices[row].huckleberry[lang],
    moonli: sharedPrices[row].moonli[lang],
  };
}

function nextLinks(lang: GuideLang, labels: Record<string, string>): Link[] {
  return [
    { href: topicPath(lang, "sleep-routines"), label: labels.sleep },
    { href: topicPath(lang, "feeding"), label: labels.feeding },
    { href: topicPath(lang, "solids"), label: labels.solids },
    { href: topicPath(lang, "wake-windows"), label: labels.wake },
  ];
}

const L = 'class="font-semibold text-foreground underline underline-offset-4 hover:text-primary"';

const REVIEWS_DE = `
<h3>Napper</h3>
<ul>
<li>118 von 660 sprechen über Prognose, Wachzeiten oder Schlafplan. Eltern berichten von fünf Stunden Wachzeit für Babys mit sieben Monaten. <a ${L} href="/de/vergleich/napper-vorhersage-stimmt-nicht/">Vorschläge und Richtwerte im Vergleich</a></li>
<li>14 Eltern konnten ohne Internet nichts eintragen. <a ${L} href="/de/vergleich/napper-ohne-internet/">Was im Flugmodus geht</a></li>
<li>Rund 30 Bewertungen aus fünf Tagen im Juni 2026 melden ein Angebot, das sich nicht schließen ließ. <a ${L} href="/de/vergleich/napper-werbung-schliessen/">Betroffene Versionen</a></li>
<li>Mindestens 20 ärgern sich über eine Abbuchung nach der Testphase. <a ${L} href="/de/vergleich/napper-kuendigen/">Rechtzeitig kündigen</a></li>
</ul>
<h3>Huckleberry</h3>
<ul>
<li>Mindestens 20 Bewertungen allein aus 2026: Die App bleibt beim Start hängen. Mindestens 30 insgesamt vermissen Einträge. <a ${L} href="/de/vergleich/huckleberry-laedt-nicht/">Was du prüfen kannst</a></li>
<li>Mindestens 15 scheitern am Eintragen zu zweit, weil sich beide einen Login teilen. <a ${L} href="/de/vergleich/huckleberry-partner-einladen/">So teilt ihr das Konto</a></li>
<li>Die App gibt es nicht auf Deutsch. <a ${L} href="/de/vergleich/huckleberry-alternative-deutsch/">Alternativen auf Deutsch</a></li>
</ul>
<p>Weg von Napper? Dann hilft die <a ${L} href="/de/vergleich/napper-alternative/">Übersicht nach Problem</a>. Für zwei Babys gibt es eine eigene Seite: <a ${L} href="/de/vergleich/baby-tracker-zwillinge/">Baby-Tracker für Zwillinge</a>.</p>`;

const REVIEWS_EN = `
<h3>Napper</h3>
<ul>
<li>118 of 660 talk about predictions, wake times or the sleep plan. Parents report suggested wake windows of five hours for seven month old babies.</li>
<li>14 parents could not log anything without internet. Napper support confirms in the App Store that offline tracking is not available.</li>
<li>About 30 reviews from five days in June 2026 describe a sale screen that would not close (versions 6.52.2 and 6.52.3). We found no such reports for later versions.</li>
<li>At least 20 were surprised by a charge after the free trial.</li>
</ul>
<h3>Huckleberry</h3>
<ul>
<li>At least 20 reviews from 2026 alone say the app hangs on the start screen. At least 30 overall are about entries that were not saved or went missing.</li>
<li>At least 15 struggle to log as a couple. Both parents share one login, there is no invite.</li>
<li>One parent found that Huckleberry would not start while a DNS tracker blocker was on. Worth a try if yours is stuck.</li>
</ul>`;

const copy: Record<GuideLang, CompareCopy> = {
  de: {
    seoTitle: "Napper oder Huckleberry? Preise und 1.075 Beschwerden",
    description:
      "Wir haben 1.075 schlechte Bewertungen zu Napper und Huckleberry ausgewertet. Was nervt, was es kostet und welche App zu euch passt. Stand Dezember 2026.",
    kicker: "Vergleich",
    breadcrumbHome: "Start",
    breadcrumbGuides: "Ratgeber",
    breadcrumbCompare: "Vergleich",
    h1: "Napper oder Huckleberry?",
    introHtml: `<strong class="text-foreground font-semibold">Napper</strong>, wenn du einen Schlafplan auf Deutsch willst: 44,99&nbsp;€ im Jahr, aber ohne Internet geht nichts. <strong class="text-foreground font-semibold">Huckleberry</strong>, wenn dein Englisch reicht und ihr gratis zu zweit eintragen wollt: Die Prognose kostet ab 69,99&nbsp;€, und 2026 klagen viele über Abstürze. Beide haben im App Store rund 4,9 Sterne. Willst du nur eintragen, auf Deutsch und ohne Abo, reicht <strong class="text-foreground font-semibold">Moonli</strong>, unsere eigene App.`,
    reviews: {
      title: "Was in 1.075 schlechten Bewertungen steht",
      html: REVIEWS_DE,
      methodTitle: "So haben wir ausgewertet",
      method: "Am 28. Dezember 2026 haben wir die Bewertungen abgerufen, die Apple für 27 Länder öffentlich bereitstellt, und alle mit einem oder zwei Sternen herausgefiltert: 660 zu Napper und 415 zu Huckleberry, von 2018 bis Dezember 2026. Themen haben wir mit einer Stichwortsuche gezählt und die Treffer für die genannten Mindestzahlen durchgesehen. Google Play fehlt. Wer verärgert ist, schreibt eher, deshalb sagen die Zahlen nichts darüber, wie oft ein Problem bei allen Nutzern vorkommt. Fehler können inzwischen behoben sein."
    },
    costsTitle: "Kosten im Überblick",
    costsLead:
      "Basis-Tracking gibt es bei allen drei Apps gratis. Moonli und Napper geben auch ohne Abo eine Schlaf-Orientierung nach Alter. Persönliche Schlafprognosen kosten bei allen dreien extra.",
    priceCol: "Preis",
    recommended: "Empfohlen",
    freeRow: "Free",
    paidRow: "Bezahlt",
    yearlyRow: "Grobrechnung / Jahr",
    costs: cell("de", "free"),
    paid: cell("de", "paid"),
    yearly: cell("de", "yearly"),
    sourceLabel: "Quelle",
    costsNoteHtml:
      'Napper laut Website, Huckleberry laut deutschem App Store. Je nach Land und Store können andere Preise und Pakete gelten. Moonli-Preise wie auf <a href="/#preise" class="underline hover:text-foreground">moonli.net/#preise</a>.',
    featuresTitle: "Funktionen: worauf es ankommt",
    featuresLead:
      "Napper und Huckleberry sind stark bei Schlafplänen und Vorhersagen. Moonli ist stark, wenn ihr den Tag zu zweit trackt, Stillen und später Beikost braucht – und nicht für jedes Statistik-Feature zahlen wollt.",
    topicCol: "Thema",
    featureRows: [
      { label: "Schlaf tracken", napper: "Ja · Fokus der App", huckleberry: "Ja · Fokus der App", moonli: "Ja · kostenlos" },
      {
        label: "Schlafplan / Vorhersage",
        napper: "Stärke: altersbasierter Plan & Personalisierung",
        huckleberry: "Stärke: SweetSpot® & Schedule Creator (Plus/Premium)",
        moonli: "Nächstes Schläfchen nach Alter · kostenlos. Tagesansicht & persönliches Schlaffenster · Premium",
      },
      { label: "Stillen & Flasche", napper: "Tracking möglich", huckleberry: "Tracking möglich", moonli: "Stillprotokoll · kostenlos" },
      { label: "Beikost / BLW", napper: "Eher Nebenrolle", huckleberry: "Logging möglich, kein BLW-Fokus", moonli: "Teller, 100+ Zutaten, eigene Rezepte" },
      {
        label: "Beide Eltern / Sync",
        napper: "Teilen möglich (je nach Plan)",
        huckleberry: "Mehrere Geräte auf demselben Account",
        moonli: "Parent-Sync in Echtzeit (Premium)",
      },
      { label: "Care-Arbeit spielerisch", napper: "—", huckleberry: "—", moonli: "Punkte, Ehren-Rad, Komplimente (Premium)" },
      {
        label: "White Noise & Geschichten",
        napper: "Schlafgeräusche (Unlimited)",
        huckleberry: "Kein vergleichbarer Fokus",
        moonli: "Ja · große Auswahl schon in Free",
      },
      { label: "Werbefrei", napper: "Abo-Modell", huckleberry: "Abo-Modell", moonli: "Premium 100 % werbefrei" },
      {
        label: "Datenspeicherung",
        napper: "Je nach Anbieter / Region",
        huckleberry: "Je nach Anbieter / Region",
        moonli: "Daten in der EU gehostet",
      },
      { label: "Made for DACH", napper: "Intl. · starke DE-Inhalte", huckleberry: "Vor allem EN / US", moonli: "Ja · Wien, DE/AT-Ratgeber" },
    ],
    forWhomTitle: "Für wen welche App?",
    forWhom: [
      { name: "Napper", text: ", wenn ihr vor allem einen festen Schlafplan und Vorhersagen wollt und dafür ein Jahresabo akzeptiert." },
      { name: "Huckleberry", text: ", wenn ihr SweetSpot®, Insights und ggf. Expert-Pläne sucht und dafür ein Abo bezahlt." },
      {
        name: "Moonli",
        text: ", wenn Tracking für einen Elternteil dauerhaft kostenlos bleiben soll (zu zweit mit Premium), Stillen sowie später Beikost/BLW genauso zählen wie Schlaf – und die Daten in der EU liegen sollen.",
      },
    ],
    nextTitle: "Weiterlesen & ausprobieren",
    nextLinks: nextLinks("de", {
      sleep: "Babyschlaf: Abendroutine",
      feeding: "Stillprotokoll & Still-App",
      solids: "Beikost starten",
      wake: "Wachfenster nach Alter",
    }),
    pricesLabel: "Moonli Preise",
    downloadLabel: "Kostenlos laden",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Ist Moonli eine Napper-Alternative?",
        a: "Ja – besonders wenn euch Kosten und gemeinsames Tracking wichtiger sind als ein starrer Schlafplan. Napper bleibt stark bei Vorhersage und Schlafkurs; Moonli bei Free-Tracking, Stillprotokoll und Beikost.",
      },
      {
        q: "Kann ich Huckleberry ersetzen?",
        a: "Für Logging von Schlaf und Mahlzeiten ja. Wenn ihr auf SweetSpot® und Expert-Pläne angewiesen seid, bleibt Huckleberry Plus/Premium die speziellere Lösung – zu einem höheren Monatspreis.",
      },
      {
        q: "Wo werden die Daten gespeichert?",
        a: "Bei Moonli werden die App-Daten in der EU gehostet. Bei Napper und Huckleberry hängt die Speicherung vom jeweiligen Anbieter und der Region ab – bitte in deren Datenschutzhinweisen prüfen.",
      },
      {
        q: "Ändern sich die Preise?",
        a: `Konkurrenzpreise haben wir am ${COMPARE_CHECKED_AT} von den verlinkten Seiten übernommen. Vor dem Kauf immer die aktuellen Store- und Website-Preise prüfen. Moonli-Preise stehen live unter /#preise.`,
      },
    ],
    disclaimer:
      "Keine bezahlte Kooperation. Vergleich auf Basis öffentlich einsehbarer Preisseiten und unserer eigenen Produktfunktionen. Napper® und Huckleberry® sind Marken der jeweiligen Anbieter.",
  },
  en: {
    seoTitle: "Napper vs Huckleberry: prices and 1,075 bad reviews",
    description:
      "We went through 1,075 one and two star reviews of Napper and Huckleberry. What annoys parents, what each app costs and who should pick which. December 2026.",
    kicker: "Compare",
    breadcrumbHome: "Home",
    breadcrumbGuides: "Guides",
    breadcrumbCompare: "Compare",
    h1: "Napper vs Huckleberry",
    introHtml: `Pick <strong class="text-foreground font-semibold">Huckleberry</strong> if you want free logging for two parents and entries that save offline. Its sleep prediction costs from €69.99 a year, and in 2026 many reviews report crashes. Pick <strong class="text-foreground font-semibold">Napper</strong> if a daily sleep plan matters most: €44.99 a year, but nothing works without internet. Both sit at about 4.9 stars. If you only want to log for free, our own app <strong class="text-foreground font-semibold">Moonli</strong> does that too.`,
    reviews: {
      title: "What 1,075 bad reviews say",
      html: REVIEWS_EN,
      methodTitle: "How we counted",
      method: "On 28 December 2026 we pulled the reviews Apple publishes for 27 countries and kept those with one or two stars: 660 for Napper and 415 for Huckleberry, written between 2018 and December 2026. We counted topics with a keyword search and read through the hits behind every minimum number. Google Play is not included. Annoyed people write more often, so this does not tell you how common a problem is among all users. Bugs may have been fixed since."
    },
    costsTitle: "Pricing at a glance",
    costsLead:
      "All three apps offer basic tracking for free. Moonli and Napper also give age-based sleep guidance without a subscription. Personal sleep predictions cost extra in all three.",
    priceCol: "Price",
    recommended: "Recommended",
    freeRow: "Free",
    paidRow: "Paid",
    yearlyRow: "Rough yearly cost",
    costs: cell("en", "free"),
    paid: cell("en", "paid"),
    yearly: cell("en", "yearly"),
    sourceLabel: "Source",
    costsNoteHtml:
      'Napper as listed on its website, Huckleberry as listed in the German App Store. Prices and packages can differ by country and store. Moonli prices as on <a href="/#preise" class="underline hover:text-foreground">moonli.net/#preise</a>.',
    featuresTitle: "Features that matter",
    featuresLead:
      "Napper and Huckleberry shine at sleep schedules and predictions. Moonli shines when you track together, need feeding later solids/BLW, and do not want to pay for every stats feature.",
    topicCol: "Topic",
    featureRows: [
      { label: "Track sleep", napper: "Yes · app focus", huckleberry: "Yes · app focus", moonli: "Yes · free" },
      {
        label: "Schedule / prediction",
        napper: "Strength: age-based plan & personalization",
        huckleberry: "Strength: SweetSpot® & Schedule Creator (Plus/Premium)",
        moonli: "Next nap by age · free. Full day view & personal sleep window · Premium",
      },
      { label: "Breastfeeding & bottles", napper: "Tracking available", huckleberry: "Tracking available", moonli: "Feeding log · free" },
      { label: "Solids / BLW", napper: "Secondary", huckleberry: "Logging possible, not BLW-first", moonli: "Plate, 100+ ingredients, own recipes" },
      {
        label: "Both parents / sync",
        napper: "Sharing possible (by plan)",
        huckleberry: "Multiple devices on one account",
        moonli: "Parent-Sync in real time (Premium)",
      },
      { label: "Playful care work", napper: "—", huckleberry: "—", moonli: "Points, honor wheel, compliments (Premium)" },
      {
        label: "White noise & stories",
        napper: "Sleep sounds (Unlimited)",
        huckleberry: "No comparable focus",
        moonli: "Yes · strong Free selection",
      },
      { label: "Ad-free", napper: "Subscription model", huckleberry: "Subscription model", moonli: "Premium 100% ad-free" },
      {
        label: "Data hosting",
        napper: "Depends on vendor / region",
        huckleberry: "Depends on vendor / region",
        moonli: "Data hosted in the EU",
      },
      { label: "Built for DACH / EU", napper: "Intl. · strong DE content", huckleberry: "Mostly EN / US", moonli: "Yes · Vienna, DE/AT guides" },
    ],
    forWhomTitle: "Which app for whom?",
    forWhom: [
      { name: "Napper", text: " if you mainly want a firm sleep schedule and predictions and accept a yearly subscription." },
      { name: "Huckleberry", text: " if you want SweetSpot®, insights and maybe expert plans and accept a subscription." },
      {
        name: "Moonli",
        text: " if tracking should stay free forever for one parent (Premium for two), feeding and later solids/BLW matter as much as sleep – and you want data hosted in the EU.",
      },
    ],
    nextTitle: "Read next & try Moonli",
    nextLinks: nextLinks("en", {
      sleep: "Baby sleep routines",
      feeding: "Track breastfeeding and bottles",
      solids: "Starting solids",
      wake: "Wake windows by age",
    }),
    pricesLabel: "Moonli pricing",
    downloadLabel: "Download free",
    faqTitle: "FAQ",
    faq: [
      {
        q: "Is Moonli a Napper alternative?",
        a: "Yes – especially if cost and shared tracking matter more than a rigid schedule. Napper stays strong on prediction and sleep courses; Moonli on free tracking, feeding logs and solids.",
      },
      {
        q: "Can Moonli replace Huckleberry?",
        a: "For logging sleep and feeds, yes. If you rely on SweetSpot® and expert plans, Huckleberry Plus/Premium stays the more specialised option – at a higher monthly price.",
      },
      {
        q: "Where is data stored?",
        a: "Moonli hosts app data in the EU. For Napper and Huckleberry, storage depends on each vendor and region – check their privacy policies.",
      },
      {
        q: "Do prices change?",
        a: `Competitor prices were taken from their linked pages on ${COMPARE_CHECKED_AT}. Always check current store and site prices before buying. Moonli prices are live at /#preise.`,
      },
    ],
    disclaimer:
      "No paid partnership. Comparison based on public pricing pages and our own product features. Napper® and Huckleberry® are trademarks of their respective owners.",
  },
  es: {
    seoTitle: "Moonli vs Napper vs Huckleberry: precios y funciones",
    description:
      "Comparación clara de Napper, Huckleberry y Moonli: qué pagas, qué sigue gratis y dónde se alojan los datos. Revisado diciembre 2026.",
    kicker: "Comparación",
    breadcrumbHome: "Inicio",
    breadcrumbGuides: "Guías",
    breadcrumbCompare: "Comparación",
    h1: "Moonli vs Napper vs Huckleberry",
    introHtml: `¿Buscas una <strong class="text-foreground font-semibold">alternativa a Napper</strong> o comparas Huckleberry? Costes y funciones lado a lado, sin niebla de marketing. Precios de la competencia revisados el ${COMPARE_CHECKED_AT} (fuentes enlazadas; pueden cambiar).`,
    costsTitle: "Costes de un vistazo",
    costsLead:
      "Las tres apps ofrecen el seguimiento básico gratis. Moonli y Napper también orientan sobre el sueño según la edad sin suscripción. Las predicciones de sueño personales se pagan en las tres.",
    priceCol: "Precio",
    recommended: "Recomendado",
    freeRow: "Gratis",
    paidRow: "De pago",
    yearlyRow: "Coste anual aprox.",
    costs: cell("es", "free"),
    paid: cell("es", "paid"),
    yearly: cell("es", "yearly"),
    sourceLabel: "Fuente",
    costsNoteHtml:
      'Napper según su web, Huckleberry según la App Store alemana. Los precios y paquetes pueden variar según el país y la tienda. Precios Moonli en <a href="/#preise" class="underline hover:text-foreground">moonli.net/#preise</a>.',
    featuresTitle: "Funciones que importan",
    featuresLead:
      "Napper y Huckleberry destacan en planes y predicciones de sueño. Moonli destaca si trackeáis en pareja, necesitáis lactancia y luego BLW, y no queréis pagar cada estadística.",
    topicCol: "Tema",
    featureRows: [
      { label: "Seguir el sueño", napper: "Sí · foco de la app", huckleberry: "Sí · foco de la app", moonli: "Sí · gratis" },
      {
        label: "Plan / predicción",
        napper: "Fuerte: plan por edad y personalización",
        huckleberry: "Fuerte: SweetSpot® y Schedule Creator (Plus/Premium)",
        moonli: "Próxima siesta según la edad · gratis. Vista del día y ventana de sueño personal · Premium",
      },
      { label: "Lactancia y biberón", napper: "Seguimiento posible", huckleberry: "Seguimiento posible", moonli: "Registro de tomas · gratis" },
      { label: "Complementaria / BLW", napper: "Secundario", huckleberry: "Registro posible, sin foco BLW", moonli: "Plato, +100 ingredientes, recetas propias" },
      {
        label: "Ambos padres / sync",
        napper: "Compartir según plan",
        huckleberry: "Varios dispositivos en una cuenta",
        moonli: "Parent-Sync en tiempo real (Premium)",
      },
      { label: "Cuidados con juego", napper: "—", huckleberry: "—", moonli: "Puntos, rueda de honor, cumplidos (Premium)" },
      {
        label: "Ruido blanco y cuentos",
        napper: "Sonidos de sueño (Unlimited)",
        huckleberry: "Sin foco comparable",
        moonli: "Sí · buena selección ya en Free",
      },
      { label: "Sin anuncios", napper: "Modelo de suscripción", huckleberry: "Modelo de suscripción", moonli: "Premium 100 % sin anuncios" },
      {
        label: "Datos",
        napper: "Según proveedor / región",
        huckleberry: "Según proveedor / región",
        moonli: "Datos alojados en la UE",
      },
      { label: "Hecho para DACH / UE", napper: "Intl. · fuerte en DE", huckleberry: "Sobre todo EN / US", moonli: "Sí · Viena, guías DE/AT" },
    ],
    forWhomTitle: "¿Para quién cada app?",
    forWhom: [
      { name: "Napper", text: " si queréis sobre todo un plan de sueño fijo y predicciones y aceptáis un abono anual." },
      { name: "Huckleberry", text: " si buscáis SweetSpot®, insights y quizá planes expert y aceptáis una suscripción." },
      {
        name: "Moonli",
        text: " si el tracking debe seguir gratis para un progenitor (en pareja con Premium), la lactancia y luego el BLW importan tanto como el sueño – y los datos deben estar en la UE.",
      },
    ],
    nextTitle: "Seguir leyendo y probar",
    nextLinks: nextLinks("es", {
      sleep: "Rutinas de sueño del bebé",
      feeding: "Seguimiento de lactancia y biberón",
      solids: "Empezar la alimentación complementaria",
      wake: "Ventanas de sueño por edad",
    }),
    pricesLabel: "Precios Moonli",
    downloadLabel: "Descargar gratis",
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Moonli es alternativa a Napper?",
        a: "Sí – sobre todo si el coste y el seguimiento compartido importan más que un plan rígido. Napper sigue fuerte en predicción; Moonli en tracking gratis, lactancia y complementaria.",
      },
      {
        q: "¿Puede sustituir a Huckleberry?",
        a: "Para registrar sueño y tomas, sí. Si dependéis de SweetSpot® y planes expert, Huckleberry Plus/Premium sigue siendo la opción más especializada – a un precio mensual más alto.",
      },
      {
        q: "¿Dónde se guardan los datos?",
        a: "Moonli aloja los datos de la app en la UE. En Napper y Huckleberry depende del proveedor y la región: consultad su política de privacidad.",
      },
      {
        q: "¿Cambian los precios?",
        a: `Tomamos los precios de la competencia de las páginas enlazadas el ${COMPARE_CHECKED_AT}. Antes de comprar, comprobad siempre tienda y web. Los precios Moonli están en /#preise.`,
      },
    ],
    disclaimer:
      "Sin colaboración de pago. Comparación basada en páginas de precios públicas y nuestras propias funciones. Napper® y Huckleberry® son marcas de sus titulares.",
  },
  fr: {
    seoTitle: "Moonli vs Napper vs Huckleberry : prix et fonctions",
    description:
      "Comparaison claire de Napper, Huckleberry et Moonli – ce que vous payez, ce qui reste gratuit, et où sont hébergées les données. Vérifié décembre 2026.",
    kicker: "Comparaison",
    breadcrumbHome: "Accueil",
    breadcrumbGuides: "Guides",
    breadcrumbCompare: "Comparaison",
    h1: "Moonli vs Napper vs Huckleberry",
    introHtml: `Vous cherchez une <strong class="text-foreground font-semibold">alternative à Napper</strong> ou comparez Huckleberry ? Coûts et fonctions côte à côte, sans brouillard marketing. Prix concurrents vérifiés le ${COMPARE_CHECKED_AT} (sources liées ; montants susceptibles de changer).`,
    costsTitle: "Les coûts en un coup d’œil",
    costsLead:
      "Les trois apps proposent le suivi de base gratuitement. Moonli et Napper donnent aussi des repères de sommeil selon l’âge sans abonnement. Les prédictions de sommeil personnalisées sont payantes dans les trois.",
    priceCol: "Prix",
    recommended: "Recommandé",
    freeRow: "Gratuit",
    paidRow: "Payant",
    yearlyRow: "Coût annuel approx.",
    costs: cell("fr", "free"),
    paid: cell("fr", "paid"),
    yearly: cell("fr", "yearly"),
    sourceLabel: "Source",
    costsNoteHtml:
      'Napper d’après son site, Huckleberry d’après l’App Store allemand. Prix et formules peuvent varier selon le pays et le store. Prix Moonli sur <a href="/#preise" class="underline hover:text-foreground">moonli.net/#preise</a>.',
    featuresTitle: "Les fonctions qui comptent",
    featuresLead:
      "Napper et Huckleberry excellent sur les plannings et prédictions de sommeil. Moonli brille si vous suivez à deux, avez besoin de l’allaitement puis du BLW, et ne voulez pas payer chaque statistique.",
    topicCol: "Sujet",
    featureRows: [
      { label: "Suivre le sommeil", napper: "Oui · focus de l’app", huckleberry: "Oui · focus de l’app", moonli: "Oui · gratuit" },
      {
        label: "Planning / prédiction",
        napper: "Point fort : plan selon l’âge & personnalisation",
        huckleberry: "Point fort : SweetSpot® & Schedule Creator (Plus/Premium)",
        moonli: "Prochaine sieste selon l’âge · gratuit. Vue de la journée et fenêtre de sommeil personnalisée · Premium",
      },
      { label: "Allaitement & biberon", napper: "Suivi possible", huckleberry: "Suivi possible", moonli: "Journal des tétées · gratuit" },
      { label: "Diversification / BLW", napper: "Secondaire", huckleberry: "Journal possible, pas BLW-first", moonli: "Assiette, 100+ aliments, recettes perso" },
      {
        label: "Les deux parents / sync",
        napper: "Partage selon l’offre",
        huckleberry: "Plusieurs appareils sur un compte",
        moonli: "Parent-Sync en temps réel (Premium)",
      },
      { label: "Charge mentale ludique", napper: "—", huckleberry: "—", moonli: "Points, roue d’honneur, compliments (Premium)" },
      {
        label: "Bruit blanc & histoires",
        napper: "Sons de sommeil (Unlimited)",
        huckleberry: "Pas de focus comparable",
        moonli: "Oui · large choix déjà en Free",
      },
      { label: "Sans pubs", napper: "Modèle abonnement", huckleberry: "Modèle abonnement", moonli: "Premium 100 % sans pubs" },
      {
        label: "Hébergement des données",
        napper: "Selon éditeur / région",
        huckleberry: "Selon éditeur / région",
        moonli: "Données hébergées dans l’UE",
      },
      { label: "Pensé pour DACH / UE", napper: "Intl. · fort en DE", huckleberry: "Surtout EN / US", moonli: "Oui · Vienne, guides DE/AT" },
    ],
    forWhomTitle: "Pour qui quelle app ?",
    forWhom: [
      { name: "Napper", text: " si vous voulez surtout un planning sommeil ferme et des prédictions, et acceptez un abonnement annuel." },
      { name: "Huckleberry", text: " si vous voulez SweetSpot®, des insights et éventuellement des plans experts, avec un abonnement." },
      {
        name: "Moonli",
        text: " si le suivi doit rester gratuit pour un parent (à deux avec Premium), l’allaitement puis le BLW comptent autant que le sommeil – et les données doivent rester dans l’UE.",
      },
    ],
    nextTitle: "Lire la suite & essayer",
    nextLinks: nextLinks("fr", {
      sleep: "Routines de sommeil de bébé",
      feeding: "Suivi allaitement et biberon",
      solids: "Commencer la diversification",
      wake: "Fenêtres d’éveil par âge",
    }),
    pricesLabel: "Prix Moonli",
    downloadLabel: "Télécharger gratuitement",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Moonli est-elle une alternative à Napper ?",
        a: "Oui – surtout si le coût et le suivi partagé comptent plus qu’un planning rigide. Napper reste fort sur la prédiction ; Moonli sur le tracking gratuit, l’allaitement et la diversification.",
      },
      {
        q: "Peut-elle remplacer Huckleberry ?",
        a: "Pour journaliser sommeil et tétées, oui. Si vous dépendez de SweetSpot® et des plans experts, Huckleberry Plus/Premium reste plus spécialisé – à un prix mensuel plus élevé.",
      },
      {
        q: "Où sont stockées les données ?",
        a: "Moonli héberge les données de l’app dans l’UE. Pour Napper et Huckleberry, cela dépend de l’éditeur et de la région – voir leurs politiques de confidentialité.",
      },
      {
        q: "Les prix changent-ils ?",
        a: `Les prix concurrents ont été repris des pages liées le ${COMPARE_CHECKED_AT}. Vérifiez toujours store et site avant d’acheter. Les prix Moonli sont sur /#preise.`,
      },
    ],
    disclaimer:
      "Aucune collaboration payante. Comparaison basée sur des pages tarifaires publiques et nos propres fonctions. Napper® et Huckleberry® sont des marques de leurs titulaires.",
  },
  ru: {
    seoTitle: "Moonli vs Napper vs Huckleberry: цены и функции",
    description:
      "Прозрачное сравнение Napper, Huckleberry и Moonli: сколько стоит, что остаётся бесплатным и где хранятся данные. Проверено в декабре 2026.",
    kicker: "Сравнение",
    breadcrumbHome: "Главная",
    breadcrumbGuides: "Гид",
    breadcrumbCompare: "Сравнение",
    h1: "Moonli vs Napper vs Huckleberry",
    introHtml: `Ищете <strong class="text-foreground font-semibold">альтернативу Napper</strong> или сравниваете Huckleberry? Цены и функции рядом — без маркетингового тумана. Цены конкурентов проверены ${COMPARE_CHECKED_AT} (источники по ссылкам; суммы могут меняться).`,
    costsTitle: "Цены одним взглядом",
    costsLead:
      "Базовый трекинг бесплатен во всех трёх приложениях. Moonli и Napper также без подписки дают ориентиры сна по возрасту. Персональные прогнозы сна платные во всех трёх.",
    priceCol: "Цена",
    recommended: "Рекомендуем",
    freeRow: "Бесплатно",
    paidRow: "Платно",
    yearlyRow: "Грубо за год",
    costs: cell("ru", "free"),
    paid: cell("ru", "paid"),
    yearly: cell("ru", "yearly"),
    sourceLabel: "Источник",
    costsNoteHtml:
      'Napper — по данным сайта, Huckleberry — по данным немецкого App Store. Цены и пакеты зависят от страны и магазина. Цены Moonli: <a href="/#preise" class="underline hover:text-foreground">moonli.net/#preise</a>.',
    featuresTitle: "Функции, которые важны",
    featuresLead:
      "Napper и Huckleberry сильны в планах сна и прогнозах. Moonli — когда трекаете вдвоём, нужны кормление и позже прикорм/BLW, и не хотите платить за каждую статистику.",
    topicCol: "Тема",
    featureRows: [
      { label: "Трекинг сна", napper: "Да · фокус приложения", huckleberry: "Да · фокус приложения", moonli: "Да · бесплатно" },
      {
        label: "План / прогноз",
        napper: "Сильная сторона: план по возрасту и персонализация",
        huckleberry: "Сильная сторона: SweetSpot® и Schedule Creator (Plus/Premium)",
        moonli: "Следующий сон по возрасту · бесплатно. Обзор дня и персональное окно сна · Premium",
      },
      { label: "Грудное и бутылочка", napper: "Трекинг возможен", huckleberry: "Трекинг возможен", moonli: "Дневник кормлений · бесплатно" },
      { label: "Прикорм / BLW", napper: "Второстепенно", huckleberry: "Лог возможен, без фокуса BLW", moonli: "Тарелка, 100+ продуктов, свои рецепты" },
      {
        label: "Оба родителя / sync",
        napper: "Шеринг по тарифу",
        huckleberry: "Несколько устройств на одном аккаунте",
        moonli: "Parent-Sync в реальном времени (Premium)",
      },
      { label: "Забота с игрой", napper: "—", huckleberry: "—", moonli: "Очки, колесо чести, комплименты (Premium)" },
      {
        label: "Белый шум и сказки",
        napper: "Звуки сна (Unlimited)",
        huckleberry: "Нет сопоставимого фокуса",
        moonli: "Да · большой выбор уже в Free",
      },
      { label: "Без рекламы", napper: "Подписочная модель", huckleberry: "Подписочная модель", moonli: "Premium 100 % без рекламы" },
      {
        label: "Хранение данных",
        napper: "Зависит от вендора / региона",
        huckleberry: "Зависит от вендора / региона",
        moonli: "Данные хостятся в ЕС",
      },
      { label: "Для DACH / ЕС", napper: "Intl. · сильный DE-контент", huckleberry: "В основном EN / US", moonli: "Да · Вена, гиды DE/AT" },
    ],
    forWhomTitle: "Кому какое приложение?",
    forWhom: [
      { name: "Napper", text: ", если нужен жёсткий план сна и прогнозы и вы готовы к годовой подписке." },
      { name: "Huckleberry", text: ", если хотите SweetSpot®, инсайты и, возможно, экспертные планы и готовы к подписке." },
      {
        name: "Moonli",
        text: ", если трекинг должен оставаться бесплатным для одного родителя (вдвоём с Premium), кормление и позже прикорм/BLW важны так же, как сон — и данные должны быть в ЕС.",
      },
    ],
    nextTitle: "Читать дальше и попробовать",
    nextLinks: nextLinks("ru", {
      sleep: "Режим сна малыша",
      feeding: "Грудное вскармливание и бутылочка",
      solids: "Начало прикорма",
      wake: "Окна бодрствования по возрасту",
    }),
    pricesLabel: "Цены Moonli",
    downloadLabel: "Скачать бесплатно",
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Moonli — альтернатива Napper?",
        a: "Да — особенно если важнее цена и общий трекинг, а не жёсткий план. Napper силён в прогнозах; Moonli — в бесплатном трекинге, кормлении и прикорме.",
      },
      {
        q: "Можно ли заменить Huckleberry?",
        a: "Для лога сна и кормлений — да. Если нужны SweetSpot® и экспертные планы, Huckleberry Plus/Premium остаётся более узкой опцией — по более высокой месячной цене.",
      },
      {
        q: "Где хранятся данные?",
        a: "Moonli хостит данные приложения в ЕС. У Napper и Huckleberry это зависит от вендора и региона — смотрите их политики конфиденциальности.",
      },
      {
        q: "Меняются ли цены?",
        a: `Цены конкурентов взяты с указанных страниц на ${COMPARE_CHECKED_AT}. Перед покупкой всегда проверяйте стор и сайт. Цены Moonli — на /#preise.`,
      },
    ],
    disclaimer:
      "Без платного партнёрства. Сравнение на основе публичных прайсов и наших собственных функций. Napper® и Huckleberry® — товарные знаки правообладателей.",
  },
  pl: {
    seoTitle: "Moonli vs Napper vs Huckleberry: ceny i funkcje",
    description:
      "Przejrzyste porównanie Napper, Huckleberry i Moonli: ile płacisz, co zostaje bezpłatne i gdzie przechowywane są dane. Stan: grudzień 2026.",
    kicker: "Porównanie",
    breadcrumbHome: "Start",
    breadcrumbGuides: "Poradniki",
    breadcrumbCompare: "Porównanie",
    h1: "Moonli vs Napper vs Huckleberry",
    introHtml: `Szukasz <strong class="text-foreground font-semibold">alternatywy dla Nappera</strong> albo rozważasz Huckleberry? Koszty i funkcje obok siebie, bez marketingowej mgły. Ceny konkurencji sprawdzone ${COMPARE_CHECKED_AT} (źródła podlinkowane; kwoty mogą się zmieniać).`,
    costsTitle: "Ceny w skrócie",
    costsLead:
      "Podstawowe śledzenie jest bezpłatne we wszystkich trzech aplikacjach. Moonli i Napper dają też bez abonamentu wskazówki dotyczące snu według wieku. Osobiste prognozy snu są płatne we wszystkich trzech.",
    priceCol: "Cena",
    recommended: "Polecane",
    freeRow: "Bezpłatnie",
    paidRow: "Płatnie",
    yearlyRow: "Orientacyjny koszt roczny",
    costs: cell("pl", "free"),
    paid: cell("pl", "paid"),
    yearly: cell("pl", "yearly"),
    sourceLabel: "Źródło",
    costsNoteHtml:
      'Napper według strony internetowej, Huckleberry według niemieckiego App Store. Ceny i pakiety mogą się różnić w zależności od kraju i sklepu. Ceny Moonli jak na <a href="/#preise" class="underline hover:text-foreground">moonli.net/#preise</a>.',
    featuresTitle: "Funkcje, które się liczą",
    featuresLead:
      "Napper i Huckleberry błyszczą w planach snu i prognozach. Moonli błyszczy, gdy zapisujecie razem, potrzebujecie karmienia, a później rozszerzania diety/BLW i nie chcecie płacić za każdą statystykę.",
    topicCol: "Temat",
    featureRows: [
      { label: "Śledzenie snu", napper: "Tak · główny nacisk aplikacji", huckleberry: "Tak · główny nacisk aplikacji", moonli: "Tak · bezpłatnie" },
      {
        label: "Plan / prognoza",
        napper: "Mocna strona: plan według wieku i personalizacja",
        huckleberry: "Mocna strona: SweetSpot® i Schedule Creator (Plus/Premium)",
        moonli: "Następna drzemka według wieku · bezpłatnie. Widok dnia i osobiste okno snu · Premium",
      },
      { label: "Karmienie piersią i butelką", napper: "Śledzenie dostępne", huckleberry: "Śledzenie dostępne", moonli: "Dziennik karmień · bezpłatnie" },
      { label: "Rozszerzanie diety / BLW", napper: "Drugoplanowe", huckleberry: "Zapis możliwy, ale nie z myślą o BLW", moonli: "Talerz, ponad 100 składników, własne przepisy" },
      {
        label: "Oboje rodzice / synchronizacja",
        napper: "Udostępnianie możliwe (zależnie od planu)",
        huckleberry: "Kilka urządzeń na jednym koncie",
        moonli: "Parent-Sync w czasie rzeczywistym (Premium)",
      },
      { label: "Opieka jako gra", napper: "—", huckleberry: "—", moonli: "Punkty, koło uznania, komplementy (Premium)" },
      {
        label: "Biały szum i bajki",
        napper: "Dźwięki do snu (Unlimited)",
        huckleberry: "Brak porównywalnego nacisku",
        moonli: "Tak · mocny wybór w wersji Free",
      },
      { label: "Bez reklam", napper: "Model abonamentowy", huckleberry: "Model abonamentowy", moonli: "Premium w 100% bez reklam" },
      {
        label: "Hosting danych",
        napper: "Zależy od dostawcy / regionu",
        huckleberry: "Zależy od dostawcy / regionu",
        moonli: "Dane hostowane w UE",
      },
      { label: "Z myślą o DACH / UE", napper: "Międzynarodowa · mocne treści po niemiecku", huckleberry: "Głównie EN / USA", moonli: "Tak · Wiedeń, poradniki DE/AT" },
    ],
    forWhomTitle: "Która aplikacja dla kogo?",
    forWhom: [
      { name: "Napper", text: ", jeśli chcesz przede wszystkim sztywny plan snu i prognozy i akceptujesz abonament roczny." },
      { name: "Huckleberry", text: ", jeśli chcesz SweetSpot®, analizy i może plany ekspertów i akceptujesz abonament." },
      {
        name: "Moonli",
        text: ", jeśli śledzenie ma zostać na zawsze bezpłatne dla jednego rodzica (we dwoje z Premium), karmienie i późniejsze rozszerzanie diety/BLW liczą się tak samo jak sen, a dane mają być w UE.",
      },
    ],
    nextTitle: "Czytaj dalej i wypróbuj Moonli",
    nextLinks: nextLinks("pl", {
      sleep: "Rutyna snu niemowlaka",
      feeding: "Karmienie piersią i butelką",
      solids: "Rozszerzanie diety",
      wake: "Okna aktywności według wieku",
    }),
    pricesLabel: "Cennik Moonli",
    downloadLabel: "Pobierz za darmo",
    faqTitle: "FAQ",
    faq: [
      {
        q: "Czy Moonli to alternatywa dla Nappera?",
        a: "Tak, zwłaszcza jeśli koszty i wspólne zapisywanie liczą się bardziej niż sztywny plan. Napper pozostaje mocny w prognozach i kursach snu; Moonli w bezpłatnym śledzeniu, dziennikach karmień i rozszerzaniu diety.",
      },
      {
        q: "Czy Moonli zastąpi Huckleberry?",
        a: "Do zapisywania snu i karmień tak. Jeśli opierasz się na SweetSpot® i planach ekspertów, Huckleberry Plus/Premium pozostaje bardziej wyspecjalizowaną opcją, za wyższą cenę miesięczną.",
      },
      {
        q: "Gdzie przechowywane są dane?",
        a: "Moonli hostuje dane aplikacji w UE. W przypadku Nappera i Huckleberry miejsce przechowywania zależy od dostawcy i regionu, sprawdź ich polityki prywatności.",
      },
      {
        q: "Czy ceny się zmieniają?",
        a: `Ceny konkurencji pobrano z podlinkowanych stron w dniu ${COMPARE_CHECKED_AT}. Przed zakupem zawsze sprawdź aktualne ceny w sklepie i na stronie. Ceny Moonli są na bieżąco pod /#preise.`,
      },
    ],
    disclaimer:
      "Brak płatnego partnerstwa. Porównanie opiera się na publicznych cennikach i funkcjach naszego produktu. Napper® i Huckleberry® są znakami towarowymi ich właścicieli.",
  },
  tr: {
    seoTitle: "Moonli vs Napper vs Huckleberry: fiyat ve özellikler",
    description:
      "Napper, Huckleberry ve Moonli için net bir karşılaştırma: ne ödersiniz, neler ücretsiz kalır, veriler nerede barındırılır. Aralık 2026 itibarıyla kontrol edildi.",
    kicker: "Karşılaştırma",
    breadcrumbHome: "Ana sayfa",
    breadcrumbGuides: "Rehberler",
    breadcrumbCompare: "Karşılaştırma",
    h1: "Moonli vs Napper vs Huckleberry",
    introHtml: `<strong class="text-foreground font-semibold">Napper alternatifi</strong> mi arıyorsunuz ya da Huckleberry'yi mi tartıyorsunuz? Maliyetler ve özellikler yan yana, pazarlama sisi olmadan. Rakip fiyatları ${COMPARE_CHECKED_AT} tarihinde kontrol edildi (kaynaklar bağlantılıdır; tutarlar değişebilir).`,
    costsTitle: "Fiyatlara kısa bakış",
    costsLead:
      "Temel takip üç uygulamada da ücretsizdir. Moonli ve Napper abonelik olmadan da yaşa göre uyku rehberliği sunar. Kişisel uyku tahminleri üçünde de ücretlidir.",
    priceCol: "Fiyat",
    recommended: "Önerilen",
    freeRow: "Ücretsiz",
    paidRow: "Ücretli",
    yearlyRow: "Yaklaşık yıllık maliyet",
    costs: cell("tr", "free"),
    paid: cell("tr", "paid"),
    yearly: cell("tr", "yearly"),
    sourceLabel: "Kaynak",
    costsNoteHtml:
      'Napper fiyatı kendi sitesinden, Huckleberry fiyatı Almanya App Store’dan alınmıştır. Fiyatlar ve paketler ülkeye ve mağazaya göre değişebilir. Moonli fiyatları <a href="/#preise" class="underline hover:text-foreground">moonli.net/#preise</a> adresindeki gibidir.',
    featuresTitle: "Önemli özellikler",
    featuresLead:
      "Napper ve Huckleberry uyku planlarında ve tahminlerde güçlüdür. Moonli ise birlikte takip ettiğinizde, beslenmeye ve sonrasında ek gıda/BLW'ye ihtiyaç duyduğunuzda ve her istatistik için ödeme yapmak istemediğinizde öne çıkar.",
    topicCol: "Konu",
    featureRows: [
      { label: "Uyku takibi", napper: "Evet · uygulamanın odağı", huckleberry: "Evet · uygulamanın odağı", moonli: "Evet · ücretsiz" },
      {
        label: "Plan / tahmin",
        napper: "Güçlü yanı: yaşa göre plan ve kişiselleştirme",
        huckleberry: "Güçlü yanı: SweetSpot® ve Schedule Creator (Plus/Premium)",
        moonli: "Yaşa göre sıradaki şekerleme · ücretsiz. Gün görünümü ve kişisel uyku penceresi · Premium",
      },
      { label: "Emzirme ve biberon", napper: "Takip mevcut", huckleberry: "Takip mevcut", moonli: "Beslenme günlüğü · ücretsiz" },
      { label: "Ek gıda / BLW", napper: "İkincil", huckleberry: "Kayıt mümkün, BLW odaklı değil", moonli: "Tabak, 100'den fazla besin, kendi tarifleriniz" },
      {
        label: "İki ebeveyn / senkronizasyon",
        napper: "Paylaşım mümkün (plana göre)",
        huckleberry: "Tek hesapta birden çok cihaz",
        moonli: "Gerçek zamanlı Parent-Sync (Premium)",
      },
      { label: "Oyunlaştırılmış bakım emeği", napper: "—", huckleberry: "—", moonli: "Puanlar, takdir çarkı, iltifatlar (Premium)" },
      {
        label: "Beyaz gürültü ve masallar",
        napper: "Uyku sesleri (Unlimited)",
        huckleberry: "Benzer bir odak yok",
        moonli: "Evet · güçlü bir ücretsiz seçki",
      },
      { label: "Reklamsız", napper: "Abonelik modeli", huckleberry: "Abonelik modeli", moonli: "Premium %100 reklamsız" },
      {
        label: "Veri barındırma",
        napper: "Sağlayıcıya / bölgeye bağlı",
        huckleberry: "Sağlayıcıya / bölgeye bağlı",
        moonli: "Veriler AB'de barındırılır",
      },
      { label: "DACH / AB için tasarlandı", napper: "Uluslararası · güçlü Almanca içerik", huckleberry: "Çoğunlukla EN / ABD", moonli: "Evet · Viyana, DE/AT rehberleri" },
    ],
    forWhomTitle: "Hangi uygulama kime?",
    forWhom: [
      { name: "Napper", text: ", esas olarak sabit bir uyku planı ve tahmin istiyor ve yıllık aboneliği kabul ediyorsanız." },
      { name: "Huckleberry", text: ", SweetSpot®, analizler ve belki uzman planları istiyor ve aboneliği kabul ediyorsanız." },
      {
        name: "Moonli",
        text: ", takip bir ebeveyn için sonsuza dek ücretsiz kalsın (iki kişi için Premium), uyku kadar beslenme ve sonrasında ek gıda/BLW da önemli olsun ve verileriniz AB'de barındırılsın istiyorsanız.",
      },
    ],
    nextTitle: "Sıradaki okumalar ve Moonli'yi deneyin",
    nextLinks: nextLinks("tr", {
      sleep: "Bebek uyku rutinleri",
      feeding: "Emzirme ve biberon takibi",
      solids: "Ek gıdaya başlama",
      wake: "Yaşa göre uyanık kalma süreleri",
    }),
    pricesLabel: "Moonli fiyatları",
    downloadLabel: "Ücretsiz indir",
    faqTitle: "SSS",
    faq: [
      {
        q: "Moonli bir Napper alternatifi mi?",
        a: "Evet, özellikle maliyet ve ortak takip katı bir plandan daha önemliyse. Napper tahmin ve uyku kurslarında güçlü kalır; Moonli ücretsiz takipte, beslenme günlüklerinde ve ek gıdada.",
      },
      {
        q: "Moonli, Huckleberry'nin yerini alabilir mi?",
        a: "Uyku ve beslenme kaydı için evet. SweetSpot® ve uzman planlarına güveniyorsanız Huckleberry Plus/Premium daha uzmanlaşmış seçenek olarak kalır, ancak aylık fiyatı daha yüksektir.",
      },
      {
        q: "Veriler nerede saklanır?",
        a: "Moonli uygulama verilerini AB'de barındırır. Napper ve Huckleberry için depolama, her sağlayıcıya ve bölgeye bağlıdır; gizlilik politikalarına bakın.",
      },
      {
        q: "Fiyatlar değişir mi?",
        a: `Rakip fiyatları ${COMPARE_CHECKED_AT} tarihinde bağlantılı sayfalarından alındı. Satın almadan önce güncel mağaza ve site fiyatlarını mutlaka kontrol edin. Moonli fiyatları /#preise adresinde güncel olarak yer alır.`,
      },
    ],
    disclaimer:
      "Ücretli ortaklık yoktur. Karşılaştırma, herkese açık fiyat sayfalarına ve kendi ürün özelliklerimize dayanır. Napper® ve Huckleberry®, ilgili sahiplerinin ticari markalarıdır.",
  },
};

export function getCompareCopy(lang: GuideLang): CompareCopy {
  return copy[lang];
}

export const COMPARE_HUB_TEASER: Record<GuideLang, { before: string; link: string }> = {
  de: { before: "Napper oder Huckleberry im Blick?", link: "Kosten & Funktionen transparent vergleichen" },
  en: { before: "Looking at Napper or Huckleberry?", link: "Compare pricing & features clearly" },
  es: { before: "¿Mirando Napper o Huckleberry?", link: "Compara precios y funciones con claridad" },
  fr: { before: "Vous regardez Napper ou Huckleberry ?", link: "Comparer clairement prix et fonctions" },
  ru: { before: "Смотрите Napper или Huckleberry?", link: "Прозрачно сравнить цены и функции" },
  pl: { before: "Rozważasz Napper lub Huckleberry?", link: "Porównaj ceny i funkcje bez ściemy" },
  tr: { before: "Napper veya Huckleberry'ye mi bakıyorsunuz?", link: "Fiyat ve özellikleri net biçimde karşılaştırın" },
};
