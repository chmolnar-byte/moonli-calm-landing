/**
 * App-Vergleich (Schwangerschaft und Baby).
 * Quelle: deutsche App-Store-Seiten, abgerufen am APPS_CHECKED_AT. Es zählt nur, was der Anbieter dort selbst nennt.
 * Die Punkte entstehen allein aus den Regeln unten. Kein Sonderwert für Moonli eintragen, sonst stimmt der Text
 * "gleiche Regeln für alle" auf der Seite nicht mehr.
 */
export const APPS_CHECKED_AT = "2026-12-25";

export type Phase = "pregnancy" | "baby";
/** free = laut Anbieter gratis, paid = nur mit Abo/Kauf, named = genannt, Tarif nicht angegeben */
export type Tier = "free" | "paid" | "named";
export type Model = "free" | "freemium" | "subscription";
export type Weight = "needs" | "price" | "regional";

export const FEATURES = {
  pregnancy: {
    weeks: "Infos Woche für Woche",
    food: "„Darf ich das essen?“",
    kicks: "Kindsbewegungen zählen",
    labor: "Wehen messen",
    bag: "Kliniktasche packen",
    birthplan: "Geburtsplan",
    names: "Babynamen",
    partner: "Bereich für den Partner",
    admin: "Behörden, Elternzeit, Geld",
    midwife: "Hebammensuche oder Beratung",
    course: "Geburtsvorbereitungskurs",
    workouts: "Übungen und Yoga",
    model3d: "Baby in 3D ansehen",
    diary: "Schwangerschaftstagebuch",
    community: "Austausch mit anderen Eltern",
    after: "Geht nach der Geburt weiter",
  },
  baby: {
    track: "Schlaf, Füttern, Windeln",
    wake: "Nächstes Schläfchen nach Alter",
    predict: "Persönliche Schlafprognose aus euren Einträgen",
    sync: "Gemeinsam mit dem Partner",
    solids: "Beikost eintragen",
    recipes: "Beikost-Rezepte",
    curves: "Wachstumskurven",
    export: "Bericht für die Kinderarztpraxis",
    leaps: "Phasen, Sprünge, Meilensteine",
    tips: "Tipps passend zum Alter",
    sounds: "Einschlafgeräusche",
    multi: "Zwillinge, mehrere Kinder",
    nfc: "NFC-Sticker antippen",
    watch: "Apple Watch",
    voice: "Eintragen per Sprachbefehl",
    community: "Austausch mit anderen Eltern",
  },
} as const;

export type AppEntry = {
  /** Noch nicht im Store: steht als „demnächst“ in den Tabellen und zählt in keiner Rangliste. Beim Release entfernen. */
  comingSoon?: boolean;
  id: string;
  name: string;
  store: string;
  maker: string;
  seat: string;
  region: "dach" | "europe" | "other" | "unknown";
  german: boolean;
  /** Nennt Themen wie Elterngeld, Mutterschutz, U-Untersuchungen oder Kassenleistungen. */
  dachTopics: boolean;
  /** Nur für Versicherte der Techniker Krankenkasse. */
  tkOnly?: boolean;
  model: Model;
  price: string;
  ads: boolean;
  features: Partial<Record<string, Tier>>;
  good: string;
  bad: string;
  fit: string;
};

const PLAY_OR_STORE = (id: number) => `https://apps.apple.com/de/app/id${id}`;
const all = (tier: Tier, keys: string) => Object.fromEntries(keys.split(" ").map((k) => [k, tier])) as Record<string, Tier>;

const moonliBase = {
  id: "moonli",
  store: PLAY_OR_STORE(6762447948),
  maker: "Christian Molnar",
  seat: "Wien, Österreich",
  region: "dach" as const,
  german: true,
  dachTopics: true,
  ads: true,
};

