import type { GuideLang, TopicId } from "./guidePaths";

export const FEATURE_IDS = [
  "sleep-tracking",
  "wake-windows",
  "reminders",
  "feeding",
  "solids",
  "growth",
  "quick-buttons",
  "parent-sync",
  "info-hub",
  "stories",
  "white-noise",
  "quality-time",
  "voices",
  "dark-mode",
  "three-am",
  "wellbeing",
] as const;

export type FeatureId = (typeof FEATURE_IDS)[number];

export const FEATURE_GROUPS = ["day", "together", "calm", "parents"] as const;

export type FeatureGroup = (typeof FEATURE_GROUPS)[number];

export const FEATURE_META: Record<FeatureId, { topic: TopicId; group: FeatureGroup }> = {
  "sleep-tracking": { topic: "wake-windows", group: "day" },
  "wake-windows": { topic: "wake-windows", group: "day" },
  reminders: { topic: "wake-windows", group: "day" },
  feeding: { topic: "feeding", group: "day" },
  solids: { topic: "solids", group: "day" },
  growth: { topic: "growth", group: "day" },
  "quick-buttons": { topic: "feeding", group: "day" },
  "parent-sync": { topic: "care-work", group: "together" },
  "info-hub": { topic: "sleep-routines", group: "together" },
  stories: { topic: "calm-screen", group: "calm" },
  "white-noise": { topic: "calm-screen", group: "calm" },
  "quality-time": { topic: "calm-screen", group: "calm" },
  voices: { topic: "calm-screen", group: "calm" },
  "dark-mode": { topic: "night-exhaustion", group: "parents" },
  "three-am": { topic: "night-exhaustion", group: "parents" },
  wellbeing: { topic: "night-exhaustion", group: "parents" },
};

type FeatureCopy = { title: string; text: string };
type GroupCopy = { title: string; intro: string };

export type OverviewCopy = {
  seoTitle: string;
  description: string;
  h1: string;
  intro: string;
  groups: Record<FeatureGroup, GroupCopy>;
  features: Record<FeatureId, FeatureCopy>;
};

const de: OverviewCopy = {
  seoTitle: "Funktionen für Schlaf, Stillen und Beikost | Moonli",
  description:
    "Schlaf, Stillen, Wachfenster und Beikost. Welche Funktion den Alltag trägt, und was dauerhaft kostenlos bleibt.",
  h1: "Alle Funktionen von Moonli",
  intro:
    "Moonli bündelt den Babyalltag an einem Ort: Schlaf, Mahlzeiten, Windeln, Wachstum und die Menschen, die das Kind gemeinsam tragen. Das Tracken ist für einen Elternteil kostenlos, zu zweit braucht ihr Premium. Die Übersicht zeigt, welche Funktion welche Frage löst.",
  groups: {
    day: {
      title: "Schlaf, Essen und Wachstum",
      intro: "Der Tag wird sichtbar, ohne Tabelle und ohne Abo.",
    },
    together: {
      title: "Beide Eltern, ein Stand",
      intro: "Was einer festhält, sieht mit Premium auch der andere. Phasenwissen liegt daneben, nicht in einem zweiten Tab.",
    },
    calm: {
      title: "Ruhe ohne Bildschirm in der Hand",
      intro: "Klänge, Geschichten und kurze Rituale, wenn nichts mehr geht.",
    },
    parents: {
      title: "Für die, die nachts wach sind",
      intro: "Die App kann das Baby nicht schlafen legen. Sie kann die Nacht für euch leiser machen.",
    },
  },
  features: {
    "sleep-tracking": {
      title: "Schlaf",
      text: "Schlafbeginn und -ende mit einem Fingertipp. Am Abend siehst du, wann das letzte Schläfchen war.",
    },
    "wake-windows": {
      title: "Wachfenster",
      text: "Altersgerechte Orientierung, wann ein Baby wieder müde sein könnte. Ein Richtwert, kein Gesetz.",
    },
    reminders: {
      title: "Erinnerungen",
      text: "Push fürs nächste Schläfchen, Stillen oder Wickeln. Nur das, was ihr einschaltet.",
    },
    feeding: {
      title: "Stillen und Fläschchen",
      text: "Seite, Dauer oder Menge festgehalten, damit die Nacht nicht aus dem Gedächtnis rekonstruiert werden muss.",
    },
    solids: {
      title: "Beikost",
      text: "Mahlzeiten tracken, den Teller für BLW aus über 100 Zutaten plus eigenen füllen, und Rezepte selbst aufschreiben und in die Community geben.",
    },
    growth: {
      title: "WHO-Kurven",
      text: "Gewicht und Größe auf Perzentilen, neben Schlaf und Essen, nicht in einer eigenen Tabelle.",
    },
    "quick-buttons": {
      title: "Quick-Buttons",
      text: "Du legst fest, was ein Fingertipp erfasst. Der Alltag bestimmt die Leiste, nicht eine Vorlage.",
    },
    "parent-sync": {
      title: "Parent-Sync",
      text: "Mit Premium sehen beide Eltern denselben Stand in Echtzeit. Care-Arbeit wird sichtbar, statt im Kopf einer Person zu bleiben.",
    },
    "info-hub": {
      title: "Info-Hub",
      text: "In welcher Phase das Baby gerade steckt, kurz erklärt, statt um drei Uhr zu suchen.",
    },
    stories: {
      title: "Gute-Nacht-Geschichten",
      text: "Kurze, reizarme Geschichten für den Abschluss des Tages.",
    },
    "white-noise": {
      title: "White Noise und Klänge",
      text: "Gleichmäßige Geräusche an einem Ort, wenn Stille zu unruhig ist.",
    },
    "quality-time": {
      title: "Handy weg",
      text: "Eine Erinnerung, das Telefon wegzulegen, und der Überblick bleibt trotzdem erhalten.",
    },
    voices: {
      title: "Stimmen von Oma und Opa",
      text: "Vertraute Stimmen aufnehmen und abspielen, wenn die Person nicht im Raum ist.",
    },
    "dark-mode": {
      title: "Dark Mode",
      text: "Ein dunkler Bildschirm für die Nachtfütterung, damit das Licht euch nicht wacher macht als nötig.",
    },
    "three-am": {
      title: "3-AM-Club",
      text: "Ein Blick darauf, dass andere Eltern gerade auch wach sind und tracken.",
    },
    wellbeing: {
      title: "Energie-Check und kurze Übungen",
      text: "Ein kurzer Check, wie es dir geht, plus Atem- und Ruheübungen. Entlastung, keine Therapie.",
    },
  },
};

