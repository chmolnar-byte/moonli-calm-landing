import de from "./messages/de";
import en from "./messages/en";
import es from "./messages/es";
import fr from "./messages/fr";
import pl from "./messages/pl";
import ru from "./messages/ru";
import tr from "./messages/tr";
import type { Language, Messages } from "./translations";

const all: Record<Language, Messages> = { de, en, es, fr, ru, pl, tr };

/**
 * Texte für Navigation und Cookie-Banner auf Ratgeber-Seiten.
 * Nur in .astro-Dateien importieren: Dort läuft es beim Build, sonst landen alle Sprachen im Browser.
 */
export const chromeMessages = (language: Language): Messages =>
  Object.fromEntries(
    Object.entries(all[language]).filter(([key]) => /^(nav\.|cookies\.banner\.|cookies\.title$|footer\.cookies$|lang\.)/.test(key)),
  );