export const PREGNANCY_APPS: AppEntry[] = [
  {
    ...moonliBase,
    name: "Moonli Schwangerschaft",
    comingSoon: true,
    model: "free",
    price: "Demnächst verfügbar, dann komplett kostenlos",
    features: all("free", "weeks food kicks labor bag birthplan names partner admin after"),
    good: "Geplant für Version 3.0, alles gratis: Lebensmittel-Ampel mit über 100 Einträgen, Wehenmesser, Geburtsplan, Packlisten und ein Gesamtplan mit 65 Aufgaben für beide. Dazu kommen Fristen, Behörden und Elternzeit für Deutschland, Österreich und die Schweiz und eine eigene Startseite für Papa. Nach der Geburt wird daraus die Baby-App.",
    bad: "Der Schwangerschaftsteil ist noch nicht verfügbar. Es gibt kein 3D-Modell, keinen Geburtsvorbereitungskurs und kein Forum. Die Erklärvideos gibt es zum Start nur auf Deutsch.",
    fit: "Paare, die sich gemeinsam vorbereiten und dafür nichts zahlen wollen.",
  },
  {
    id: "pregnancy-plus", name: "Schwangerschaft+ (Pregnancy+)", store: PLAY_OR_STORE(505864483), maker: "Philips Digital UK",
    seat: "Farnborough, Großbritannien", region: "europe", german: true, dachTopics: false, model: "freemium",
    price: "Gratis, Premium 29,99 bis 39,99 € im Jahr", ads: true,
    features: { ...all("named", "kicks labor bag birthplan names model3d diary"), weeks: "free" },
    good: "Sehr verbreitet, mit über 45.000 Bewertungen im deutschen App Store. Die drehbaren 3D-Modelle sind die Stärke der App. Dazu kommen Trittzähler, Wehenmesser, Geburtsplan und Tausende Namen.",
    bad: "Der Store nennt nichts zu Elterngeld, Mutterschutz oder Behörden. Für die Zeit nach der Geburt brauchst du eine zweite App (Baby+). Welche Werkzeuge Premium kosten, steht nicht in der Beschreibung.",
    fit: "Alle, die ihr Baby Woche für Woche in 3D sehen möchten.",
  },
  {
    id: "babelli", name: "Babelli", store: PLAY_OR_STORE(1528289185), maker: "Fabulabs GmbH", seat: "Berlin, Deutschland",
    region: "dach", german: true, dachTopics: true, model: "free", price: "Gratis, nur Kurse kosten 29,99 bis 59,99 €", ads: true,
    features: { ...all("free", "weeks names partner model3d diary after"), course: "paid", admin: "paid" },
    good: "Aus Berlin, auf Deutsch und im Kern kostenlos. Du kannst sie ohne Konto nutzen. 3D-Modell, über 6.000 Namen und ein Tagebuch zum Ausdrucken sind dabei, und Einträge lassen sich mit dem Partner abgleichen.",
    bad: "Wehenmesser, Trittzähler und Geburtsplan nennt der Store nicht. Der Elterngeldkurs kostet extra.",
    fit: "Alle, die ein schönes Tagebuch und geprüfte Texte aus Deutschland wollen.",
  },
  {
    id: "glimmer", name: "Glimmer (früher Keleya)", store: PLAY_OR_STORE(1258470013), maker: "Keleya Digital-Health Solutions GmbH",
    seat: "Berlin, Deutschland", region: "dach", german: true, dachTopics: true, model: "freemium",
    price: "Abo 9,99 bis 34,99 € im Monat, je nach Paket", ads: true,
    features: { weeks: "named", workouts: "paid", course: "paid", after: "named" },
    good: "Die beste Wahl für Kurs und Bewegung: Geburtsvorbereitungskurs, Rückbildung, Yoga und Live-Sessions. Laut Anbieter übernehmen über 80 Krankenkassen Leistungen, frag deine Kasse vorher.",
    bad: "Ohne Kasse kann es teuer werden. Alle Workouts, Videos und Rezepte brauchen Premium. Wehenmesser und Geburtsplan nennt der Store nicht.",
    fit: "Schwangere, die einen Online-Kurs machen und ihn sich erstatten lassen wollen.",
  },
  {
    id: "tk-babyzeit", name: "TK-BabyZeit", store: PLAY_OR_STORE(1487419983), maker: "Techniker Krankenkasse", seat: "Hamburg, Deutschland",
    region: "dach", german: true, dachTopics: true, tkOnly: true, model: "free", price: "Kostenlos für TK-Versicherte", ads: false,
    features: all("free", "midwife course workouts after"),
    good: "Keine Werbung und keine Käufe. Hebammensuche, Hebammen-Beratung und Kurse sind enthalten. Die App begleitet auch bei Fehl- oder Totgeburt, das nennt sonst keine App in diesem Vergleich.",
    bad: "Nur für Versicherte der Techniker Krankenkasse in Deutschland. Wehenmesser, Namen und Partnerbereich nennt der Store nicht.",
    fit: "TK-Versicherte. Für sie ist die App eine klare Empfehlung, auch zusätzlich zu einer anderen.",
  },
  {
    id: "preglife", name: "Preglife", store: PLAY_OR_STORE(390427747), maker: "Preglife AB", seat: "Stockholm, Schweden", region: "europe",
    german: true, dachTopics: false, model: "free", price: "Gratis, keine In-App-Käufe", ads: true,
    features: all("free", "weeks labor workouts partner after"),
    good: "Kostenlos ohne In-App-Käufe. Wehenmesser, Training und eigene Tipps für den Partner sind dabei. 4,9 Sterne bei über 12.000 Bewertungen.",
    bad: "Mit Werbung. Die kostenlosen Geburtskurse gibt es nur auf Schwedisch und Englisch. Themen wie Elterngeld fehlen in der Beschreibung.",
    fit: "Alle, die eine schlichte, kostenlose App mit gutem Ruf suchen.",
  },
  {
    id: "eltern", name: "ELTERN Schwangerschaft & Baby", store: PLAY_OR_STORE(1056239355), maker: "FUNKE National Brands Digital GmbH",
    seat: "Ismaning, Deutschland", region: "dach", german: true, dachTopics: true, model: "free", price: "Gratis, keine In-App-Käufe", ads: true,
    features: all("free", "weeks admin diary community after"),
    good: "Kostenlos und auf Deutschland zugeschnitten: Mutterschutz, Kindergeld, Elternzeit und U-Untersuchungen. Dazu eine große Community mit vielen Foren.",
    bad: "Finanziert sich über Werbung. Wehenmesser und Geburtsplan nennt der Store nicht.",
    fit: "Alle, die gern lesen und sich im Forum austauschen.",
  },
  {
    id: "preggers", name: "Preggers", store: PLAY_OR_STORE(1363479578), maker: "Stroller AB", seat: "Stockholm, Schweden", region: "europe",
    german: true, dachTopics: false, model: "freemium", price: "Gratis, Premium 22,99 bis 29,99 € im Jahr", ads: true,
    features: all("named", "weeks labor workouts names model3d diary after"),
    good: "Realistische 3D-Ansicht, Beckenbodenübungen, Namensgenerator und Tagebuch. Begleitet bis zum zweiten Geburtstag.",
    bad: "Welche Funktionen Premium brauchen, steht nicht in der Beschreibung. Mit Werbung.",
    fit: "Alle, die 3D-Ansicht und Übungen in einer App wollen.",
  },
  {
    id: "sprout", name: "Sprout Schwangerschafts-Tracker", store: PLAY_OR_STORE(441977097), maker: "Med ART Studios", seat: "Montana, USA",
    region: "other", german: true, dachTopics: false, model: "freemium", price: "Gratis laden, Premium 44,99 bis 69,99 € im Jahr", ads: false,
    features: all("named", "weeks kicks labor bag birthplan model3d diary"),
    good: "Ohne Werbung und ohne Konto. Starke 3D-Modelle, Geburtsplan zum Teilen und Apple Watch.",
    bad: "Der volle Umfang braucht ein Abo, und das gehört zu den teuren. Keine Themen aus Deutschland, Österreich oder der Schweiz.",
    fit: "Alle, denen 3D wichtig ist und die dafür zahlen.",
  },
  {
    id: "himommy", name: "HiMommy", store: PLAY_OR_STORE(1275040830), maker: "Idea Accelerator", seat: "Krakau, Polen", region: "europe",
    german: true, dachTopics: false, model: "freemium", price: "Gratis, HiMommy+ 14,99 bis 44,99 € im Jahr", ads: true,
    features: { ...all("named", "weeks food kicks model3d diary partner after"), labor: "paid", bag: "paid", workouts: "paid" },
    good: "Liebevolle Idee: Dein Baby schreibt dir jeden Tag eine Nachricht. Für den Partner gibt es die Begleit-App HiDaddy.",
    bad: "Wehenzähler, Kliniktasche und die täglichen Nachrichten kosten Abo.",
    fit: "Alle, die einen emotionalen Begleiter suchen und zahlen möchten.",
  },
  {
    id: "wachanga", name: "Schwangerschafts-App für Mama", store: PLAY_OR_STORE(1144871267), maker: "Wachanga", seat: "Nikosia, Zypern",
    region: "europe", german: true, dachTopics: false, model: "freemium", price: "Gratis, Premium etwa 2,09 bis 29,99 €, je nach Laufzeit", ads: true,
    features: all("named", "weeks food labor bag diary"),
    good: "Hat eine Lebensmittel-Ampel, einen Wehenmonitor mit Widget und Listen für die Kliniktasche.",
    bad: "Die deutsche Beschreibung wirkt holprig übersetzt.",
    fit: "Alle, die Ampel und Wehenmesser wollen und mit Werbung leben können.",
  },
  {
    id: "amma", name: "amma", store: PLAY_OR_STORE(990178211), maker: "Period Tracker & Pregnancy and Baby Calendar Ltd.", seat: "Hongkong",
    region: "other", german: true, dachTopics: false, model: "freemium", price: "Gratis, ohne Werbung ab 0,99 € im Monat", ads: true,
    features: all("named", "weeks kicks labor"),
    good: "Einfach gehalten, mit Tritt- und Wehenzähler. Werbefrei wird sie für wenig Geld.",
    bad: "Der Umfang ist kleiner als bei anderen.",
    fit: "Alle, die nur einen einfachen Schwangerschaftskalender brauchen.",
  },
  {
    id: "flo", name: "Flo (Schwangerschaftsmodus)", store: PLAY_OR_STORE(1038369065), maker: "Flo Health UK", seat: "London, Großbritannien",
    region: "europe", german: true, dachTopics: false, model: "freemium", price: "Gratis, Premium meist 39,99 €", ads: false,
    features: { weeks: "named", community: "named", partner: "paid" },
    good: "Praktisch, wenn du Flo schon für den Zyklus nutzt. Mit anonymem Modus und Zertifikaten nach ISO 27001 und 27701.",
    bad: "Im Kern eine Zyklus-App. Ausführliche Schwangerschaftsfunktionen und der Partnerzugang gehören zu Premium.",
    fit: "Frauen, die vom Kinderwunsch bis zur Schwangerschaft bei einer App bleiben wollen.",
  },
  {
    id: "babycenter", name: "BabyCenter", store: PLAY_OR_STORE(386022579), maker: "Everyday Health", seat: "im Store nicht angegeben",
    region: "unknown", german: false, dachTopics: false, model: "free", price: "Gratis, keine In-App-Käufe", ads: true,
    features: all("free", "weeks kicks labor bag birthplan names model3d workouts course diary community after"),
    good: "Der größte kostenlose Funktionsumfang im Vergleich, mit Kursen und einer riesigen Community.",
    bad: "Nicht auf Deutsch. Empfehlungen richten sich an die USA.",
    fit: "Alle, die gut Englisch können und die Community schätzen.",
  },
  {
    id: "what-to-expect", name: "What to Expect", store: PLAY_OR_STORE(289560144), maker: "Everyday Health", seat: "im Store nicht angegeben",
    region: "unknown", german: false, dachTopics: false, model: "free", price: "Gratis, keine In-App-Käufe", ads: true,
    features: all("free", "weeks kicks model3d diary community after"),
    good: "Die App zum bekannten Ratgeberbuch: medizinisch geprüfte Texte, Zwillingsmodus und danach ein Baby-Protokoll.",
    bad: "Nur auf Englisch, mit Werbung.",
    fit: "Fans des Buches, die Englisch lesen.",
  },
];