const en: OverviewCopy = {
  seoTitle: "Every Moonli feature, in one list | Moonli",
  description:
    "Sleep tracking, wake windows, feeding, WHO curves and parent sync. What each Moonli feature is for, and what stays free.",
  h1: "Every Moonli feature",
  intro:
    "Moonli keeps the baby day in one place: sleep, feeds, diapers, growth and the two adults sharing the work. Tracking is free for one parent, for two you need Premium. This page shows which feature answers which question.",
  groups: {
    day: {
      title: "Sleep, food and growth",
      intro: "The day becomes visible without a spreadsheet and without a subscription for tracking.",
    },
    together: {
      title: "Both parents, one record",
      intro: "With Premium, what one person logs, the other sees. Phase notes sit next to it.",
    },
    calm: {
      title: "Calm without a screen in their hands",
      intro: "Sound, stories and short rituals when nothing else works.",
    },
    parents: {
      title: "For the adult who is awake",
      intro: "The app cannot put the baby to sleep. It can make the night quieter for you.",
    },
  },
  features: {
    "sleep-tracking": {
      title: "Sleep tracking",
      text: "Start and stop sleep with one tap. By evening you can see when the last nap ended.",
    },
    "wake-windows": {
      title: "Wake windows",
      text: "Age-based guidance for when a baby may be tired again. A range, not a rule.",
    },
    reminders: {
      title: "Reminders",
      text: "A nudge for the next nap, feed or diaper change. Only what you turn on.",
    },
    feeding: {
      title: "Breast and bottle",
      text: "Side, length or amount, so the night does not have to be rebuilt from memory.",
    },
    solids: {
      title: "Solids",
      text: "Fill the plate from more than 100 foods and keep what was on it. A log, not a meal plan.",
    },
    growth: {
      title: "WHO curves",
      text: "Weight and length on percentiles, next to sleep and feeds.",
    },
    "quick-buttons": {
      title: "Quick buttons",
      text: "You choose what one tap records. Your day sets the bar, not a template.",
    },
    "parent-sync": {
      title: "Parent sync",
      text: "With Premium, both parents see the same record in real time. Care work stops living in one person's head.",
    },
    "info-hub": {
      title: "Info hub",
      text: "Which phase the baby is in, explained briefly, instead of a search at 3 a.m.",
    },
    stories: {
      title: "Bedtime stories",
      text: "Short, low-stimulation stories to close the day.",
    },
    "white-noise": {
      title: "White noise and sounds",
      text: "Steady sound in one place when silence feels too busy.",
    },
    "quality-time": {
      title: "Phone down",
      text: "A prompt to put the phone away while the record of the day stays intact.",
    },
    voices: {
      title: "Grandparent voices",
      text: "Record a familiar voice and play it when that person is not in the room.",
    },
    "dark-mode": {
      title: "Dark mode",
      text: "A dark screen for night feeds, so the light does not wake you more than the baby did.",
    },
    "three-am": {
      title: "3 a.m. club",
      text: "A look at other parents who are awake and logging too.",
    },
    wellbeing: {
      title: "Energy check and short exercises",
      text: "A quick check on how you are, plus breathing and rest. Relief, not therapy.",
    },
  },
};

