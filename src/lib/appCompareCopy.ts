import type { Phase } from "./appCompare";

/** Das Jahr steht nur hier. Der Seitenpfad bleibt ohne Jahr, damit Links jedes Jahr weiter gelten. */
export const COMPARE_YEAR = 2027;

export const COMPARE_PAGE_PATH: Record<Phase, string> = {
  pregnancy: "/de/vergleich/beste-schwangerschafts-apps/",
  baby: "/de/vergleich/beste-baby-apps/",
};

type Copy = {
  seoTitle: string;
  description: string;
  crumb: string;
  h1: string;
  intro: string;
  otherLink: string;
  newsTitle: string;
  news: string[];
  faq: { q: string; a: string }[];
};

export const PAGE_COPY: Record<Phase, Copy> = {
  pregnancy: {
    seoTitle: `Beste Schwangerschafts-Apps ${COMPARE_YEAR}: 15 im Vergleich`,
    description:
      "15 Schwangerschafts-Apps im Vergleich: Preis, Funktionen und Infos für DE, AT und CH. Mit Fragebogen findest du in einer Minute die passende.",
    crumb: "Schwangerschafts-Apps",
    h1: `Die besten Schwangerschafts-Apps ${COMPARE_YEAR}`,
    intro:
      "Beantworte vier kurze Fragen, dann siehst du, welche App zu dir passt, was sie kann und was sie kostet.",
    otherLink: "Baby schon da? Zum Vergleich der Baby-Apps",
    newsTitle: "Demnächst verfügbar: Moonli Schwangerschaft",
    news: [
      "Mit Version 3.0 bekommt Moonli einen eigenen Teil für die Schwangerschaft. Lebensmittel-Ampel, Wehenmesser, Geburtsplan, Packlisten und Namenssuche zu zweit werden nichts kosten.",
      "Fristen, Behörden, Elternzeit und Geld bereiten wir für Deutschland, Österreich und die Schweiz auf. Papa bekommt eine eigene Startseite und einen Geburtsbegleiter mit Notfallzeichen.",
    ],
    faq: [
      {
        q: "Welche Schwangerschafts-App ist wirklich kostenlos?",
        a: "Ohne kostenpflichtige Funktionen kommen laut Store Preglife, ELTERN und TK-BabyZeit (nur für TK-Versicherte) aus, auf Englisch auch BabyCenter und What to Expect. Bei Babelli kosten nur die Kurse etwas. Bis auf TK-BabyZeit zeigen alle diese Apps Werbung. Moonli Schwangerschaft ist demnächst verfügbar und wird ebenfalls kostenlos sein.",
      },
      {
        q: "Welche Schwangerschafts-App eignet sich für Paare?",
        a: "Babelli gleicht Namen und Tagebuch mit dem Partner ab. HiMommy hat dafür die Begleit-App HiDaddy, bei Flo gehört der Partnerzugang zu Premium. Moonli Schwangerschaft ist demnächst verfügbar und bekommt eine eigene Startseite für Papa, geteilte Aufgaben und eine Namenssuche mit gemeinsamen Treffern.",
      },
      {
        q: "Gibt es Keleya noch?",
        a: "Ja, unter neuem Namen. Die App heißt im App Store jetzt Glimmer und kommt weiter von der Keleya Digital-Health Solutions GmbH aus Berlin.",
      },
      {
        q: "Ersetzt eine App die Hebamme oder die Vorsorge?",
        a: "Nein. Eine App hilft beim Merken und Planen. Bei Blutungen, starken Schmerzen, Fruchtwasserabgang oder wenn sich dein Baby weniger bewegt, ruf sofort deine Praxis, die Klinik oder den Notruf an.",
      },
    ],
  },
  baby: {
    seoTitle: `Beste Baby-Apps ${COMPARE_YEAR}: 15 Tracker im Vergleich`,
    description:
      "15 Baby-Apps im Vergleich: Huckleberry, Napper, Baby+, Moonli und mehr. Preis, Funktionen und ein Fragebogen, der die passende App findet.",
    crumb: "Baby-Apps",
    h1: `Die besten Baby-Apps ${COMPARE_YEAR}`,
    intro:
      "Beantworte vier kurze Fragen, dann siehst du, welche von 15 Apps zu euch passt, was sie kann und was sie kostet.",
    otherLink: "Noch schwanger? Zum Vergleich der Schwangerschafts-Apps",
    newsTitle: "Neu: Tracken mit NFC-Stickern, ohne die App zu öffnen",
    news: [
      "Kleb einen NFC-Sticker an den Wickeltisch oder ans Bett und halte das Handy kurz daran. Moonli trägt den Eintrag ein, ohne dass du die App öffnest. NFC gehört zu Moonli Premium, das du 30 Tage gratis testen kannst.",
      "Unter den 15 Baby-Apps hier nennt keine andere NFC-Sticker in ihrer Store-Beschreibung. Ganz allein ist Moonli damit nicht: Auch TapyTales verkauft NFC-Sticker mit eigenem Tracker.",
    ],
    faq: [
      {
        q: "Welche Baby-App ist kostenlos und ohne Werbung?",
        a: "Baby+ von Philips und die Still app haben laut App Store weder Werbung noch In-App-Käufe. Bei nappi, Huckleberry und Livona ist das Tracking gratis und ohne Werbung, einige Extras kosten ein Abo. Bei Moonli ist das Tracking gratis, in der Gratis-Version läuft aber Werbung.",
      },
      {
        q: "Welche Baby-App können beide Eltern gratis gemeinsam nutzen?",
        a: "Huckleberry, nappi und Baby+ nennen das Teilen in der kostenlosen Version. Bei Moonli gehört das gemeinsame Tracken in Echtzeit zu Premium, ebenso bei Baby Daybook.",
      },
      {
        q: "Gibt es Huckleberry auf Deutsch?",
        a: "Laut App Store nicht. Angegeben sind Englisch und zwei weitere Sprachen, zuletzt kamen Portugiesisch und Spanisch dazu. Nur die Beschreibung im Store ist deutsch.",
      },
      {
        q: "Kann ich ohne geöffnete App tracken?",
        a: "Ja. Moonli trägt mit Premium Einträge über NFC-Sticker ein. Andere Apps setzen auf Apple Watch, Sprachbefehle oder Widgets, zum Beispiel nappi, Baby Daybook, Baby Tracker und Livona.",
      },
      {
        q: "Brauche ich überhaupt eine Baby-App?",
        a: "Nein. Wenn ihr gut ohne zurechtkommt, ist das völlig in Ordnung. Hilfreich ist ein Protokoll vor allem in den ersten Wochen, bei Zwillingen, bei Fragen zur Gewichtszunahme oder wenn sich mehrere Menschen abwechseln.",
      },
    ],
  },
};