export const BABY_APPS: AppEntry[] = [
  {
    ...moonliBase,
    name: "Moonli Baby",
    model: "freemium",
    price: "Tracking gratis, Premium 59,99 € im Jahr oder 6,99 € im Monat",
    features: { ...all("free", "track wake solids curves leaps sounds"), ...all("paid", "predict sync recipes tips export multi nfc") },
    good: "Schlaf, Stillen, Fläschchen, Windeln, Beikost, Aktivitäten und Wachstum trägst du dauerhaft gratis ein. Moonli empfiehlt das nächste Schläfchen passend zum Alter und erklärt jede Phase, auch mit Tipps einer Hebamme. Premium bringt 500 Tipps für die ersten 500 Tage, über 250 Beikost-Rezepte und das Tracken per NFC-Sticker, ohne die App zu öffnen. Du kannst es 30 Tage gratis testen. Aus Wien, auf Deutsch und jetzt auch auf Tschechisch und Slowakisch.",
    bad: "Gemeinsames Tracken in Echtzeit, die komplette Tagesansicht, das persönliche Schlaffenster, Kinderarzt-Bericht, NFC und mehrere Kinder kosten Premium. Andere geben den Partnerzugang gratis her. In der Gratis-Version läuft Werbung. Apple Watch und Sprachbefehle gibt es nicht. Noch sehr wenige Bewertungen.",
    fit: "Eltern, die gratis tracken und Wissen, Tipps und Beikost in einer App haben wollen.",
  },
  {
    id: "huckleberry", name: "Huckleberry", store: PLAY_OR_STORE(1169136078), maker: "Huckleberry Labs", seat: "Kalifornien, USA", region: "other",
    german: false, dachTopics: false, model: "freemium", price: "Gratis, Plus ab 69,99 € und Premium ab 118,99 € im Jahr", ads: false,
    features: { ...all("free", "track sync multi"), ...all("named", "solids curves"), ...all("paid", "wake predict leaps tips watch voice") },
    good: "Sehr starkes Gratis-Paket: Tracking, mehrere Kinder und Abgleich mit anderen Betreuungspersonen kosten nichts. Die Schlafprognose SweetSpot ist bekannt und beliebt. Keine Werbung.",
    bad: "Die Store-Beschreibung ist deutsch, die App selbst aber nicht. SweetSpot, Widgets und Apple Watch gibt es nur mit Abo.",
    fit: "Eltern mit guten Englischkenntnissen, die Schlaf optimieren wollen.",
  },
  {
    id: "napper", name: "Napper", store: PLAY_OR_STORE(1491340863), maker: "Napper AB", seat: "Stockholm, Schweden", region: "europe", german: true,
    dachTopics: false, model: "freemium", price: "Gratis, Unlimited 44,99 € im Jahr laut Website, im Store Pakete bis 149,99 €", ads: false,
    features: { ...all("named", "track sync sounds"), wake: "free", predict: "paid" },
    good: "Der Spezialist für Schlaf: persönlicher Tagesplan, viele Einschlafgeräusche und ein Schlafkurs. Ein Abo gilt für alle Betreuungspersonen. 4,9 Sterne bei fast 20.000 Bewertungen.",
    bad: "Die persönliche Auswertung braucht das Abo, gratis gibt es einen Plan nach Alter. Beikost und Wachstumskurven nennt der Store nicht. Die vielen Preise sind schwer zu überblicken.",
    fit: "Familien, bei denen Schlaf das große Thema ist.",
  },
  {
    id: "nappi", name: "nappi", store: PLAY_OR_STORE(6758960996), maker: "John Lucas Peebles Gatica", seat: "im Store nicht angegeben", region: "unknown",
    german: true, dachTopics: false, model: "freemium", price: "Gratis, Premium 49,99 bis 59,99 € im Jahr", ads: false,
    features: { ...all("free", "track sync export"), ...all("named", "wake predict solids curves leaps watch voice"), sounds: "paid" },
    good: "Ein Geheimtipp: Familien-Abgleich, voller Verlauf und CSV-Export sind gratis. Eintragen geht per Sprache, Siri, Alexa oder Uhr. Keine Werbung.",
    bad: "Noch jung, mit 45 Bewertungen. Der Anbieter hat sich im Store nicht als Händler ausgewiesen. Laut Apple gelten EU-Verbraucherrechte dann nicht für Verträge mit ihm.",
    fit: "Eltern, die viel Technik gratis wollen und zusammen tracken.",
  },
  {
    id: "baby-plus", name: "Baby+", store: PLAY_OR_STORE(1093774002), maker: "Philips Digital UK", seat: "Farnborough, Großbritannien", region: "europe",
    german: true, dachTopics: false, model: "free", price: "Gratis, keine In-App-Käufe", ads: false,
    features: all("free", "track sync leaps tips sounds multi"),
    good: "Komplett kostenlos: Füttern, Schlaf, Windeln, Zähne, Termine und mehrere Kinder. Dazu Stillvideos.",
    bad: "Letztes Update im November 2025. Keine Schlafprognose, und Beikost nennt der Store nicht eigens.",
    fit: "Eltern, die ein solides Gratis-Tagebuch ohne Abo suchen.",
  },
  {
    id: "baby-daybook", name: "Baby Daybook", store: PLAY_OR_STORE(1446283219), maker: "Baltapis UAB", seat: "Kaunas, Litauen", region: "europe",
    german: true, dachTopics: false, model: "freemium", price: "Gratis, Premium 28,99 bis 47,99 € im Jahr oder einmalig ab 47,99 €", ads: false,
    features: { ...all("free", "track curves"), ...all("named", "wake predict solids leaps multi watch voice"), sync: "paid", export: "paid" },
    good: "Rundum stark: Wachstumskurven gratis, auch für Frühchen, dazu Prognosen, Zahnschema und Uhr. Keine Werbung. Ein Einmalkauf ist möglich.",
    bad: "Abgleich mit der Familie und PDF-Bericht brauchen Premium. U-Untersuchungen und andere Themen von hier nennt der Store nicht.",
    fit: "Eltern, die ein ausgereiftes Protokoll wollen und lieber einmal zahlen als monatlich.",
  },
  {
    id: "baby-tracker", name: "Baby Tracker (Nighp)", store: PLAY_OR_STORE(779656557), maker: "Nighp Software", seat: "Virginia, USA", region: "other",
    german: true, dachTopics: false, model: "freemium", price: "Gratis, werbefrei einmalig 5,99 €, Plus 59,99 € im Jahr", ads: true,
    features: { track: "free", ...all("named", "sync solids curves export leaps watch voice"), predict: "paid" },
    good: "Ein Klassiker mit fast 12.000 Bewertungen. Kann fast alles, und die Werbung verschwindet für einmalig 5,99 €.",
    bad: "Werbung in der Gratis-Version. Die neuen Hinweise zu Schlaf und Mahlzeiten brauchen nach drei Tagen das Abo.",
    fit: "Eltern, die ein bewährtes Protokoll mit Uhr und Widgets suchen.",
  },
  {
    id: "still-app", name: "Still app - Mein Baby", store: PLAY_OR_STORE(1439575933), maker: "Aleksei Neiman", seat: "Nischni Nowgorod, Russland",
    region: "other", german: true, dachTopics: false, model: "free", price: "Gratis, keine In-App-Käufe", ads: false,
    features: all("free", "track predict leaps"),
    good: "Kostenlos und ohne Werbung. Schlafprognose und Zahnkarte sind dabei. 4,9 Sterne bei über 13.000 Bewertungen.",
    bad: "Abgleich mit dem Partner, Export und Beikost nennt der Store nicht. Der Anbieter sitzt in Russland, also außerhalb der DSGVO-Länder.",
    fit: "Eltern, die allein tracken und nichts zahlen wollen.",
  },
  {
    id: "livona", name: "Livona", store: PLAY_OR_STORE(6797499890), maker: "Cod3.io GmbH", seat: "Diegten, Schweiz", region: "dach", german: true,
    dachTopics: false, model: "freemium", price: "Gratis, Premium 44,99 € im Jahr", ads: false,
    features: { ...all("free", "track curves"), ...all("named", "sync solids leaps tips watch voice"), ...all("paid", "predict export sounds") },
    good: "Kleine App aus der Schweiz, ohne Werbung. WHO-Kurven gratis, dazu ein Krankheitsmodus.",
    bad: "Sehr neu, mit nur 8 Bewertungen. Tagesprognose, Einschlafgeräusche und Kinderarzt-Bericht kosten Premium.",
    fit: "Eltern, die einen Tracker ohne Werbung wollen und auch per Uhr oder Sprache eintragen.",
  },
  {
    id: "happy-baby", name: "Happy Baby", store: PLAY_OR_STORE(6450744756), maker: "Aumio GmbH", seat: "Berlin, Deutschland", region: "dach", german: true,
    dachTopics: false, model: "freemium", price: "Gratis laden, Abo 34,99 bis 55,99 € im Jahr", ads: false,
    features: all("named", "track predict solids leaps tips sounds"),
    good: "Aus Berlin, mit täglichem Schlafplan, Klängen und Wissen zu Sprüngen. Keine Werbung.",
    bad: "Was genau gratis ist, sagt die Beschreibung nicht. Einen Partnerzugang nennt sie nicht.",
    fit: "Eltern, die einen deutschen Schlafbegleiter mit Abo suchen.",
  },
  {
    id: "oje", name: "Oje, ich wachse!", store: PLAY_OR_STORE(529815782), maker: "Twise Victory Publishing BV", seat: "im Store nicht angegeben", region: "unknown",
    german: true, dachTopics: false, model: "subscription", price: "Nur mit Abo, 4,99 € im Monat oder 34,99 € für 24 Monate", ads: false,
    features: all("paid", "sync leaps tips community"),
    good: "Das Original zu den zehn Sprüngen, mit persönlichem Kalender, Spielideen und Forum. Teilen mit dem Partner ist inklusive.",
    bad: "Ohne Abo kein Zugang. Kein Protokoll für Füttern, Schlaf und Windeln in der Beschreibung. Dass Sprünge bei allen Babys zu festen Zeiten kommen, ist wissenschaftlich umstritten.",
    fit: "Eltern, die Entwicklungsphasen verstehen möchten, als Ergänzung zu einem Tracker.",
  },
  {
    id: "sprouty", name: "Sprouty", store: PLAY_OR_STORE(1662980687), maker: "Sprouty Ltd.", seat: "Zypern", region: "europe", german: true, dachTopics: false,
    model: "freemium", price: "Gratis laden, Abo 34,99 bis 39,99 € im Jahr", ads: true,
    features: all("named", "track wake predict sync curves leaps tips"),
    good: "Verbindet Sprungkalender, Schlafplan und Protokoll, dazu über 230 Spielideen. Auch mit Schwangerschaftsmodus.",
    bad: "Welche Funktionen das Abo brauchen, steht nur in der App. Mit Werbung.",
    fit: "Eltern, die Sprünge und Tracking in einer App wollen.",
  },
  {
    // Bezahlschranke und Umfang laut https://nara.com/pages/nara-baby-app-faqs, geprüft 1.1.2027. Im Store steht sie nicht.
    id: "nara", name: "Nara Baby", store: PLAY_OR_STORE(1444639029), maker: "Nara Organics", seat: "New York, USA", region: "other", german: false,
    dachTopics: false, model: "subscription", price: "7,99 bis 9,99 € im Monat oder einmalig 59,99 bis 99,99 €", ads: false,
    features: all("paid", "track wake sync solids curves leaps multi watch voice"),
    good: "Ruhiges Design, stark für Zwillinge, mit Apple Watch und Siri. Keine Werbung. Eine Zahlung gilt für alle Kinder und Betreuungspersonen. Hat auch einen Schwangerschaftsteil.",
    bad: "Nur auf Englisch. War früher gratis. Seit Herbst 2026 kannst du nach sieben Testtagen ohne Bezahlung nur noch ansehen und exportieren.",
    fit: "Zwillingseltern, die Englisch können.",
  },
  {
    id: "baby-connect", name: "Baby Connect", store: PLAY_OR_STORE(326574411), maker: "Seacloud Software", seat: "Kalifornien, USA", region: "other", german: true,
    dachTopics: false, model: "subscription", price: "Nach 7 Tagen nur mit Abo, 59,99 € im Jahr", ads: false,
    features: all("paid", "track sync solids curves export leaps multi"),
    good: "Sehr gründlich, mit Berichten und Zugang für Kita oder Babysitter. Ein Abo gilt für die ganze Familie.",
    bad: "Ohne Abo kannst du nach sieben Tagen nichts mehr eintragen.",
    fit: "Familien mit mehreren Betreuungspersonen.",
  },
  {
    id: "glow", name: "Glow Baby", store: PLAY_OR_STORE(1077177456), maker: "Glow", seat: "Kalifornien, USA", region: "other", german: false, dachTopics: false,
    model: "freemium", price: "Gratis, Premium 32,99 bis 58,99 €, je nach Laufzeit", ads: false,
    features: { ...all("named", "track predict leaps"), community: "paid" },
    good: "Umfangreiches Protokoll mit KI-Hinweisen und Kontakt zu anderen Eltern.",
    bad: "Nicht auf Deutsch.",
    fit: "Eltern, die andere Glow-Apps schon nutzen.",
  },
];