const es: OverviewCopy = {
  seoTitle: "Todas las funciones de Moonli | Moonli",
  description:
    "Seguimiento del sueño, ventanas de sueño, tomas, curvas OMS y sincronización entre padres. Qué hace cada función y qué sigue siendo gratis.",
  h1: "Todas las funciones de Moonli",
  intro:
    "Moonli junta el día del bebé en un solo lugar: sueño, tomas, pañales, crecimiento y las dos personas que cuidan. El seguimiento es gratis para un progenitor; para los dos necesitáis Premium. Aquí ves qué función responde a qué pregunta.",
  groups: {
    day: {
      title: "Sueño, comida y crecimiento",
      intro: "El día se ve sin una hoja de cálculo y sin suscripción para el seguimiento.",
    },
    together: {
      title: "Los dos progenitores, un mismo registro",
      intro: "Con Premium, lo que anota una persona lo ve la otra. La fase del bebé está al lado.",
    },
    calm: {
      title: "Calma sin una pantalla en las manos",
      intro: "Sonido, cuentos y rituales cortos cuando ya no queda nada más.",
    },
    parents: {
      title: "Para quien está despierto",
      intro: "La app no duerme al bebé. Puede hacer la noche más silenciosa para ti.",
    },
  },
  features: {
    "sleep-tracking": {
      title: "Seguimiento del sueño",
      text: "Inicio y fin del sueño con un toque. Por la tarde ves cuándo fue la última siesta.",
    },
    "wake-windows": {
      title: "Ventanas de sueño",
      text: "Una orientación por edad de cuándo puede volver el cansancio. Un rango, no una norma.",
    },
    reminders: {
      title: "Recordatorios",
      text: "Un aviso para la siguiente siesta, toma o pañal. Solo lo que activas.",
    },
    feeding: {
      title: "Pecho y biberón",
      text: "Lado, duración o cantidad, para no reconstruir la noche de memoria.",
    },
    solids: {
      title: "Alimentación complementaria",
      text: "Llena el plato con más de 100 alimentos y guarda lo que había. Un registro, no un menú.",
    },
    growth: {
      title: "Curvas OMS",
      text: "Peso y talla en percentiles, junto al sueño y las tomas.",
    },
    "quick-buttons": {
      title: "Botones rápidos",
      text: "Tú eliges qué guarda un toque. El día manda, no una plantilla.",
    },
    "parent-sync": {
      title: "Sincronización entre padres",
      text: "Con Premium, las dos personas ven el mismo registro al momento. El cuidado deja de vivir en una sola cabeza.",
    },
    "info-hub": {
      title: "Info hub",
      text: "En qué fase está el bebé, en corto, en lugar de buscar a las tres de la mañana.",
    },
    stories: {
      title: "Cuentos para dormir",
      text: "Historias cortas y tranquilas para cerrar el día.",
    },
    "white-noise": {
      title: "Ruido blanco y sonidos",
      text: "Un sonido constante en un solo sitio, cuando el silencio inquieta.",
    },
    "quality-time": {
      title: "Móvil a un lado",
      text: "Un aviso para dejar el teléfono, sin perder el registro del día.",
    },
    voices: {
      title: "Voces de los abuelos",
      text: "Grabar una voz conocida y escucharla cuando esa persona no está.",
    },
    "dark-mode": {
      title: "Modo oscuro",
      text: "Una pantalla oscura para la toma nocturna, para que la luz no os despierte de más.",
    },
    "three-am": {
      title: "Club de las 3",
      text: "Ver que otras familias también están despiertas y registrando.",
    },
    wellbeing: {
      title: "Chequeo de energía y ejercicios cortos",
      text: "Un vistazo a cómo estás, más respiración y pausas. Alivio, no terapia.",
    },
  },
};

