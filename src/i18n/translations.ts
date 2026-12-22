export type Language = "de" | "en" | "es" | "fr" | "ru" | "pl" | "tr";


export const languageLabels: Record<Language, string> = {
  de: "Deutsch",
  en: "English",
  es: "Español",
  fr: "Français",
  ru: "Русский",
  pl: "Polski",
  tr: "Türkçe",
};

export const languageFlags: Record<Language, string> = {
  de: "🇩🇪",
  en: "🇬🇧",
  es: "🇪🇸",
  fr: "🇫🇷",
  ru: "🇷🇺",
  pl: "🇵🇱",
  tr: "🇹🇷",
};

export type Messages = Record<string, string>;

/** Nur Deutsch steckt im Haupt-Bundle. Jede andere Sprache lädt erst, wenn sie gewählt ist. */
export const loadMessages: Record<Language, () => Promise<Messages>> = {
  de: () => import("./messages/de").then((m) => m.default),
  en: () => import("./messages/en").then((m) => m.default),
  es: () => import("./messages/es").then((m) => m.default),
  fr: () => import("./messages/fr").then((m) => m.default),
  ru: () => import("./messages/ru").then((m) => m.default),
  pl: () => import("./messages/pl").then((m) => m.default),
  tr: () => import("./messages/tr").then((m) => m.default),
};

/** Titel des Sprachhinweises, gebraucht bevor die jeweilige Sprache geladen ist. */
export const languagePromptTitles: Record<Language, string> = {
  de: "Sprache wählen",
  en: "Choose your language",
  es: "Elige tu idioma",
  fr: "Choisir la langue",
  ru: "Выберите язык",
  pl: "Wybierz język",
  tr: "Dil seç",
};
