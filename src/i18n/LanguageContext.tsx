import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from "react";
import de from "./messages/de";
import { loadMessages, type Language, type Messages } from "./translations";

/** Alle Sprachen haben vollständige Inhalte (Startseite, Ratgeber). */
export type ContentLanguage = Language;

export const toContentLanguage = (lang: Language): ContentLanguage => lang;

const LANGUAGES: Language[] = ["de", "en", "es", "fr", "ru", "pl", "tr"];

interface LanguageContextType {
  language: Language;
  /** Wie `language`, aber nur Sprachen mit vollständigen Inhalten (pl/tr → en). */
  contentLanguage: ContentLanguage;
  setLanguage: (lang: Language) => void;
  needsLanguageChoice: boolean;
  confirmLanguageChoice: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "moonli_lang_v1";
const CHOICE_KEY = "moonli_lang_choice_v1";

const isLanguage = (value: string | null): value is Language =>
  !!value && LANGUAGES.includes(value as Language);

export const detectBrowserLanguage = (): Language => {
  if (typeof window === "undefined") return "de";
  const navLang =
    (navigator.languages && navigator.languages[0]) ||
    navigator.language ||
    "de";
  const code = navLang.toLowerCase();
  if (code.startsWith("de")) return "de";
  if (code.startsWith("es")) return "es";
  if (code.startsWith("fr")) return "fr";
  if (code.startsWith("ru")) return "ru";
  if (code.startsWith("pl")) return "pl";
  if (code.startsWith("tr")) return "tr";
  return "en";
};

const readHasLanguageChoice = (): boolean => {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(CHOICE_KEY) === "1";
  } catch {
    return true;
  }
};

// Die Startseite ist deutsch (Title, Description, Schema). Die Sprache wechselt
// nur nach einer ausdrücklichen Wahl, nie automatisch per Browsersprache.
// Sonst sähen Crawler (en-US) eine andere Sprache als in den Meta-Daten steht.
const readStoredLanguage = (): Language => {
  if (typeof window === "undefined") return "de";
  try {
    if (window.localStorage.getItem(CHOICE_KEY) !== "1") return "de";
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // ignore
  }
  return "de";
};

const createTranslator = (messages: Messages) => (key: string) => messages[key] ?? de[key] ?? key;

const defaultContext: LanguageContextType = {
  language: "de",
  contentLanguage: "de",
  setLanguage: () => {},
  needsLanguageChoice: false,
  confirmLanguageChoice: () => {},
  t: createTranslator(de),
};

export const LanguageProvider = ({
  children,
  language: pageLanguage,
  messages: pageMessages,
}: {
  children: ReactNode;
  language?: Language;
  /** Texte zur festen Seitensprache, vom Server mitgegeben. */
  messages?: Messages;
}) => {
  const locked = pageLanguage !== undefined;
  // Sprache und Texte wechseln gemeinsam, damit nie zwei Sprachen gemischt erscheinen.
  const [{ language, messages }, setActive] = useState<{ language: Language; messages: Messages }>({
    language: pageLanguage ?? "de",
    messages: pageMessages ?? de,
  });
  const requested = useRef<Language>(language);
  const [needsLanguageChoice, setNeedsLanguageChoice] = useState(false);

  const switchTo = useCallback((lang: Language) => {
    requested.current = lang;
    loadMessages[lang]()
      .then((next) => {
        if (requested.current === lang) setActive({ language: lang, messages: next });
      })
      .catch(() => {
        // Offline: bisherige Sprache bleibt stehen.
      });
  }, []);

  useEffect(() => {
    if (locked) return;
    const stored = readStoredLanguage();
    if (stored !== "de") switchTo(stored);
    // Nur Besuchern mit nicht-deutscher Browsersprache einen Hinweis zeigen.
    setNeedsLanguageChoice(!readHasLanguageChoice() && detectBrowserLanguage() !== "de");
  }, [locked, switchTo]);

  const markChoice = useCallback((lang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
      window.localStorage.setItem(CHOICE_KEY, "1");
    } catch {
      // ignore
    }
    setNeedsLanguageChoice(false);
  }, []);

  const setLanguage = useCallback(
    (lang: Language) => {
      switchTo(lang);
      markChoice(lang);
    },
    [markChoice, switchTo],
  );

  const confirmLanguageChoice = useCallback(
    (lang: Language) => {
      switchTo(lang);
      markChoice(lang);
    },
    [markChoice, switchTo],
  );

  const t = useCallback((key: string) => createTranslator(messages)(key), [messages]);

  return (
    <LanguageContext.Provider
      value={{ language, contentLanguage: toContentLanguage(language), setLanguage, needsLanguageChoice, confirmLanguageChoice, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) return defaultContext;
  return ctx;
};