const fr: OverviewCopy = {
  seoTitle: "Toutes les fonctions Moonli | Moonli",
  description:
    "Suivi du sommeil, fenêtres d'éveil, tétées, courbes OMS et synchro parentale. À quoi sert chaque fonction, et ce qui reste gratuit.",
  h1: "Toutes les fonctions de Moonli",
  intro:
    "Moonli réunit la journée de bébé au même endroit : sommeil, repas, couches, croissance et les deux adultes qui portent le soin. Le suivi est gratuit pour un parent, à deux il vous faut Premium. Cette page dit quelle fonction répond à quelle question.",
  groups: {
    day: {
      title: "Sommeil, repas et croissance",
      intro: "La journée devient lisible sans tableur et sans abonnement pour le suivi.",
    },
    together: {
      title: "Les deux parents, un seul suivi",
      intro: "Avec Premium, ce que l'un note, l'autre le voit. La phase du bébé est à côté.",
    },
    calm: {
      title: "Du calme sans écran dans les mains",
      intro: "Sons, histoires et rituels courts quand plus rien ne marche.",
    },
    parents: {
      title: "Pour l'adulte qui est réveillé",
      intro: "L'app n'endort pas le bébé. Elle peut rendre la nuit plus silencieuse pour toi.",
    },
  },
  features: {
    "sleep-tracking": {
      title: "Suivi du sommeil",
      text: "Début et fin de sommeil en un toucher. Le soir, tu vois quand la dernière sieste s'est terminée.",
    },
    "wake-windows": {
      title: "Fenêtres d'éveil",
      text: "Un repère selon l'âge pour le prochain coup de fatigue. Une fourchette, pas une règle.",
    },
    reminders: {
      title: "Rappels",
      text: "Une alerte pour la prochaine sieste, tétée ou couche. Seulement ce que tu actives.",
    },
    feeding: {
      title: "Allaitement et biberon",
      text: "Côté, durée ou quantité, pour ne pas reconstruire la nuit de mémoire.",
    },
    solids: {
      title: "Diversification",
      text: "Remplir l'assiette parmi plus de 100 aliments et garder ce qu'il y avait. Un journal, pas un menu.",
    },
    growth: {
      title: "Courbes OMS",
      text: "Poids et taille en percentiles, à côté du sommeil et des repas.",
    },
    "quick-buttons": {
      title: "Boutons rapides",
      text: "Tu choisis ce qu'un toucher enregistre. La journée décide, pas un modèle.",
    },
    "parent-sync": {
      title: "Synchro parentale",
      text: "Avec Premium, les deux parents voient le même suivi en temps réel. Le soin ne reste plus dans une seule tête.",
    },
    "info-hub": {
      title: "Info hub",
      text: "La phase du bébé, en bref, au lieu d'une recherche à 3 heures.",
    },
    stories: {
      title: "Histoires du soir",
      text: "Des histoires courtes et calmes pour fermer la journée.",
    },
    "white-noise": {
      title: "Bruit blanc et sons",
      text: "Un son régulier au même endroit, quand le silence agite.",
    },
    "quality-time": {
      title: "Téléphone posé",
      text: "Une invitation à poser le téléphone, sans perdre le fil de la journée.",
    },
    voices: {
      title: "Voix des grands-parents",
      text: "Enregistrer une voix connue et la jouer quand la personne n'est pas là.",
    },
    "dark-mode": {
      title: "Mode sombre",
      text: "Un écran sombre pour la tétée de nuit, pour que la lumière ne vous réveille pas plus que bébé.",
    },
    "three-am": {
      title: "Club de 3 heures",
      text: "Voir que d'autres parents sont aussi réveillés et notent.",
    },
    wellbeing: {
      title: "Check d'énergie et exercices courts",
      text: "Un regard sur comment tu vas, plus respiration et pauses. Un soulagement, pas une thérapie.",
    },
  },
};