export const APPS: Record<Phase, AppEntry[]> = { pregnancy: PREGNANCY_APPS, baby: BABY_APPS };

export type Answers = {
  phase: Phase;
  needs: string[];
  priority: Weight | "balanced";
  freeOnly: boolean;
  germanOnly: boolean;
  tk: boolean;
};

export type Result = {
  app: AppEntry;
  total: number;
  parts: Record<Weight, number>;
  has: string[];
  paid: string[];
  missing: string[];
};

export const BASE_WEIGHTS: Record<Weight, number> = { needs: 50, price: 30, regional: 20 };
/** So viele Punkte bekommt das Thema dazu, das jemandem am wichtigsten ist. Danach wird auf 100 % umgerechnet. */
export const PRIORITY_BONUS = 40;

const TIER_VALUE: Record<Tier, number> = { free: 1, named: 0.75, paid: 0.5 };

export function regionalScore(app: AppEntry): number {
  const seat = app.region === "dach" ? 30 : app.region === "europe" ? 15 : 0;
  return (app.german ? 40 : 0) + seat + (app.dachTopics ? 30 : 0);
}

/** Was kosten die gewählten Wünsche? Durchschnitt über alle Wünsche, die die App erfüllt. */
export const PRICE_VALUE: Record<Tier, number> = { free: 100, named: 70, paid: 30 };

