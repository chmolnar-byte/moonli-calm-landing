import Navbar from "@/components/Navbar";
import AppProviders from "@/components/react/AppProviders";
import type { Language, Messages } from "@/i18n/translations";

type GuideChromeProps = {
  language: Language;
  /** Aus chromeMessages(), damit die Seite nicht alle Sprachen laden muss. */
  messages: Messages;
  languageHrefs: Partial<Record<Language, string>>;
};

const GuideChrome = ({ language, messages, languageHrefs }: GuideChromeProps) => (
  <AppProviders language={language} messages={messages}>
    <Navbar languageHrefs={languageHrefs} />
  </AppProviders>
);

export default GuideChrome;