const ru: OverviewCopy = {
  seoTitle: "Все функции Moonli в одном списке | Moonli",
  description:
    "Трекинг сна, окна бодрствования, кормления, кривые ВОЗ и синхронизация родителей. Какая функция за что отвечает и что остаётся бесплатным.",
  h1: "Все функции Moonli",
  intro:
    "Moonli собирает день с малышом в одном месте: сон, кормления, подгузники, рост и двое взрослых, которые делят заботу. Трекинг бесплатный для одного родителя, вдвоём нужен Premium. Здесь видно, какая функция отвечает на какой вопрос.",
  groups: {
    day: {
      title: "Сон, еда и рост",
      intro: "День становится видимым без таблицы и без подписки на трекинг.",
    },
    together: {
      title: "Оба родителя, одна запись",
      intro: "С Premium то, что отметил один, видит и другой. Фаза малыша лежит рядом.",
    },
    calm: {
      title: "Спокойствие без экрана в руках",
      intro: "Звук, истории и короткие ритуалы, когда больше ничего не помогает.",
    },
    parents: {
      title: "Для того, кто не спит",
      intro: "Приложение не укладывает малыша. Оно может сделать ночь тише для вас.",
    },
  },
  features: {
    "sleep-tracking": {
      title: "Трекинг сна",
      text: "Начало и конец сна одним касанием. К вечеру видно, когда закончился последний сон.",
    },
    "wake-windows": {
      title: "Окна бодрствования",
      text: "Ориентир по возрасту, когда малыш снова может устать. Диапазон, не правило.",
    },
    reminders: {
      title: "Напоминания",
      text: "Сигнал к следующему сну, кормлению или подгузнику. Только то, что вы включили.",
    },
    feeding: {
      title: "Грудь и бутылочка",
      text: "Сторона, длительность или объём, чтобы не восстанавливать ночь по памяти.",
    },
    solids: {
      title: "Прикорм",
      text: "Собрать тарелку из более чем 100 продуктов и сохранить, что на ней было. Журнал, не меню.",
    },
    growth: {
      title: "Кривые ВОЗ",
      text: "Вес и рост в перцентилях, рядом со сном и кормлениями.",
    },
    "quick-buttons": {
      title: "Быстрые кнопки",
      text: "Вы сами решаете, что записывает одно касание. День задаёт панель, не шаблон.",
    },
    "parent-sync": {
      title: "Синхронизация родителей",
      text: "С Premium оба родителя сразу видят одну запись. Забота перестаёт жить в одной голове.",
    },
    "info-hub": {
      title: "Инфо-хаб",
      text: "В какой фазе малыш, коротко, вместо поиска в три часа ночи.",
    },
    stories: {
      title: "Сказки на ночь",
      text: "Короткие спокойные истории, чтобы закрыть день.",
    },
    "white-noise": {
      title: "Белый шум и звуки",
      text: "Ровный звук в одном месте, когда тишина слишком беспокойная.",
    },
    "quality-time": {
      title: "Телефон в сторону",
      text: "Напоминание отложить телефон, не теряя картину дня.",
    },
    voices: {
      title: "Голоса бабушки и дедушки",
      text: "Записать знакомый голос и включить его, когда человека нет рядом.",
    },
    "dark-mode": {
      title: "Тёмная тема",
      text: "Тёмный экран для ночного кормления, чтобы свет не будил сильнее, чем малыш.",
    },
    "three-am": {
      title: "Клуб трёх часов",
      text: "Взгляд на других родителей, которые тоже не спят и отмечают.",
    },
    wellbeing: {
      title: "Проверка энергии и короткие упражнения",
      text: "Короткий взгляд, как вы себя чувствуете, плюс дыхание и паузы. Опора, не терапия.",
    },
  },
};