export function priceScore(app: AppEntry, needs: string[], freeOnly = false): number {
  if (app.model === "subscription") return 20;
  const tiers = needs.map((n) => app.features[n]).filter((t): t is Tier => Boolean(t) && !(freeOnly && t === "paid"));
  if (!tiers.length) return app.model === "free" ? 100 : 70;
  return tiers.reduce((acc, t) => acc + PRICE_VALUE[t], 0) / tiers.length;
}

export function rank(answers: Answers): Result[] {
  const needs = answers.needs.length ? answers.needs : Object.keys(FEATURES[answers.phase]);
  const weights = { ...BASE_WEIGHTS };
  if (answers.priority !== "balanced") weights[answers.priority] += PRIORITY_BONUS;
  const sum = Object.values(weights).reduce((a, b) => a + b, 0);

  return APPS[answers.phase]
    .filter((app) => !app.comingSoon)
    .filter((app) => (answers.tk || !app.tkOnly) && (!answers.germanOnly || app.german))
    .filter((app) => !(answers.freeOnly && app.model === "subscription"))
    .map((app) => {
      const value = (n: string) => {
        const tier = app.features[n];
        if (!tier || (answers.freeOnly && tier === "paid")) return 0;
        return TIER_VALUE[tier];
      };
      const parts: Record<Weight, number> = {
        needs: (needs.reduce((acc, n) => acc + value(n), 0) / needs.length) * 100,
        price: priceScore(app, needs, answers.freeOnly),
        regional: regionalScore(app),
      };
      const total = (Object.keys(parts) as Weight[]).reduce((acc, k) => acc + parts[k] * weights[k], 0) / sum;
      return {
        app,
        total: Math.round(total),
        parts,
        has: needs.filter((n) => app.features[n] === "free" || app.features[n] === "named"),
        paid: needs.filter((n) => app.features[n] === "paid"),
        missing: needs.filter((n) => !app.features[n]),
        exact: total,
      };
    })
    // Gleichstand: alphabetisch, damit niemand bevorzugt wird.
    .sort((a, b) => b.exact - a.exact || a.app.name.localeCompare(b.app.name, "de"));
}

export const defaultAnswers = (phase: Phase): Answers => ({
  phase, needs: [], priority: "balanced", freeOnly: false, germanOnly: false, tk: true,
});

/** Wie oft liegt Moonli vorn? Alle Kombinationen aus bis zu drei Wünschen, Priorität und Preisfrage. */
export function moonliWinShare(phase: Phase): { wins: number; total: number } {
  const keys = Object.keys(FEATURES[phase]);
  const sets: string[][] = [];
  keys.forEach((a, i) => {
    sets.push([a]);
    keys.slice(i + 1).forEach((b, j) => {
      sets.push([a, b]);
      keys.slice(i + j + 2).forEach((c) => sets.push([a, b, c]));
    });
  });
  let wins = 0;
  let total = 0;
  for (const needs of sets)
    for (const priority of ["balanced", "needs", "price", "regional"] as const)
      for (const freeOnly of [false, true]) {
        total++;
        if (rank({ phase, needs, priority, freeOnly, germanOnly: true, tk: false })[0].app.id === "moonli") wins++;
      }
  return { wins, total };
}