const pl: OverviewCopy = {
  seoTitle: "Funkcje snu, karmienia i rozszerzania diety | Moonli",
  description:
    "Sen, karmienie, okna aktywności i rozszerzanie diety. Co robi każda funkcja Moonli i co zostaje na stałe bezpłatne.",
  h1: "Wszystkie funkcje Moonli",
  intro:
    "Moonli zbiera dzień z niemowlakiem w jednym miejscu: sen, karmienia, pieluchy, wzrost i dwoje dorosłych, którzy dzielą się opieką. Śledzenie jest bezpłatne dla jednego rodzica, we dwoje potrzebujecie Premium. Ten przegląd pokazuje, która funkcja odpowiada na które pytanie.",
  groups: {
    day: {
      title: "Sen, jedzenie i wzrost",
      intro: "Dzień staje się widoczny bez tabelki i bez abonamentu na śledzenie.",
    },
    together: {
      title: "Oboje rodzice, jeden stan",
      intro: "Z Premium to, co zapisze jedna osoba, widzi też druga. Wiedza o fazach rozwoju leży obok, a nie w osobnej karcie.",
    },
    calm: {
      title: "Spokój bez ekranu w rączce",
      intro: "Dźwięki, bajki i krótkie rytuały, gdy już nic nie pomaga.",
    },
    parents: {
      title: "Dla osoby, która nie śpi",
      intro: "Aplikacja nie uśpi dziecka. Może sprawić, że noc będzie dla Was cichsza.",
    },
  },
  features: {
    "sleep-tracking": {
      title: "Sen",
      text: "Początek i koniec snu jednym dotknięciem. Wieczorem widzisz, kiedy skończyła się ostatnia drzemka.",
    },
    "wake-windows": {
      title: "Okna aktywności",
      text: "Orientacja dopasowana do wieku, kiedy dziecko może znów być zmęczone. Wskazówka, nie przepis.",
    },
    reminders: {
      title: "Przypomnienia",
      text: "Powiadomienie o następnej drzemce, karmieniu lub przewijaniu. Tylko to, co sami włączycie.",
    },
    feeding: {
      title: "Pierś i butelka",
      text: "Strona, czas lub ilość zapisane od razu, żeby nocy nie trzeba było odtwarzać z pamięci.",
    },
    solids: {
      title: "Rozszerzanie diety",
      text: "Zapisuj posiłki, układaj talerz BLW z ponad 100 składników i własnych, a przepisy notuj sam i dziel się nimi ze społecznością.",
    },
    growth: {
      title: "Siatki WHO",
      text: "Waga i długość na siatkach centylowych, obok snu i jedzenia, a nie w osobnej tabeli.",
    },
    "quick-buttons": {
      title: "Szybkie przyciski",
      text: "Sam decydujesz, co zapisuje jedno dotknięcie. Pasek wyznacza Wasza codzienność, nie szablon.",
    },
    "parent-sync": {
      title: "Parent-Sync",
      text: "Z Premium oboje rodzice widzą ten sam stan w czasie rzeczywistym. Opieka przestaje siedzieć w głowie jednej osoby.",
    },
    "info-hub": {
      title: "Info-Hub",
      text: "W jakiej fazie jest dziecko, krótko wyjaśnione, zamiast szukania o trzeciej w nocy.",
    },
    stories: {
      title: "Bajki na dobranoc",
      text: "Krótkie, spokojne historie na zakończenie dnia.",
    },
    "white-noise": {
      title: "Biały szum i dźwięki",
      text: "Równy dźwięk w jednym miejscu, gdy cisza jest zbyt niespokojna.",
    },
    "quality-time": {
      title: "Telefon na bok",
      text: "Przypomnienie, by odłożyć telefon, a przegląd dnia i tak zostaje.",
    },
    voices: {
      title: "Głosy babci i dziadka",
      text: "Nagraj znajomy głos i odtwórz go, gdy tej osoby nie ma w pokoju.",
    },
    "dark-mode": {
      title: "Tryb ciemny",
      text: "Ciemny ekran na nocne karmienie, żeby światło nie budziło Cię bardziej, niż to konieczne.",
    },
    "three-am": {
      title: "Klub 3:00 w nocy",
      text: "Rzut oka na to, że inni rodzice też właśnie nie śpią i zapisują.",
    },
    wellbeing: {
      title: "Sprawdzian energii i krótkie ćwiczenia",
      text: "Krótkie sprawdzenie, jak się czujesz, plus ćwiczenia oddechowe i odprężające. Ulga, a nie terapia.",
    },
  },
};

const tr: OverviewCopy = {
  seoTitle: "Uyku, emzirme ve ek gıda özellikleri | Moonli",
  description:
    "Uyku, emzirme, uyanık kalma süreleri ve ek gıda. Moonli'nin her özelliği ne işe yarar ve hangileri kalıcı olarak ücretsiz kalır.",
  h1: "Moonli'nin tüm özellikleri",
  intro:
    "Moonli bebekli günü tek bir yerde toplar: uyku, öğünler, bez değişimi, büyüme ve bakımı birlikte üstlenen iki yetişkin. Takip bir ebeveyn için ücretsizdir, iki kişi için Premium gerekir. Bu genel bakış hangi özelliğin hangi soruya yanıt verdiğini gösterir.",
  groups: {
    day: {
      title: "Uyku, yemek ve büyüme",
      intro: "Gün, tablo tutmadan ve takip için abonelik ödemeden görünür hâle gelir.",
    },
    together: {
      title: "İki ebeveyn, tek kayıt",
      intro: "Premium ile birinin girdiğini diğeri de görür. Dönem bilgileri ayrı bir sekmede değil, hemen yanında durur.",
    },
    calm: {
      title: "Elde ekran olmadan sakinlik",
      intro: "Başka hiçbir şey işe yaramadığında sesler, masallar ve kısa ritüeller.",
    },
    parents: {
      title: "Uyanık olan yetişkin için",
      intro: "Uygulama bebeği uyutamaz. Ama geceyi sizin için daha sessiz hâle getirebilir.",
    },
  },
  features: {
    "sleep-tracking": {
      title: "Uyku",
      text: "Uykunun başlangıcı ve sonu tek dokunuşla. Akşam son şekerlemenin ne zaman bittiğini görürsünüz.",
    },
    "wake-windows": {
      title: "Uyanık kalma süreleri",
      text: "Bebeğin ne zaman yeniden yorulabileceğine dair yaşa uygun bir yön. Bir kural değil, bir ölçü.",
    },
    reminders: {
      title: "Hatırlatıcılar",
      text: "Bir sonraki şekerleme, emzirme ya da bez değişimi için bildirim. Yalnızca açtıklarınız.",
    },
    feeding: {
      title: "Emzirme ve biberon",
      text: "Taraf, süre ya da miktar kaydedilir; böylece gece hafızadan yeniden kurulmak zorunda kalmaz.",
    },
    solids: {
      title: "Ek gıda",
      text: "Öğünleri kaydedin, 100'den fazla besin ve kendi eklediklerinizle BLW tabağını doldurun, tarifleri kendiniz yazıp toplulukla paylaşın.",
    },
    growth: {
      title: "WHO eğrileri",
      text: "Kilo ve boy persentil eğrilerinde, ayrı bir tabloda değil uyku ve beslenmenin yanında.",
    },
    "quick-buttons": {
      title: "Hızlı düğmeler",
      text: "Tek dokunuşun neyi kaydedeceğine siz karar verirsiniz. Çubuğu bir şablon değil, günlük hayatınız belirler.",
    },
    "parent-sync": {
      title: "Parent-Sync",
      text: "Premium ile iki ebeveyn aynı kaydı anında görür. Bakım emeği tek kişinin kafasında kalmaktan çıkar.",
    },
    "info-hub": {
      title: "Info-Hub",
      text: "Bebeğin hangi dönemde olduğu, gece üçte arama yapmak yerine kısaca açıklanır.",
    },
    stories: {
      title: "Uyku masalları",
      text: "Günü kapatmak için kısa, uyaranı az hikâyeler.",
    },
    "white-noise": {
      title: "Beyaz gürültü ve sesler",
      text: "Sessizlik fazla huzursuz geldiğinde tek yerde düzenli bir ses.",
    },
    "quality-time": {
      title: "Telefon bir kenara",
      text: "Telefonu bırakmanız için bir hatırlatma; günün kaydı yine de korunur.",
    },
    voices: {
      title: "Anneanne ve dedenin sesleri",
      text: "Tanıdık bir sesi kaydedin ve o kişi odada olmadığında çalın.",
    },
    "dark-mode": {
      title: "Karanlık mod",
      text: "Gece beslenmeleri için karanlık bir ekran; ışık sizi gereğinden fazla uyandırmasın.",
    },
    "three-am": {
      title: "Gece 3 kulübü",
      text: "Diğer ebeveynlerin de şu anda uyanık olduğunu ve kayıt tuttuğunu gösteren bir bakış.",
    },
    wellbeing: {
      title: "Enerji kontrolü ve kısa egzersizler",
      text: "Nasıl olduğunuza dair kısa bir kontrol ve nefes ile dinlenme egzersizleri. Rahatlama sağlar, terapi değildir.",
    },
  },
};

export const OVERVIEW: Record<GuideLang, OverviewCopy> = { de, en, es, fr, ru, pl, tr };

export function isFeatureId(value: string): value is FeatureId {
  return (FEATURE_IDS as readonly string[]).includes(value);
}
